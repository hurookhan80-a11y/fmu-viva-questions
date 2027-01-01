// FMU OSPE Material — data file
// OSPE PDFs are listed here only. The website reads this file and builds
// the OSPE pages from it, so no page ever needs to be rewritten.
//
// Structure: Block A / Block B / Block C, plus Anatomy OSPE Modified folder.
// Each PDF is one entry: { title: "...", file: "...", download: "..." }
//   title    — written exactly as given, never reworded.
//   file     — Open PDF link: a path inside this repository, e.g.
//              "ospe/block-a/station-list.pdf", or a full https:// link
//              (Google Drive view link for hosted PDFs).
//   download — optional Download link (Google Drive direct-download link).
//              If omitted, the file link is used for both buttons.
// Every PDF entry gets an Open button (view in browser) and a Download button.
//
// A video is one entry: { title: "...", type: "video", file: "...", download: "..." }
//   Play Video opens the Drive view link (plays in browser); Download is the
//   Drive direct-download link. Videos are counted separately from PDFs.
//
// A text note is one entry: { title: "...", type: "note", lines: ["...", ...] }
//   lines    — written exactly as given, never reworded; shown on the page
//              with a Copy button that copies the title and every line.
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
        },
        {
          title: "Physio OSPE Material 1st Yr MBBS",
          file: "https://drive.google.com/file/d/1WmXuAU25ASbu8XOqV9Gr9b8YOsApdMt2/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1WmXuAU25ASbu8XOqV9Gr9b8YOsApdMt2&export=download"
        },
        {
          title: "Embryology Cards for Block A",
          file: "https://drive.google.com/file/d/1G8C2IlPBnqU1ppvUtRk5hl0PXhtz1114/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1G8C2IlPBnqU1ppvUtRk5hl0PXhtz1114&export=download"
        },
        {
          title: "Anatomy Block A Labelled",
          file: "https://drive.google.com/file/d/1fhWHs_65H3Acb8eezKC6V16KufM1-eY-/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1fhWHs_65H3Acb8eezKC6V16KufM1-eY-&export=download"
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
          title: "Block B Grays Flash Cards",
          file: "https://drive.google.com/file/d/1RBRsL0W-oMFKzR9Kj0FfyipGQMXrJg-9/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1RBRsL0W-oMFKzR9Kj0FfyipGQMXrJg-9&export=download"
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
        },
        {
          title: "Physio OSPE Material 1st Yr MBBS",
          file: "https://drive.google.com/file/d/1WmXuAU25ASbu8XOqV9Gr9b8YOsApdMt2/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1WmXuAU25ASbu8XOqV9Gr9b8YOsApdMt2&export=download"
        },
        {
          title: "Anatomy Manual",
          file: "https://drive.google.com/file/d/1Bw3Yv1KJQ63K8xkhfh3GyDyfyLCAccqD/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1Bw3Yv1KJQ63K8xkhfh3GyDyfyLCAccqD&export=download"
        },
        {
          title: "Grays Anatomy Marked Cards of Anatomy Department",
          file: "https://drive.google.com/file/d/1JS1TdP7h70p0GbOlLzOj-jq7vi6zMfun/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1JS1TdP7h70p0GbOlLzOj-jq7vi6zMfun&export=download"
        },
        {
          title: "Physio Practicals",
          file: "https://drive.google.com/file/d/1DAVLvPTc8KllRiSnXex5sCuaPB0UFYh2/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1DAVLvPTc8KllRiSnXex5sCuaPB0UFYh2&export=download"
        },
        {
          title: "Lower Limb Models - Radiographs",
          file: "https://drive.google.com/file/d/1j7E9FFQmEoFdGn52PdSKB3_3Qa4TLJGC/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1j7E9FFQmEoFdGn52PdSKB3_3Qa4TLJGC&export=download"
        },
        {
          title: "Radiographs Upper Limb",
          file: "https://drive.google.com/file/d/12SEVwh5Leg1qqOkXz3eCQcSKfNEZkRFE/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=12SEVwh5Leg1qqOkXz3eCQcSKfNEZkRFE&export=download"
        },
        {
          title: "Upper Limb X-Rays",
          file: "https://drive.google.com/file/d/1h-1c6QXo2HgZXdBxp5w2jM5Zn2ORryU3/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1h-1c6QXo2HgZXdBxp5w2jM5Zn2ORryU3&export=download"
        },
        {
          title: "Upper Limb Labelled Models",
          file: "https://drive.google.com/file/d/1iicvAakd2NXrgBHuYbcvqSL2xfqQ_Y3w/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1iicvAakd2NXrgBHuYbcvqSL2xfqQ_Y3w&export=download"
        },
        {
          title: "Gray's Remaining Figures",
          file: "https://drive.google.com/file/d/1UwwwWa6ab1RM1sLbLOlIPCWEJm0wvex-/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1UwwwWa6ab1RM1sLbLOlIPCWEJm0wvex-&export=download"
        },
        {
          title: "LL (1)",
          type: "video",
          file: "https://drive.google.com/file/d/1If_GMgyVJR7s0vN1nj-bWHleifFX0iKa/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1If_GMgyVJR7s0vN1nj-bWHleifFX0iKa&export=download"
        },
        {
          title: "LL (2)",
          type: "video",
          file: "https://drive.google.com/file/d/1OmnRj-kQ49MpLaHqzwM7qWzxujSUYAEz/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1OmnRj-kQ49MpLaHqzwM7qWzxujSUYAEz&export=download"
        },
        {
          title: "LL (3)",
          type: "video",
          file: "https://drive.google.com/file/d/1us9d6AWX56DLVBBSQRMtrYhNzFQVQ_0f/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1us9d6AWX56DLVBBSQRMtrYhNzFQVQ_0f&export=download"
        },
        {
          title: "UL (1)",
          type: "video",
          file: "https://drive.google.com/file/d/1WRFVUT_6G5IijpMaIEZw8iRzLzbBzlHw/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1WRFVUT_6G5IijpMaIEZw8iRzLzbBzlHw&export=download"
        },
        {
          title: "UL (2)",
          type: "video",
          file: "https://drive.google.com/file/d/1UD6s19tO6HEWj1KiC9wq9RBfq6kVbRXE/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1UD6s19tO6HEWj1KiC9wq9RBfq6kVbRXE&export=download"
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
        },
        {
          title: "Block C Histo Slides",
          file: "https://drive.google.com/file/d/1TYK5KKstNHPJmOzhRMm-iZWRB9cqJ3ut/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1TYK5KKstNHPJmOzhRMm-iZWRB9cqJ3ut&export=download"
        },
        {
          title: "Models and X Rays for Block C",
          file: "https://drive.google.com/file/d/1rsykzx92EqAooa-pjJq0ahpjLHAZAI3v/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1rsykzx92EqAooa-pjJq0ahpjLHAZAI3v&export=download"
        },
        {
          title: "Block C Flash Cards",
          file: "https://drive.google.com/file/d/1N8U55to-jrmoXlgwpAHTlOH0rrFkpJ-2/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1N8U55to-jrmoXlgwpAHTlOH0rrFkpJ-2&export=download"
        },
        {
          title: "Block C Flash Card Key",
          file: "https://drive.google.com/file/d/19cmkJZ0yXaBUEmTVIfIbuzzEG3eSS9dY/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=19cmkJZ0yXaBUEmTVIfIbuzzEG3eSS9dY&export=download"
        },
        {
          title: "Physio OSPE Material 1st Yr MBBS",
          file: "https://drive.google.com/file/d/1WmXuAU25ASbu8XOqV9Gr9b8YOsApdMt2/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1WmXuAU25ASbu8XOqV9Gr9b8YOsApdMt2&export=download"
        },
        {
          title: "Diaphragm model",
          type: "video",
          file: "https://drive.google.com/file/d/1vMOOySp1ZHGDQi_9MItFaontruG52FMf/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1vMOOySp1ZHGDQi_9MItFaontruG52FMf&export=download"
        },
        {
          title: "Heart model",
          type: "video",
          file: "https://drive.google.com/file/d/1Am3LWPZfiI_B6_UUjsoCbcA1hi7oUO8y/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1Am3LWPZfiI_B6_UUjsoCbcA1hi7oUO8y&export=download"
        },
        {
          title: "Heart specimen (1)",
          type: "video",
          file: "https://drive.google.com/file/d/1yTy1JD1I6hSDRYsmm9QkyXEzQrNn6bWX/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1yTy1JD1I6hSDRYsmm9QkyXEzQrNn6bWX&export=download"
        },
        {
          title: "Heart specimen (2)",
          type: "video",
          file: "https://drive.google.com/file/d/1Fb7JHhV-0SFOP7BUNwMhfsF2BTs3DvPD/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1Fb7JHhV-0SFOP7BUNwMhfsF2BTs3DvPD&export=download"
        },
        {
          title: "Lungs model",
          type: "video",
          file: "https://drive.google.com/file/d/18rQF48FZ3B33R7UimnBBYARfC_l9NBzh/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=18rQF48FZ3B33R7UimnBBYARfC_l9NBzh&export=download"
        },
        {
          title: "Lungs specimen (1)",
          type: "video",
          file: "https://drive.google.com/file/d/1TjjOVEcsltS3O3yhbKW_FGfVy7Nn9Cf3/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1TjjOVEcsltS3O3yhbKW_FGfVy7Nn9Cf3&export=download"
        },
        {
          title: "Lungs specimen (2)",
          type: "video",
          file: "https://drive.google.com/file/d/1zt7jxCVVEeZ-PN-ZIalOmXOShssS3kpI/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1zt7jxCVVEeZ-PN-ZIalOmXOShssS3kpI&export=download"
        },
        {
          title: "Thorax model",
          type: "video",
          file: "https://drive.google.com/file/d/1FGsOBB4fXDKEgzQLXD1QKFk_3sciwWtl/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1FGsOBB4fXDKEgzQLXD1QKFk_3sciwWtl&export=download"
        },
        {
          title: "Important graphs/figures for OSPE:",
          type: "note",
          lines: [
            "Fig:14-12",
            "Fig:14-13",
            "Fig:15-1",
            "Fig:15-2",
            "Fig:15-4(vvimp)",
            "Fig:15-7(do both auscultatory & palpatory method from practical notebook)",
            "Fig:16-1",
            "Fig:17-4",
            "Fig:19-4(mainly description)",
            "Fig:19-6",
            "Fig:19-10",
            "Fig:20-4",
            "Fig:20-5",
            "Fig:20-8",
            "Fig:20-9",
            "Fig:20-10(description imp)",
            "Fig:20-12",
            "Fig:20-13",
            "Fig:20-14",
            "Fig:20-16",
            "Fig:20-17",
            "Fig:22-8",
            "Fig:23-2(vvimp)",
            "Fig:23-3(vvimp)",
            "Fig:24-6"
          ]
        }
      ]
    },
    {
      id: "anatomy-ospe-modified",
      name: "Anatomy OSPE Modified",
      pdfs: [
        {
          title: "EMBRYO OSPE KLM",
          file: "https://drive.google.com/file/d/1NTyeGyWkCczVY56xqOoCRolS_Gv06bcV/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1NTyeGyWkCczVY56xqOoCRolS_Gv06bcV&export=download"
        },
        {
          title: "EMBRYO OSPE LANGMAN",
          file: "https://drive.google.com/file/d/13IWIrnAyJAcaX5dDmGmlEvzF44QViFGD/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=13IWIrnAyJAcaX5dDmGmlEvzF44QViFGD&export=download"
        },
        {
          title: "KLM OSPE Block-A",
          file: "https://drive.google.com/file/d/1vTNBR85M-b4GqSjivvO7TVJ-xxx72JiR/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1vTNBR85M-b4GqSjivvO7TVJ-xxx72JiR&export=download"
        },
        {
          title: "KLM OSPE BLOCK-B",
          file: "https://drive.google.com/file/d/1MxwGB-U0pfKdPDQyh_t2wreGAZwNfZLQ/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1MxwGB-U0pfKdPDQyh_t2wreGAZwNfZLQ&export=download"
        },
        {
          title: "KLM OSPE BLOCK-C",
          file: "https://drive.google.com/file/d/1DPCSWtA8M3rhydsN2IzScSY1CNTwN96n/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1DPCSWtA8M3rhydsN2IzScSY1CNTwN96n&export=download"
        },
        {
          title: "SNELL OSPE BLOCK-A",
          file: "https://drive.google.com/file/d/1na5TmLIQtiG5E9HQoiRfDynFcVNmzZCJ/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1na5TmLIQtiG5E9HQoiRfDynFcVNmzZCJ&export=download"
        },
        {
          title: "SNELL OSPE BLOCK-B",
          file: "https://drive.google.com/file/d/1aeBN2GpDZGFNDyizpp7K9l49pTRlCc9t/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1aeBN2GpDZGFNDyizpp7K9l49pTRlCc9t&export=download"
        },
        {
          title: "SNELL OSPE BLOCK-C",
          file: "https://drive.google.com/file/d/1nZK-v9yAbGG2CfWTTIuolcwBDpVA1wM2/view?usp=drivesdk",
          download: "https://drive.google.com/uc?id=1nZK-v9yAbGG2CfWTTIuolcwBDpVA1wM2&export=download"
        }
      ]
    }

  ]
};
