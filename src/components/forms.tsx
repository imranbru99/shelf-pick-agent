export function SpineFields({
  spine,
}: {
  spine?: { id: string; title: string; author: string; tag: string };
}) {
  return (
    <>
      {spine ? <input type="hidden" name="id" value={spine.id} /> : null}
      <label className="field">
        Title
        <input name="title" defaultValue={spine?.title || ""} required minLength={2} maxLength={120} />
      </label>
      <label className="field">
        Author
        <input name="author" defaultValue={spine?.author || ""} required minLength={2} maxLength={80} />
      </label>
      <label className="field">
        Tag word
        <input name="tag" defaultValue={spine?.tag || ""} required minLength={2} maxLength={32} autoCapitalize="none" />
      </label>
      <p className="small muted">One word only. SHELF matches that word exactly and files the titles in title order.</p>
    </>
  );
}

export function PickFields({ tags }: { tags: string[] }) {
  return (
    <label className="field">
      Tag word
      <input name="tag" list="known-tags" required minLength={2} maxLength={32} autoCapitalize="none" placeholder="rivers" />
      <datalist id="known-tags">
        {tags.map((tag) => (
          <option key={tag} value={tag} />
        ))}
      </datalist>
    </label>
  );
}

export function UserFields({
  actorRole,
  roles,
  user,
}: {
  actorRole: string;
  roles: { id: string; name: string }[];
  user?: {
    id: string;
    name: string;
    email: string;
    phone: string;
    shelfNote: string;
    notifyOnFile: boolean;
    active: boolean;
    roleId: string;
  };
}) {
  const userRole = roles.find((role) => role.name === "USER");
  return (
    <>
      {user ? <input type="hidden" name="id" value={user.id} /> : null}
      <label className="field">
        Name
        <input name="name" defaultValue={user?.name || ""} required minLength={2} maxLength={80} />
      </label>
      <label className="field">
        Email
        <input name="email" type="email" defaultValue={user?.email || ""} required />
      </label>
      <label className="field">
        Phone
        <input name="phone" defaultValue={user?.phone || ""} maxLength={40} />
      </label>
      <label className="field">
        Shelf note
        <input name="shelfNote" defaultValue={user?.shelfNote || ""} maxLength={240} />
      </label>
      {actorRole === "ADMIN" ? (
        <label className="field">
          Role
          <select name="roleId" defaultValue={user?.roleId || userRole?.id || ""}>
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>
        </label>
      ) : (
        <p className="small muted">Staff can update contact details. Staff cannot change a role.</p>
      )}
      <label className="check">
        <input type="checkbox" name="notifyOnFile" value="yes" defaultChecked={user?.notifyOnFile ?? true} />
        <span>Notify when SHELF files a pick</span>
      </label>
      <label className="check">
        <input type="checkbox" name="active" value="yes" defaultChecked={user?.active ?? true} />
        <span>Account active</span>
      </label>
      <label className="field">
        {user ? "New password" : "Password"}
        <input name="password" type="password" autoComplete="new-password" required={!user} minLength={8} maxLength={80} />
      </label>
    </>
  );
}

export function PostFields({
  post,
}: {
  post?: {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    authorName: string;
    published: boolean;
  };
}) {
  return (
    <>
      {post ? <input type="hidden" name="id" value={post.id} /> : null}
      <label className="field">
        Title
        <input name="title" defaultValue={post?.title || ""} required minLength={4} maxLength={140} />
      </label>
      <label className="field">
        Slug
        <input name="slug" defaultValue={post?.slug || ""} maxLength={80} placeholder="Leave blank to build it from the title" />
      </label>
      <label className="field">
        Excerpt
        <textarea name="excerpt" defaultValue={post?.excerpt || ""} required minLength={20} maxLength={240} />
      </label>
      <label className="field">
        Journal text
        <textarea name="content" defaultValue={post?.content || ""} required minLength={40} maxLength={8000} />
      </label>
      <label className="field">
        Author name
        <input name="authorName" defaultValue={post?.authorName || "Shelf Pick desk"} required minLength={2} maxLength={80} />
      </label>
      <label className="check">
        <input type="checkbox" name="published" value="yes" defaultChecked={post?.published ?? false} />
        <span>Published</span>
      </label>
    </>
  );
}
