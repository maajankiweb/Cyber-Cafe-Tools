import type { ToolPageCustomContent } from "../toolPageContent";

/** Tool-specific educational content for photo / ID / image tools. */
export const PHOTO_ID_CONTENT: Record<string, ToolPageCustomContent> = {
  "smart-id-card-scanner": {
    badgeLabel: "ID Cards",
    h1: "Smart ID Card Scanner Online — Front & Back CR80 Print Sheet",
    subtitle: "Place front and back ID photos into exact CR80-size slots, brighten dull WhatsApp scans, and download a 300 DPI A4, 4×6 or single-card PNG sheet.",
    trustPills: ["Front + Back Slots", "CR80 85.6 × 54 mm", "No Upload — Browser Only"],
    workspaceTabs: ["ID Card Presets", "A4 / 4×6 / Single CR80", "Brightness & Contrast", "Dashed Cut Lines"],
    aboutTitle: "About Smart ID Card Scanner Online",
    aboutSubtitle: "WhatsApp par aaya ID photo, print-ready sheet mein — practical guidance for cyber cafe, CSC, print shop and student use.",
    aboutIntroHeading: "WhatsApp par aaya ID photo, print-ready sheet mein",
    aboutIntroBody: "Customers often send Aadhaar, PAN, Voter ID, Driving Licence or Ayushman card photos on WhatsApp and ask for a laminated copy. This workspace puts the front and back images into CR80-size slots (85.6 × 54 mm) on one sheet, so a cyber cafe or CSC operator can print, cut and laminate without opening Photoshop. It is a layout and brightening tool: each uploaded image is centre-cropped to the card ratio, so upload a photo cropped close to the card edges to avoid trimming card content.",
    advantagesHeading: "Real Controls in Smart ID Card Scanner Online",
    advantages: ["Separate Front Side and Back Side upload boxes (JPG, PNG, WEBP or PDF — page 1 is loaded — up to 25 MB each)", "Five card presets: Aadhaar/PAN, Voter ID, Driving Licence, Ayushman/e-Shram (all CR80) and a slightly larger 86 × 55 mm Custom Margin option", "Paper choices: A4 portrait sheet, 4×6 photo paper, or a Single CR80 dual layout with front and back side by side", "On A4, repeat the front-back pair 1 to 4 times with the Card Pairs slider — useful for spare copies or family cards of the same person", "Sheet Top Margin slider (5–25 mm) plus Brightness (75–140%) and Contrast (80–145%) sliders for dull phone photos", "Optional dashed cut lines, live preview, Download PNG (300 DPI) and Print Sheet buttons"],
    tableHeading: "Which Sheet Should You Choose?",
    tableHeaders: ["Sheet", "What Fits", "Practical Recommendation"],
    tableRows: [
      {
        col1: "A4 (210 × 297 mm)",
        col2: "1–4 front-back pairs at CR80 size",
        col3: "Best for normal counter printing and lamination pouches",
      },
      {
        col1: "4×6 photo paper",
        col2: "Front above back, scaled to sheet width",
        col3: "Use glossy photo paper when the customer wants a photo-finish copy",
      },
      {
        col1: "Single CR80 dual",
        col2: "Front and back side by side on a compact canvas",
        col3: "Good when you only need the card pair image to send or save",
      },
      {
        col1: "Custom Margin preset",
        col2: "86 × 55 mm slots",
        col3: "Pick this when you want a little extra edge left for trimming",
      },
    ],
    tipText: "Counter tip: ask the customer to send the card photo straight and close-up, not from far away. This tool fills the slot with the whole image, so extra table or fingers in the photo will also appear in the print.",
    aboutSections: [
      {
        heading: "Practical Use Cases — Smart ID Card Scanner Online",
        subBlocks: [
          {
            subHeading: "Lamination and PVC copy work",
            paragraphs: ["The most common job is simple: customer wants a duplicate card copy for wallet use. Upload front and back, keep the A4 sheet, print at actual size, cut on the dashed lines and laminate. Because both sides sit on one sheet, you do not waste a second page for the back side."],
          },
          {
            subHeading: "Family and repeat-copy jobs",
            paragraphs: ["When a customer asks for two or three copies of the same card, raise Card Pairs on A4 instead of printing the page again and again. For a dull or shadowed WhatsApp photo, the brightness and contrast sliders usually make names and numbers easier to read before printing."],
          },
        ],
      },
      {
        heading: "Recommended Settings + Common Problems & Solutions — Smart ID Card Scanner Online",
        subBlocks: [
          {
            subHeading: "Recommended settings",
            paragraphs: ["Start with the Aadhaar/PAN CR80 preset, A4 sheet, 12 mm top margin and cut lines ON. Default brightness 105% and contrast 108% suit most phone photos; increase slowly so the face photo and QR code do not wash out. In the printer dialog choose Actual Size / 100% and turn off Fit to Page, otherwise the card will not match the pouch size."],
          },
          {
            subHeading: "Common problems & solutions",
            paragraphs: ["If the card looks stretched, the uploaded photo was not in card shape — crop it close to the card edges first, then upload again; this tool does not straighten a tilted card or remove the table background by itself. If text looks faded after printing, raise contrast a little and check printer ink. If the printed card is smaller than the pouch, the printer almost surely used Fit to Page instead of 100%."],
          },
        ],
        includeTableAfter: true,
      },
      {
        heading: "Privacy & Security — Smart ID Card Scanner Online",
        subBlocks: [
          {
            subHeading: "Customer ID stays on your computer",
            paragraphs: ["Front and back images are drawn on a canvas inside your browser; the tool does not upload them to a server. That matters for Aadhaar and PAN work at a shared counter PC. Still, be careful after download: the saved PNG contains the full ID, so hand it over, print it, and delete the file from Downloads if the customer does not need the soft copy. Close the tab when the job is done."],
          },
        ],
      },
    ],
    focusTags: ["Smart ID Scanner", "Aadhaar Card Print", "CR80 Card Size", "Front Back ID Sheet", "PVC Lamination", "Cyber Cafe"],
    howToTitle: "How to Use Smart ID Card Scanner Online",
    howToSubtitle: "Use the Smart ID Card Scanner Online workspace in the order below and check the live preview before downloading or printing.",
    steps: [
      {
        step: "Step 1",
        title: "Upload front and back",
        desc: "Add the front image in the Front Side box and the back image in the Back Side box. JPG, PNG, WEBP and PDF (page 1 is loaded) up to 25 MB are accepted.",
      },
      {
        step: "Step 2",
        title: "Choose the card preset",
        desc: "Pick Aadhaar/PAN, Voter ID, Driving Licence, Ayushman/e-Shram, or Custom Margin if you want extra trim edge.",
      },
      {
        step: "Step 3",
        title: "Set sheet and copies",
        desc: "Select A4, 4×6 or Single CR80. On A4, set how many front-back pairs you need and adjust the top margin.",
      },
      {
        step: "Step 4",
        title: "Brighten if needed",
        desc: "Move Brightness and Contrast while watching the live preview, and keep dashed cut lines on for easy cutting.",
      },
      {
        step: "Step 5",
        title: "Download or print",
        desc: "Download the 300 DPI PNG or use Print Sheet, then print at Actual Size (100%) before cutting and laminating.",
      },
    ],
    howToProTip: "Pro tip: print one test copy on plain paper and place a real card or pouch over it. If the size matches, your printer settings are correct for the whole day's card work.",
    specs: [
      {
        label: "Input formats",
        value: "JPG, PNG, WEBP, PDF page 1 (up to 25 MB each)",
        badge: "Front + Back",
      },
      {
        label: "Card size",
        value: "CR80 85.6 × 54 mm; custom 86 × 55 mm",
        badge: "Preset",
      },
      {
        label: "Sheets",
        value: "A4, 4×6 photo, Single CR80 dual",
        badge: "3 Options",
      },
      {
        label: "Adjustments",
        value: "Brightness 75–140%, Contrast 80–145%",
        badge: "Sliders",
      },
      {
        label: "Output",
        value: "300 DPI PNG download or direct print",
        badge: "Print Ready",
      },
      {
        label: "Processing",
        value: "Locally in your browser",
        badge: "No Upload",
      },
    ],
    faqs: [
      {
        q: "WhatsApp wala ID photo tedha hai, kya ye seedha kar dega?",
        a: "No. This tool places your image into a CR80 slot and can brighten it, but it does not straighten a tilted card or cut away the background. Ask for a straight, close-up photo or crop the card edges before uploading, otherwise the tilt and extra background will print too.",
      },
      {
        q: "Can I print only the front side?",
        a: "Yes. Upload only the front image and leave the back box empty; the sheet will show just that side.",
      },
      {
        q: "PDF file chalegi kya isme?",
        a: "Yes. Upload the PDF in the front or back box and page 1 loads into the slot (a password-protected PDF must be unlocked first, for example with the PVC Auto Crop tool). If the card is on a later page, save that page as an image first.",
      },
      {
        q: "How many copies can I put on one A4 sheet?",
        a: "Use the Card Pairs slider to repeat the front-back pair from 1 to 4 times on the A4 sheet.",
      },
      {
        q: "Printed card pouch se chhota aa raha hai, kyun?",
        a: "Usually the printer dialog is set to Fit to Page. Choose Actual Size or 100% scale, select the correct paper (A4 or 4×6), and print again.",
      },
      {
        q: "Is my customer's Aadhaar uploaded anywhere?",
        a: "No. The images are processed in your browser on your own computer. Just remember to delete the downloaded PNG from a shared PC after the work is finished.",
      },
    ],
    relatedSlugs: ["id-card-print", "pvc-auto-crop", "aadhaar-card-cutter", "multi-id-a4-sheet"],
  },
  "aadhaar-card-cutter": {
    badgeLabel: "ID Cards",
    h1: "Aadhaar Card Cutter Online — Front & Back Print Layout",
    subtitle: "Arrange Aadhaar, Voter or Ayushman card front and back at CR80 size on A4 landscape or 4×6 sheet with dashed cut guides for lamination.",
    trustPills: ["Front + Back Together", "Dashed Cut Guides", "A4 or 4×6 Sheet"],
    workspaceTabs: ["Front & Back Upload", "A4 Landscape", "4×6 Photo Sheet", "Cut Guide Toggle"],
    aboutTitle: "About Aadhaar Card Cutter Online",
    aboutSubtitle: "Card ka front-back ek sheet par, kaatne ke liye ready — practical guidance for cyber cafe, CSC, print shop and student use.",
    aboutIntroHeading: "Card ka front-back ek sheet par, kaatne ke liye ready",
    aboutIntroBody: "At most counters the job is known by one line: 'Aadhaar card nikalna hai, lamination ke saath.' This cutter layout takes the front and back images of an Aadhaar, Voter ID, Ayushman or similar card and places them side by side at CR80 size (85.6 × 54 mm on the A4 sheet). Print, cut along the dashed guides, fold or place back-to-back, and laminate. It works best when each uploaded image already shows only the card, cropped close to its edges.",
    advantagesHeading: "Real Controls in Aadhaar Card Cutter Online",
    advantages: ["Separate Front Side and Back Side boxes with Replace and Clear options for each side", "JPG, PNG and WEBP images up to 15 MB per side", "Two sheet sizes: A4 Landscape for normal counter printing and 4×6 Photo for glossy paper", "Show Dashed Cut Guides checkbox, with FRONT and BACK labels printed above each card", "Live CR80 print preview that updates when you change sheet size or cut guides", "Download PNG (300 DPI) or Print Sheet directly from the browser"],
    tableHeading: "Sheet and Size Guide",
    tableHeaders: ["Choice", "Layout", "When to Use It"],
    tableRows: [
      {
        col1: "A4 Landscape",
        col2: "Front and back side by side at 1011 × 638 px each (CR80 at 300 DPI)",
        col3: "Default choice for lamination-pouch size cards",
      },
      {
        col1: "4×6 Photo",
        col2: "Front and back side by side, scaled to fit the smaller sheet",
        col3: "Glossy finish copies; check final size before laminating",
      },
      {
        col1: "Cut guides ON",
        col2: "Dashed border plus FRONT/BACK label",
        col3: "Easy scissor or cutter work for new operators",
      },
      {
        col1: "Cut guides OFF",
        col2: "Clean card edges only",
        col3: "When the customer wants a borderless-looking copy",
      },
    ],
    tipText: "Counter tip: keep cut guides ON for lamination work. The dashed line tells you exactly where to cut, and the FRONT/BACK labels stop the common mistake of laminating two front sides together.",
    aboutSections: [
      {
        heading: "Practical Use Cases — Aadhaar Card Cutter Online",
        subBlocks: [
          {
            subHeading: "Daily Aadhaar and Voter card copies",
            paragraphs: ["This is built for the repeat job of the day: a customer brings a card photo or screenshot and wants a wallet-size laminated copy. One A4 landscape sheet carries both sides, so paper cost stays low and cutting is quick."],
          },
          {
            subHeading: "Ayushman, e-Shram and other CR80 cards",
            paragraphs: ["Any card that follows the standard bank-card shape fits the same slots — Ayushman, e-Shram, PAN or Driving Licence images can be arranged the same way. Only the front, or only the back, can also be printed when the customer needs a single side."],
          },
        ],
      },
      {
        heading: "Recommended Settings + Common Problems & Solutions — Aadhaar Card Cutter Online",
        subBlocks: [
          {
            subHeading: "Recommended settings",
            paragraphs: ["Use A4 Landscape, keep dashed cut guides on, and print at Actual Size (100%) with Fit to Page off. That keeps each card at 85.6 × 54 mm so it slides into a standard lamination pouch. On 4×6 glossy paper the pair is scaled to fit the sheet, so measure the first print if exact pouch size matters."],
          },
          {
            subHeading: "Common problems & solutions",
            paragraphs: ["If the card looks stretched or squashed, the source image was not card-shaped; crop it tightly to the card edges and upload again — this layout centre-crops to the card ratio and does not remove the background. If the print comes out small, check that the printer paper setting matches the sheet you selected here. Blurry text usually means the original WhatsApp image was low quality; ask for the original photo instead of a forwarded, compressed copy."],
          },
        ],
        includeTableAfter: true,
      },
      {
        heading: "Privacy & Security — Aadhaar Card Cutter Online",
        subBlocks: [
          {
            subHeading: "Sensitive IDs, local processing",
            paragraphs: ["Aadhaar and Voter images are arranged on a canvas in your browser and are not uploaded by this tool. The downloaded PNG still contains the complete card, so treat it like the physical card: give it to the customer, avoid keeping copies on a shared counter computer, and clear the workspace with Reset when the next customer comes."],
          },
        ],
      },
    ],
    focusTags: ["Aadhaar Card Cutter", "Voter Card Print", "Ayushman Card", "CR80 Size", "Lamination", "Front Back Print"],
    howToTitle: "How to Use Aadhaar Card Cutter Online",
    howToSubtitle: "Use the Aadhaar Card Cutter Online workspace in the order below and check the live preview before downloading or printing.",
    steps: [
      {
        step: "Step 1",
        title: "Upload the front side",
        desc: "Click Front Side and select the card front image (JPG, PNG or WEBP, up to 15 MB).",
      },
      {
        step: "Step 2",
        title: "Upload the back side",
        desc: "Click Back Side and add the reverse image. Skip this if only one side is needed.",
      },
      {
        step: "Step 3",
        title: "Choose the sheet",
        desc: "Pick A4 Landscape for standard pouch-size cards or 4×6 Photo for glossy paper.",
      },
      {
        step: "Step 4",
        title: "Check cut guides",
        desc: "Keep Show Dashed Cut Guides on and confirm both sides look correct in the live preview.",
      },
      {
        step: "Step 5",
        title: "Print and cut",
        desc: "Download the PNG or print the sheet at 100% scale, cut on the dashed lines, and laminate.",
      },
    ],
    howToProTip: "Pro tip: before laminating, keep front and back prints face-out together and check names and numbers once. A 5-second check saves a full reprint.",
    specs: [
      {
        label: "Input formats",
        value: "JPG, PNG, WEBP up to 15 MB per side",
        badge: "2 Sides",
      },
      {
        label: "Card size on A4",
        value: "85.6 × 54 mm (1011 × 638 px)",
        badge: "CR80",
      },
      {
        label: "Sheets",
        value: "A4 Landscape, 4×6 Photo",
        badge: "2 Options",
      },
      {
        label: "Cut guides",
        value: "Dashed border with FRONT/BACK labels",
        badge: "Toggle",
      },
      {
        label: "Output",
        value: "PNG download or direct print",
        badge: "300 DPI Sheet",
      },
      {
        label: "Processing",
        value: "In-browser canvas",
        badge: "No Upload",
      },
    ],
    faqs: [
      {
        q: "Aadhaar ka front aur back ek hi page par aayega?",
        a: "Yes. Upload both sides and they appear side by side on one A4 landscape or 4×6 sheet, ready to cut and laminate.",
      },
      {
        q: "Can I use this for Voter ID or Ayushman card also?",
        a: "Yes. Any standard CR80-size card image — Voter ID, Ayushman, e-Shram, PAN or Driving Licence — fits the same front and back slots.",
      },
      {
        q: "Photo mein table aur haath bhi dikh raha hai, kya hoga?",
        a: "Whatever is in the image will fill the card slot. Crop the photo close to the card edges before uploading so only the card prints.",
      },
      {
        q: "What is the correct print setting?",
        a: "Select the same paper in the printer dialog as you chose here, set scale to Actual Size (100%), and switch off Fit to Page.",
      },
      {
        q: "Can I download instead of printing immediately?",
        a: "Yes. Download PNG saves the full sheet, which you can print later or send to the customer.",
      },
      {
        q: "Is the customer's card image uploaded to a server?",
        a: "No. The layout is made locally in your browser. Delete the downloaded file from shared computers after use.",
      },
    ],
    relatedSlugs: ["smart-id-card-scanner", "id-card-print", "pvc-auto-crop", "aadhaar-pan-mask-tool"],
  },
  "multi-id-a4-sheet": {
    badgeLabel: "ID Cards",
    h1: "Multiple ID Cards on One A4 Sheet — Print 2 to 4 Cards Together",
    subtitle: "Upload up to 4 ID card images and arrange them in a 2×2 grid at CR80 size on one A4 sheet to save paper on family card printing.",
    trustPills: ["Up to 4 Cards", "One A4 Sheet", "CR80-Size Grid"],
    workspaceTabs: ["Upload Up to 4 IDs", "2×2 A4 Grid", "Card Borders", "PNG + Print"],
    aboutTitle: "About Multiple ID Cards on One A4 Sheet",
    aboutSubtitle: "Poori family ke card, ek hi A4 sheet par — practical guidance for cyber cafe, CSC, print shop and student use.",
    aboutIntroHeading: "Poori family ke card, ek hi A4 sheet par",
    aboutIntroBody: "When a family comes together — father's Aadhaar, mother's Aadhaar, son's PAN — printing each card on a separate sheet wastes paper and time. This tool takes up to four ID images and places them in a 2×2 grid on one A4 portrait sheet, each card at 1011 × 638 pixels, which is CR80 size (85.6 × 54 mm) at 300 DPI. It suits cyber cafes, CSC centres and school offices that print several cards in one go. Upload images already cropped to the card, because each image is centre-cropped to the card ratio.",
    advantagesHeading: "Real Controls in Multiple ID Cards on One A4 Sheet",
    advantages: ["Select up to 4 ID card images in one go from the file picker", "Automatic 2×2 arrangement on an A4 portrait canvas (2480 × 3508 px)", "Each card placed at 1011 × 638 px — standard CR80 card size at 300 DPI", "A thin dark border is drawn around every card to guide cutting", "Live sheet preview before you spend paper", "Download A4 PNG or print the sheet directly"],
    tableHeading: "How Many Cards, Which Job?",
    tableHeaders: ["Cards Uploaded", "Sheet Layout", "Typical Use"],
    tableRows: [
      {
        col1: "2 cards",
        col2: "Top row of the grid",
        col3: "Husband-wife Aadhaar pair or front-back of one card",
      },
      {
        col1: "3 cards",
        col2: "Two on top, one below",
        col3: "Small family set in one print",
      },
      {
        col1: "4 cards",
        col2: "Full 2×2 grid",
        col3: "Maximum paper saving for family or batch work",
      },
      {
        col1: "More than 4",
        col2: "Only the first 4 selected are taken",
        col3: "Run the tool again for the next batch",
      },
    ],
    tipText: "Counter tip: select the images in the order you want them on the sheet — first two files go on the top row, next two below. There is no drag-to-reorder, so order at selection time saves confusion while cutting.",
    aboutSections: [
      {
        heading: "Practical Use Cases — Multiple ID Cards on One A4 Sheet",
        subBlocks: [
          {
            subHeading: "Family card printing",
            paragraphs: ["The clearest use is a family set: four Aadhaar or Ayushman cards on one sheet, one print command, one cutting round. Paper cost per card drops and the queue at the counter moves faster."],
          },
          {
            subHeading: "Front-back pairs and office batches",
            paragraphs: ["You can also place front and back of two cards (four images) on one sheet, or batch-print staff and student ID images of CR80 shape. Because every slot is the same size, mixed Aadhaar, PAN and Voter images line up neatly."],
          },
        ],
      },
      {
        heading: "Recommended Settings + Common Problems & Solutions — Multiple ID Cards on One A4 Sheet",
        subBlocks: [
          {
            subHeading: "Recommended settings",
            paragraphs: ["Crop each card image close to its edges before uploading, keep all images in landscape card shape, and print the downloaded PNG or the page at Actual Size (100%) on A4. Fit to Page will shrink every card below pouch size."],
          },
          {
            subHeading: "Common problems & solutions",
            paragraphs: ["If a card looks stretched, its source image was portrait or included extra background; crop it to card shape and re-upload the set. If you selected five images and one is missing, remember only the first four are used. If borders look too light on your printer, cut just inside the border line so no dark edge remains on the laminated card."],
          },
        ],
        includeTableAfter: true,
      },
      {
        heading: "Privacy & Security — Multiple ID Cards on One A4 Sheet",
        subBlocks: [
          {
            subHeading: "Four IDs on one file — handle with care",
            paragraphs: ["All selected images are combined locally in your browser; nothing is uploaded by this tool. But the final A4 PNG contains up to four complete ID cards in one file, so do not leave it in the Downloads folder of a shared PC. Print it, hand it over, and delete the soft copy unless the customer asks to keep it."],
          },
        ],
      },
    ],
    focusTags: ["Multi ID A4 Sheet", "Family Aadhaar Print", "4 Cards One Page", "Paper Saving", "CR80 Grid", "CSC Tools"],
    howToTitle: "How to Use Multiple ID Cards on One A4 Sheet",
    howToSubtitle: "Use the Multiple ID Cards on One A4 Sheet workspace in the order below and check the live preview before downloading or printing.",
    steps: [
      {
        step: "Step 1",
        title: "Select up to 4 images",
        desc: "Click the upload box and choose 2 to 4 ID card images together, in sheet order.",
      },
      {
        step: "Step 2",
        title: "Check the preview",
        desc: "Confirm each card sits in its grid slot and no card looks stretched or cropped wrongly.",
      },
      {
        step: "Step 3",
        title: "Download or print",
        desc: "Use Download A4 PNG to save the sheet, or Print to send it to the printer.",
      },
      {
        step: "Step 4",
        title: "Print at actual size",
        desc: "In the printer dialog choose A4 and 100% scale so cards stay CR80 size.",
      },
      {
        step: "Step 5",
        title: "Cut and laminate",
        desc: "Cut along the card borders and laminate each card separately.",
      },
    ],
    howToProTip: "Pro tip: for a family of five or more, print the first four together and the remaining cards in a second run — still cheaper than one sheet per card.",
    specs: [
      {
        label: "Input",
        value: "Up to 4 ID images at once",
        badge: "Batch",
      },
      {
        label: "Sheet",
        value: "A4 portrait, 2480 × 3508 px",
        badge: "300 DPI",
      },
      {
        label: "Card slot",
        value: "1011 × 638 px (85.6 × 54 mm)",
        badge: "CR80",
      },
      {
        label: "Layout",
        value: "2×2 grid with card borders",
        badge: "Fixed Grid",
      },
      {
        label: "Output",
        value: "A4 PNG download or print",
        badge: "Print Ready",
      },
      {
        label: "Processing",
        value: "Local browser canvas",
        badge: "No Upload",
      },
    ],
    faqs: [
      {
        q: "Ek A4 par kitne Aadhaar card aa sakte hain?",
        a: "Up to four card images fit on one sheet in a 2×2 grid, each at standard CR80 card size.",
      },
      {
        q: "Can I mix Aadhaar, PAN and Voter ID together?",
        a: "Yes. Every slot is the same CR80 size, so different card types can share one sheet.",
      },
      {
        q: "Front-back dono ek sheet par ho jayega?",
        a: "Yes — upload front and back as separate images. Two cards' front-back sets fill the four slots.",
      },
      {
        q: "What if I select more than 4 images?",
        a: "Only the first four selected images are placed on the sheet. Run the tool again for the remaining cards.",
      },
      {
        q: "Card stretched kyun dikh raha hai?",
        a: "Each image is centre-cropped to the card ratio, so extra background at the edges is trimmed. Crop the source photo tightly to the card edges in landscape shape before uploading for the best fit.",
      },
      {
        q: "Are the card images uploaded online?",
        a: "No, the sheet is created in your browser. Still, delete the downloaded A4 PNG from shared computers because it contains complete ID cards.",
      },
    ],
    relatedSlugs: ["aadhaar-card-cutter", "smart-id-card-scanner", "id-card-print", "pvc-auto-crop"],
  },
  "two-sided-scan-joiner": {
    badgeLabel: "Documents",
    h1: "Two-Sided Scan Joiner — Front & Back on One Page",
    subtitle: "Combine separate front and back scans into one clean sheet: upload both sides, choose A4 landscape or 4×6, and download or print together.",
    trustPills: ["Front + Back One Page", "A4 or 4×6", "Cut Guides Optional"],
    workspaceTabs: ["Front Scan Upload", "Back Scan Upload", "A4 Landscape Sheet", "Download PNG"],
    aboutTitle: "About Two-Sided Scan Joiner",
    aboutSubtitle: "Alag-alag scan, ek saaf page par jodkar — practical guidance for cyber cafe, CSC, print shop and student use.",
    aboutIntroHeading: "Alag-alag scan, ek saaf page par jodkar",
    aboutIntroBody: "Many forms and offices ask for front and back of a document on a single page, but customers bring two separate scans or phone photos. This joiner places the front scan and back scan side by side on one sheet — A4 landscape for office submission or 4×6 for a compact copy. It is made for ID-size documents such as Aadhaar, PAN, Voter ID, Driving Licence and similar cards, where each side is placed in a CR80-size slot. For full-page documents, first check that shrinking to card size keeps the text readable.",
    advantagesHeading: "Real Controls in Two-Sided Scan Joiner",
    advantages: ["Dedicated Front Side and Back Side upload boxes with replace and clear for each", "JPG, PNG and WEBP scans up to 15 MB per side", "A4 Landscape sheet with each side at 1011 × 638 px (CR80 at 300 DPI)", "4×6 Photo sheet option for a smaller glossy copy", "Optional dashed cut guides with FRONT and BACK labels", "Live preview, Download PNG and Print Sheet"],
    tableHeading: "Which Sheet for Which Submission?",
    tableHeaders: ["Sheet", "Result", "Recommendation"],
    tableRows: [
      {
        col1: "A4 Landscape",
        col2: "Both sides large and clearly readable",
        col3: "Office, bank and form submission copies",
      },
      {
        col1: "4×6 Photo",
        col2: "Compact glossy pair",
        col3: "Wallet copy or photo-paper print",
      },
      {
        col1: "Cut guides ON",
        col2: "Dashed border around each side",
        col3: "When the joined sheet will be cut later",
      },
      {
        col1: "Cut guides OFF",
        col2: "Plain joined page",
        col3: "When submitting the sheet as it is",
      },
    ],
    tipText: "Counter tip: if the office only needs a photocopy-style joined page, keep cut guides OFF so the sheet looks like a clean document. Turn them ON only when cutting or lamination is planned.",
    aboutSections: [
      {
        heading: "Practical Use Cases — Two-Sided Scan Joiner",
        subBlocks: [
          {
            subHeading: "Form and office submission",
            paragraphs: ["Banks, schools and government counters often want both sides on one page instead of two loose sheets. Joining front and back here gives one tidy A4 page that is easy to file, photocopy or attach after scanning."],
          },
          {
            subHeading: "Cyber cafe and CSC daily work",
            paragraphs: ["Customers frequently WhatsApp two separate photos — 'bhaiya, dono side ek page par kar do.' This workspace does exactly that in seconds, and the same sheet can be printed immediately or downloaded as a PNG to send back."],
          },
        ],
      },
      {
        heading: "Recommended Settings + Common Problems & Solutions — Two-Sided Scan Joiner",
        subBlocks: [
          {
            subHeading: "Recommended settings",
            paragraphs: ["Upload the sharper scan as front, choose A4 Landscape for submissions, and print at Actual Size (100%). Keep both source images cropped to the document edges so no table or extra margin enters the joined page."],
          },
          {
            subHeading: "Common problems & solutions",
            paragraphs: ["If one side looks stretched, that scan was not in card shape — crop it and re-upload; the tool centre-crops to the slot ratio and does not auto-straighten. If text is unreadable, the original scan was too small or blurred; rescan at higher quality rather than enlarging. Remember this joiner is sized for card-shaped documents; a full A4 certificate squeezed into a card slot will become too small to read."],
          },
        ],
        includeTableAfter: true,
      },
      {
        heading: "Privacy & Security — Two-Sided Scan Joiner",
        subBlocks: [
          {
            subHeading: "Joined IDs need careful handling",
            paragraphs: ["Both scans are combined in your browser and are not uploaded by this tool. The joined PNG, however, shows the complete document in one file — share it only with the customer or the office they named, and remove it from shared counter PCs after printing."],
          },
        ],
      },
    ],
    focusTags: ["Two Sided Scan Joiner", "Front Back One Page", "ID Scan Combine", "A4 Landscape", "Document Joiner", "Cyber Cafe"],
    howToTitle: "How to Use Two-Sided Scan Joiner",
    howToSubtitle: "Use the Two-Sided Scan Joiner workspace in the order below and check the live preview before downloading or printing.",
    steps: [
      {
        step: "Step 1",
        title: "Upload the front scan",
        desc: "Add the front-side image (JPG, PNG or WEBP, up to 15 MB) in the Front Side box.",
      },
      {
        step: "Step 2",
        title: "Upload the back scan",
        desc: "Add the back-side image in the Back Side box.",
      },
      {
        step: "Step 3",
        title: "Choose the sheet",
        desc: "Pick A4 Landscape for submission copies or 4×6 Photo for a compact print.",
      },
      {
        step: "Step 4",
        title: "Set cut guides",
        desc: "Turn dashed guides on for cutting work, or off for a clean submission page.",
      },
      {
        step: "Step 5",
        title: "Download or print",
        desc: "Download the PNG or print the joined sheet at 100% scale.",
      },
    ],
    howToProTip: "Pro tip: name the downloaded file with the customer's name before sending it on WhatsApp — joined front-back files all look similar in a busy chat list.",
    specs: [
      {
        label: "Input formats",
        value: "JPG, PNG, WEBP up to 15 MB per side",
        badge: "2 Scans",
      },
      {
        label: "Slot size on A4",
        value: "1011 × 638 px per side",
        badge: "CR80",
      },
      {
        label: "Sheets",
        value: "A4 Landscape, 4×6 Photo",
        badge: "2 Options",
      },
      {
        label: "Guides",
        value: "Dashed cut guides with labels",
        badge: "Optional",
      },
      {
        label: "Output",
        value: "PNG download or direct print",
        badge: "One Page",
      },
      {
        label: "Processing",
        value: "Browser canvas only",
        badge: "No Upload",
      },
    ],
    faqs: [
      {
        q: "Front aur back ek page par kaise aayenge?",
        a: "Upload the front scan in one box and the back scan in the other; both appear side by side on one A4 landscape or 4×6 sheet.",
      },
      {
        q: "Can I join a full A4 document's two sides?",
        a: "This tool is sized for card-shaped documents. A full-page document will shrink into a card-size slot and text may become unreadable, so it is not recommended for certificates or mark sheets.",
      },
      {
        q: "Sirf ek side hai, chalega?",
        a: "Yes, you can upload only one side, though the tool is most useful when both sides are joined.",
      },
      {
        q: "Scan tedha hai, seedha hoga kya?",
        a: "No, the tool does not straighten tilted scans. Crop and straighten the image first, then join the sides here.",
      },
      {
        q: "Download hoga ya sirf print?",
        a: "Both — download the joined sheet as PNG or print it directly from the page.",
      },
      {
        q: "Kya mere documents server par upload hote hain?",
        a: "No. Joining happens locally in your browser. Delete the joined file from shared computers after the job.",
      },
    ],
    relatedSlugs: ["aadhaar-card-cutter", "smart-id-card-scanner", "multi-id-a4-sheet", "document-scanner-pdf"],
  },
  "document-whiten-enhancer": {
    badgeLabel: "Documents",
    h1: "Document Whiten Enhancer Online — Clean Grey Scans for Xerox Print",
    subtitle: "Turn grey, shadowed mobile scans into cleaner white-background pages with one whiten threshold slider, then download a JPG for print or upload.",
    trustPills: ["Whiten Threshold Slider", "Live Preview", "JPG Download"],
    workspaceTabs: ["Grey Background Cleanup", "Threshold 100–240", "Original Size Kept", "KB Size Shown"],
    aboutTitle: "About Document Whiten Enhancer Online",
    aboutSubtitle: "Grey scan ko safed page jaisa saaf karo — practical guidance for cyber cafe, CSC, print shop and student use.",
    aboutIntroHeading: "Grey scan ko safed page jaisa saaf karo",
    aboutIntroBody: "A customer photographs a certificate or form on a table and the page comes out grey, yellowish or shadowed. Printing it as-is wastes toner and looks unprofessional. This enhancer pushes light pixels to pure white using a Whiten Threshold slider, while darker text is darkened slightly, so the page looks closer to a clean scan. It is a contrast-and-whitening adjustment, not magic restoration — very dark shadows, folds and blurred text will still show. Cyber cafes, CSC operators and students preparing form documents will find it fastest for one-page cleanup.",
    advantagesHeading: "Real Controls in Document Whiten Enhancer Online",
    advantages: ["Whiten Threshold slider from 100 to 240 (starts at 175) with instant live preview", "Pixels lighter than the threshold become white; darker pixels are darkened for stronger text", "Original image dimensions are kept — no resizing surprises", "Accepts JPG, PNG and WEBP up to 15 MB, with Change and Reset options", "Output size in KB is shown before download", "Downloads as a JPG at high quality, ready for Xerox print or portal upload"],
    tableHeading: "Threshold Setting Guide",
    tableHeaders: ["Threshold", "Effect", "Use When"],
    tableRows: [
      {
        col1: "100–140",
        col2: "Only the lightest grey becomes white; gentle change",
        col3: "Page is already fairly clean, light stamps must stay visible",
      },
      {
        col1: "150–190",
        col2: "Balanced whitening for most mobile scans",
        col3: "Default counter choice; start near 175",
      },
      {
        col1: "200–240",
        col2: "Aggressive whitening; faint lines may disappear",
        col3: "Dark grey background, bold printed text only",
      },
      {
        col1: "Too high",
        col2: "Light pencil writing, pale stamps or signatures fade",
        col3: "Reduce threshold and check preview again",
      },
    ],
    tipText: "Counter tip: after whitening, zoom your eyes on the stamp, signature and photo areas in the preview. If a light blue stamp is disappearing, lower the threshold — a slightly grey page is better than a missing stamp.",
    aboutSections: [
      {
        heading: "Practical Use Cases — Document Whiten Enhancer Online",
        subBlocks: [
          {
            subHeading: "Xerox and print preparation",
            paragraphs: ["Grey backgrounds make photocopies look dirty and consume more toner. Whitening first gives a cleaner print of certificates, mark sheets, forms and letters brought as phone photos."],
          },
          {
            subHeading: "Form bharna and document upload",
            paragraphs: ["Students often need a readable document image for online forms. A whitened JPG with dark text uploads and verifies more easily than a shadowed photo, as long as all stamps and signatures remain visible."],
          },
        ],
      },
      {
        heading: "Recommended Settings + Common Problems & Solutions — Document Whiten Enhancer Online",
        subBlocks: [
          {
            subHeading: "Recommended settings",
            paragraphs: ["Start at the default 175 and move in small steps. Raise the threshold only until the background looks white; stop before light lines start breaking. Keep the original file safe and download the whitened copy separately so you can redo it if needed."],
          },
          {
            subHeading: "Common problems & solutions",
            paragraphs: ["If text becomes thin or broken, the threshold is too high — bring it down. If a dark shadow band remains, whitening alone cannot remove a strong shadow; retake the photo in even light. Yellowed old paper may need a higher threshold, but check that printed lines and seals survive. This tool does not straighten, crop or de-skew the page, so frame the photo properly while clicking."],
          },
        ],
        includeTableAfter: true,
      },
      {
        heading: "Privacy & Security — Document Whiten Enhancer Online",
        subBlocks: [
          {
            subHeading: "Documents stay on your device",
            paragraphs: ["Whitening runs on a canvas in your browser; the document image is not uploaded by this tool. Certificates and ID documents are still sensitive — after printing or uploading, remove the downloaded JPG from shared counter computers and close the tab."],
          },
        ],
      },
    ],
    focusTags: ["Document Whiten", "Grey Scan Clean", "Xerox Print Ready", "White Background", "Scan Enhancer", "Form Documents"],
    howToTitle: "How to Use Document Whiten Enhancer Online",
    howToSubtitle: "Use the Document Whiten Enhancer Online workspace in the order below and check the live preview before downloading or printing.",
    steps: [
      {
        step: "Step 1",
        title: "Upload the scan",
        desc: "Select the document photo or scan (JPG, PNG or WEBP, up to 15 MB).",
      },
      {
        step: "Step 2",
        title: "Move the threshold slider",
        desc: "Adjust Whiten Threshold between 100 and 240 while watching the live preview.",
      },
      {
        step: "Step 3",
        title: "Check stamps and signatures",
        desc: "Confirm light stamps, signatures and photos are still clearly visible.",
      },
      {
        step: "Step 4",
        title: "Note the output KB",
        desc: "Check the file size shown with the preview if a portal has a KB limit.",
      },
      {
        step: "Step 5",
        title: "Download the JPG",
        desc: "Download the whitened result for printing or upload.",
      },
    ],
    howToProTip: "Pro tip: for a full set of documents, whiten one page, note the threshold that worked, and use the same value for the remaining pages shot in the same light.",
    specs: [
      {
        label: "Input formats",
        value: "JPG, PNG, WEBP up to 15 MB",
        badge: "3 Formats",
      },
      {
        label: "Control",
        value: "Whiten Threshold 100–240",
        badge: "Slider",
      },
      {
        label: "Dimensions",
        value: "Original size preserved",
        badge: "No Resize",
      },
      {
        label: "Output",
        value: "JPG download with KB shown",
        badge: "Print Ready",
      },
      {
        label: "Effect",
        value: "Light pixels to white, text darkened",
        badge: "Whitening",
      },
      {
        label: "Processing",
        value: "Local browser canvas",
        badge: "No Upload",
      },
    ],
    faqs: [
      {
        q: "Grey background safed ho jayega kya?",
        a: "Mostly yes. Light grey and yellowish backgrounds turn white when you raise the threshold. Very dark shadows may remain, because this is a whitening adjustment, not full photo restoration.",
      },
      {
        q: "Stamp ya signature gayab ho raha hai, kya karu?",
        a: "Lower the threshold. Light stamps and pencil writing are close to the background colour, so aggressive whitening removes them too.",
      },
      {
        q: "Kya ye page ko seedha (straight) bhi karega?",
        a: "No. It only whitens and darkens. Take the photo straight, or crop and rotate it with another tool first.",
      },
      {
        q: "Output kis format mein milega?",
        a: "A JPG file at the same dimensions as your uploaded image, with its KB size shown before download.",
      },
      {
        q: "Print mein toner bachega?",
        a: "A white background generally prints cleaner and uses less toner than a full grey background, especially on laser printers.",
      },
      {
        q: "Document upload hota hai kya server par?",
        a: "No, processing happens in your browser. Still delete downloaded copies from shared PCs after use.",
      },
    ],
    relatedSlugs: ["signature-cleaner", "image-grayscale-converter", "document-scanner-pdf", "jpg-to-pdf"],
  },
  "photo-name-date-stamp": {
    badgeLabel: "Photo",
    h1: "Photo Name & Date Stamp Online — Name Strip Below Passport Photo",
    subtitle: "Add a name and date strip below passport-size photos and print copies on 4×6 or A4 sheets for exam and application forms.",
    trustPills: ["Name + Date Strip", "4×6 and A4 Sheets", "Cut Borders Optional"],
    workspaceTabs: ["Name & Date Field", "Copies Slider", "Webcam Capture", "300 DPI PNG"],
    aboutTitle: "About Photo Name & Date Stamp Online",
    aboutSubtitle: "Photo ke neeche naam aur date, form ke hisaab se — practical guidance for cyber cafe, CSC, print shop and student use.",
    aboutIntroHeading: "Photo ke neeche naam aur date, form ke hisaab se",
    aboutIntroBody: "Some exam and application instructions ask for the candidate's name and the date of photograph printed below the photo. Writing it by hand looks untidy and can smudge. This tool adds a clean white strip with your typed name-and-date text under every photo copy on the sheet, then lets you print on 4×6 glossy paper or A4. It is built for cyber cafe photo wala kaam: one portrait, many copies, same stamp on each. Always check your exam notification first — some forms want the strip, others want a plain photo without any text.",
    advantagesHeading: "Real Controls in Photo Name & Date Stamp Online",
    advantages: ["Single Name & Date Stamp text field — type name and date together, e.g. RAHUL KUMAR 15/12/2026", "The strip is added inside each photo's height, so the overall photo size stays the same", "Paper choice: 4×6 sheet or A4 sheet, with a Photos on Sheet copies slider", "Show Cut Borders checkbox for easy trimming of white-background photos", "Upload a JPG, PNG or WEBP portrait up to 15 MB, or capture one with the webcam", "Download PNG (300 DPI) or Print Sheet directly; the portrait is centre-cropped to photo shape"],
    tableHeading: "Sheet and Copies Guide",
    tableHeaders: ["Sheet", "Copies That Fit", "Recommendation"],
    tableRows: [
      {
        col1: "4×6 glossy",
        col2: "Up to 8 photos in the current layout",
        col3: "Normal counter demand; glossy finish for forms",
      },
      {
        col1: "A4 sheet",
        col2: "Up to 30 photos in the current layout",
        col3: "Bulk copies for multiple forms or office use",
      },
      {
        col1: "With name-date strip",
        col2: "Strip takes a small part of photo height",
        col3: "Use only when the notification asks for name/date",
      },
      {
        col1: "Without strip",
        col2: "Leave the field empty",
        col3: "Plain passport copies for general use",
      },
    ],
    tipText: "Counter tip: read the name spelling and date aloud with the customer before printing. A wrong spelling in the strip means the whole sheet is waste, and exam forms are strict about matching the application name.",
    aboutSections: [
      {
        heading: "Practical Use Cases — Photo Name & Date Stamp Online",
        subBlocks: [
          {
            subHeading: "Exam form photo sets",
            paragraphs: ["When a notification asks for name and date of photograph below the photo, this tool prints the same strip on every copy, so the student gets a full set for the form, admit card and spare copies in one print."],
          },
          {
            subHeading: "Application and office photos",
            paragraphs: ["Bank, school, coaching and job applications sometimes want identified photos so loose prints do not get mixed up. A name strip keeps each person's photos separate when many customers' sheets are cut at the same counter."],
          },
        ],
      },
      {
        heading: "Recommended Settings + Common Problems & Solutions — Photo Name & Date Stamp Online",
        subBlocks: [
          {
            subHeading: "Recommended settings",
            paragraphs: ["Type the name in capital letters exactly as in the application, followed by the date in the format your notification asks for. Keep cut borders ON, choose 4×6 for a normal set, and print at Actual Size (100%). Check your notification, commonly the strip is asked below the photo — but rules differ by exam, so the notification is final."],
          },
          {
            subHeading: "Common problems & solutions",
            paragraphs: ["If the text looks cut or too small, shorten the entry — very long names are squeezed to fit the strip width. If the face is cropped oddly, the portrait is centre-cropped automatically; upload a photo with the face near the centre and some space above the head. If copies stop increasing, the sheet is full: 4×6 fits up to 8 and A4 up to 30 in this layout."],
          },
        ],
        includeTableAfter: true,
      },
      {
        heading: "Privacy & Security — Photo Name & Date Stamp Online",
        subBlocks: [
          {
            subHeading: "Portrait stays local",
            paragraphs: ["The photo and typed name are rendered in your browser and are not uploaded by this tool. The downloaded sheet contains the customer's face and name together, so hand it over promptly and delete the file from shared counter computers."],
          },
        ],
      },
    ],
    focusTags: ["Name Date Photo", "Exam Photo Strip", "Passport Photo Print", "SSC Photo", "Photo Stamp", "4x6 Sheet"],
    howToTitle: "How to Use Photo Name & Date Stamp Online",
    howToSubtitle: "Use the Photo Name & Date Stamp Online workspace in the order below and check the live preview before downloading or printing.",
    steps: [
      {
        step: "Step 1",
        title: "Upload or capture the portrait",
        desc: "Select a JPG, PNG or WEBP photo up to 15 MB, or use the webcam capture.",
      },
      {
        step: "Step 2",
        title: "Type name and date",
        desc: "Enter the name and date together in the Name & Date Stamp field, exactly as required.",
      },
      {
        step: "Step 3",
        title: "Choose paper and copies",
        desc: "Pick 4×6 or A4 and set the number of photos with the copies slider.",
      },
      {
        step: "Step 4",
        title: "Check borders and preview",
        desc: "Keep cut borders on and verify spelling, date and face position in the preview.",
      },
      {
        step: "Step 5",
        title: "Download or print",
        desc: "Download the 300 DPI PNG or print the sheet at 100% scale, then cut the copies.",
      },
    ],
    howToProTip: "Pro tip: keep a small notebook of each exam's photo instruction at the counter. Checking 'strip chahiye ya nahi' before printing prevents most reprints.",
    specs: [
      {
        label: "Input",
        value: "JPG, PNG, WEBP up to 15 MB or webcam",
        badge: "Portrait",
      },
      {
        label: "Stamp",
        value: "One text strip below each photo",
        badge: "Name + Date",
      },
      {
        label: "Sheets",
        value: "4×6 (up to 8) and A4 (up to 30); exact 35×45 mm photos",
        badge: "Copies",
      },
      {
        label: "Borders",
        value: "Optional cut borders",
        badge: "Toggle",
      },
      {
        label: "Output",
        value: "300 DPI PNG or direct print",
        badge: "Print Ready",
      },
      {
        label: "Processing",
        value: "Browser only",
        badge: "No Upload",
      },
    ],
    faqs: [
      {
        q: "Naam aur date photo ke neeche kaise aayega?",
        a: "Type the name and date in the Name & Date Stamp field. A white strip with that text appears below every photo copy on the sheet.",
      },
      {
        q: "Kya har exam mein name-date strip chahiye?",
        a: "No. Check your exam notification — some ask for name and date below the photo, others want a plain photo. Follow the notification, not habit.",
      },
      {
        q: "Date kis format mein likhu?",
        a: "Use the format your notification specifies; commonly DD/MM/YYYY is used. Type it exactly as you want it printed.",
      },
      {
        q: "Ek sheet par kitni photo aayegi?",
        a: "Up to 8 copies fit on a 4×6 sheet and up to 30 on A4. Each photo is exact 35×45 mm at 300 DPI.",
      },
      {
        q: "Photo ka face cut ho raha hai, kyun?",
        a: "The portrait is centre-cropped to photo shape. Upload a photo with the face centred and a little space above the head.",
      },
      {
        q: "Kya photo server par upload hoti hai?",
        a: "No, the sheet is made in your browser. Delete the downloaded file from shared PCs after handing over the prints.",
      },
    ],
    relatedSlugs: ["passport-photo-maker", "exam-form-preset-converter", "photo-crop-and-resize", "signature-cleaner"],
  },
  "signature-cleaner": {
    badgeLabel: "Photo",
    h1: "Signature Cleaner Online — White Background Signature for Forms",
    subtitle: "Remove the grey paper background from a signature scan with a whiten threshold slider and download a crisp JPG for exam and PAN forms.",
    trustPills: ["Whiten Threshold Slider", "Live Preview", "JPG Download"],
    workspaceTabs: ["Grey Paper Removal", "Threshold 100–240", "Original Size Kept", "KB Shown"],
    aboutTitle: "About Signature Cleaner Online",
    aboutSubtitle: "Signature ka grey paper background saaf karo — practical guidance for cyber cafe, CSC, print shop and student use.",
    aboutIntroHeading: "Signature ka grey paper background saaf karo",
    aboutIntroBody: "A signature signed on white paper and photographed usually comes with a grey or yellow background, and portals reject or look bad with that dirty box around the ink. This cleaner turns light paper pixels pure white and darkens the ink strokes, using one Whiten Threshold slider. It is a whitening and contrast adjustment, not magic: a very light pen, pencil signature or heavy shadow may need a fresh scan. Cyber cafes use it daily for SSC, banking, PAN and college form signatures.",
    advantagesHeading: "Real Controls in Signature Cleaner Online",
    advantages: ["Whiten Threshold slider (100–240, default 175) with instant preview", "Paper pixels lighter than the threshold become white; ink pixels are darkened", "Keeps the original image dimensions — resize later if the portal asks exact pixels", "JPG, PNG and WEBP input up to 15 MB, with Change and Reset", "Output KB size displayed before download", "Downloads a clean JPG ready for form upload"],
    tableHeading: "Threshold Guide for Signatures",
    tableHeaders: ["Threshold", "Result", "Best For"],
    tableRows: [
      {
        col1: "120–150",
        col2: "Gentle cleaning, light strokes preserved",
        col3: "Blue pen or thin signature",
      },
      {
        col1: "160–190",
        col2: "Clean white paper, strong black/blue ink",
        col3: "Most counter scans; start near 175",
      },
      {
        col1: "200–240",
        col2: "Very white, but thin strokes may break",
        col3: "Bold black signature on dark grey paper",
      },
      {
        col1: "Too high",
        col2: "Signature becomes dotted or disappears",
        col3: "Lower the slider immediately",
      },
    ],
    tipText: "Counter tip: sign with a dark blue or black pen on plain white paper, inside a small box, and photograph in daylight. A good source scan cleans in seconds; a faint signature cannot be fully rescued by any slider.",
    aboutSections: [
      {
        heading: "Practical Use Cases — Signature Cleaner Online",
        subBlocks: [
          {
            subHeading: "Exam and job form signatures",
            paragraphs: ["Form bharna work constantly needs a clean signature image. Whitening the paper background makes the signature look scanned instead of photographed, which is what portals and offices expect."],
          },
          {
            subHeading: "PAN, bank and admission forms",
            paragraphs: ["The same cleaned JPG can be reused wherever the customer applies, as long as size limits are met. If a portal also demands exact pixels or KB, clean first, then resize or compress the cleaned file."],
          },
        ],
      },
      {
        heading: "Recommended Settings + Common Problems & Solutions — Signature Cleaner Online",
        subBlocks: [
          {
            subHeading: "Recommended settings",
            paragraphs: ["Start at 175. If grey paper still shows, raise slowly; if strokes start thinning, come back down. Check the full signature — especially thin starting and ending strokes — before downloading. Crop tightly around the signature before uploading so the ink fills the frame."],
          },
          {
            subHeading: "Common problems & solutions",
            paragraphs: ["Broken or dotted strokes mean the threshold is too high or the pen was too light; lower the slider or rescan with a darker pen. A remaining shadow band means uneven light during photography; retake near a window. Ruled notebook lines will not disappear cleanly — always sign on plain paper. This tool does not resize to portal pixels; use the image resizer or exam preset tool after cleaning if needed."],
          },
        ],
        includeTableAfter: true,
      },
      {
        heading: "Privacy & Security — Signature Cleaner Online",
        subBlocks: [
          {
            subHeading: "Signature is sensitive",
            paragraphs: ["A signature image can be misused, so treat the file carefully. Cleaning happens in your browser without uploading, but the downloaded JPG should go only to the customer. Delete it from shared counter computers and never keep a folder of customer signatures."],
          },
        ],
      },
    ],
    focusTags: ["Signature Cleaner", "White Background Signature", "Exam Signature", "PAN Signature", "Grey Background Remove", "Form Upload"],
    howToTitle: "How to Use Signature Cleaner Online",
    howToSubtitle: "Use the Signature Cleaner Online workspace in the order below and check the live preview before downloading or printing.",
    steps: [
      {
        step: "Step 1",
        title: "Upload the signature scan",
        desc: "Select the JPG, PNG or WEBP signature image up to 15 MB.",
      },
      {
        step: "Step 2",
        title: "Adjust the threshold",
        desc: "Move the Whiten Threshold slider until the paper looks white and ink stays solid.",
      },
      {
        step: "Step 3",
        title: "Inspect thin strokes",
        desc: "Check the start, end and thin parts of the signature in the preview.",
      },
      {
        step: "Step 4",
        title: "Check the KB size",
        desc: "Note the output size if your portal has a KB limit.",
      },
      {
        step: "Step 5",
        title: "Download the JPG",
        desc: "Save the cleaned signature and upload it to the form.",
      },
    ],
    howToProTip: "Pro tip: clean first, resize second. Whitening at full size keeps strokes smooth; resizing a dirty scan first makes the grey background harder to remove.",
    specs: [
      {
        label: "Input formats",
        value: "JPG, PNG, WEBP up to 15 MB",
        badge: "3 Formats",
      },
      {
        label: "Control",
        value: "Whiten Threshold 100–240",
        badge: "Slider",
      },
      {
        label: "Dimensions",
        value: "Original size preserved",
        badge: "No Resize",
      },
      {
        label: "Output",
        value: "JPG with KB shown",
        badge: "Form Ready",
      },
      {
        label: "Effect",
        value: "Paper to white, ink darkened",
        badge: "Whitening",
      },
      {
        label: "Processing",
        value: "Local browser canvas",
        badge: "No Upload",
      },
    ],
    faqs: [
      {
        q: "Signature ka background safed kaise hoga?",
        a: "Upload the scan and raise the Whiten Threshold until the grey paper turns white while the ink remains dark and complete.",
      },
      {
        q: "Blue pen wala signature chalega?",
        a: "Yes, blue ink usually cleans well. Keep the threshold moderate so thin blue strokes do not break.",
      },
      {
        q: "Signature halka hai, dark ho jayega?",
        a: "Ink pixels are darkened somewhat, but a very faint pencil or light-pen signature cannot be made fully bold. Rescan with a dark pen for best results.",
      },
      {
        q: "Kya ye size bhi chhota karega portal ke liye?",
        a: "No, dimensions stay the same. Use the exam preset converter or image resizer afterwards for exact pixels and KB.",
      },
      {
        q: "Notebook ki line gayab hogi?",
        a: "Ruled lines are dark like ink, so they will mostly remain. Always take the signature on plain white paper.",
      },
      {
        q: "Mera signature upload hota hai kya?",
        a: "No, cleaning happens in your browser. Still, delete the downloaded signature from shared computers after use.",
      },
    ],
    relatedSlugs: ["signature-maker", "exam-form-preset-converter", "image-resizer", "document-whiten-enhancer"],
  },
  "thumb-impression-resizer": {
    badgeLabel: "Photo",
    h1: "Thumb Impression Resizer Online — Exact Pixel Size for Exam Forms",
    subtitle: "Resize a left or right thumb impression scan to the exact width and height your form asks for, and download a JPG with its KB size shown.",
    trustPills: ["Exact Width × Height", "PAN & SSC Presets", "KB Size Shown"],
    workspaceTabs: ["Pixel Inputs", "Preset Buttons", "Live Preview", "JPG Download"],
    aboutTitle: "About Thumb Impression Resizer Online",
    aboutSubtitle: "Angootha ka nishan, form ke exact size mein — practical guidance for cyber cafe, CSC, print shop and student use.",
    aboutIntroHeading: "Angootha ka nishan, form ke exact size mein",
    aboutIntroBody: "Some applications ask for a thumb impression image instead of, or along with, a signature — and the portal accepts only a fixed pixel size. This resizer lets you type the exact width and height, or tap the PAN (213×213) or SSC (413×531) preset buttons, and downloads a JPG at that size. It uses the same precise resizer workspace as the image resizer, so the control is simple: set pixels, check preview and KB, download. Always confirm the size and which thumb (left or right) from your notification or form instructions.",
    advantagesHeading: "Real Controls in Thumb Impression Resizer Online",
    advantages: ["Width and Height pixel inputs (minimum 10 px) for any size the form demands", "One-tap preset buttons: PAN 213×213 and SSC 413×531", "Live preview showing final dimensions and output KB together", "JPG, PNG and WEBP thumb scans up to 15 MB, with Change and Reset", "Downloads a JPG at exactly the pixels you set", "Works for left thumb, right thumb or any fingerprint impression image"],
    tableHeading: "Size Setting Guide",
    tableHeaders: ["Setting", "Pixels", "Recommendation"],
    tableRows: [
      {
        col1: "PAN preset button",
        col2: "213 × 213 px",
        col3: "Only when your form actually asks this size",
      },
      {
        col1: "SSC preset button",
        col2: "413 × 531 px",
        col3: "Photo-size box; use if the notification says so",
      },
      {
        col1: "Custom width/height",
        col2: "Type any values, minimum 10 px",
        col3: "Match your notification exactly, width first",
      },
      {
        col1: "KB check",
        col2: "Shown with the preview",
        col3: "If KB is above the limit, compress after resizing",
      },
    ],
    tipText: "Counter tip: crop the thumb scan tightly before resizing. If half the image is blank paper, the actual impression becomes tiny inside the fixed pixel box and may look unclear to the verifying officer.",
    aboutSections: [
      {
        heading: "Practical Use Cases — Thumb Impression Resizer Online",
        subBlocks: [
          {
            subHeading: "Exam and government form impressions",
            paragraphs: ["Where a form asks for a thumb impression upload, exact pixels matter as much as clarity. Setting the size here first avoids the common 'invalid dimensions' rejection at the last step of form bharna."],
          },
          {
            subHeading: "Bank, pension and legal paperwork",
            paragraphs: ["Thumb impressions are also used in banking, pension and affidavit-related work. A correctly sized, clear JPG is easier to attach, print and file than a huge phone photo."],
          },
        ],
      },
      {
        heading: "Recommended Settings + Common Problems & Solutions — Thumb Impression Resizer Online",
        subBlocks: [
          {
            subHeading: "Recommended settings",
            paragraphs: ["Read the notification or form instruction, note width × height and the KB limit, then type those exact numbers. Check your notification, commonly thumb boxes are small square or photo-size boxes — but sizes differ, so never guess from another exam. Keep the impression dark and complete in the source scan."],
          },
          {
            subHeading: "Common problems & solutions",
            paragraphs: ["The image is centre-cropped to the box ratio, not stretched, so keep the whole impression near the centre — edges outside the ratio are trimmed. If KB is too high, compress the resized JPG afterwards. If ridges look merged or faint, rescan with proper ink pad pressure — resizing cannot create detail that was not captured."],
          },
        ],
        includeTableAfter: true,
      },
      {
        heading: "Privacy & Security — Thumb Impression Resizer Online",
        subBlocks: [
          {
            subHeading: "Biometric image, extra care",
            paragraphs: ["A thumb impression is biometric data. Resizing happens locally in your browser without upload, but the downloaded JPG must be handled strictly: give it to the customer, use it only for their form, and delete it from shared counter computers immediately after work."],
          },
        ],
      },
    ],
    focusTags: ["Thumb Impression Resize", "Angootha Nishan", "Exam Form Thumb", "Exact Pixels", "Fingerprint Image", "Form Upload"],
    howToTitle: "How to Use Thumb Impression Resizer Online",
    howToSubtitle: "Use the Thumb Impression Resizer Online workspace in the order below and check the live preview before downloading or printing.",
    steps: [
      {
        step: "Step 1",
        title: "Upload the thumb scan",
        desc: "Select the JPG, PNG or WEBP impression image up to 15 MB.",
      },
      {
        step: "Step 2",
        title: "Set exact pixels",
        desc: "Type the width and height from your notification, or tap PAN/SSC preset if it matches.",
      },
      {
        step: "Step 3",
        title: "Check preview and KB",
        desc: "Confirm the impression is clear and fully inside the frame, and note the output KB.",
      },
      {
        step: "Step 4",
        title: "Download the JPG",
        desc: "Save the resized impression for the form upload.",
      },
      {
        step: "Step 5",
        title: "Delete after use",
        desc: "Remove the file from shared computers once the form is submitted.",
      },
    ],
    howToProTip: "Pro tip: take the impression twice on paper and scan the clearer one. Ridge clarity at capture time decides acceptance more than any resize setting.",
    specs: [
      {
        label: "Input formats",
        value: "JPG, PNG, WEBP up to 15 MB",
        badge: "3 Formats",
      },
      {
        label: "Size control",
        value: "Custom width × height in pixels",
        badge: "Exact",
      },
      {
        label: "Presets",
        value: "PAN 213×213, SSC 413×531",
        badge: "1-Tap",
      },
      {
        label: "Output",
        value: "JPG with dimensions and KB shown",
        badge: "Form Ready",
      },
      {
        label: "Processing",
        value: "Browser canvas",
        badge: "No Upload",
      },
      {
        label: "Use",
        value: "Left/right thumb impression",
        badge: "Biometric",
      },
    ],
    faqs: [
      {
        q: "Left thumb hai ya right, kaise pata chalega?",
        a: "Check your notification or form instructions — it specifies which thumb is required. This tool only resizes the image you upload.",
      },
      {
        q: "Size kya rakhu, notification mein nahi mila?",
        a: "Do not guess. Check the official notification or the upload page message; commonly a small fixed pixel box is given. Enter exactly that width and height here.",
      },
      {
        q: "Impression ke kinare kat kyun rahe hain?",
        a: "The scan is centre-cropped to the box ratio instead of being stretched. Keep the full impression centred with a little margin so no ridge is trimmed.",
      },
      {
        q: "KB zyada aa raha hai, kya karu?",
        a: "Resize first, then use the image compressor to bring the JPG under the portal KB limit.",
      },
      {
        q: "Halka impression dark ho jayega?",
        a: "No, resizing does not darken ridges. Take a fresh impression with proper ink and pressure, then scan again.",
      },
      {
        q: "Kya thumb image server par jaati hai?",
        a: "No, resizing is done in your browser. Because it is biometric data, delete the downloaded file from shared PCs after submission.",
      },
    ],
    relatedSlugs: ["exam-form-preset-converter", "signature-cleaner", "image-resizer", "image-compressor"],
  },
  "exam-form-preset-converter": {
    badgeLabel: "Photo",
    h1: "Exam Form Photo & Signature Converter — SSC, PAN, UPSC, NEET Presets",
    subtitle: "Pick an exam preset and upload a photo or signature to get a JPG at the preset pixels and under its KB limit in one step.",
    trustPills: ["6 Exam Presets", "Pixels + KB Together", "JPG Download"],
    workspaceTabs: ["SSC Photo/Sign", "PAN Photo/Sign", "UPSC/IBPS", "NEET/JEE"],
    aboutTitle: "About Exam Form Photo & Signature Converter",
    aboutSubtitle: "Ek click mein photo form ke size aur KB mein — practical guidance for cyber cafe, CSC, print shop and student use.",
    aboutIntroHeading: "Ek click mein photo form ke size aur KB mein",
    aboutIntroBody: "Form bharna season means the same struggle at every counter: photo should be this many pixels, signature that many KB, and the portal rejects anything else. This converter bundles both checks — choose one of six presets (SSC photo, SSC signature, PAN photo, PAN signature, UPSC/IBPS photo, NEET/JEE photo), upload the image, and download a JPG already scaled to the preset pixels with quality adjusted to stay under the preset KB. Check your notification first: commonly these sizes are asked, but every recruitment can change its rules.",
    advantagesHeading: "Real Controls in Exam Form Photo & Signature Converter",
    advantages: ["Six preset buttons with pixels and KB shown in the label itself", "SSC Photo 413×531 under 45 KB and SSC Signature 472×236 under 18 KB", "PAN Photo 213×213 under 28 KB and PAN Signature 400×200 under 45 KB", "UPSC/IBPS Photo 350×350 under 50 KB and NEET/JEE Photo 200×230 under 45 KB", "Automatic JPEG quality search to fit under the KB limit while keeping the best quality possible", "Preview shows final pixels and KB; download file is named after the preset, e.g. ssc-photo.jpg"],
    tableHeading: "Preset List at a Glance",
    tableHeaders: ["Preset", "Pixels", "KB Limit in Tool"],
    tableRows: [
      {
        col1: "SSC Photo / Signature",
        col2: "413×531 / 472×236",
        col3: "45 KB / 18 KB",
      },
      {
        col1: "PAN Photo / Signature",
        col2: "213×213 / 400×200",
        col3: "28 KB / 45 KB",
      },
      {
        col1: "UPSC / IBPS Photo",
        col2: "350×350",
        col3: "50 KB",
      },
      {
        col1: "NEET / JEE Photo",
        col2: "200×230",
        col3: "45 KB",
      },
    ],
    tipText: "Counter tip: you can change the preset after uploading — the same image is reprocessed automatically, no re-upload needed. Just re-check the preview pixels and KB before downloading.",
    aboutSections: [
      {
        heading: "Practical Use Cases — Exam Form Photo & Signature Converter",
        subBlocks: [
          {
            subHeading: "SSC, banking and UPSC form rush",
            paragraphs: ["During application windows, one student after another needs the same photo and signature sizes. Preset buttons remove manual pixel typing and KB guessing, so each student's files are ready in under a minute."],
          },
          {
            subHeading: "PAN and NEET/JEE applications",
            paragraphs: ["PAN applications and entrance exams have their own small photo boxes. Having PAN and NEET/JEE presets in the same list means the operator does not switch tools between customers."],
          },
        ],
      },
      {
        heading: "Recommended Settings + Common Problems & Solutions — Exam Form Photo & Signature Converter",
        subBlocks: [
          {
            subHeading: "Recommended settings",
            paragraphs: ["Match the preset to the notification, upload a clear, tightly cropped photo or signature, and verify the preview line — pixels and KB — before downloading. Photos are centre-cropped to the preset ratio (keep the face centred); signatures are fitted whole on a white background so no stroke is cut. Neither is stretched."],
          },
          {
            subHeading: "Common problems & solutions",
            paragraphs: ["If part of the face is trimmed, the photo is centre-cropped to the preset ratio — use a photo with the face centred and some margin, or crop it closer to the preset ratio first. If quality looks low, the KB limit is tight for a detailed photo — use a plain background photo, which compresses better. If the portal still rejects, re-read the notification: your exam may use different pixels/KB than the preset, in which case use the image resizer and compressor with the exact values."],
          },
        ],
        includeTableAfter: true,
      },
      {
        heading: "Privacy & Security — Exam Form Photo & Signature Converter",
        subBlocks: [
          {
            subHeading: "Student photos stay local",
            paragraphs: ["Conversion runs in your browser; photos and signatures are not uploaded by this tool. Downloaded preset JPGs still contain personal images, so hand them to the student and clear them from shared counter computers after the form is submitted."],
          },
        ],
      },
    ],
    focusTags: ["Exam Photo Converter", "SSC Photo Size", "PAN Photo 213", "Signature KB", "NEET Photo", "Form Preset"],
    howToTitle: "How to Use Exam Form Photo & Signature Converter",
    howToSubtitle: "Use the Exam Form Photo & Signature Converter workspace in the order below and check the live preview before downloading or printing.",
    steps: [
      {
        step: "Step 1",
        title: "Choose the preset",
        desc: "Tap the preset that matches your notification — photo or signature, correct exam.",
      },
      {
        step: "Step 2",
        title: "Upload the image",
        desc: "Select the photo or signature image; conversion starts immediately.",
      },
      {
        step: "Step 3",
        title: "Verify pixels and KB",
        desc: "Check the green Ready line showing final dimensions and file size.",
      },
      {
        step: "Step 4",
        title: "Download the JPG",
        desc: "Save the preset-named JPG, for example ssc-photo.jpg.",
      },
      {
        step: "Step 5",
        title: "Upload to the portal",
        desc: "Use the downloaded file in the form; keep the original photo safe as backup.",
      },
    ],
    howToProTip: "Pro tip: prepare photo and signature for one student together and download both before calling the next customer — mixing files between students is the most common counter mistake.",
    specs: [
      {
        label: "Presets",
        value: "6 photo/signature presets",
        badge: "1-Tap",
      },
      {
        label: "Output pixels",
        value: "Fixed per preset, shown in label",
        badge: "Exact",
      },
      {
        label: "KB control",
        value: "Auto JPEG quality under preset limit",
        badge: "Automatic",
      },
      {
        label: "Background",
        value: "White fill behind image",
        badge: "Clean",
      },
      {
        label: "Output",
        value: "JPG named after preset",
        badge: "Form Ready",
      },
      {
        label: "Processing",
        value: "Browser only",
        badge: "No Upload",
      },
    ],
    faqs: [
      {
        q: "Preset select karke photo upload karu ya pehle upload?",
        a: "Either order works. Changing the preset after uploading reprocesses the same image automatically — no fresh upload needed.",
      },
      {
        q: "Meri exam ka size preset se alag hai, kya karu?",
        a: "Check your notification and use the exact values in the image resizer and compressor instead. Presets cover commonly asked sizes, but the notification is final.",
      },
      {
        q: "Photo ke side kat kyun rahe hain?",
        a: "Photos are centre-cropped to the preset ratio instead of stretched, so edges outside that ratio are trimmed. Keep the face centred with margin (for example a square-ish photo for PAN). Signatures are fitted whole and never cropped.",
      },
      {
        q: "KB limit ke andar quality kharab hogi?",
        a: "The tool searches for the highest JPEG quality that still fits the KB limit. Plain-background photos stay clearer at small KB.",
      },
      {
        q: "Signature ke liye kaun sa preset hai?",
        a: "SSC Signature (472×236, 18 KB) and PAN Signature (400×200, 45 KB) are included. Match with your form's requirement.",
      },
      {
        q: "Kya student ki photo upload hoti hai server par?",
        a: "No, conversion happens in your browser. Delete downloaded files from shared PCs after submission.",
      },
    ],
    relatedSlugs: ["image-resizer", "signature-cleaner", "photo-name-date-stamp", "image-compressor"],
  },
  "image-resizer": {
    badgeLabel: "Photo",
    h1: "Image Resizer Online — Exact Pixel Width & Height",
    subtitle: "Resize any JPG, PNG or WEBP image to exact pixel width and height with PAN and SSC preset buttons, live preview and KB display.",
    trustPills: ["Exact Pixels", "PAN & SSC Presets", "KB Shown"],
    workspaceTabs: ["Width Input", "Height Input", "Live Preview", "JPG Download"],
    aboutTitle: "About Image Resizer Online",
    aboutSubtitle: "Photo ko exact pixel size mein badlo — practical guidance for cyber cafe, CSC, print shop and student use.",
    aboutIntroHeading: "Photo ko exact pixel size mein badlo",
    aboutIntroBody: "Portals, forms and websites rarely accept a photo 'as it is' — they demand an exact width and height in pixels. This resizer gives you two number boxes, Width (px) and Height (px), plus one-tap PAN (213×213) and SSC (413×531) presets for the most common counter jobs. The preview updates instantly and shows the output KB, so you know both dimensions and file size before downloading the JPG. Students, cyber cafe operators and shop owners resizing product or profile photos all use the same simple flow.",
    advantagesHeading: "Real Controls in Image Resizer Online",
    advantages: ["Custom Width and Height pixel inputs for any target size", "Preset buttons for PAN 213×213 and SSC 413×531", "Live preview with final dimensions and KB shown together", "JPG, PNG and WEBP input up to 15 MB with Change and Reset", "Download JPG at exactly the pixels you set", "Reprocesses automatically when you change width or height"],
    tableHeading: "Common Target Sizes",
    tableHeaders: ["Use", "Pixels to Try", "Note"],
    tableRows: [
      {
        col1: "PAN photo preset",
        col2: "213 × 213",
        col3: "Square crop your photo first for best result",
      },
      {
        col1: "SSC photo preset",
        col2: "413 × 531",
        col3: "Portrait shape; keep face centred",
      },
      {
        col1: "Custom portal size",
        col2: "Type width and height from the notice",
        col3: "Width first, height second — do not swap",
      },
      {
        col1: "Smaller web/profile image",
        col2: "Reduce both values in same ratio",
        col3: "Keeps the photo from looking stretched",
      },
    ],
    tipText: "Counter tip: the image is centre-cropped to your target ratio, not stretched — keep the face or subject centred, because edges outside the ratio are trimmed.",
    aboutSections: [
      {
        heading: "Practical Use Cases — Image Resizer Online",
        subBlocks: [
          {
            subHeading: "Exam and government portals",
            paragraphs: ["Exact pixel demands are the number one reason photo uploads fail. Typing the notified width and height here, then checking KB in the preview, clears both checks before the student reaches the final submit page."],
          },
          {
            subHeading: "Shop, profile and website photos",
            paragraphs: ["Product photos, profile pictures and website banners often need fixed dimensions. Resizing a copy here keeps the original safe while the resized JPG goes to the website or marketplace listing."],
          },
        ],
      },
      {
        heading: "Recommended Settings + Common Problems & Solutions — Image Resizer Online",
        subBlocks: [
          {
            subHeading: "Recommended settings",
            paragraphs: ["Enter width and height exactly as written in the notification or website requirement. To keep the whole image with nothing trimmed, reduce both numbers in the same proportion as the original (for example half width and half height). Download and keep the original file untouched."],
          },
          {
            subHeading: "Common problems & solutions",
            paragraphs: ["Trimmed edges mean ratio mismatch — the tool centre-crops to the target ratio, so centre the subject or match the ratio first. Blurry output means you enlarged a small image too much; resizing cannot add detail, so start from the biggest original available. If KB is still above a portal limit after resizing, run the JPG through the image compressor. Very large values make huge files; double-check you typed pixels, not millimetres."],
          },
        ],
        includeTableAfter: true,
      },
      {
        heading: "Privacy & Security — Image Resizer Online",
        subBlocks: [
          {
            subHeading: "Local resizing, no upload",
            paragraphs: ["The image is resized on a canvas in your browser and is not uploaded by this tool. Personal photos and ID images should still be removed from shared computers after download."],
          },
        ],
      },
    ],
    focusTags: ["Image Resizer", "Exact Pixels", "Photo Resize", "PAN 213x213", "SSC Photo Size", "JPG Resize"],
    howToTitle: "How to Use Image Resizer Online",
    howToSubtitle: "Use the Image Resizer Online workspace in the order below and check the live preview before downloading or printing.",
    steps: [
      {
        step: "Step 1",
        title: "Upload the image",
        desc: "Select a JPG, PNG or WEBP image up to 15 MB.",
      },
      {
        step: "Step 2",
        title: "Set width and height",
        desc: "Type exact pixels, or tap the PAN or SSC preset button.",
      },
      {
        step: "Step 3",
        title: "Check preview and KB",
        desc: "Confirm nothing important is trimmed at the edges and note the output KB.",
      },
      {
        step: "Step 4",
        title: "Download the JPG",
        desc: "Save the resized image at your exact dimensions.",
      },
    ],
    howToProTip: "Pro tip: write the required size on the customer's form printout before starting. Reading pixels from memory is how width and height get swapped.",
    specs: [
      {
        label: "Input formats",
        value: "JPG, PNG, WEBP up to 15 MB",
        badge: "3 Formats",
      },
      {
        label: "Controls",
        value: "Width and Height in pixels",
        badge: "Exact",
      },
      {
        label: "Presets",
        value: "PAN 213×213, SSC 413×531",
        badge: "1-Tap",
      },
      {
        label: "Output",
        value: "JPG with KB shown",
        badge: "Download",
      },
      {
        label: "Behaviour",
        value: "Centre-crops to exact box ratio; never stretched",
        badge: "Predictable",
      },
      {
        label: "Processing",
        value: "Browser canvas",
        badge: "No Upload",
      },
    ],
    faqs: [
      {
        q: "Photo ka size exact pixel mein kaise karu?",
        a: "Upload the photo, type the required width and height, check the preview, and download the JPG.",
      },
      {
        q: "Percentage mein resize hoga kya?",
        a: "There is no percentage slider. Calculate the target pixels (for example half of the original width and height) and type those numbers.",
      },
      {
        q: "Face ke side kat kyun rahe hain?",
        a: "The tool centre-crops to the target ratio instead of stretching. Keep the face centred, or set width and height in the same proportion as the photo.",
      },
      {
        q: "KB bhi kam hoga resize se?",
        a: "Usually yes, smaller pixels mean smaller KB, and the exact KB is shown. If still above the limit, use the image compressor next.",
      },
      {
        q: "PNG upload karne par output kya milega?",
        a: "Output is always a JPG from this workspace, whatever you upload.",
      },
      {
        q: "Kya photo server par upload hoti hai?",
        a: "No, resizing happens locally in your browser.",
      },
    ],
    relatedSlugs: ["exam-form-preset-converter", "image-compressor", "photo-crop-and-resize", "image-format-converter"],
  },
  "webp-to-jpg": {
    badgeLabel: "Photo",
    h1: "WebP to JPG Converter Online — Make Web Images Form-Ready",
    subtitle: "Convert a WebP image downloaded from a website into a universal JPG that forms, printers and older software accept, with quality control.",
    trustPills: ["WebP In, JPG Out", "Quality Slider", "Original Size Kept"],
    workspaceTabs: ["Target Format Menu", "Quality 10–100%", "Live Preview", "Convert & Download"],
    aboutTitle: "About WebP to JPG Converter Online",
    aboutSubtitle: "Website wali WebP photo ko JPG banao — practical guidance for cyber cafe, CSC, print shop and student use.",
    aboutIntroHeading: "Website wali WebP photo ko JPG banao",
    aboutIntroBody: "Photos saved from websites and Google often come as WebP files, and then the exam portal, print software or customer's phone refuses them. This converter opens the WebP in your browser and re-saves it as a JPG at the same dimensions. A quality slider (10–100%, starting at 92%) lets you balance clarity and KB. The target format menu also offers PNG and WebP if you change your mind, but JPG is pre-selected here because that is what most forms and printers want.",
    advantagesHeading: "Real Controls in WebP to JPG Converter Online",
    advantages: ["JPG pre-selected as target format; PNG and WebP also available in the menu", "Quality slider 10–100% for JPG output, default 92%", "Original pixel dimensions are preserved during conversion", "Shows loaded file name and dimensions before converting", "Live canvas preview of the image", "Downloads as converted.jpg"],
    tableHeading: "Quality Setting Guide",
    tableHeaders: ["Quality", "Result", "Recommendation"],
    tableRows: [
      {
        col1: "90–100%",
        col2: "Near-original clarity, larger KB",
        col3: "Print work and important photos",
      },
      {
        col1: "75–89%",
        col2: "Small visible difference, much smaller KB",
        col3: "Form uploads and WhatsApp sharing",
      },
      {
        col1: "50–74%",
        col2: "Noticeable softness in text areas",
        col3: "Only when KB limit is very tight",
      },
      {
        col1: "Below 50%",
        col2: "Blurry blocks around edges",
        col3: "Avoid for documents and ID photos",
      },
    ],
    tipText: "Counter tip: if the portal also has a KB limit, convert at 85% quality first and check the downloaded file size. Lowering quality a little is faster than converting again and again at random values.",
    aboutSections: [
      {
        heading: "Practical Use Cases — WebP to JPG Converter Online",
        subBlocks: [
          {
            subHeading: "Form and portal uploads",
            paragraphs: ["When a student brings a WebP photo or signature and the portal accepts only JPG, conversion here solves it in seconds without installing any software on the counter PC."],
          },
          {
            subHeading: "Printing and sharing",
            paragraphs: ["Many older print drivers and customer phones handle JPG more reliably than WebP. Converting before printing or sending on WhatsApp avoids 'file not opening' complaints later."],
          },
        ],
      },
      {
        heading: "Recommended Settings + Common Problems & Solutions — WebP to JPG Converter Online",
        subBlocks: [
          {
            subHeading: "Recommended settings",
            paragraphs: ["Keep JPG selected and quality near 92% for normal use. Reduce quality only when a KB limit demands it. Remember a transparent WebP converted to JPG loses transparency — the empty area becomes solid, so use PNG target if transparency must stay."],
          },
          {
            subHeading: "Common problems & solutions",
            paragraphs: ["If the file does not load, it may not be a real image or your browser cannot decode it; try saving the original again. If text looks fuzzy after conversion, raise quality — JPG compression softens sharp edges at low quality. Conversion does not resize; use the image resizer afterwards if exact pixels are also required."],
          },
        ],
        includeTableAfter: true,
      },
      {
        heading: "Privacy & Security — WebP to JPG Converter Online",
        subBlocks: [
          {
            subHeading: "Converted locally",
            paragraphs: ["The WebP is decoded and re-saved inside your browser; it is not uploaded by this tool. If the image is a personal document, delete both the WebP and converted JPG from shared computers after use."],
          },
        ],
      },
    ],
    focusTags: ["WebP to JPG", "Convert WebP", "JPG Converter", "Form Photo", "Quality Slider", "Web Image"],
    howToTitle: "How to Use WebP to JPG Converter Online",
    howToSubtitle: "Use the WebP to JPG Converter Online workspace in the order below and check the live preview before downloading or printing.",
    steps: [
      {
        step: "Step 1",
        title: "Upload the WebP image",
        desc: "Select the WebP file; its name and dimensions appear above the preview.",
      },
      {
        step: "Step 2",
        title: "Confirm JPG target",
        desc: "JPG is already selected; adjust the quality slider if KB matters.",
      },
      {
        step: "Step 3",
        title: "Convert and download",
        desc: "Click Convert & Download to save converted.jpg.",
      },
      {
        step: "Step 4",
        title: "Check the file",
        desc: "Open the JPG once to confirm clarity before uploading or printing.",
      },
    ],
    howToProTip: "Pro tip: rename converted.jpg to something meaningful like student-photo.jpg before sending — customers lose track of files named 'converted'.",
    specs: [
      {
        label: "Input",
        value: "WebP image (browser-decodable images)",
        badge: "WebP",
      },
      {
        label: "Output",
        value: "JPG by default; PNG/WebP optional",
        badge: "Menu",
      },
      {
        label: "Quality",
        value: "10–100% slider, default 92%",
        badge: "Control",
      },
      {
        label: "Dimensions",
        value: "Original size preserved",
        badge: "No Resize",
      },
      {
        label: "Transparency",
        value: "Not kept in JPG output",
        badge: "Note",
      },
      {
        label: "Processing",
        value: "Browser canvas",
        badge: "No Upload",
      },
    ],
    faqs: [
      {
        q: "WebP file form mein upload nahi ho rahi, kya karu?",
        a: "Convert it to JPG here and upload the JPG. Most portals that reject WebP accept JPG without any issue.",
      },
      {
        q: "Quality kitni rakhu?",
        a: "92% is a good default. Lower it only if the portal KB limit is tight.",
      },
      {
        q: "Photo ka size (pixels) badlega kya?",
        a: "No, dimensions stay the same. Only the format and compression change.",
      },
      {
        q: "Transparent background JPG mein rahega?",
        a: "No. JPG cannot hold transparency, so choose PNG in the target menu if you need a transparent result.",
      },
      {
        q: "Kya main PNG bhi bana sakta hu yahi se?",
        a: "Yes, the target format menu includes PNG and WebP as well.",
      },
      {
        q: "File server par upload hoti hai kya?",
        a: "No, conversion happens in your browser.",
      },
    ],
    relatedSlugs: ["jpg-to-webp", "image-format-converter", "png-to-jpg", "image-resizer"],
  },
  "jpg-to-webp": {
    badgeLabel: "Photo",
    h1: "JPG to WebP Converter Online — Smaller Images for Websites",
    subtitle: "Convert JPG photos into modern WebP format at the same dimensions, with a quality slider to make website and sharing copies lighter.",
    trustPills: ["JPG In, WebP Out", "Quality Slider", "Same Dimensions"],
    workspaceTabs: ["Target Format Menu", "Quality 10–100%", "Live Preview", "Convert & Download"],
    aboutTitle: "About JPG to WebP Converter Online",
    aboutSubtitle: "JPG photo ko halki WebP file banao — practical guidance for cyber cafe, CSC, print shop and student use.",
    aboutIntroHeading: "JPG photo ko halki WebP file banao",
    aboutIntroBody: "Website owners and shopkeepers constantly hear one advice: images should be light so pages open fast on mobile data. Converting JPG to WebP usually reduces file size at similar visual quality, which is why this tool pre-selects WebP as the target. Upload the JPG, set quality (10–100%, default 92%), and download converted.webp at the original dimensions. PNG and JPG targets are also in the menu if needed. Note that many government portals still ask for JPG only — WebP is mainly for websites, blogs and online shops.",
    advantagesHeading: "Real Controls in JPG to WebP Converter Online",
    advantages: ["WebP pre-selected as target; JPG and PNG also available", "Quality slider 10–100% to balance clarity against file size", "Original width and height preserved", "Loaded file name and pixel dimensions displayed", "Live preview before converting", "Downloads as converted.webp"],
    tableHeading: "Quality vs File Size",
    tableHeaders: ["Quality", "Typical Result", "Use For"],
    tableRows: [
      {
        col1: "90–100%",
        col2: "Best clarity, moderate saving",
        col3: "Hero/banner images on a website",
      },
      {
        col1: "75–89%",
        col2: "Good clarity, strong size saving",
        col3: "Product photos and blog images",
      },
      {
        col1: "60–74%",
        col2: "Slight softness, very light file",
        col3: "Thumbnails and gallery grids",
      },
      {
        col1: "Below 60%",
        col2: "Visible blur in details",
        col3: "Avoid for product close-ups",
      },
    ],
    tipText: "Counter tip: convert a copy, never replace the customer's only JPG. Keep the original for print and form work, and use the WebP copy only where the website accepts it.",
    aboutSections: [
      {
        heading: "Practical Use Cases — JPG to WebP Converter Online",
        subBlocks: [
          {
            subHeading: "Website and online shop images",
            paragraphs: ["Lighter product and banner images help pages load faster on slow connections, which matters for local shop websites and catalogues shared on WhatsApp."],
          },
          {
            subHeading: "Blog and social content",
            paragraphs: ["Bloggers and page admins preparing many images can convert each JPG to WebP before uploading to their site, keeping dimensions unchanged."],
          },
        ],
      },
      {
        heading: "Recommended Settings + Common Problems & Solutions — JPG to WebP Converter Online",
        subBlocks: [
          {
            subHeading: "Recommended settings",
            paragraphs: ["Start at 85–92% quality for photos with faces or product detail. Compare the downloaded KB with the original; if saving is tiny, the JPG was already well compressed. Do not convert the same image repeatedly between formats — each lossy conversion removes a little more detail."],
          },
          {
            subHeading: "Common problems & solutions",
            paragraphs: ["If a portal rejects the WebP, that portal wants JPG — convert back or use the original. If the image looks washed or blocky, quality was too low. This tool does not resize pixels; shrink dimensions with the image resizer first for even lighter website files."],
          },
        ],
        includeTableAfter: true,
      },
      {
        heading: "Privacy & Security — JPG to WebP Converter Online",
        subBlocks: [
          {
            subHeading: "Local conversion",
            paragraphs: ["Conversion runs in your browser without uploading the photo. Product and personal images alike stay on your computer; just manage downloaded copies on shared PCs as usual."],
          },
        ],
      },
    ],
    focusTags: ["JPG to WebP", "WebP Converter", "Website Image", "Smaller File", "Quality Slider", "Photo Convert"],
    howToTitle: "How to Use JPG to WebP Converter Online",
    howToSubtitle: "Use the JPG to WebP Converter Online workspace in the order below and check the live preview before downloading or printing.",
    steps: [
      {
        step: "Step 1",
        title: "Upload the JPG",
        desc: "Select the JPG photo; name and dimensions are shown.",
      },
      {
        step: "Step 2",
        title: "Keep WebP target",
        desc: "WebP is pre-selected; set the quality slider for your size goal.",
      },
      {
        step: "Step 3",
        title: "Convert and download",
        desc: "Click Convert & Download to save converted.webp.",
      },
      {
        step: "Step 4",
        title: "Compare KB",
        desc: "Check the new file size against the original before uploading to the website.",
      },
    ],
    howToProTip: "Pro tip: for a shop catalogue, resize photos to the display width first, then convert to WebP — dimension reduction saves more KB than format change alone.",
    specs: [
      {
        label: "Input",
        value: "JPG image",
        badge: "JPG",
      },
      {
        label: "Output",
        value: "WebP by default; JPG/PNG optional",
        badge: "Menu",
      },
      {
        label: "Quality",
        value: "10–100% slider, default 92%",
        badge: "Control",
      },
      {
        label: "Dimensions",
        value: "Original size preserved",
        badge: "No Resize",
      },
      {
        label: "Best use",
        value: "Websites, shops, blogs",
        badge: "Light Files",
      },
      {
        label: "Processing",
        value: "Browser canvas",
        badge: "No Upload",
      },
    ],
    faqs: [
      {
        q: "WebP se file chhoti hogi kya?",
        a: "Usually yes, at similar quality WebP is lighter than JPG, though already-compressed JPGs may save only a little.",
      },
      {
        q: "Exam form mein WebP chalegi?",
        a: "Many portals accept JPG only. Check the form instructions and keep the JPG for form work.",
      },
      {
        q: "Quality kitni rakhu website ke liye?",
        a: "85–92% suits most product and banner photos. Lower it for thumbnails.",
      },
      {
        q: "Pixels bhi kam honge kya?",
        a: "No, dimensions stay the same. Use the image resizer if you also need smaller pixels.",
      },
      {
        q: "Baar-baar convert karne se kya hoga?",
        a: "Each lossy conversion removes detail. Always convert from the original JPG, not from a converted copy.",
      },
      {
        q: "Photo upload hoti hai kya?",
        a: "No, conversion is done locally in your browser.",
      },
    ],
    relatedSlugs: ["webp-to-jpg", "png-to-webp", "image-format-converter", "image-compressor"],
  },
  "png-to-webp": {
    badgeLabel: "Photo",
    h1: "PNG to WebP Converter Online — Lighter Graphics with Transparency",
    subtitle: "Convert PNG logos and graphics to WebP at the same dimensions, keeping transparency, with a quality slider for smaller website files.",
    trustPills: ["PNG In, WebP Out", "Transparency Kept", "Quality Slider"],
    workspaceTabs: ["Target Format Menu", "Quality 10–100%", "Live Preview", "Convert & Download"],
    aboutTitle: "About PNG to WebP Converter Online",
    aboutSubtitle: "Bhaari PNG ko halki WebP mein badlo — practical guidance for cyber cafe, CSC, print shop and student use.",
    aboutIntroHeading: "Bhaari PNG ko halki WebP mein badlo",
    aboutIntroBody: "PNG files look sharp and keep transparent backgrounds, but they are often heavy — a logo or banner PNG can slow a small business website. Converting to WebP keeps the same dimensions and can keep transparency, while usually reducing KB a lot. This tool pre-selects WebP, offers a quality slider (10–100%, default 92%), and also allows JPG or PNG targets from the menu. It suits shop owners, designers and students preparing website or presentation graphics. For print or form upload, check what format is actually demanded before converting.",
    advantagesHeading: "Real Controls in PNG to WebP Converter Online",
    advantages: ["WebP pre-selected; JPG and PNG targets also available", "Transparency is carried into the WebP output", "Quality slider 10–100% for size control", "Original pixel dimensions preserved", "File name and dimensions shown after loading", "Downloads as converted.webp"],
    tableHeading: "When PNG to WebP Helps Most",
    tableHeaders: ["Image Type", "Expected Benefit", "Watch Out"],
    tableRows: [
      {
        col1: "Logo with transparency",
        col2: "Large KB saving, transparency kept",
        col3: "Check edges on dark and light backgrounds",
      },
      {
        col1: "Screenshot / graphic",
        col2: "Good saving at high quality",
        col3: "Small text may soften at low quality",
      },
      {
        col1: "Photo saved as PNG",
        col2: "Very large saving",
        col3: "JPG or WebP both fine; compare KB",
      },
      {
        col1: "Print artwork",
        col2: "Little benefit",
        col3: "Keep PNG for print quality",
      },
    ],
    tipText: "Counter tip: after converting a transparent logo, place the WebP on both a white and a dark background once. Edge halos that were invisible on white show up immediately on dark.",
    aboutSections: [
      {
        heading: "Practical Use Cases — PNG to WebP Converter Online",
        subBlocks: [
          {
            subHeading: "Website logos and banners",
            paragraphs: ["Light logo and banner files help a local business site open quickly on mobile, without giving up the transparent background that lets the logo sit on any colour."],
          },
          {
            subHeading: "Presentations and documents",
            paragraphs: ["Smaller graphics make presentation and document files easier to email and share, especially when many images are included."],
          },
        ],
      },
      {
        heading: "Recommended Settings + Common Problems & Solutions — PNG to WebP Converter Online",
        subBlocks: [
          {
            subHeading: "Recommended settings",
            paragraphs: ["Use 90%+ quality for logos and text graphics, lower for large photos. If the result will go to print, keep the original PNG instead. If the destination asks JPG, remember transparency will be lost in JPG — choose WebP or PNG to keep it."],
          },
          {
            subHeading: "Common problems & solutions",
            paragraphs: ["Fuzzy text means quality is too low; raise it or keep PNG for that graphic. If a website or app refuses WebP, fall back to PNG. Conversion does not change dimensions, so resize first if the PNG is far larger than its display size."],
          },
        ],
        includeTableAfter: true,
      },
      {
        heading: "Privacy & Security — PNG to WebP Converter Online",
        subBlocks: [
          {
            subHeading: "Graphics stay on your PC",
            paragraphs: ["The PNG is converted in your browser without upload. Client logos and design files remain under your control; clean up downloads on shared machines as normal practice."],
          },
        ],
      },
    ],
    focusTags: ["PNG to WebP", "Transparent WebP", "Logo Convert", "Website Graphics", "Smaller PNG", "Quality Slider"],
    howToTitle: "How to Use PNG to WebP Converter Online",
    howToSubtitle: "Use the PNG to WebP Converter Online workspace in the order below and check the live preview before downloading or printing.",
    steps: [
      {
        step: "Step 1",
        title: "Upload the PNG",
        desc: "Select the PNG file; its name and dimensions appear.",
      },
      {
        step: "Step 2",
        title: "Keep WebP target",
        desc: "WebP is pre-selected; adjust quality for your KB goal.",
      },
      {
        step: "Step 3",
        title: "Convert and download",
        desc: "Click Convert & Download to save converted.webp.",
      },
      {
        step: "Step 4",
        title: "Check transparency",
        desc: "View the result on light and dark backgrounds before using it.",
      },
    ],
    howToProTip: "Pro tip: keep a master folder of original PNGs. WebP copies are for delivery; future editing should always start from the original.",
    specs: [
      {
        label: "Input",
        value: "PNG image",
        badge: "PNG",
      },
      {
        label: "Output",
        value: "WebP by default; JPG/PNG optional",
        badge: "Menu",
      },
      {
        label: "Transparency",
        value: "Preserved in WebP output",
        badge: "Kept",
      },
      {
        label: "Quality",
        value: "10–100% slider, default 92%",
        badge: "Control",
      },
      {
        label: "Dimensions",
        value: "Original size preserved",
        badge: "No Resize",
      },
      {
        label: "Processing",
        value: "Browser canvas",
        badge: "No Upload",
      },
    ],
    faqs: [
      {
        q: "Transparent background rahega kya?",
        a: "Yes, WebP output keeps transparency from the PNG. JPG output would not.",
      },
      {
        q: "File kitni chhoti hogi?",
        a: "It depends on the image; logos and graphics usually shrink a lot, detailed photos vary. Compare KB after download.",
      },
      {
        q: "Logo ke kinare kharab ho rahe hain, kyun?",
        a: "Quality may be too low. Raise it above 90% for logos and check edges again.",
      },
      {
        q: "Print ke liye WebP theek hai?",
        a: "For print, keep the original PNG. WebP here is mainly for web and sharing use.",
      },
      {
        q: "Size (pixels) badlega kya?",
        a: "No, dimensions remain the same.",
      },
      {
        q: "Kya file upload hoti hai?",
        a: "No, conversion happens locally in your browser.",
      },
    ],
    relatedSlugs: ["jpg-to-webp", "webp-to-jpg", "image-format-converter", "image-background-remover"],
  },
  "image-format-converter": {
    badgeLabel: "Photo",
    h1: "Image Format Converter Online — JPG, PNG & WebP in One Place",
    subtitle: "Convert one image between JPG, PNG and WebP from a single workspace, choose quality for JPG/WebP, and download at original dimensions.",
    trustPills: ["JPG • PNG • WebP", "Quality Slider", "One Workspace"],
    workspaceTabs: ["Target Format Menu", "Quality 10–100%", "Live Preview", "Convert & Download"],
    aboutTitle: "About Image Format Converter Online",
    aboutSubtitle: "Ek hi jagah JPG, PNG, WebP badlo — practical guidance for cyber cafe, CSC, print shop and student use.",
    aboutIntroHeading: "Ek hi jagah JPG, PNG, WebP badlo",
    aboutIntroBody: "At a busy counter, format problems come in every direction: portal wants JPG, website wants WebP, designer wants PNG. This universal converter keeps all three targets in one menu. Upload the image, pick PNG (lossless), JPG or WebP, set quality when the target is JPG or WebP, and download at the original dimensions. It is the right first stop when you do not yet know which single-format tool you need — and the dedicated WebP-to-JPG, JPG-to-WebP and PNG-to-WebP pages are simply this same workspace with the target pre-selected.",
    advantagesHeading: "Real Controls in Image Format Converter Online",
    advantages: ["Target menu with PNG (Lossless), JPG/JPEG and WebP (Modern Compact)", "Quality slider 10–100% shown for JPG and WebP targets, hidden for PNG", "Original width and height preserved in every conversion", "Loaded file name and dimensions displayed before converting", "Live canvas preview of the source image", "Download named converted.png, converted.jpg or converted.webp to match the target"],
    tableHeading: "Which Target Format When?",
    tableHeaders: ["Target", "Strength", "Choose When"],
    tableRows: [
      {
        col1: "JPG",
        col2: "Small file, accepted everywhere",
        col3: "Forms, portals, print, WhatsApp; no transparency",
      },
      {
        col1: "PNG",
        col2: "Lossless, transparency kept",
        col3: "Logos, signatures, graphics; larger KB",
      },
      {
        col1: "WebP",
        col2: "Light file, transparency kept",
        col3: "Websites and online shops",
      },
      {
        col1: "Quality 85–92%",
        col2: "Balanced clarity and KB",
        col3: "Default range for JPG/WebP photos",
      },
    ],
    tipText: "Counter tip: ask where the file will go before converting. 'Form ke liye hai' means JPG; 'website ke liye hai' usually means WebP; 'logo hai, background transparent chahiye' means PNG or WebP.",
    aboutSections: [
      {
        heading: "Practical Use Cases — Image Format Converter Online",
        subBlocks: [
          {
            subHeading: "Counter format emergencies",
            paragraphs: ["Whatever format the customer brings and whatever the destination demands, one workspace handles the change without hunting through separate tools or installing software."],
          },
          {
            subHeading: "Website and design preparation",
            paragraphs: ["Shop owners and designers can produce web-ready WebP copies or lossless PNG copies from the same original, keeping dimensions consistent."],
          },
        ],
      },
      {
        heading: "Recommended Settings + Common Problems & Solutions — Image Format Converter Online",
        subBlocks: [
          {
            subHeading: "Recommended settings",
            paragraphs: ["For photos going to forms or print, choose JPG at about 92% quality. For website delivery, choose WebP at 85–92%. For logos and line graphics where every pixel matters, choose PNG and accept the larger KB. Convert from the original each time rather than converting a converted file."],
          },
          {
            subHeading: "Common problems & solutions",
            paragraphs: ["Transparency disappears in JPG because JPG has no transparent channel — pick PNG or WebP to keep it. Blurry text after JPG/WebP conversion means quality is too low. If the destination also limits pixels or KB, resize or compress after converting; this tool changes format only."],
          },
        ],
        includeTableAfter: true,
      },
      {
        heading: "Privacy & Security — Image Format Converter Online",
        subBlocks: [
          {
            subHeading: "No server conversion",
            paragraphs: ["Format change happens on a canvas in your browser; the image is not uploaded. Manage downloaded copies of personal images on shared PCs as you would any customer file."],
          },
        ],
      },
    ],
    focusTags: ["Image Format Converter", "JPG PNG WebP", "Universal Converter", "Quality Control", "Photo Convert", "Counter Tool"],
    howToTitle: "How to Use Image Format Converter Online",
    howToSubtitle: "Use the Image Format Converter Online workspace in the order below and check the live preview before downloading or printing.",
    steps: [
      {
        step: "Step 1",
        title: "Upload the image",
        desc: "Select the image file; name and dimensions are shown.",
      },
      {
        step: "Step 2",
        title: "Choose target format",
        desc: "Pick PNG, JPG or WebP from the menu based on where the file will go.",
      },
      {
        step: "Step 3",
        title: "Set quality if shown",
        desc: "Adjust the quality slider for JPG/WebP targets.",
      },
      {
        step: "Step 4",
        title: "Convert and download",
        desc: "Click Convert & Download and verify the saved file opens correctly.",
      },
    ],
    howToProTip: "Pro tip: after converting, rename the file with the customer's name and purpose. A Downloads folder full of 'converted.jpg' files causes wrong-file uploads.",
    specs: [
      {
        label: "Targets",
        value: "PNG, JPG, WebP",
        badge: "3 Formats",
      },
      {
        label: "Quality",
        value: "10–100% for JPG/WebP; PNG lossless",
        badge: "Slider",
      },
      {
        label: "Dimensions",
        value: "Original size preserved",
        badge: "No Resize",
      },
      {
        label: "Transparency",
        value: "Kept in PNG/WebP, lost in JPG",
        badge: "Important",
      },
      {
        label: "Output name",
        value: "converted + target extension",
        badge: "Clear",
      },
      {
        label: "Processing",
        value: "Browser canvas",
        badge: "No Upload",
      },
    ],
    faqs: [
      {
        q: "Kaun sa format chunu, samajh nahi aa raha?",
        a: "Form/print ke liye JPG, website ke liye WebP, transparent logo ke liye PNG ya WebP. Destination decides the format.",
      },
      {
        q: "PNG mein quality slider kyun nahi dikhta?",
        a: "PNG is lossless, so there is no quality setting. The slider appears only for JPG and WebP.",
      },
      {
        q: "Transparent photo JPG banane par kya hoga?",
        a: "Transparency will be lost because JPG cannot store it. Choose PNG or WebP to keep the transparent background.",
      },
      {
        q: "Pixels kam karne hain, yahi se hoga?",
        a: "No, this tool changes format only. Use the image resizer for exact pixels.",
      },
      {
        q: "Baar-baar convert karne se quality giregi?",
        a: "For JPG/WebP yes, each lossy conversion removes detail. Always start from the original.",
      },
      {
        q: "Kya image upload hoti hai?",
        a: "No, conversion is local in your browser.",
      },
    ],
    relatedSlugs: ["webp-to-jpg", "jpg-to-webp", "png-to-webp", "image-resizer"],
  },
  "image-rotator-flipper": {
    badgeLabel: "Photo",
    h1: "Image Rotator & Flipper Online — Rotate 90° and Flip Photos",
    subtitle: "Straighten sideways scans with 90-degree rotation steps and flip images horizontally or vertically, then download the corrected PNG.",
    trustPills: ["Rotate 90° Steps", "Flip H & V", "PNG Download"],
    workspaceTabs: ["Rotate Button", "Flip Horizontal", "Flip Vertical", "Live Preview"],
    aboutTitle: "About Image Rotator & Flipper Online",
    aboutSubtitle: "Tedhi photo ko seedha karo, mirror bhi karo — practical guidance for cyber cafe, CSC, print shop and student use.",
    aboutIntroHeading: "Tedhi photo ko seedha karo, mirror bhi karo",
    aboutIntroBody: "Phone photos and scans often arrive sideways — a document photographed in landscape, a selfie mirrored by the front camera, text running bottom-to-top. This tool rotates the image in 90-degree steps (90, 180, 270, back to 0) and flips it horizontally or vertically, with a live preview after every tap. The canvas grows correctly for sideways rotations so nothing is cropped. Download saves a PNG at full size. It is a right-angle corrector: it does not do fine tilt correction of a few degrees, so a slightly slanted scan will still be slightly slanted.",
    advantagesHeading: "Real Controls in Image Rotator & Flipper Online",
    advantages: ["Rotate 90° button that cycles 0 → 90 → 180 → 270 degrees, showing current angle", "Flip Horizontal toggle for mirror correction", "Flip Vertical toggle for upside-down correction", "Canvas dimensions swap automatically on 90/270 rotation — no cropping", "Live preview after every change", "Downloads rotated-image.png at original resolution"],
    tableHeading: "Which Correction Do You Need?",
    tableHeaders: ["Problem", "Control", "Result"],
    tableRows: [
      {
        col1: "Photo sideways, top on left/right",
        col2: "Rotate 90° once or thrice",
        col3: "Upright image",
      },
      {
        col1: "Photo fully upside down",
        col2: "Rotate 90° twice (180°)",
        col3: "Upright image",
      },
      {
        col1: "Selfie text mirrored",
        col2: "Flip Horizontal",
        col3: "Readable text, mirror removed",
      },
      {
        col1: "Image flipped top-bottom",
        col2: "Flip Vertical",
        col3: "Correct orientation",
      },
    ],
    tipText: "Counter tip: rotate first, flip second, and check any text in the image after each step. If text reads correctly and the top is up, stop — extra flips only confuse the result.",
    aboutSections: [
      {
        heading: "Practical Use Cases — Image Rotator & Flipper Online",
        subBlocks: [
          {
            subHeading: "Sideways document scans",
            paragraphs: ["Certificates, ID cards and form pages photographed sideways become readable and printable after one or two rotate taps, instead of asking the customer to rescan."],
          },
          {
            subHeading: "Mirrored selfies and shop photos",
            paragraphs: ["Front-camera selfies often mirror shop boards, T-shirt text and documents. Flip Horizontal restores readable text for profile, form and listing photos."],
          },
        ],
      },
      {
        heading: "Recommended Settings + Common Problems & Solutions — Image Rotator & Flipper Online",
        subBlocks: [
          {
            subHeading: "Recommended settings",
            paragraphs: ["Use the fewest corrections needed and verify with text or faces in the preview. Download the PNG, then convert to JPG if a portal demands JPG. Keep the original file; rotation here creates a corrected copy."],
          },
          {
            subHeading: "Common problems & solutions",
            paragraphs: ["If the image is tilted by a few degrees rather than a full right angle, this tool cannot fine-straighten it — retake the photo straight. If text is still mirrored after flipping, you flipped the wrong axis; toggle it back and use the other flip. Large PNG downloads are normal; convert or compress afterwards if KB matters."],
          },
        ],
        includeTableAfter: true,
      },
      {
        heading: "Privacy & Security — Image Rotator & Flipper Online",
        subBlocks: [
          {
            subHeading: "Orientation fix stays local",
            paragraphs: ["Rotation and flipping happen in your browser without uploading the image. Personal photos should still be cleared from shared computers after download."],
          },
        ],
      },
    ],
    focusTags: ["Image Rotator", "Flip Photo", "Rotate 90 Degree", "Mirror Fix", "Sideways Scan", "PNG Download"],
    howToTitle: "How to Use Image Rotator & Flipper Online",
    howToSubtitle: "Use the Image Rotator & Flipper Online workspace in the order below and check the live preview before downloading or printing.",
    steps: [
      {
        step: "Step 1",
        title: "Upload the image",
        desc: "Select the sideways or mirrored image; preview appears.",
      },
      {
        step: "Step 2",
        title: "Rotate if needed",
        desc: "Tap Rotate 90° until the top of the image is up; watch the angle shown.",
      },
      {
        step: "Step 3",
        title: "Flip if needed",
        desc: "Use Flip Horizontal for mirror text or Flip Vertical for top-bottom flip.",
      },
      {
        step: "Step 4",
        title: "Download PNG",
        desc: "Save rotated-image.png and convert to JPG later if required.",
      },
    ],
    howToProTip: "Pro tip: for ID card photos, correct orientation before using card layout tools. A sideways card stretched into a CR80 slot looks wrong even if the size is right.",
    specs: [
      {
        label: "Rotation",
        value: "90° steps: 0, 90, 180, 270",
        badge: "Right Angle",
      },
      {
        label: "Flipping",
        value: "Horizontal and vertical toggles",
        badge: "Mirror Fix",
      },
      {
        label: "Cropping",
        value: "None; canvas resizes to fit",
        badge: "Full Image",
      },
      {
        label: "Output",
        value: "PNG at original resolution",
        badge: "Download",
      },
      {
        label: "Fine tilt",
        value: "Not supported",
        badge: "Note",
      },
      {
        label: "Processing",
        value: "Browser canvas",
        badge: "No Upload",
      },
    ],
    faqs: [
      {
        q: "Photo side mein hai, seedhi kaise hogi?",
        a: "Tap Rotate 90° until the image stands upright in the preview, then download.",
      },
      {
        q: "Selfie mein text ulta (mirror) dikh raha hai?",
        a: "Use Flip Horizontal. Text will read correctly after the flip.",
      },
      {
        q: "Thoda sa tedha hai, 5 degree ghumana hai?",
        a: "This tool rotates only in 90-degree steps, so fine tilt correction is not available. Retake the photo straight for best results.",
      },
      {
        q: "Output JPG milega ya PNG?",
        a: "Download is PNG. Convert it to JPG with the format converter if a portal needs JPG.",
      },
      {
        q: "Photo crop to nahi hogi rotate mein?",
        a: "No. The canvas size adjusts so the full image fits after rotation.",
      },
      {
        q: "Kya photo upload hoti hai?",
        a: "No, correction happens locally in your browser.",
      },
    ],
    relatedSlugs: ["image-format-converter", "smart-id-card-scanner", "photo-enhancer", "image-resizer"],
  },
  "image-background-remover": {
    badgeLabel: "Photo",
    h1: "Image Background Remover Online — Transparent PNG from Plain Background",
    subtitle: "Remove a solid, plain background by colour tolerance and download a transparent PNG — best for white or single-colour studio-style photos.",
    trustPills: ["Tolerance Slider", "Transparent PNG", "Checkerboard Preview"],
    workspaceTabs: ["Border Colour Sample", "Tolerance 5–120", "Remove Button", "PNG Download"],
    aboutTitle: "About Image Background Remover Online",
    aboutSubtitle: "Plain background hatao, transparent PNG pao — practical guidance for cyber cafe, CSC, print shop and student use.",
    aboutIntroHeading: "Plain background hatao, transparent PNG pao",
    aboutIntroBody: "Product photos, logos and portrait shots taken against a plain white or single-colour background often need that background removed for catalogues, ID designs or posters. This tool averages the border pixels to sample the background colour and makes pixels close to that colour transparent with feathered (soft) edges, controlled by a Tolerance slider (5–120, default 38). Be clear about the limit: this is solid-background removal by colour matching, not AI cutout. Busy backgrounds — rooms, streets, crowds — will not separate cleanly, and parts of the subject matching the background colour can also become transparent.",
    advantagesHeading: "Real Controls in Image Background Remover Online",
    advantages: ["Averages the image border to sample the background colour automatically, with feathered edges", "Tolerance slider 5–120: low keeps more, high removes more similar colours", "Remove Background button applies the effect; re-click after changing tolerance", "Checkerboard preview so transparency is clearly visible", "Downloads transparent-bg.png at original dimensions", "Works best on white, light-blue or any single solid background"],
    tableHeading: "Tolerance Setting Guide",
    tableHeaders: ["Tolerance", "Effect", "Use When"],
    tableRows: [
      {
        col1: "5–25",
        col2: "Only near-exact background colour removed",
        col3: "Background is perfectly uniform; subject has similar colours",
      },
      {
        col1: "30–50",
        col2: "Balanced removal for most plain backgrounds",
        col3: "Default counter range; start near 38",
      },
      {
        col1: "60–120",
        col2: "Aggressive; similar subject colours also vanish",
        col3: "Background has shading, subject colour is very different",
      },
      {
        col1: "Too high",
        col2: "Holes appear in clothes, skin or product",
        col3: "Reduce tolerance and click Remove again",
      },
    ],
    tipText: "Counter tip: keep the photo borders pure background — no product edge, shadow or text touching the edges. Removal is based on the average border colour.",
    aboutSections: [
      {
        heading: "Practical Use Cases — Image Background Remover Online",
        subBlocks: [
          {
            subHeading: "Product and catalogue photos",
            paragraphs: ["A product shot on a white sheet or plain wall can be placed on coloured catalogue pages, offer posters and WhatsApp creatives once the background is transparent."],
          },
          {
            subHeading: "Logo, signature and ID design elements",
            paragraphs: ["Logos and stamps on plain backgrounds can be lifted as transparent PNGs for posters, ID cards and letterheads without a white box around them."],
          },
        ],
      },
      {
        heading: "Recommended Settings + Common Problems & Solutions — Image Background Remover Online",
        subBlocks: [
          {
            subHeading: "Recommended settings",
            paragraphs: ["Start at tolerance 38, click Remove Background, and inspect edges and the subject body on the checkerboard. Raise tolerance in small steps if a background halo remains; lower it if holes appear. After every tolerance change, click Remove Background again to apply the new value."],
          },
          {
            subHeading: "Common problems & solutions",
            paragraphs: ["Holes in a white shirt on a white background are expected — the tool cannot tell shirt from background by colour alone; use a contrasting background while photographing. A remaining shadow patch means the shadow colour differs from the border average; raise tolerance carefully or reshoot with even light. Busy backgrounds need a proper AI/editor cutout, which this tool does not claim to do."],
          },
        ],
        includeTableAfter: true,
      },
      {
        heading: "Privacy & Security — Image Background Remover Online",
        subBlocks: [
          {
            subHeading: "Images processed locally",
            paragraphs: ["Background removal runs pixel-by-pixel in your browser; the photo is not uploaded. Transparent PNGs of people or products should still be shared only for the customer's intended design work."],
          },
        ],
      },
    ],
    focusTags: ["Background Remover", "Transparent PNG", "Plain Background", "Tolerance", "Product Photo", "Logo Cutout"],
    howToTitle: "How to Use Image Background Remover Online",
    howToSubtitle: "Use the Image Background Remover Online workspace in the order below and check the live preview before downloading or printing.",
    steps: [
      {
        step: "Step 1",
        title: "Upload the photo",
        desc: "Select an image with a plain, solid background; keep the borders as pure background.",
      },
      {
        step: "Step 2",
        title: "Set tolerance",
        desc: "Start near 38 on the Tolerance slider.",
      },
      {
        step: "Step 3",
        title: "Click Remove Background",
        desc: "Apply the effect and inspect the checkerboard preview, especially edges and holes.",
      },
      {
        step: "Step 4",
        title: "Adjust and re-apply",
        desc: "Change tolerance if needed and click Remove Background again.",
      },
      {
        step: "Step 5",
        title: "Download PNG",
        desc: "Save transparent-bg.png for your design or catalogue.",
      },
    ],
    howToProTip: "Pro tip: photograph products against a background colour opposite to the product — a white product on a blue sheet separates far better than white on white.",
    specs: [
      {
        label: "Method",
        value: "Border-average colour matching, feathered edges, tolerance",
        badge: "Solid BG",
      },
      {
        label: "Tolerance",
        value: "5–120 slider, default 38",
        badge: "Control",
      },
      {
        label: "Output",
        value: "Transparent PNG, original size",
        badge: "PNG",
      },
      {
        label: "Preview",
        value: "Checkerboard transparency view",
        badge: "Clear",
      },
      {
        label: "Not for",
        value: "Busy/AI-style cutouts",
        badge: "Honest Limit",
      },
      {
        label: "Processing",
        value: "Browser canvas",
        badge: "No Upload",
      },
    ],
    faqs: [
      {
        q: "Background remove kaise hota hai is tool mein?",
        a: "It averages the border pixels as the background colour and makes similar colours transparent with feathered edges, based on the tolerance you set. It is solid-colour removal, not AI — plain backgrounds work best.",
      },
      {
        q: "Room ya bazaar wali photo ka background hatega?",
        a: "Not cleanly. This is solid-colour removal, not AI cutout, so busy backgrounds will leave patches and may remove parts of the subject.",
      },
      {
        q: "Safed shirt mein hole aa gaya, kyun?",
        a: "White shirt pixels match the white background colour. Lower the tolerance, or reshoot against a different coloured background.",
      },
      {
        q: "Tolerance badhane ke baad kuch nahi hua?",
        a: "Click Remove Background again after changing tolerance — the effect applies on button click, not automatically.",
      },
      {
        q: "Output kis format mein milega?",
        a: "A transparent PNG at the original dimensions.",
      },
      {
        q: "Photo upload hoti hai kya?",
        a: "No, removal happens in your browser.",
      },
    ],
    relatedSlugs: ["signature-cleaner", "image-format-converter", "photo-enhancer", "image-border-maker"],
  },
  "signature-maker": {
    badgeLabel: "Photo",
    h1: "Digital Signature Maker Online — Draw or Type Transparent PNG",
    subtitle: "Draw a signature with mouse, finger or stylus, or type a name in cursive style, choose ink colour and thickness, and download a transparent PNG.",
    trustPills: ["Draw or Type", "Ink Colour + Thickness", "Transparent PNG"],
    workspaceTabs: ["Drawing Canvas 600×200", "Pen Thickness 1–8", "Cursive Text Render", "Clear Button"],
    aboutTitle: "About Digital Signature Maker Online",
    aboutSubtitle: "Mouse ya finger se signature banao, transparent PNG download karo — practical guidance for cyber cafe, CSC, print shop and student use.",
    aboutIntroHeading: "Mouse ya finger se signature banao, transparent PNG download karo",
    aboutIntroBody: "Sometimes a customer needs a signature image quickly for a document, letter or design, and no scanned signature is available. This maker gives a 600×200 transparent canvas: draw freehand with mouse, finger or stylus, pick ink colour and pen thickness (1–8), or type a name and render it in an italic serif style. Download saves signature.png with transparency, ready to place on documents. Be honest with customers: many exam and government portals expect a scanned handwritten signature and may reject a typed or drawn substitute — check the form rules, and use the signature cleaner for real scans.",
    advantagesHeading: "Real Controls in Digital Signature Maker Online",
    advantages: ["Freehand drawing canvas (600 × 200 px) with mouse, finger touch or stylus", "Ink colour picker — dark blue and black look most natural", "Pen thickness slider from 1 to 8", "Type-a-name option rendered in italic Georgia serif as a cursive-style signature", "Clear button to restart the canvas", "Download Transparent PNG for placing on documents and designs"],
    tableHeading: "Draw vs Type — Which to Use?",
    tableHeaders: ["Method", "Look", "Recommendation"],
    tableRows: [
      {
        col1: "Draw with mouse / touch",
        col2: "Personal, uneven like real signing",
        col3: "Documents and letters where a drawn sign is accepted",
      },
      {
        col1: "Type name",
        col2: "Neat italic text, same every time",
        col3: "Designs, mockups and non-official use",
      },
      {
        col1: "Thickness 2–4",
        col2: "Natural pen-like stroke",
        col3: "Default range for most signatures",
      },
      {
        col1: "Dark blue/black ink",
        col2: "Matches pen on paper",
        col3: "Avoid bright colours for formal documents",
      },
    ],
    tipText: "Counter tip: draw slowly in one flow and use the full width of the canvas. A tiny signature in one corner becomes blurry when enlarged on a document; a large clear one scales down cleanly.",
    aboutSections: [
      {
        heading: "Practical Use Cases — Digital Signature Maker Online",
        subBlocks: [
          {
            subHeading: "Letters, applications and office documents",
            paragraphs: ["For office letters, quotations and internal documents, a transparent signature PNG placed above the name looks professional and saves printing-signing-scanning cycles."],
          },
          {
            subHeading: "Design and ID card work",
            paragraphs: ["Posters, certificates and ID designs sometimes need a signature element. A transparent PNG drops onto any background without a white box."],
          },
        ],
      },
      {
        heading: "Recommended Settings + Common Problems & Solutions — Digital Signature Maker Online",
        subBlocks: [
          {
            subHeading: "Recommended settings",
            paragraphs: ["Choose dark blue or black ink, thickness around 3, and draw at a comfortable speed. If using typed mode, keep the name short so the italic text fits the canvas width. Download and test-place the PNG on the actual document before finalising. Drawing works with mouse, finger touch and stylus; a blank canvas cannot be downloaded — draw or type first."],
          },
          {
            subHeading: "Common problems & solutions",
            paragraphs: ["Shaky lines usually come from drawing too fast with a thick pen; clear and retry slower with thickness 2–3. If a portal rejects the file, it likely wants a scanned handwritten signature in JPG at fixed pixels — sign on paper, clean it with the signature cleaner, then resize. Typed signatures should never be presented as a person's real signature where a genuine sign is required."],
          },
        ],
        includeTableAfter: true,
      },
      {
        heading: "Privacy & Security — Digital Signature Maker Online",
        subBlocks: [
          {
            subHeading: "Signature creation stays local",
            paragraphs: ["Drawing and rendering happen in your browser; nothing is uploaded. A signature PNG is still sensitive — create it only with the person's knowledge, hand over the file, and delete copies from shared counter computers."],
          },
        ],
      },
    ],
    focusTags: ["Signature Maker", "Draw Signature", "Transparent PNG", "Cursive Signature", "Digital Sign", "Ink Colour"],
    howToTitle: "How to Use Digital Signature Maker Online",
    howToSubtitle: "Use the Digital Signature Maker Online workspace in the order below and check the live preview before downloading or printing.",
    steps: [
      {
        step: "Step 1",
        title: "Choose ink and thickness",
        desc: "Pick a dark ink colour and set pen thickness, around 3 to start.",
      },
      {
        step: "Step 2",
        title: "Draw or type",
        desc: "Draw freehand on the canvas, or type the name and click Render Text Signature.",
      },
      {
        step: "Step 3",
        title: "Review and clear if needed",
        desc: "Check the signature; use Clear to restart if it looks shaky.",
      },
      {
        step: "Step 4",
        title: "Download PNG",
        desc: "Save the transparent signature.png and place it on the document.",
      },
    ],
    howToProTip: "Pro tip: after downloading, place the signature on the document at small size and print one test page. If it looks pasted or too bold, redraw thinner.",
    specs: [
      {
        label: "Canvas",
        value: "600 × 200 px transparent",
        badge: "Fixed",
      },
      {
        label: "Input",
        value: "Mouse, touch or stylus drawing, or typed name",
        badge: "2 Ways",
      },
      {
        label: "Ink",
        value: "Colour picker, thickness 1–8",
        badge: "Control",
      },
      {
        label: "Typed style",
        value: "Italic Georgia serif render",
        badge: "Cursive",
      },
      {
        label: "Output",
        value: "Transparent PNG",
        badge: "Download",
      },
      {
        label: "Processing",
        value: "Browser only",
        badge: "No Upload",
      },
    ],
    faqs: [
      {
        q: "Signature mouse se kaise banau?",
        a: "Choose ink colour and thickness, then draw slowly on the canvas with mouse, finger or stylus. Clear and retry if lines shake. A blank canvas will not download.",
      },
      {
        q: "Naam type karke signature banega?",
        a: "Yes, type the name and click Render Text Signature for an italic cursive-style result.",
      },
      {
        q: "Exam form mein ye signature chalega?",
        a: "Often portals expect a scanned handwritten signature and may reject drawn or typed ones. Check the notification; for real scans use the signature cleaner.",
      },
      {
        q: "Mobile par draw ho raha hai?",
        a: "Yes — finger touch and stylus drawing work on the canvas, as does the mouse. A desktop still gives the steadiest control for formal signatures.",
      },
      {
        q: "Background transparent rahega?",
        a: "Yes, the downloaded PNG has a transparent background for placing on documents.",
      },
      {
        q: "Kya signature upload hota hai?",
        a: "No, it is created in your browser. Delete copies from shared PCs after handing over.",
      },
    ],
    relatedSlugs: ["signature-cleaner", "exam-form-preset-converter", "image-background-remover", "image-resizer"],
  },
  "photo-collage-maker": {
    badgeLabel: "Photo",
    h1: "Photo Collage Maker Online — 2×2, 3×3 and Side-by-Side Grids",
    subtitle: "Combine 2 to 9 photos into square-cell collage grids with adjustable gap and background colour, then download one PNG.",
    trustPills: ["2 to 9 Photos", "4 Grid Layouts", "Gap + Background Colour"],
    workspaceTabs: ["2×2 Grid", "3×3 Grid", "Side-by-Side / Stacked", "PNG Download"],
    aboutTitle: "About Photo Collage Maker Online",
    aboutSubtitle: "Kai photo ek hi frame mein jodo — practical guidance for cyber cafe, CSC, print shop and student use.",
    aboutIntroHeading: "Kai photo ek hi frame mein jodo",
    aboutIntroBody: "Customers ask for collages for birthdays, shop offers, school projects and social media posts — 'char photo ek saath kar do.' This maker takes 2 to 9 photos and arranges them in a 2×2 grid, 3×3 grid, two side-by-side, or two stacked vertically. Each photo fills a square 500×500 cell, centre-cropped, with a gap you can set from 0 to 60 and any background colour behind the gaps. Download gives one PNG collage. Photos appear in upload order and there is no drag-to-reorder, so select them in the sequence you want.",
    advantagesHeading: "Real Controls in Photo Collage Maker Online",
    advantages: ["Upload 2 to 9 photos; thumbnails preview the selected set", "Four layouts: 2×2 (4 photos), 3×3 (9 photos), 2 side-by-side, 2 stacked vertical", "Square 500×500 cells with centre-crop fill — no empty bars inside cells", "Gap control 0–60 px between photos", "Background colour picker for the frame/gap area", "Download photo-collage.png; Clear button resets the set"],
    tableHeading: "Layout Choice Guide",
    tableHeaders: ["Layout", "Photos Used", "Good For"],
    tableRows: [
      {
        col1: "2×2 grid",
        col2: "First 4 photos",
        col3: "Birthday, family and offer posts",
      },
      {
        col1: "3×3 grid",
        col2: "Up to 9 photos",
        col3: "Event summary, product range, school project",
      },
      {
        col1: "2 side-by-side",
        col2: "First 2 photos",
        col3: "Before-after, couple or comparison photos",
      },
      {
        col1: "2 stacked vertical",
        col2: "First 2 photos",
        col3: "Mobile status and vertical posters",
      },
    ],
    tipText: "Counter tip: because cells are square and centre-cropped, keep faces and products near the centre of each photo. A face at the very edge of a wide photo can be cut in the square cell.",
    aboutSections: [
      {
        heading: "Practical Use Cases — Photo Collage Maker Online",
        subBlocks: [
          {
            subHeading: "Social media and celebration posts",
            paragraphs: ["Birthday, anniversary and festival collages are quick counter jobs. A 2×2 or 3×3 grid with a matching background colour looks ready to post without design software."],
          },
          {
            subHeading: "Shop offers and product range",
            paragraphs: ["A shopkeeper can show four or nine products in one WhatsApp image instead of sending many separate photos, with gap and background matching the shop's colour."],
          },
        ],
      },
      {
        heading: "Recommended Settings + Common Problems & Solutions — Photo Collage Maker Online",
        subBlocks: [
          {
            subHeading: "Recommended settings",
            paragraphs: ["Pick the grid first, then upload exactly that many photos in order. A gap of 12–20 with a white or theme-coloured background looks clean for print; gap 0 gives a seamless mosaic. Check thumbnails before downloading."],
          },
          {
            subHeading: "Common problems & solutions",
            paragraphs: ["If a face is cut, the square centre-crop removed the edges; use a photo where the subject is centred, or pre-crop with space around the subject. If extra photos do not appear, the grid uses only its cell count — 4 for 2×2, 2 for side-by-side. There is no text or sticker option here; add captions later in a poster tool if needed."],
          },
        ],
        includeTableAfter: true,
      },
      {
        heading: "Privacy & Security — Photo Collage Maker Online",
        subBlocks: [
          {
            subHeading: "Collage made locally",
            paragraphs: ["Photos are combined in your browser and are not uploaded. Family and customer photos in the downloaded collage should be shared only as the customer intends."],
          },
        ],
      },
    ],
    focusTags: ["Photo Collage", "2x2 Grid", "3x3 Collage", "Side by Side Photos", "Birthday Collage", "Product Grid"],
    howToTitle: "How to Use Photo Collage Maker Online",
    howToSubtitle: "Use the Photo Collage Maker Online workspace in the order below and check the live preview before downloading or printing.",
    steps: [
      {
        step: "Step 1",
        title: "Upload photos",
        desc: "Select 2 to 9 photos in the order you want them placed.",
      },
      {
        step: "Step 2",
        title: "Choose the grid",
        desc: "Pick 2×2, 3×3, side-by-side or stacked layout.",
      },
      {
        step: "Step 3",
        title: "Set gap and background",
        desc: "Adjust gap size and pick a background colour.",
      },
      {
        step: "Step 4",
        title: "Download collage",
        desc: "Click Download Collage to save the PNG.",
      },
    ],
    howToProTip: "Pro tip: for a printed collage, keep gap small and background white — it trims neatly and ink coverage stays on the photos, not the frame.",
    specs: [
      {
        label: "Input",
        value: "2 to 9 photos",
        badge: "Batch",
      },
      {
        label: "Layouts",
        value: "2×2, 3×3, side-by-side, stacked",
        badge: "4 Grids",
      },
      {
        label: "Cell size",
        value: "500 × 500 px square, centre-crop",
        badge: "Fixed",
      },
      {
        label: "Gap",
        value: "0–60 px adjustable",
        badge: "Control",
      },
      {
        label: "Output",
        value: "PNG collage",
        badge: "Download",
      },
      {
        label: "Processing",
        value: "Browser canvas",
        badge: "No Upload",
      },
    ],
    faqs: [
      {
        q: "Kitni photo ek collage mein aayegi?",
        a: "Up to 9 photos in the 3×3 grid; 4 in 2×2 and 2 in side-by-side or stacked layouts.",
      },
      {
        q: "Photo ka order badal sakta hu?",
        a: "There is no reorder drag. Upload photos in the order you want, or clear and select again in the correct sequence.",
      },
      {
        q: "Face cut kyun ho gaya collage mein?",
        a: "Cells are square and centre-cropped. Use photos with the subject near the centre.",
      },
      {
        q: "Background colour kaise badlu?",
        a: "Use the Background colour picker; it fills the gap and frame area.",
      },
      {
        q: "Text ya naam likh sakta hu collage par?",
        a: "No text option here. Use a poster maker afterwards if captions are needed.",
      },
      {
        q: "Photos upload hoti hain kya?",
        a: "No, the collage is created locally in your browser.",
      },
    ],
    relatedSlugs: ["joint-photo-maker", "image-border-maker", "photo-enhancer", "image-watermark-tool"],
  },
  "photo-dpi-calculator": {
    badgeLabel: "Photo",
    h1: "Photo DPI Calculator Online — Print Size & Required Pixels Checker",
    subtitle: "Enter print width, height and DPI to get required pixels, or upload a photo to see its megapixels and print size at 150 and 300 DPI.",
    trustPills: ["mm + DPI → Pixels", "Upload Analysis", "150 & 300 DPI Sizes"],
    workspaceTabs: ["Width/Height mm", "Target DPI Input", "Megapixel Display", "Print Size Result"],
    aboutTitle: "About Photo DPI Calculator Online",
    aboutSubtitle: "Photo print mein kitni badi chalegi, pehle jaan lo — practical guidance for cyber cafe, CSC, print shop and student use.",
    aboutIntroHeading: "Photo print mein kitni badi chalegi, pehle jaan lo",
    aboutIntroBody: "'Ye photo A4 par saaf aayegi kya?' is a daily print-shop question, and DPI math answers it. This calculator works both ways: type a print width and height in millimetres plus a target DPI to get the exact pixels required, or upload a photo to see its resolution, megapixels, and how large it prints at 300 DPI (sharp print) and 150 DPI (acceptable large print). It only calculates — it does not change the photo or embed DPI metadata. Cyber cafes can use it before promising a customer a big print from a small WhatsApp image.",
    advantagesHeading: "Real Controls in Photo DPI Calculator Online",
    advantages: ["Print Size to Pixels calculator: width (mm), height (mm) and target DPI inputs", "Instant required-pixels result, defaulting to 35×45 mm at 300 DPI (passport size)", "Upload analysis showing resolution and megapixels", "Print size at 300 DPI and at 150 DPI for the uploaded image", "Accepts browser-decodable images such as JPG, PNG and WebP", "No download — the result guides your resize or print decision"],
    tableHeading: "Quick DPI Reference",
    tableHeaders: ["Print Need", "DPI to Use", "Example"],
    tableRows: [
      {
        col1: "Passport photo 35×45 mm",
        col2: "300 DPI",
        col3: "Needs about 413 × 531 px",
      },
      {
        col1: "ID card 85.6×54 mm",
        col2: "300 DPI",
        col3: "Needs about 1011 × 638 px",
      },
      {
        col1: "A4 photo print",
        col2: "200–300 DPI",
        col3: "Higher DPI needs much larger image",
      },
      {
        col1: "Large banner viewed from far",
        col2: "100–150 DPI",
        col3: "Lower DPI acceptable at distance",
      },
    ],
    tipText: "Counter tip: check the uploaded photo's 300 DPI print size before quoting a large print. If the customer wants bigger than that, explain softness honestly instead of promising studio sharpness.",
    aboutSections: [
      {
        heading: "Practical Use Cases — Photo DPI Calculator Online",
        subBlocks: [
          {
            subHeading: "Print shop size advice",
            paragraphs: ["Before printing a phone photo large, the operator can show the customer the actual sharp print size and suggest a smaller print or a better original file."],
          },
          {
            subHeading: "Form and design preparation",
            paragraphs: ["Students and designers can calculate exact pixels for a required mm size and DPI, then resize the image to those pixels with the resizer tool."],
          },
        ],
      },
      {
        heading: "Recommended Settings + Common Problems & Solutions — Photo DPI Calculator Online",
        subBlocks: [
          {
            subHeading: "Recommended settings",
            paragraphs: ["Use 300 DPI for photos, ID cards and anything viewed closely. Use 150 DPI only for large prints seen from a distance. Enter the real print size in mm — guessing inches in an mm box gives wrong pixels."],
          },
          {
            subHeading: "Common problems & solutions",
            paragraphs: ["If required pixels look huge, the print size or DPI is large; that is real math, not an error. If an uploaded image shows small print size, it is a low-resolution file — enlarging pixels later will not add true detail. This tool does not rewrite DPI metadata inside the file; portals that check pixels care about width and height, which you can set with the resizer."],
          },
        ],
        includeTableAfter: true,
      },
      {
        heading: "Privacy & Security — Photo DPI Calculator Online",
        subBlocks: [
          {
            subHeading: "Analysis without upload",
            paragraphs: ["The uploaded photo is read in your browser to measure dimensions; it is not sent to a server. Close the tab after checking customer photos on shared PCs."],
          },
        ],
      },
    ],
    focusTags: ["DPI Calculator", "Print Size Checker", "Required Pixels", "300 DPI", "Megapixel", "Photo Print"],
    howToTitle: "How to Use Photo DPI Calculator Online",
    howToSubtitle: "Use the Photo DPI Calculator Online workspace in the order below and check the live preview before downloading or printing.",
    steps: [
      {
        step: "Step 1",
        title: "Enter print size",
        desc: "Type width and height in millimetres for the print you plan.",
      },
      {
        step: "Step 2",
        title: "Set target DPI",
        desc: "Enter 300 for sharp photo print or 150 for large distant prints.",
      },
      {
        step: "Step 3",
        title: "Read required pixels",
        desc: "Note the pixel size your image should have.",
      },
      {
        step: "Step 4",
        title: "Or upload a photo",
        desc: "Upload an image to see its resolution, megapixels and print sizes at 150/300 DPI.",
      },
    ],
    howToProTip: "Pro tip: passport size 35×45 mm at 300 DPI equals about 413×531 px — remembering this one number answers half the counter's photo-size questions.",
    specs: [
      {
        label: "Inputs",
        value: "Width mm, height mm, target DPI",
        badge: "Calculator",
      },
      {
        label: "Default",
        value: "35 × 45 mm at 300 DPI",
        badge: "Passport",
      },
      {
        label: "Upload analysis",
        value: "Resolution and megapixels",
        badge: "Instant",
      },
      {
        label: "Print sizes",
        value: "At 300 DPI and 150 DPI",
        badge: "Both Shown",
      },
      {
        label: "Changes file",
        value: "No — calculation only",
        badge: "Honest",
      },
      {
        label: "Processing",
        value: "Browser only",
        badge: "No Upload",
      },
    ],
    faqs: [
      {
        q: "300 DPI par photo kitni badi print hogi?",
        a: "Upload the photo and read the Print Size @ 300 DPI line. That is the size at sharp print quality.",
      },
      {
        q: "Passport photo ke liye kitne pixel chahiye?",
        a: "35×45 mm at 300 DPI needs about 413×531 pixels, which is the calculator's default example.",
      },
      {
        q: "Kya ye tool photo ka DPI badal dega?",
        a: "No, it only calculates. Use the image resizer to change pixel dimensions if needed.",
      },
      {
        q: "150 DPI kab use karu?",
        a: "For large prints viewed from a distance, like banners. For photos and ID cards held in hand, use 300 DPI.",
      },
      {
        q: "WhatsApp photo badi print mein dhundli kyun aati hai?",
        a: "WhatsApp compresses images to fewer pixels, so the sharp print size becomes small. Ask for the original photo file.",
      },
      {
        q: "Photo upload hoti hai kya server par?",
        a: "No, dimensions are read locally in your browser.",
      },
    ],
    relatedSlugs: ["image-resizer", "passport-photo-maker", "image-metadata-viewer", "photo-enhancer"],
  },
  "image-color-picker": {
    badgeLabel: "Photo",
    h1: "Image Color Picker Online — Get HEX & RGB from Any Photo",
    subtitle: "Upload an image and click any pixel to get its exact HEX and RGB colour codes, with one-click copy of the HEX value.",
    trustPills: ["Click Any Pixel", "HEX + RGB", "Copy HEX Button"],
    workspaceTabs: ["Crosshair Cursor", "Colour Swatch", "RGB Display", "Copy to Clipboard"],
    aboutTitle: "About Image Color Picker Online",
    aboutSubtitle: "Photo ke kisi bhi rang ka code nikalo — practical guidance for cyber cafe, CSC, print shop and student use.",
    aboutIntroHeading: "Photo ke kisi bhi rang ka code nikalo",
    aboutIntroBody: "Designers, shop owners and students often need the exact colour from a logo, poster or product photo — 'yehi wala neela chahiye.' This picker loads the image on a canvas; click anywhere and it reads that pixel, showing a colour swatch, HEX code like #059669, and RGB values. A Copy HEX button puts the code on your clipboard for Canva, Photoshop, HTML/CSS or printing software. It reads one pixel at a time, so in photos with gradients or JPEG noise, nearby clicks can give slightly different codes — pick from a flat area of the colour.",
    advantagesHeading: "Real Controls in Image Color Picker Online",
    advantages: ["Click-to-pick on the image with crosshair cursor", "HEX code and RGB values displayed with a live colour swatch", "Copy HEX button with Copied confirmation", "Full-resolution canvas, so picking is pixel-accurate even when preview is scaled", "Accepts JPG, PNG, WebP and other browser-decodable images", "Pick again as many times as needed on the same image"],
    tableHeading: "Using the Colour Codes",
    tableHeaders: ["Code", "Format", "Where It Is Used"],
    tableRows: [
      {
        col1: "HEX",
        col2: "#RRGGBB, e.g. #059669",
        col3: "Websites, Canva, design tools",
      },
      {
        col1: "RGB",
        col2: "rgb(r, g, b)",
        col3: "CSS, documents, some print software",
      },
      {
        col1: "Swatch",
        col2: "Visual colour box",
        col3: "Confirm you picked the right shade",
      },
      {
        col1: "Copy HEX",
        col2: "Clipboard button",
        col3: "Paste directly into your design",
      },
    ],
    tipText: "Counter tip: for a logo colour, click the middle of a thick flat area, not the edge. Edge pixels are mixed with the background and give a dull, wrong shade.",
    aboutSections: [
      {
        heading: "Practical Use Cases — Image Color Picker Online",
        subBlocks: [
          {
            subHeading: "Matching shop and brand colours",
            paragraphs: ["When making a poster or visiting card, picking the colour from the customer's existing logo or board keeps the new design matching their brand."],
          },
          {
            subHeading: "Website and presentation design",
            paragraphs: ["Students and freelancers can lift exact colours from a reference image for websites, slides and social media creatives instead of guessing shades."],
          },
        ],
      },
      {
        heading: "Recommended Settings + Common Problems & Solutions — Image Color Picker Online",
        subBlocks: [
          {
            subHeading: "Recommended settings",
            paragraphs: ["Zoom your attention to flat colour areas and click once, then compare the swatch with the image. Copy the HEX immediately if you need it elsewhere. For print work, remember screen RGB colours can shift slightly on paper; do a small test print for important brand colours."],
          },
          {
            subHeading: "Common problems & solutions",
            paragraphs: ["Different codes on repeated clicks mean the area has gradient or JPEG noise; choose the most common-looking shade from a flat region. If the colour looks darker than expected, you may have clicked a shadow pixel. This tool gives HEX and RGB only — no palette extraction or HSL/CMYK values."],
          },
        ],
        includeTableAfter: true,
      },
      {
        heading: "Privacy & Security — Image Color Picker Online",
        subBlocks: [
          {
            subHeading: "Image stays local",
            paragraphs: ["The image is drawn in your browser for picking and is not uploaded. Client logos and photos remain on your computer."],
          },
        ],
      },
    ],
    focusTags: ["Color Picker", "HEX Code", "RGB Picker", "Logo Colour", "Design Tool", "Pixel Colour"],
    howToTitle: "How to Use Image Color Picker Online",
    howToSubtitle: "Use the Image Color Picker Online workspace in the order below and check the live preview before downloading or printing.",
    steps: [
      {
        step: "Step 1",
        title: "Upload the image",
        desc: "Select the logo, poster or photo containing the colour.",
      },
      {
        step: "Step 2",
        title: "Click the colour",
        desc: "Click a flat area of the exact shade you need.",
      },
      {
        step: "Step 3",
        title: "Read HEX and RGB",
        desc: "Check the swatch, HEX code and RGB values shown.",
      },
      {
        step: "Step 4",
        title: "Copy HEX",
        desc: "Click Copy HEX and paste the code into your design tool.",
      },
    ],
    howToProTip: "Pro tip: pick colours from the original logo file, not a WhatsApp-forwarded copy. Compression shifts shades and adds noise around edges.",
    specs: [
      {
        label: "Input",
        value: "JPG, PNG, WebP and similar images",
        badge: "Image",
      },
      {
        label: "Picking",
        value: "Single-pixel click, crosshair cursor",
        badge: "Precise",
      },
      {
        label: "Output codes",
        value: "HEX and RGB with swatch",
        badge: "2 Formats",
      },
      {
        label: "Copy",
        value: "One-click Copy HEX",
        badge: "Clipboard",
      },
      {
        label: "Palette",
        value: "Not extracted; one colour at a time",
        badge: "Honest",
      },
      {
        label: "Processing",
        value: "Browser canvas",
        badge: "No Upload",
      },
    ],
    faqs: [
      {
        q: "Logo ka exact colour code kaise milega?",
        a: "Upload the logo and click the middle of the coloured area. The HEX and RGB codes appear with a swatch.",
      },
      {
        q: "Har click par code thoda badal raha hai, kyun?",
        a: "Photos and JPEGs have noise and gradients, so nearby pixels differ slightly. Pick from a flat, solid area.",
      },
      {
        q: "HEX copy kaise karu?",
        a: "Click the Copy HEX button and paste wherever needed. RGB is shown for manual use.",
      },
      {
        q: "Print mein colour same aayega kya?",
        a: "Screen RGB and print colours can differ slightly. Test-print important brand colours first.",
      },
      {
        q: "Ek saath poori palette milegi?",
        a: "No, this tool picks one colour at a time. Click different areas to collect colours one by one.",
      },
      {
        q: "Image upload hoti hai kya?",
        a: "No, picking happens locally in your browser.",
      },
    ],
    relatedSlugs: ["image-border-maker", "image-watermark-tool", "photo-collage-maker", "image-format-converter"],
  },
  "image-watermark-tool": {
    badgeLabel: "Photo",
    h1: "Image Watermark Tool Online — Diagonal Text Watermark with Opacity",
    subtitle: "Add one diagonal text watermark across the centre of an image with custom text, colour, size and opacity, then download a PNG.",
    trustPills: ["Diagonal Centre Text", "Opacity 10–100%", "Colour + Size Control"],
    workspaceTabs: ["Watermark Text Field", "Size 12–120", "Opacity Slider", "PNG Download"],
    aboutTitle: "About Image Watermark Tool Online",
    aboutSubtitle: "Photo par apna naam tirchha likhkar surakshit karo — practical guidance for cyber cafe, CSC, print shop and student use.",
    aboutIntroHeading: "Photo par apna naam tirchha likhkar surakshit karo",
    aboutIntroBody: "Photographers, shopkeepers and cyber cafes share sample photos, designs and documents on WhatsApp — and shared images get reused without credit. This tool stamps one diagonal text watermark across the centre of the image, rotated for visibility, with your own text, colour, size (12–120) and opacity (10–100%). The default text reads CYBER CAFE SAMPLE, ready to replace with your shop name. It is a single centre watermark, not a tiled pattern or logo stamp, so place it over the important part of the image and keep opacity readable but not destructive.",
    advantagesHeading: "Real Controls in Image Watermark Tool Online",
    advantages: ["Custom watermark text field — shop name, SAMPLE, phone number, anything", "Colour picker for watermark text", "Size control from 12 to 120", "Opacity slider 10–100%, default 35% for a balanced see-through stamp", "Diagonal centre placement with live preview as you type", "Downloads watermarked.png at original dimensions"],
    tableHeading: "Opacity and Size Guide",
    tableHeaders: ["Setting", "Effect", "Recommendation"],
    tableRows: [
      {
        col1: "Opacity 20–35%",
        col2: "Visible but photo still clear",
        col3: "Sample photos and design previews",
      },
      {
        col1: "Opacity 40–60%",
        col2: "Strong protection, harder to ignore",
        col3: "Documents and price lists",
      },
      {
        col1: "Size by image width",
        col2: "Text should span the centre area",
        col3: "Increase size for large images",
      },
      {
        col1: "Contrasting colour",
        col2: "Readable on light and dark parts",
        col3: "Dark text on light photos, light text on dark",
      },
    ],
    tipText: "Counter tip: watermark the copy you share, never your only original. Keep the clean master safe and send the stamped version for approval or sample viewing.",
    aboutSections: [
      {
        heading: "Practical Use Cases — Image Watermark Tool Online",
        subBlocks: [
          {
            subHeading: "Sample design and photo sharing",
            paragraphs: ["Sending a design sample with SAMPLE or the shop name across it lets the customer approve the work while discouraging direct reuse before payment."],
          },
          {
            subHeading: "Shop product and document sharing",
            paragraphs: ["Product photos, rate lists and document copies shared on WhatsApp carry the shop's identity, so forwarded copies still advertise the source."],
          },
        ],
      },
      {
        heading: "Recommended Settings + Common Problems & Solutions — Image Watermark Tool Online",
        subBlocks: [
          {
            subHeading: "Recommended settings",
            paragraphs: ["Use short text — shop name or SAMPLE — at about 35% opacity, sized so it crosses the main subject. Check the preview on both light and dark areas of the photo and adjust colour for contrast."],
          },
          {
            subHeading: "Common problems & solutions",
            paragraphs: ["If the watermark is invisible on part of the image, change colour or raise opacity. If it destroys the photo view, lower opacity. Because it is a single centre stamp, determined cropping can remove it; it deters casual reuse rather than guaranteeing protection. There is no logo-image watermark or repeated tiling in this tool."],
          },
        ],
        includeTableAfter: true,
      },
      {
        heading: "Privacy & Security — Image Watermark Tool Online",
        subBlocks: [
          {
            subHeading: "Watermarking stays local",
            paragraphs: ["The image and text are combined in your browser without upload. Keep originals private and share only the watermarked copy."],
          },
        ],
      },
    ],
    focusTags: ["Watermark Tool", "Diagonal Watermark", "Sample Stamp", "Opacity Control", "Photo Protection", "Shop Name"],
    howToTitle: "How to Use Image Watermark Tool Online",
    howToSubtitle: "Use the Image Watermark Tool Online workspace in the order below and check the live preview before downloading or printing.",
    steps: [
      {
        step: "Step 1",
        title: "Upload the image",
        desc: "Select the photo or document image to protect.",
      },
      {
        step: "Step 2",
        title: "Type watermark text",
        desc: "Replace the default text with your shop name or SAMPLE.",
      },
      {
        step: "Step 3",
        title: "Set colour, size, opacity",
        desc: "Adjust until the stamp is readable but the image stays clear.",
      },
      {
        step: "Step 4",
        title: "Download PNG",
        desc: "Save watermarked.png and share that copy.",
      },
    ],
    howToProTip: "Pro tip: add your mobile number in the watermark for product photos. Every forward then carries your contact with it.",
    specs: [
      {
        label: "Text",
        value: "Custom single-line watermark",
        badge: "Editable",
      },
      {
        label: "Placement",
        value: "Diagonal across centre",
        badge: "Fixed",
      },
      {
        label: "Size",
        value: "12–120",
        badge: "Control",
      },
      {
        label: "Opacity",
        value: "10–100%, default 35%",
        badge: "Slider",
      },
      {
        label: "Output",
        value: "PNG at original size",
        badge: "Download",
      },
      {
        label: "Processing",
        value: "Browser canvas",
        badge: "No Upload",
      },
    ],
    faqs: [
      {
        q: "Photo par shop ka naam kaise likhu watermark mein?",
        a: "Upload the photo, type your shop name in the text field, set opacity, and download the PNG.",
      },
      {
        q: "Watermark halka ya gehra kaise karu?",
        a: "Use the opacity slider — lower for light, higher for strong. Around 35% suits most samples.",
      },
      {
        q: "Logo image watermark lagega kya?",
        a: "No, this tool stamps text only, one diagonal line across the centre.",
      },
      {
        q: "Watermark crop karke hataya ja sakta hai?",
        a: "A single centre stamp can be cropped out by a determined person. It deters casual reuse; keep originals private.",
      },
      {
        q: "Text ka colour badal sakta hu?",
        a: "Yes, use the colour picker next to the text field.",
      },
      {
        q: "Photo upload hoti hai kya?",
        a: "No, watermarking happens in your browser.",
      },
    ],
    relatedSlugs: ["image-border-maker", "photo-collage-maker", "image-color-picker", "aadhaar-pan-mask-tool"],
  },
  "image-border-maker": {
    badgeLabel: "Photo",
    h1: "Image Border Maker Online — Add Clean Frame Around Photos",
    subtitle: "Add a solid colour border around any image with width control from 4 to 100 pixels and colour picker, then download the framed PNG.",
    trustPills: ["Border 4–100 px", "Any Colour", "PNG Download"],
    workspaceTabs: ["Width Slider", "Colour Picker", "Live Preview", "Framed Output"],
    aboutTitle: "About Image Border Maker Online",
    aboutSubtitle: "Photo ke chaaron taraf saaf border lagao — practical guidance for cyber cafe, CSC, print shop and student use.",
    aboutIntroHeading: "Photo ke chaaron taraf saaf border lagao",
    aboutIntroBody: "A plain photo often looks unfinished on a poster, ID design, social post or print. This border maker adds a solid frame around the image — choose width from 4 to 100 pixels and any colour, watch the live preview, and download a PNG. The border is added outside the photo, so nothing in the image is covered or cropped; the final dimensions grow by twice the border width. White borders suit print and passport-style presentation, while brand colours suit shop posts. It makes one solid frame only — no double lines, rounded corners or decorative patterns.",
    advantagesHeading: "Real Controls in Image Border Maker Online",
    advantages: ["Border width slider 4–100 px with live preview", "Colour picker for any solid border colour, white by default", "Border added outside the image — photo content fully preserved", "Final size increases by 2× border width in both dimensions", "Accepts JPG, PNG, WebP and similar images", "Downloads bordered-image.png"],
    tableHeading: "Border Width Guide",
    tableHeaders: ["Width", "Look", "Use For"],
    tableRows: [
      {
        col1: "4–12 px",
        col2: "Thin clean outline",
        col3: "Documents, ID photos, screenshots",
      },
      {
        col1: "16–32 px",
        col2: "Clear frame",
        col3: "Social posts and catalogue photos",
      },
      {
        col1: "40–70 px",
        col2: "Bold poster-style frame",
        col3: "Offers and announcement images",
      },
      {
        col1: "80–100 px",
        col2: "Very wide mat effect",
        col3: "Artistic presentation; check final size",
      },
    ],
    tipText: "Counter tip: if the framed photo must fit an exact pixel size later, account for the added border. A 20 px border adds 40 px to both width and height.",
    aboutSections: [
      {
        heading: "Practical Use Cases — Image Border Maker Online",
        subBlocks: [
          {
            subHeading: "Print and presentation photos",
            paragraphs: ["A white border gives printed photos a finished edge and a safe margin for handling, albums and framing."],
          },
          {
            subHeading: "Social media and shop posts",
            paragraphs: ["A brand-coloured frame makes product and offer photos recognisable in a feed and keeps a consistent look across posts."],
          },
        ],
      },
      {
        heading: "Recommended Settings + Common Problems & Solutions — Image Border Maker Online",
        subBlocks: [
          {
            subHeading: "Recommended settings",
            paragraphs: ["Start near 24 px (the default) in white for print, or pick the shop colour for posts. Check contrast: light photos need a slightly darker border to be visible, dark photos suit white. Download PNG to keep edges crisp."],
          },
          {
            subHeading: "Common problems & solutions",
            paragraphs: ["If the border seems missing on a white photo with white border, it is there but invisible against the page — choose a light grey or colour. If final dimensions surprise a portal, resize after framing. Rounded corners and double borders are not available here; this is a single solid frame."],
          },
        ],
        includeTableAfter: true,
      },
      {
        heading: "Privacy & Security — Image Border Maker Online",
        subBlocks: [
          {
            subHeading: "Framing done locally",
            paragraphs: ["The border is drawn in your browser without uploading the photo. Customer images remain on your computer."],
          },
        ],
      },
    ],
    focusTags: ["Border Maker", "Photo Frame", "Solid Border", "Colour Frame", "PNG Download", "Print Photo"],
    howToTitle: "How to Use Image Border Maker Online",
    howToSubtitle: "Use the Image Border Maker Online workspace in the order below and check the live preview before downloading or printing.",
    steps: [
      {
        step: "Step 1",
        title: "Upload the image",
        desc: "Select the photo to frame; preview appears.",
      },
      {
        step: "Step 2",
        title: "Set border width",
        desc: "Move the slider between 4 and 100 px.",
      },
      {
        step: "Step 3",
        title: "Pick border colour",
        desc: "Choose white for print or a brand colour for posts.",
      },
      {
        step: "Step 4",
        title: "Download PNG",
        desc: "Save bordered-image.png at the new dimensions.",
      },
    ],
    howToProTip: "Pro tip: use the same border width and colour for a full product series. Consistency makes a small shop catalogue look professionally designed.",
    specs: [
      {
        label: "Width",
        value: "4–100 px slider",
        badge: "Control",
      },
      {
        label: "Colour",
        value: "Any solid colour",
        badge: "Picker",
      },
      {
        label: "Placement",
        value: "Outside image, no cropping",
        badge: "Safe",
      },
      {
        label: "Size change",
        value: "+2× width on each dimension",
        badge: "Note",
      },
      {
        label: "Output",
        value: "PNG download",
        badge: "Crisp",
      },
      {
        label: "Processing",
        value: "Browser canvas",
        badge: "No Upload",
      },
    ],
    faqs: [
      {
        q: "Photo par border kaise lagega?",
        a: "Upload the photo, set width and colour, and download the framed PNG.",
      },
      {
        q: "Border se photo cut hogi kya?",
        a: "No. The border is added outside, so the full photo remains visible and dimensions increase.",
      },
      {
        q: "Border ka colour kaise badlu?",
        a: "Use the colour picker beside the width slider.",
      },
      {
        q: "Double ya design wala border milega?",
        a: "No, this tool makes one solid frame only.",
      },
      {
        q: "Final size kitna badhega?",
        a: "Width and height each grow by twice the border width — a 24 px border adds 48 px to both.",
      },
      {
        q: "Photo upload hoti hai kya?",
        a: "No, framing happens locally in your browser.",
      },
    ],
    relatedSlugs: ["photo-collage-maker", "image-watermark-tool", "image-color-picker", "photo-enhancer"],
  },
  "photo-enhancer": {
    badgeLabel: "Photo",
    h1: "Photo Enhancer Online — Brightness, Contrast & Saturation Sliders",
    subtitle: "Brighten dull photos and boost colour with brightness, contrast and saturation sliders, then download the enhanced JPG.",
    trustPills: ["3 Sliders", "Live Preview", "JPG Download"],
    workspaceTabs: ["Brightness 50–200%", "Contrast 50–200%", "Saturation 0–200%", "Enhanced JPG"],
    aboutTitle: "About Photo Enhancer Online",
    aboutSubtitle: "Dhundli aur pheeki photo ko chamkao — practical guidance for cyber cafe, CSC, print shop and student use.",
    aboutIntroHeading: "Dhundli aur pheeki photo ko chamkao",
    aboutIntroBody: "Mobile photos taken indoors often look dull, dark or washed out — and customers still want them printed or used in forms. This enhancer gives three honest sliders: Brightness (50–200%), Contrast (50–200%) and Saturation (0–200%), starting from a mild preset of 105/108/105 that lifts most photos slightly. Adjust while watching the live preview and download an enhanced JPG. It is colour and light adjustment, not AI restoration: it cannot sharpen a blurred face, remove noise, or recover detail lost in a tiny compressed image.",
    advantagesHeading: "Real Controls in Photo Enhancer Online",
    advantages: ["Brightness slider 50–200% for dark or over-bright photos", "Contrast slider 50–200% to separate light and dark areas", "Saturation slider 0–200% for colour strength; 0 gives black-and-white effect", "Sensible starting preset: brightness 105%, contrast 108%, saturation 105%", "Live preview on every slider move", "Downloads enhanced-photo.jpg at original dimensions"],
    tableHeading: "Slider Starting Points",
    tableHeaders: ["Photo Problem", "Try This", "Watch Out"],
    tableRows: [
      {
        col1: "Dark indoor photo",
        col2: "Brightness 115–130%, contrast 110%",
        col3: "Faces washing out to white",
      },
      {
        col1: "Dull, flat colours",
        col2: "Saturation 120–140%, contrast 110%",
        col3: "Skin turning orange/red",
      },
      {
        col1: "Washed-out bright photo",
        col2: "Brightness 90%, contrast 115%",
        col3: "Shadows becoming pure black",
      },
      {
        col1: "Old faded print scan",
        col2: "Contrast 120%, saturation 115%",
        col3: "Dust and scratches becoming clearer too",
      },
    ],
    tipText: "Counter tip: adjust one slider at a time and stop early. A photo that looks exciting on screen often prints too dark or too red; mild enhancement prints most naturally.",
    aboutSections: [
      {
        heading: "Practical Use Cases — Photo Enhancer Online",
        subBlocks: [
          {
            subHeading: "Passport and form photos",
            paragraphs: ["A slightly brighter, clearer portrait prints better and looks more presentable on applications, as long as the face still looks natural and unchanged."],
          },
          {
            subHeading: "Shop product and social photos",
            paragraphs: ["Product colours that pop a little sell better on WhatsApp and social posts. Saturation and contrast lifts make ordinary phone shots look deliberate."],
          },
        ],
      },
      {
        heading: "Recommended Settings + Common Problems & Solutions — Photo Enhancer Online",
        subBlocks: [
          {
            subHeading: "Recommended settings",
            paragraphs: ["Begin from the default preset and move sliders in small steps. Keep skin tones natural — if faces look orange, saturation is too high. Compare with the original by remembering the starting look before downloading."],
          },
          {
            subHeading: "Common problems & solutions",
            paragraphs: ["Blur remains blur; enhancement cannot create sharpness, so retake important photos. Grain becomes more visible as contrast rises on night photos. If colours band or faces blow out, you have gone too far — bring sliders back toward 100%. Output is JPG, so repeated enhancing and re-saving slowly reduces quality; work from the original each time."],
          },
        ],
        includeTableAfter: true,
      },
      {
        heading: "Privacy & Security — Photo Enhancer Online",
        subBlocks: [
          {
            subHeading: "Enhancement stays local",
            paragraphs: ["Sliders apply in your browser without uploading the photo. Personal portraits remain on your computer; clear downloads from shared PCs."],
          },
        ],
      },
    ],
    focusTags: ["Photo Enhancer", "Brightness Contrast", "Saturation", "Dull Photo Fix", "JPG Download", "Print Photo"],
    howToTitle: "How to Use Photo Enhancer Online",
    howToSubtitle: "Use the Photo Enhancer Online workspace in the order below and check the live preview before downloading or printing.",
    steps: [
      {
        step: "Step 1",
        title: "Upload the photo",
        desc: "Select the dull or dark image; preview appears with mild preset applied.",
      },
      {
        step: "Step 2",
        title: "Adjust brightness and contrast",
        desc: "Lift light first, then contrast, in small steps.",
      },
      {
        step: "Step 3",
        title: "Adjust saturation",
        desc: "Boost colour until it looks lively but skin stays natural.",
      },
      {
        step: "Step 4",
        title: "Download enhanced JPG",
        desc: "Save enhanced-photo.jpg and compare with the original.",
      },
    ],
    howToProTip: "Pro tip: for print jobs, enhance slightly less than screen-perfect. Ink on paper darkens mid-tones, so a touch of extra brightness helps.",
    specs: [
      {
        label: "Brightness",
        value: "50–200%, default 105%",
        badge: "Slider",
      },
      {
        label: "Contrast",
        value: "50–200%, default 108%",
        badge: "Slider",
      },
      {
        label: "Saturation",
        value: "0–200%, default 105%",
        badge: "Slider",
      },
      {
        label: "Output",
        value: "JPG, original dimensions",
        badge: "Download",
      },
      {
        label: "AI upscale",
        value: "Not included",
        badge: "Honest",
      },
      {
        label: "Processing",
        value: "Browser canvas",
        badge: "No Upload",
      },
    ],
    faqs: [
      {
        q: "Photo dark hai, bright kaise karu?",
        a: "Raise Brightness slowly, then add a little Contrast so the photo does not look washed out.",
      },
      {
        q: "Colours pheeke lag rahe hain?",
        a: "Increase Saturation in small steps. Stop before skin looks orange.",
      },
      {
        q: "Blur photo sharp ho jayegi kya?",
        a: "No. This tool adjusts light and colour only; it cannot sharpen blur or add missing detail.",
      },
      {
        q: "Black and white kar sakta hu yahi se?",
        a: "Yes, set Saturation to 0 for a black-and-white effect, though the grayscale tool has dedicated modes.",
      },
      {
        q: "Output format kya milega?",
        a: "An enhanced JPG at the original dimensions.",
      },
      {
        q: "Photo upload hoti hai kya?",
        a: "No, enhancement happens in your browser.",
      },
    ],
    relatedSlugs: ["image-grayscale-converter", "document-whiten-enhancer", "image-blur-tool", "passport-photo-maker"],
  },
  "image-grayscale-converter": {
    badgeLabel: "Photo",
    h1: "Image Grayscale Converter Online — B/W, Sepia & Xerox Modes",
    subtitle: "Convert colour images to black-and-white grayscale, warm sepia, or high-contrast Xerox mode, then download the JPG.",
    trustPills: ["3 Modes", "Live Preview", "JPG Download"],
    workspaceTabs: ["B/W Grayscale", "Warm Sepia", "High-Contrast Xerox", "Mode Buttons"],
    aboutTitle: "About Image Grayscale Converter Online",
    aboutSubtitle: "Rangin photo ko black-white ya xerox style banao — practical guidance for cyber cafe, CSC, print shop and student use.",
    aboutIntroHeading: "Rangin photo ko black-white ya xerox style banao",
    aboutIntroBody: "Some jobs need colour removed: a document copy for Xerox printing, a black-and-white photo for a form, or a sepia version for a vintage look. This converter offers three one-tap modes — B/W Grayscale for true black-and-white, Warm Sepia for an old-photo tone, and High-Contrast Xerox which pushes contrast and brightness for photocopy-style output. Preview updates instantly and download saves a JPG at original dimensions. The Xerox mode helps text stand out on copies, but it is still a filter on your image; a very light original may need whitening first.",
    advantagesHeading: "Real Controls in Image Grayscale Converter Online",
    advantages: ["B/W Grayscale mode for clean black-and-white conversion", "Warm Sepia mode for vintage brown-tone photos", "High-Contrast Xerox mode (grayscale with strong contrast and brightness)", "One-tap mode buttons with instant live preview", "Original dimensions preserved", "Downloads grayscale-image.jpg"],
    tableHeading: "Mode Selection Guide",
    tableHeaders: ["Mode", "Look", "Best For"],
    tableRows: [
      {
        col1: "B/W Grayscale",
        col2: "Natural black-and-white tones",
        col3: "Forms, documents, classic photos",
      },
      {
        col1: "Warm Sepia",
        col2: "Brown vintage tone",
        col3: "Old-photo effect, invitations, nostalgia posts",
      },
      {
        col1: "High-Contrast Xerox",
        col2: "Bold black text, bright background",
        col3: "Photocopy preparation and print copies",
      },
      {
        col1: "Colour original",
        col2: "Keep a backup",
        col3: "Reconvert differently later if needed",
      },
    ],
    tipText: "Counter tip: for document Xerox work, try High-Contrast Xerox first and check stamps and signatures. If light stamps vanish, use plain Grayscale instead.",
    aboutSections: [
      {
        heading: "Practical Use Cases — Image Grayscale Converter Online",
        subBlocks: [
          {
            subHeading: "Xerox and document copies",
            paragraphs: ["Converting a colour document photo to high-contrast black-and-white before printing gives cleaner photocopies and saves colour toner."],
          },
          {
            subHeading: "Forms and classic photo needs",
            paragraphs: ["Where a black-and-white photo is asked, grayscale mode produces it instantly from the colour original without a studio visit."],
          },
        ],
      },
      {
        heading: "Recommended Settings + Common Problems & Solutions — Image Grayscale Converter Online",
        subBlocks: [
          {
            subHeading: "Recommended settings",
            paragraphs: ["Use Grayscale for photos and forms, Xerox mode for text documents, and Sepia only for creative effect. Always keep the colour original; conversion here creates a new JPG copy."],
          },
          {
            subHeading: "Common problems & solutions",
            paragraphs: ["If text breaks up in Xerox mode, contrast is too strong for that scan — switch to Grayscale or whiten the document first. Sepia on documents looks unprofessional; reserve it for photos. Output is JPG, so fine text may soften slightly; start from the largest original available."],
          },
        ],
        includeTableAfter: true,
      },
      {
        heading: "Privacy & Security — Image Grayscale Converter Online",
        subBlocks: [
          {
            subHeading: "Conversion stays local",
            paragraphs: ["Mode filters apply in your browser without uploading the image. Document copies should be deleted from shared PCs after printing."],
          },
        ],
      },
    ],
    focusTags: ["Grayscale Converter", "Black and White", "Sepia Photo", "Xerox Mode", "B/W Photo", "JPG Download"],
    howToTitle: "How to Use Image Grayscale Converter Online",
    howToSubtitle: "Use the Image Grayscale Converter Online workspace in the order below and check the live preview before downloading or printing.",
    steps: [
      {
        step: "Step 1",
        title: "Upload the image",
        desc: "Select the colour photo or document.",
      },
      {
        step: "Step 2",
        title: "Choose a mode",
        desc: "Tap B/W Grayscale, Warm Sepia or High-Contrast Xerox.",
      },
      {
        step: "Step 3",
        title: "Check the preview",
        desc: "Confirm text, stamps and faces look right in the chosen mode.",
      },
      {
        step: "Step 4",
        title: "Download JPG",
        desc: "Save grayscale-image.jpg for print or upload.",
      },
    ],
    howToProTip: "Pro tip: convert to Xerox mode before printing multiple document copies — bold text photocopies cleanly generation after generation.",
    specs: [
      {
        label: "Modes",
        value: "Grayscale, Sepia, Xerox",
        badge: "3 Options",
      },
      {
        label: "Xerox effect",
        value: "Grayscale + contrast 175% + brightness 110%",
        badge: "Bold",
      },
      {
        label: "Dimensions",
        value: "Original size preserved",
        badge: "No Resize",
      },
      {
        label: "Output",
        value: "JPG download",
        badge: "Print Ready",
      },
      {
        label: "Processing",
        value: "Browser canvas filter",
        badge: "No Upload",
      },
      {
        label: "Input",
        value: "JPG, PNG, WebP and similar",
        badge: "Image",
      },
    ],
    faqs: [
      {
        q: "Photo black and white kaise karu?",
        a: "Upload it and tap B/W Grayscale, then download the JPG.",
      },
      {
        q: "Sepia mode kya karta hai?",
        a: "It gives a warm brown vintage tone, like an old photograph.",
      },
      {
        q: "Xerox mode kab use karu?",
        a: "For document copies where bold black text and bright background help photocopy clarity.",
      },
      {
        q: "Stamp gayab ho raha hai Xerox mode mein?",
        a: "Contrast may be too strong for a light stamp. Use plain Grayscale mode instead.",
      },
      {
        q: "Original colour photo safe rahegi?",
        a: "Yes, conversion creates a new JPG copy; your original file is unchanged.",
      },
      {
        q: "Image upload hoti hai kya?",
        a: "No, conversion happens locally in your browser.",
      },
    ],
    relatedSlugs: ["photo-enhancer", "document-whiten-enhancer", "image-format-converter", "jpg-to-pdf"],
  },
  "image-blur-tool": {
    badgeLabel: "Photo",
    h1: "Image Blur Tool Online — Adjustable Blur for Privacy & Backgrounds",
    subtitle: "Apply adjustable whole-image blur from 1 to 30 pixels for privacy sharing or soft background effects, then download a PNG.",
    trustPills: ["Blur 1–30 px", "Live Preview", "PNG Download"],
    workspaceTabs: ["Intensity Slider", "Whole-Image Blur", "Privacy Sharing", "Soft Effect"],
    aboutTitle: "About Image Blur Tool Online",
    aboutSubtitle: "Photo ko dhundla karo, privacy ya style ke liye — practical guidance for cyber cafe, CSC, print shop and student use.",
    aboutIntroHeading: "Photo ko dhundla karo, privacy ya style ke liye",
    aboutIntroBody: "Sometimes a photo must be shared without showing everything clearly — a document screenshot for discussion, a sample design, or a soft blurred background image for a poster. This tool applies blur across the whole image with an intensity slider from 1 to 30 pixels and a live preview. Be clear about its limit: blur covers the entire image evenly. There is no brush to blur only a face, number plate or account number while keeping the rest sharp. For hiding one detail, crop it out or cover it with a mask tool instead; use this blur when the whole image should be soft.",
    advantagesHeading: "Real Controls in Image Blur Tool Online",
    advantages: ["Blur intensity slider 1–30 px, default 8 px", "Live preview as you move the slider", "Whole-image even blur — simple and predictable", "Original dimensions preserved", "Accepts JPG, PNG, WebP and similar images", "Downloads blurred-image.png"],
    tableHeading: "Blur Intensity Guide",
    tableHeaders: ["Intensity", "Effect", "Use For"],
    tableRows: [
      {
        col1: "1–4 px",
        col2: "Slight softness, details still visible",
        col3: "Gentle background softening",
      },
      {
        col1: "5–12 px",
        col2: "Clearly blurred, shapes recognisable",
        col3: "Sample previews and design backgrounds",
      },
      {
        col1: "13–30 px",
        col2: "Heavy blur, text unreadable",
        col3: "Privacy sharing of full screenshots",
      },
      {
        col1: "Check at 100%",
        col2: "Zoom mentally on smallest text",
        col3: "Confirm nothing sensitive remains readable",
      },
    ],
    tipText: "Counter tip: after blurring, look specifically for numbers, names and QR codes. If any digit is still guessable, raise the intensity — privacy blur must defeat reading, not just look soft.",
    aboutSections: [
      {
        heading: "Practical Use Cases — Image Blur Tool Online",
        subBlocks: [
          {
            subHeading: "Privacy-safe sharing",
            paragraphs: ["Sharing a full screenshot or document image for discussion becomes safer when the entire image is heavily blurred and only layout or context matters."],
          },
          {
            subHeading: "Design backgrounds",
            paragraphs: ["A blurred photo makes a ready background for posters, quotes and social posts where text sits on top and the photo should not compete."],
          },
        ],
      },
      {
        heading: "Recommended Settings + Common Problems & Solutions — Image Blur Tool Online",
        subBlocks: [
          {
            subHeading: "Recommended settings",
            paragraphs: ["For privacy, start around 15–20 px and verify small text is unreadable. For design backgrounds, 6–12 px usually keeps colours and mood while softening detail. Download PNG to avoid extra compression artefacts on the blurred result."],
          },
          {
            subHeading: "Common problems & solutions",
            paragraphs: ["If only one area needs hiding, this whole-image blur is the wrong tool — crop or mask that area instead. Edges may look lighter because blur spreads edge pixels; frame or crop the result if needed. Blur is not reversible protection for highly sensitive data; when in doubt, do not share the image at all."],
          },
        ],
        includeTableAfter: true,
      },
      {
        heading: "Privacy & Security — Image Blur Tool Online",
        subBlocks: [
          {
            subHeading: "Blurring stays local",
            paragraphs: ["Blur applies in your browser without uploading the image. Still treat the original as sensitive and share only the blurred copy."],
          },
        ],
      },
    ],
    focusTags: ["Image Blur", "Privacy Blur", "Blur Photo", "Background Blur", "PNG Download", "Intensity Slider"],
    howToTitle: "How to Use Image Blur Tool Online",
    howToSubtitle: "Use the Image Blur Tool Online workspace in the order below and check the live preview before downloading or printing.",
    steps: [
      {
        step: "Step 1",
        title: "Upload the image",
        desc: "Select the photo or screenshot to blur.",
      },
      {
        step: "Step 2",
        title: "Set intensity",
        desc: "Move the slider between 1 and 30 px while watching the preview.",
      },
      {
        step: "Step 3",
        title: "Verify privacy",
        desc: "Check names, numbers and QR codes are unreadable if privacy is the goal.",
      },
      {
        step: "Step 4",
        title: "Download PNG",
        desc: "Save blurred-image.png and share only that copy.",
      },
    ],
    howToProTip: "Pro tip: blur, download, then view the file at full size once before sending. Preview thumbnails hide readable details that full size reveals.",
    specs: [
      {
        label: "Intensity",
        value: "1–30 px slider, default 8 px",
        badge: "Control",
      },
      {
        label: "Coverage",
        value: "Whole image evenly",
        badge: "No Brush",
      },
      {
        label: "Dimensions",
        value: "Original size preserved",
        badge: "No Resize",
      },
      {
        label: "Output",
        value: "PNG download",
        badge: "Download",
      },
      {
        label: "Selective blur",
        value: "Not supported",
        badge: "Honest",
      },
      {
        label: "Processing",
        value: "Browser canvas filter",
        badge: "No Upload",
      },
    ],
    faqs: [
      {
        q: "Photo blur kaise karu?",
        a: "Upload the image and move the Blur Intensity slider until the preview looks right, then download.",
      },
      {
        q: "Sirf face ya number blur hoga kya?",
        a: "No. Blur applies to the whole image; there is no selective brush. Crop or mask a single detail instead.",
      },
      {
        q: "Privacy ke liye kitna blur rakhu?",
        a: "Start at 15–20 px and confirm the smallest text and numbers are completely unreadable at full size.",
      },
      {
        q: "Blur hatakar original wapas milega?",
        a: "No, the downloaded blurred PNG cannot be unblurred. Keep your original file safe separately.",
      },
      {
        q: "Output format kya hai?",
        a: "A PNG at the original dimensions.",
      },
      {
        q: "Image upload hoti hai kya?",
        a: "No, blurring happens locally in your browser.",
      },
    ],
    relatedSlugs: ["aadhaar-pan-mask-tool", "photo-enhancer", "image-grayscale-converter", "image-watermark-tool"],
  },
  "image-metadata-viewer": {
    badgeLabel: "Photo",
    h1: "Image Metadata Viewer Online — Size, Dimensions & Clean Copy",
    subtitle: "View an image's file name, size, pixel dimensions and MIME type, then download a re-saved clean JPG copy without embedded metadata.",
    trustPills: ["Name • Size • Dimensions", "MIME Type Shown", "Clean Copy Download"],
    workspaceTabs: ["File Info Cards", "Strip Metadata Button", "JPG Re-save", "Local Reading"],
    aboutTitle: "About Image Metadata Viewer Online",
    aboutSubtitle: "Photo ki basic jaankari dekho, saaf copy banao — practical guidance for cyber cafe, CSC, print shop and student use.",
    aboutIntroHeading: "Photo ki basic jaankari dekho, saaf copy banao",
    aboutIntroBody: "Before uploading or sharing a photo, operators often need basic facts: kitne KB hai, dimensions kya hain, format kaun sa hai. This viewer shows four things clearly — file name, file size in KB, pixel dimensions, and MIME type. It does not parse deep EXIF data like camera model, GPS location or date taken, so do not expect those details here. Its second job is privacy: the Strip EXIF Metadata button re-saves the image through a canvas as a JPG, producing a clean copy without the embedded metadata the original carried. That re-save also means JPG compression is applied and transparency is lost.",
    advantagesHeading: "Real Controls in Image Metadata Viewer Online",
    advantages: ["File name, file size (KB), dimensions (px) and MIME type in clear info cards", "Loaded image preview with dimensions confirmed from the actual pixels", "Strip EXIF Metadata & Download Clean Copy button", "Clean copy is re-encoded as JPG through canvas, leaving embedded metadata behind", "Accepts JPG, PNG, WebP and other browser-decodable images", "All reading and re-saving happens locally"],
    tableHeading: "What This Viewer Shows — and Does Not",
    tableHeaders: ["Information", "Shown Here?", "Note"],
    tableRows: [
      {
        col1: "File name and size KB",
        col2: "Yes",
        col3: "Useful for portal KB checks",
      },
      {
        col1: "Pixel dimensions",
        col2: "Yes",
        col3: "Width × height from the image itself",
      },
      {
        col1: "MIME type",
        col2: "Yes",
        col3: "Real format type, e.g. image/jpeg",
      },
      {
        col1: "Camera, GPS, date EXIF",
        col2: "No",
        col3: "Deep EXIF parsing is not included",
      },
    ],
    tipText: "Counter tip: use this page as a quick pre-upload check — dimensions and KB in one glance — then resize or compress if the portal limits differ.",
    aboutSections: [
      {
        heading: "Practical Use Cases — Image Metadata Viewer Online",
        subBlocks: [
          {
            subHeading: "Pre-upload checking",
            paragraphs: ["Students can verify photo dimensions and KB before starting a long form, instead of discovering rejection at the final upload step."],
          },
          {
            subHeading: "Privacy-conscious sharing",
            paragraphs: ["Before sharing a photo publicly, downloading the clean re-saved copy removes embedded metadata that the original file may carry, reducing accidental information leakage."],
          },
        ],
      },
      {
        heading: "Recommended Settings + Common Problems & Solutions — Image Metadata Viewer Online",
        subBlocks: [
          {
            subHeading: "Recommended settings",
            paragraphs: ["Check dimensions and KB against your requirement first. If you only need information, do not download anything. If you need a clean copy, use the strip button and verify the JPG looks correct, especially if the original was PNG with transparency."],
          },
          {
            subHeading: "Common problems & solutions",
            paragraphs: ["If camera or location details do not appear, that is expected — this viewer shows basic file information only. If the clean copy looks slightly softer, JPG re-encoding is the cause; keep the original for print. The clean file name starts with clean- and is a JPG even if the original name suggested another format, so rename it clearly before sharing."],
          },
        ],
        includeTableAfter: true,
      },
      {
        heading: "Privacy & Security — Image Metadata Viewer Online",
        subBlocks: [
          {
            subHeading: "Metadata handling and privacy",
            paragraphs: ["The image is read and re-saved in your browser; it is not uploaded for inspection. The clean copy helps privacy, but the image content itself may still show faces, boards or documents — check what is visible before sharing."],
          },
        ],
      },
    ],
    focusTags: ["Metadata Viewer", "Image Size KB", "Dimensions Check", "MIME Type", "Strip EXIF", "Clean Copy"],
    howToTitle: "How to Use Image Metadata Viewer Online",
    howToSubtitle: "Use the Image Metadata Viewer Online workspace in the order below and check the live preview before downloading or printing.",
    steps: [
      {
        step: "Step 1",
        title: "Upload the image",
        desc: "Select the photo whose details you want to check.",
      },
      {
        step: "Step 2",
        title: "Read the info cards",
        desc: "Note file name, size KB, dimensions and MIME type.",
      },
      {
        step: "Step 3",
        title: "Decide next step",
        desc: "Resize or compress if limits differ, or proceed to upload.",
      },
      {
        step: "Step 4",
        title: "Download clean copy if needed",
        desc: "Use Strip EXIF Metadata to save a re-encoded JPG without embedded metadata.",
      },
    ],
    howToProTip: "Pro tip: check metadata here before converting formats. Knowing the real MIME type explains why a file renamed to .jpg still behaves like a PNG.",
    specs: [
      {
        label: "Shown",
        value: "Name, size KB, dimensions, MIME type",
        badge: "4 Cards",
      },
      {
        label: "Deep EXIF",
        value: "Camera/GPS/date not parsed",
        badge: "Honest",
      },
      {
        label: "Clean copy",
        value: "Canvas re-save as JPG",
        badge: "Metadata Left Behind",
      },
      {
        label: "Transparency",
        value: "Lost in clean JPG copy",
        badge: "Note",
      },
      {
        label: "Preview",
        value: "Loaded image shown",
        badge: "Visual Check",
      },
      {
        label: "Processing",
        value: "Browser only",
        badge: "No Upload",
      },
    ],
    faqs: [
      {
        q: "Photo ke dimensions aur KB kaise pata chalega?",
        a: "Upload the image and read the info cards — dimensions in pixels and size in KB are shown immediately.",
      },
      {
        q: "Camera aur location (GPS) dikhega kya?",
        a: "No. This viewer shows basic file information only; deep EXIF details like camera model, GPS and date are not parsed.",
      },
      {
        q: "Strip metadata se kya hoga?",
        a: "The image is re-saved as a fresh JPG through canvas, so embedded metadata from the original is not carried into the clean copy.",
      },
      {
        q: "Clean copy PNG milegi ya JPG?",
        a: "The clean copy is a JPG. Transparency from a PNG original will be lost in that copy.",
      },
      {
        q: "File ka asli format kaise jaanu?",
        a: "Check the MIME type card — it reflects the real image type, not just the file name extension.",
      },
      {
        q: "Photo server par upload hoti hai kya?",
        a: "No, reading and re-saving happen locally in your browser.",
      },
    ],
    relatedSlugs: ["photo-dpi-calculator", "image-format-converter", "image-resizer", "file-inspector-hash"],
  },
};
