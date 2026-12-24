// FMU OSPE Material — data file
// OSPE PDFs are listed here only. The website reads this file and builds
// the OSPE pages from it, so no page ever needs to be rewritten.
//
// Structure: Block A / Block B / Block C only (no subject division).
// Each PDF is one entry: { title: "...", file: "...", download: "..." }
//   title    — written exactly as given, never reworded.
//   file     — Open PDF link: a path inside this repository, e.g.
//              "ospe/block-a/station-list.pdf", or a full https:// link
//              (Google Drive view link for hosted PDFs).
//   download — optional Download link (Google Drive direct-download link).
//              If omitted, the file link is used for both buttons.
// Every entry gets an Open button (view in browser) and a Download button.
//
// Empty lists show "No PDFs yet" on the website.

const OSPE_DATA = {
  blocks: [
    {
      id: "block-a",
      name: "Block A",
      pdfs: [
        {
          title: "Block A Biochem OSPE",
          file: "https://drive.google.com/file/d/1bigvW29Ysgi4Ja4ob2wHruyriDjGDCrk/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1bigvW29Ysgi4Ja4ob2wHruyriDjGDCrk&export=download"
        },
        {
          title: "Block A GA Cards",
          file: "https://drive.google.com/file/d/1MBxA5gvJoitzpHrPEajhmzCVZsUaHsfU/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1MBxA5gvJoitzpHrPEajhmzCVZsUaHsfU&export=download"
        },
        {
          title: "GA Snell Diagram",
          file: "https://drive.google.com/file/d/1AJe485DW7A37ycKuPlHUqGlqoUQwePQ7/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1AJe485DW7A37ycKuPlHUqGlqoUQwePQ7&export=download"
        },
        {
          title: "Block A OSPE Overview",
          file: "https://drive.google.com/file/d/1XNM6u0_VTDNKfsYTqohjbAZKqZMfzRxD/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1XNM6u0_VTDNKfsYTqohjbAZKqZMfzRxD&export=download"
        },
        {
          title: "Histo Slides Block A",
          file: "https://drive.google.com/file/d/1eF-kv8VrsV-zgbXr5eB93Ew7AEkP7Sl0/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1eF-kv8VrsV-zgbXr5eB93Ew7AEkP7Sl0&export=download"
        },
        {
          title: "Histo Handmade Diagrams with Identification Points",
          file: "https://drive.google.com/file/d/1oP8jQi95nzyV9XkrbVEKT3G3uVGwJi-V/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1oP8jQi95nzyV9XkrbVEKT3G3uVGwJi-V&export=download"
        },
        {
          title: "Histo Slides",
          file: "https://drive.google.com/file/d/1I2GbWiOLc45w6cK8v8P1kSDzxRHSzwnY/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1I2GbWiOLc45w6cK8v8P1kSDzxRHSzwnY&export=download"
        },
        {
          title: "Physio Apparatus",
          file: "https://drive.google.com/file/d/1OutJZ-xwLgJuL1ga74G12OUNPNp63PBj/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1OutJZ-xwLgJuL1ga74G12OUNPNp63PBj&export=download"
        }
      ]
    },
    {
      id: "block-b",
      name: "Block B",
      pdfs: [
        {
          title: "Histo Handmade Diagrams with Identification Points",
          file: "https://drive.google.com/file/d/1oP8jQi95nzyV9XkrbVEKT3G3uVGwJi-V/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1oP8jQi95nzyV9XkrbVEKT3G3uVGwJi-V&export=download"
        },
        {
          title: "Physio Apparatus",
          file: "https://drive.google.com/file/d/1OutJZ-xwLgJuL1ga74G12OUNPNp63PBj/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1OutJZ-xwLgJuL1ga74G12OUNPNp63PBj&export=download"
        },
        {
          title: "Block B Embryo OSPE",
          file: "https://drive.google.com/file/d/1QaWsmfwfyym-ZzlXqW_r2rQ7mptridaJ/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1QaWsmfwfyym-ZzlXqW_r2rQ7mptridaJ&export=download"
        },
        {
          title: "Flash Cards Block B OSPE",
          file: "https://drive.google.com/file/d/1IZDJCKbIYXnREjjl_rSvIU3TbYEKO_R0/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1IZDJCKbIYXnREjjl_rSvIU3TbYEKO_R0&export=download"
        },
        {
          title: "Block B Histo Slides",
          file: "https://drive.google.com/file/d/1VNO2E5_T0KtN7Z8YM-iNEpsD32Z5efsL/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1VNO2E5_T0KtN7Z8YM-iNEpsD32Z5efsL&export=download"
        },
        {
          title: "Histo Block B Slides 2",
          file: "https://drive.google.com/file/d/17_E8pA2KWQomXMghVRsozMJnGsP4eCSV/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=17_E8pA2KWQomXMghVRsozMJnGsP4eCSV&export=download"
        }
      ]
    },
    {
      id: "block-c",
      name: "Block C",
      pdfs: [
        {
          title: "Histo Handmade Diagrams with Identification Points",
          file: "https://drive.google.com/file/d/1oP8jQi95nzyV9XkrbVEKT3G3uVGwJi-V/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1oP8jQi95nzyV9XkrbVEKT3G3uVGwJi-V&export=download"
        },
        {
          title: "Physio Apparatus",
          file: "https://drive.google.com/file/d/1OutJZ-xwLgJuL1ga74G12OUNPNp63PBj/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1OutJZ-xwLgJuL1ga74G12OUNPNp63PBj&export=download"
        }
      ]
    }
  ]
};
