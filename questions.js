// FMU Viva Questions — data file
// Questions are added here only. The website reads this file and builds
// every page from it, so no page ever needs to be rewritten.
//
// Structure: block > subject > internal / external > list of questions.
// Each question is one string. To add a question, add a new string to the
// correct list, for example:
//
//   internal: [
//     "Your question text here?",
//   ],
//
// (The line above is only an example format. It is a comment, so it is
// NOT shown on the website.)
//
// Empty lists show "Questions coming soon" on the website.

const VIVA_DATA = {
  blocks: [
    {
      id: "block-a",
      name: "Block A",
      subjects: [
        { id: "anatomy", name: "Anatomy", internal: [], external: [] },
        { id: "biochemistry", name: "Biochemistry", internal: [], external: [] },
        { id: "physiology", name: "Physiology", internal: [], external: [] },
      ],
    },
    {
      id: "block-b",
      name: "Block B",
      subjects: [
        { id: "anatomy", name: "Anatomy", internal: [], external: [] },
        { id: "biochemistry", name: "Biochemistry", internal: [], external: [] },
        { id: "physiology", name: "Physiology", internal: [], external: [] },
      ],
    },
    {
      id: "block-c",
      name: "Block C",
      subjects: [
        { id: "anatomy", name: "Anatomy", internal: [], external: [] },
        { id: "biochemistry", name: "Biochemistry", internal: [], external: [] },
        { id: "physiology", name: "Physiology", internal: [], external: [] },
      ],
    },
  ],
};
