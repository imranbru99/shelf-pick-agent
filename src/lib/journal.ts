export const journalPosts = [
  {
    slug: "one-word-on-the-spine",
    title: "One word on the spine",
    excerpt: "A Shelf Pick spine stores a title, an author, and a single tag word. The tag is the whole word, not a hint and not a genre essay.",
    authorName: "Shelf Pick desk",
    publishedAt: new Date("2026-09-08T15:00:00.000Z"),
    content: `Shelf Pick asks the clerk for three fields and then stops. The title is the name printed on the volume. The author is the name that belongs with that volume. The tag is one word the shelf uses as a filing label.

The word is stored in lowercase. Rivers and RIVERS are the same tag. A space is rejected, so a clerk cannot store river valley as if it were one label. A hyphen or an apostrophe may sit inside the word. A second word needs a second spine, or a different volume.

## Exact means the whole word

SHELF compares the picked tag with the stored tag and keeps a spine only when the two words are the same. The tag river does not collect rivers. The tag riverside does not collect rivers either. There is no stemmer and no nearby-word list.

That rule is the product. A member who wants the river volumes picks rivers. The desert volume stays where its own tag put it.`,
  },
  {
    slug: "title-order-is-the-filing",
    title: "Title order is the filing",
    excerpt: "After the exact tag matches, Shelf Pick sorts the titles. The author does not outrank the title, and nothing scores the list.",
    authorName: "Shelf Pick desk",
    publishedAt: new Date("2026-09-22T15:00:00.000Z"),
    content: `Once SHELF has the spines whose tag equals the pick, it sorts those spines by title. Millrace Letters comes before The Ferry Bell of Southbend because M comes before T in ordinary dictionary order. The authors, Hester Quill and Jonas Hale, are carried along so the member can see who wrote the volume. They do not decide the sequence.

If two titles were identical, the author name would break the tie. The sample shelf does not need that tie. The two river titles are different, and the filed list is stable.

## What the list is not

The first title is not a best match. Position 1 only means that title sorts first. Shelf Pick does not attach a score, a percent, or a reason beyond the exact tag and the sort. If a clerk adds another rivers spine later, the next SHELF run rewrites the list in title order again.

The member reads the numbered list from top to bottom. That is the shelf.`,
  },
  {
    slug: "deserts-stay-off-a-rivers-pick",
    title: "Deserts stay off a rivers pick",
    excerpt: "Salt Pan Almanac is tagged deserts. A rivers pick files the two river titles and leaves the desert title off that list.",
    authorName: "Shelf Pick desk",
    publishedAt: new Date("2026-10-13T15:00:00.000Z"),
    content: `The sample catalog has three original volumes. Millrace Letters by Hester Quill and The Ferry Bell of Southbend by Jonas Hale are tagged rivers. Salt Pan Almanac by Mira Cobb is tagged deserts.

When a member picks rivers, SHELF returns both river titles and does not return Salt Pan Almanac. The desert title is still in the catalog. It appears when someone picks deserts, and only then.

## No neighbor tag

A recommendation model might say that a person who asked for rivers would also enjoy a desert almanac. Shelf Pick does not do that. The flags, the job, and the page all refuse a second list of suggestions. If the tag has no spines, the filing is an empty list. Empty is a real answer. It is not an invitation to show a different tag.

shelfEnabled sits in settings. While it is on, the queue can file. While it is off, the job finishes with a skip sentence and leaves every filed list as it was.`,
  },
  {
    slug: "who-may-close-an-account",
    title: "Who may close an account",
    excerpt: "Admin, staff, and member share one install. Editing roles and deleting users stay with the admin, including when a form is posted by hand.",
    authorName: "Shelf Pick desk",
    publishedAt: new Date("2026-11-03T15:00:00.000Z"),
    content: `Shelf Pick has three roles. A public registration becomes USER and can read the catalog, pick a tag, and download a CSV of that member filings. Staff can store spines, correct a tag, edit the journal, and run SHELF.

Staff cannot edit roles. Staff cannot delete users. The controls for those actions are hidden, and the server actions refuse them as well. The role editor will not place users.delete or roles.write on any role except ADMIN.

## A filing is not a seat

Changing a role does not rewrite the titles on a spine. Deleting a user removes that person picks, filings, and notices. The last active admin cannot be removed, and you cannot delete the account you are signed in with.

The catalog itself stays. Spines are the shelf, not the member card. Closing a card does not erase Millrace Letters.`,
  },
];
