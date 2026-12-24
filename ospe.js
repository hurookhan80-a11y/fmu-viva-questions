// FMU OSPE Material — data file
// OSPE PDFs are listed here only. The website reads this file and builds
// the OSPE pages from it, so no page ever needs to be rewritten.
//
// Structure: Block A / Block B / Block C only (no subject division).
// Each PDF is one entry: { title: "...", file: "..." }
//   title — written exactly as given, never reworded.
//   file  — either a path inside this repository, e.g.
//           "ospe/block-a/station-list.pdf"
//           or a full https:// link to the PDF.
// Every entry gets an Open button (view in browser) and a Download button.
//
// Empty lists show "No PDFs yet" on the website.

const OSPE_DATA = {
  blocks: [
    { id: "block-a", name: "Block A", pdfs: [] },
    { id: "block-b", name: "Block B", pdfs: [] },
    { id: "block-c", name: "Block C", pdfs: [] }
  ]
};
