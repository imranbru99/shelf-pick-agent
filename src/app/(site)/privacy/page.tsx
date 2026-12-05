import { PageHead } from "@/components/article";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Privacy",
  "Shelf Pick keeps accounts, spines, picks, and messages in a local SQLite file. Sessions are httpOnly cookies. There is no email delivery.",
);

export default function PrivacyPage() {
  return (
    <div className="stack">
      <PageHead eyebrow="Privacy" title="What this install stores." lede="The database sits beside the app. Shelf Pick does not sell a list of readers and does not send the catalog to a model." />
      <div className="prose">
        <p>An account stores a name, an email, a password hash, an optional phone, a shelf note, and whether you want a notice when SHELF files a pick. The password is hashed with bcrypt. The session is an HS256 JWT in an httpOnly cookie named shelfpick_session.</p>
        <p>Spines store a title, an author, and a tag word. Picks store the tag you chose. Filings store the ordered titles that matched. Contact messages store the form you submitted. The audit log stores who changed a row.</p>
        <p>There is no checkout, so no card number is collected. There is no upload, so no file is collected. There is no email integration, so a saved message is not forwarded. Theme choice stays in local storage in your browser.</p>
        <p>An admin can delete an account. Staff cannot. You can ask the desk, through the contact form, to correct a name or close a card. The last active admin must remain.</p>
      </div>
    </div>
  );
}
