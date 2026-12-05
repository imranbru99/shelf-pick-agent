export const PERMISSIONS = [
  {
    key: "spines.read",
    name: "Read the catalog",
    description: "View stored titles, authors, and the single tag word on each spine.",
  },
  {
    key: "spines.write",
    name: "Store spines",
    description: "Add and correct a title, an author, and one tag word. This does not delete accounts.",
  },
  {
    key: "picks.read.own",
    name: "Read own picks",
    description: "View the tag words the signed-in member has picked.",
  },
  {
    key: "picks.write.own",
    name: "Pick a tag",
    description: "Choose one tag word so SHELF can file matching titles.",
  },
  {
    key: "picks.read.all",
    name: "Read every pick",
    description: "View picks for every account on this install.",
  },
  {
    key: "shelves.read.own",
    name: "Read own filings",
    description: "View the titles SHELF filed for the signed-in member.",
  },
  {
    key: "shelves.read.all",
    name: "Read every filing",
    description: "View filed title lists for every account.",
  },
  {
    key: "users.read",
    name: "Read accounts",
    description: "View accounts on this install.",
  },
  {
    key: "users.write",
    name: "Edit accounts",
    description: "Create accounts and update names and contact details. Staff cannot change roles with this permission.",
  },
  {
    key: "users.delete",
    name: "Delete accounts",
    description: "Remove an account and its picks. Admins only. Staff cannot receive this permission.",
  },
  {
    key: "roles.write",
    name: "Edit roles",
    description: "Change which permissions a role holds. Admins only. Staff cannot receive this permission.",
  },
  {
    key: "jobs.read",
    name: "Read jobs",
    description: "View the SHELF queue.",
  },
  {
    key: "jobs.process",
    name: "Process jobs",
    description: "Run due jobs and queue SHELF for a pick.",
  },
  {
    key: "settings.write",
    name: "Edit settings",
    description: "Change the install name and the shelfEnabled flag.",
  },
  {
    key: "blog.write",
    name: "Edit the journal",
    description: "Publish and edit journal posts.",
  },
  {
    key: "content.write",
    name: "Edit site content",
    description: "Edit pricing plans and shelf quotes.",
  },
  {
    key: "notices.read",
    name: "Read all notices",
    description: "View in-app notices across accounts.",
  },
  {
    key: "audit.read",
    name: "Read the audit log",
    description: "View the audit trail.",
  },
  {
    key: "export.shelves",
    name: "Export filings",
    description: "Download a CSV of filed titles with tag, position, title, and author.",
  },
  {
    key: "messages.read",
    name: "Read contact messages",
    description: "View messages saved from the public contact form.",
  },
] as const;

export type PermissionKey = (typeof PERMISSIONS)[number]["key"];

export const STAFF_EXCLUDED: PermissionKey[] = ["users.delete", "roles.write"];

export const USER_PERMISSIONS: PermissionKey[] = [
  "spines.read",
  "picks.read.own",
  "picks.write.own",
  "shelves.read.own",
];

export function can(user: { role: string; permissions: string[] }, permission: string) {
  if (user.role === "STAFF" && (permission === "users.delete" || permission === "roles.write")) return false;
  if (user.role === "ADMIN") return true;
  return user.permissions.includes(permission);
}

export function isStaffRole(role: string) {
  return role === "ADMIN" || role === "STAFF";
}
