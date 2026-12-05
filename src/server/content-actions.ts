"use server";

import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { fail } from "@/lib/http";
import { checkedYes, parseBounded, slugify, textValue, validateEmail, validatePersonName } from "@/lib/validators";
import { can, getSessionUser, requireAbility, requireUser } from "@/server/session";

export async function saveMessage(formData: FormData) {
  const name = textValue(formData.get("name"));
  const email = textValue(formData.get("email")).toLowerCase();
  const subject = textValue(formData.get("subject"));
  const message = textValue(formData.get("message"));
  if (validatePersonName(name)) fail("/contact", "name");
  if (validateEmail(email)) fail("/contact", "email");
  if (!parseBounded(subject, 3, 120)) fail("/contact", "subject");
  if (!parseBounded(message, 10, 4000)) fail("/contact", "message");
  const user = await getSessionUser();
  await prisma.contactMessage.create({
    data: { name, email, subject, message, userId: user?.id },
  });
  await writeAudit(user?.id ?? null, "messages.create", "ContactMessage", null, `Saved message from ${email}.`);
  redirect("/contact?notice=contact-sent");
}

export async function savePost(formData: FormData) {
  const actor = await requireAbility("blog.write");
  const id = textValue(formData.get("id"));
  const base = id ? `/admin/blog/${id}` : "/admin/blog/new";
  const title = textValue(formData.get("title"));
  const excerpt = textValue(formData.get("excerpt"));
  const content = textValue(formData.get("content"));
  const authorName = textValue(formData.get("authorName"));
  const published = checkedYes(formData, "published");
  const slugInput = textValue(formData.get("slug"));
  const slug = slugify(slugInput || title);
  if (!parseBounded(title, 4, 140) || !slug) fail(base, "title");
  if (!parseBounded(excerpt, 20, 240)) fail(base, "excerpt");
  if (!parseBounded(content, 40, 8000)) fail(base, "content");
  if (validatePersonName(authorName)) fail(base, "name");
  const clash = await prisma.blogPost.findFirst({ where: { slug, NOT: id ? { id } : undefined } });
  if (clash) fail(base, "taken");
  if (id) {
    const existing = await prisma.blogPost.findUnique({ where: { id } });
    if (!existing) fail("/admin/blog", "post-missing");
    await prisma.blogPost.update({
      where: { id },
      data: { title, slug, excerpt, content, authorName, published },
    });
    await writeAudit(actor.id, "blog.update", "BlogPost", id, `Updated ${slug}.`);
    redirect(`/admin/blog/${id}?notice=post-saved`);
  }
  const created = await prisma.blogPost.create({
    data: { title, slug, excerpt, content, authorName, published },
  });
  await writeAudit(actor.id, "blog.create", "BlogPost", created.id, `Created ${slug}.`);
  redirect(`/admin/blog/${created.id}?notice=post-saved`);
}

export async function deletePost(formData: FormData) {
  const actor = await requireAbility("blog.write");
  const id = textValue(formData.get("id"));
  if (formData.get("confirm") !== "yes") fail(`/admin/blog/${id}`, "confirm");
  const existing = await prisma.blogPost.findUnique({ where: { id } });
  if (!existing) fail("/admin/blog", "post-missing");
  await prisma.blogPost.delete({ where: { id } });
  await writeAudit(actor.id, "blog.delete", "BlogPost", id, `Removed ${existing.slug}.`);
  redirect("/admin/blog?notice=post-removed");
}

export async function savePlan(formData: FormData) {
  const actor = await requireAbility("content.write");
  const id = textValue(formData.get("id"));
  const name = textValue(formData.get("name"));
  const price = textValue(formData.get("price"));
  const period = textValue(formData.get("period"));
  const description = textValue(formData.get("description"));
  const features = textValue(formData.get("features"));
  const highlighted = checkedYes(formData, "highlighted");
  if (!parseBounded(name, 2, 60)) fail("/admin/pricing", "plan");
  if (!parseBounded(price, 1, 40) || !parseBounded(period, 2, 80)) fail("/admin/pricing", "fields");
  if (!parseBounded(description, 10, 400) || !parseBounded(features, 2, 800)) fail("/admin/pricing", "fields");
  await prisma.pricingPlan.update({
    where: { id },
    data: { name, price, period, description, features, highlighted },
  });
  await writeAudit(actor.id, "pricing.update", "PricingPlan", id, `Updated plan ${name}.`);
  redirect("/admin/pricing?notice=plan-saved");
}

export async function saveQuote(formData: FormData) {
  const actor = await requireAbility("content.write");
  const id = textValue(formData.get("id"));
  const name = textValue(formData.get("name"));
  const role = textValue(formData.get("role"));
  const quote = textValue(formData.get("quote"));
  const published = checkedYes(formData, "published");
  if (validatePersonName(name) || !parseBounded(role, 2, 80)) fail("/admin/quotes", "fields");
  if (!parseBounded(quote, 20, 400)) fail("/admin/quotes", "quote");
  await prisma.testimonial.update({
    where: { id },
    data: { name, role, quote, published },
  });
  await writeAudit(actor.id, "quotes.update", "Testimonial", id, `Updated quote by ${name}.`);
  redirect("/admin/quotes?notice=quote-saved");
}

export async function markNoticeRead(formData: FormData) {
  const actor = await requireUser();
  const id = textValue(formData.get("id"));
  const notice = await prisma.notice.findUnique({ where: { id } });
  if (!notice) redirect("/notices");
  const owns = notice.userId === actor.id;
  if (!owns && !can(actor, "notices.read")) redirect("/forbidden");
  await prisma.notice.update({ where: { id }, data: { read: true } });
  const requested = textValue(formData.get("back"));
  const back = requested.startsWith("/") && !requested.startsWith("//") && !requested.includes("\\") ? requested : "/notices";
  redirect(`${back}?notice=notice-read`);
}
