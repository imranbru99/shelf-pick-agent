const errors: Record<string, string> = {
  credentials: "That email and password did not match an active account.",
  inactive: "This account is paused. An admin can turn it back on.",
  name: "Enter a name between 2 and 80 characters.",
  email: "Enter a valid email address.",
  password: "Use 8 to 80 characters with a letter and a number.",
  "password-match": "The two passwords did not match.",
  "current-password": "The current password did not match.",
  taken: "That email or slug is already in use.",
  fields: "Check the fields and try again.",
  subject: "Enter a subject between 3 and 120 characters.",
  message: "Enter a message between 10 and 4000 characters.",
  title: "Enter a title between 2 and 120 characters.",
  author: "Enter an author between 2 and 80 characters.",
  tag: "Enter one tag word, using letters, and keep it under 32 characters.",
  "spine-missing": "That spine is no longer in the catalog.",
  "pick-missing": "That pick is no longer on this shelf.",
  "user-missing": "That account is no longer on this install.",
  "user-self": "You cannot delete the account you are signed in with.",
  "user-last-admin": "Keep at least one active admin on this install.",
  "role-missing": "Choose a role that exists on this install.",
  confirm: "Confirm the removal before it is saved.",
  "staff-guard": "Staff cannot hold delete-users or edit-roles. Those stay on the admin role.",
  setting: "Enter an install name between 2 and 60 characters.",
  "flag-off": "shelfEnabled is off. The filed titles were left unchanged.",
  note: "Enter a description between 8 and 400 characters.",
  excerpt: "Enter an excerpt between 20 and 240 characters.",
  content: "Enter journal text between 40 and 8000 characters.",
  "post-missing": "That journal post is no longer here.",
  quote: "Enter a quote between 20 and 400 characters.",
  plan: "Enter a plan name between 2 and 60 characters.",
};

const notices: Record<string, string> = {
  registered: "Your member card is open. Pick a tag and SHELF will file the matching titles.",
  "contact-sent": "The desk saved your message. Shelf Pick does not send email.",
  "spine-saved": "The spine is stored with one title, one author, and one tag word.",
  "spine-removed": "The spine was removed from the catalog. Existing filings stay until SHELF runs again.",
  "pick-filed": "SHELF filed the titles that carry that exact tag, in title order.",
  "pick-saved-off": "The pick is saved. shelfEnabled is off, so no titles were filed.",
  "pick-removed": "The pick and its filing were removed.",
  "user-saved": "The account was saved.",
  deleted: "The account was deleted.",
  "role-saved": "The role description and permissions were saved.",
  "settings-saved": "Settings were saved, including shelfEnabled.",
  "job-queued": "SHELF was added to the queue.",
  "job-exists": "That pick is already waiting in the queue.",
  "profile-saved": "Your desk profile was saved.",
  "password-saved": "Your password was changed.",
  "post-saved": "The journal post was saved.",
  "post-removed": "The journal post was removed.",
  "plan-saved": "The plan text was saved. This install still has no checkout.",
  "quote-saved": "The shelf quote was saved.",
  "notice-read": "The notice is marked read.",
};

export function flashMessage(error: string, notice: string, processed = "", completed = "", failed = "") {
  if (error && errors[error]) return { tone: "bad" as const, text: errors[error] };
  if (notice === "jobs-ran") {
    return {
      tone: "ok" as const,
      text: `Processed ${processed || "0"}. Completed ${completed || "0"}. Failed ${failed || "0"}.`,
    };
  }
  if (notice && notices[notice]) return { tone: "ok" as const, text: notices[notice] };
  return null;
}
