# FMU Viva Questions

Block-wise viva questions for FMU students, by **Dr. Habib Ullah Batch 30 FMU**.

Website structure:

- **Home** — Block A, Block B, Block C
- **Block page** — Anatomy, Biochemistry, Physiology
- **Subject page** — Internal Viva Questions, External Viva Questions, and
  Not Confirmed (Internal / External) for questions whose label was not confirmed

## How questions are added

All questions live in one data file: [`questions.js`](questions.js).
The website builds every page from that file, so adding questions is only a
data edit — no page is ever rewritten.

Each block contains three subjects, and each subject has three lists:
`internal`, `external`, and `notConfirmed` (label not confirmed — never guess).
A question may also carry an examiner name exactly as sent, for example
`{ "q": "Question text", "examiner": "Mam Humaira" }`. To add a question, put its text as a new string
in the correct list. Example format (this example is **not** shown on the
website):

```js
{ id: "anatomy", name: "Anatomy",
  internal: [
    "Example question text goes here?",
    "Another example question?",
  ],
  external: [] },
```

Empty lists show "Questions coming soon" on the website. Questions are
added only when Dr. Habib Ullah sends them, labelled with block, subject,
and internal or external.

## Tech

Plain HTML, CSS and JavaScript. No build step. Works on GitHub Pages.
Mobile-first, large readable text, automatic light/dark mode.

For educational purposes only.
