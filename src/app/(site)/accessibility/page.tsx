import { PageHead } from "@/components/article";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Accessibility",
  "Shelf Pick uses a skip link, visible focus, a light and dark theme, and text that does not depend on color alone.",
);

export default function AccessibilityPage() {
  return (
    <div className="stack">
      <PageHead eyebrow="Accessibility" title="Read the rail without guessing." lede="The spine colors are rust, navy, and moss. The words on the page carry the meaning when the colors cannot." />
      <div className="prose">
        <p>A skip link moves to the main content. Focus outlines use the rust mark so a keyboard user can see the current control. Forms have visible labels. Buttons are real buttons, and navigation is a list of links.</p>
        <p>Light paper is the default until you choose Dark shelf or the system prefers dark. The choice is saved under the key shelfpick-theme. Body text stays ink on paper in both themes, with a darker muted line that is still meant to be read.</p>
        <p>The filed list is an ordered list, so title order is available to a screen reader as position, not only as visual rank. Tags are text, not color chips alone. The left rail is marked hidden from assistive tech because it is decoration.</p>
        <p>If a control is hard to use, write through the contact form. The desk stores the note. It does not require an account to send that message.</p>
      </div>
    </div>
  );
}
