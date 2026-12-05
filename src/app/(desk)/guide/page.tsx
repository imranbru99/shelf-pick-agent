import { PageHead } from "@/components/article";

export default function GuidePage() {
  return (
    <>
      <PageHead
        eyebrow="Guide"
        title="How to use this card."
        lede="Pick the word the clerk already wrote. Read the titles in the order SHELF numbered them."
      />
      <div className="prose">
        <p>Open Catalog to see titles, authors, and tags. The sample rivers spines are Millrace Letters and The Ferry Bell of Southbend. Salt Pan Almanac is deserts.</p>
        <p>Choose New pick and enter rivers. The filing should list Millrace Letters first and The Ferry Bell of Southbend second. Salt Pan Almanac should be absent. Pick deserts if you want that single title on its own list.</p>
        <p>Export writes a CSV. Your filings download includes only your card unless you are allowed to export every filing.</p>
        <p>Profile holds your name, phone, shelf note, and the notice switch. Password is a separate page. Neither page changes your role.</p>
      </div>
    </>
  );
}
