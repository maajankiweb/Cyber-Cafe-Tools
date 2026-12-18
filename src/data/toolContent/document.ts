import type { ToolPageCustomContent } from "../toolPageContent";

export const DOCUMENT_CONTENT: Record<string, ToolPageCustomContent> = {
  "cash-receipt-generator": {
    badgeLabel: "Shop Billing",
    h1: "Cash Receipt Generator Online – Print Shop Receipts Free",
    subtitle:
      "Type shop name, customer name and items with quantity and rate. The total is calculated automatically and the receipt is ready to print from your browser.",
    trustPills: ["Auto Total Calculation", "Add / Remove Items", "No Sign-Up Needed"],
    workspaceTabs: ["Item-wise Qty × Rate", "Live Receipt Preview", "Date on Receipt", "Print Receipt"],
    aboutTitle: "About Cash Receipt Generator",
    aboutSubtitle: "A simple printed receipt (rasid) for counter payments at cyber cafes, CSC centres and print shops.",
    aboutIntroHeading: "Give a Clear Receipt for Every Counter Payment",
    aboutIntroBody:
      "Customers often ask for a receipt after paying for passport photos, online form submission, printouts or lamination. This tool lets the operator type the shop name, customer name and each service with quantity and rate, see a clean live preview with today's date and ₹-formatted amounts, and print it. It is a printable receipt only — it does not save records, maintain accounts or file GST.",
    advantagesHeading: "Why Counter Operators Use This Receipt Maker",
    advantages: [
      "Quantity × rate amount and grand total are calculated automatically, so manual addition mistakes are avoided",
      "Add as many service rows as needed with Add Item, or remove a wrong row with the delete icon",
      "Live preview shows exactly how the printed receipt table will look, with today's date and amounts formatted in ₹ with two decimals",
      "Sample rows for photo, form and print work can be edited in seconds for the next customer",
      "No account or installation — open the page, type, and print",
    ],
    tableHeading: "Receipt Fields at a Glance",
    tableHeaders: ["Field", "What You Enter", "Why It Helps"],
    tableRows: [
      { col1: "Shop & Customer Name", col2: "Your shop name and the customer's name", col3: "Customer knows where the payment was made" },
      { col1: "Item Rows", col2: "Service name, quantity and rate in rupees", col3: "Each charge is shown separately, no dispute later" },
      { col1: "Total Paid", col2: "Calculated automatically from all rows", col3: "No calculator needed at a busy counter" },
      { col1: "Output", col2: "Browser print of the receipt preview", col3: "Works on any normal A4 or shop printer" },
    ],
    tipText:
      "Tip: Keep service names short and clear, like 'Passport Photo 8 Copies', so the customer understands every charge without asking.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Cyber Cafe and CSC Counter Payments",
            paragraphs: [
              "Use it when a customer pays for a mix of services — for example a form submission plus colour printouts — and wants one receipt showing the breakup instead of only a verbal total.",
            ],
          },
          {
            subHeading: "Small Shops and Service Providers",
            paragraphs: [
              "Photocopy shops, mobile recharge counters, coaching centres collecting a small fee, or repair shops can print a basic cash receipt without buying billing software or a receipt book.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Before Printing",
            paragraphs: [
              "Check the customer name spelling, each quantity and rate, and the Total Paid amount in the preview. In the browser print dialog, turn off 'Headers and footers' for a cleaner page.",
            ],
          },
          {
            subHeading: "Common Problems and Solutions",
            paragraphs: [
              "If the total looks wrong, check for an extra sample row you forgot to delete or edit. Today's date is shown automatically on the receipt and amounts are formatted as ₹ with two decimals (Indian numbering). There is no receipt-number, discount, GST or payment-mode field, so write those by hand on the printed copy if your shop needs them. Nothing is saved after you close the tab, so print or note the details before serving the next customer.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Typed Data Stays in Your Browser",
            paragraphs: [
              "Shop name, customer name and item details are processed locally in your browser and are not uploaded to a server. The tool does not use localStorage, so refreshing or closing the page clears the receipt.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Cash Receipt", "Shop Receipt Maker", "Rasid Generator", "Counter Billing", "Print Receipt"],
    howToTitle: "How to Make a Cash Receipt",
    howToSubtitle: "Fill the form, check the preview, and print.",
    steps: [
      { step: "Step 1", title: "Enter Shop and Customer Name", desc: "Replace the sample shop name and customer name with your own details." },
      { step: "Step 2", title: "Edit Item Rows", desc: "Type each service, its quantity and rate. Use Add Item for more rows and the delete icon to remove a row." },
      { step: "Step 3", title: "Check the Total", desc: "Confirm the automatic Total Paid amount in the live preview." },
      { step: "Step 4", title: "Print the Receipt", desc: "Click Print Receipt and print it, or choose 'Save as PDF' in the browser print dialog." },
    ],
    howToProTip:
      "Pro Tip: For a PDF copy, use the browser print dialog's 'Save as PDF' option and keep the file name with the customer name for easy searching.",
    specs: [
      { label: "ITEM ROWS", value: "Add / remove rows freely", badge: "Flexible" },
      { label: "CALCULATION", value: "Qty × Rate and auto total", badge: "Automatic" },
      { label: "OUTPUT", value: "Print / Save as PDF via browser", badge: "Printable" },
      { label: "GST / DISCOUNT FIELDS", value: "Not included", badge: "Basic Receipt" },
      { label: "DATA STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "Kya is receipt me GST ya discount add ho sakta hai?", a: "No. This is a basic cash receipt with item, quantity, rate and total only. For a GST-style bill, use the Invoice Generator tool, and still verify tax details yourself." },
      { q: "Can I download the receipt as PDF?", a: "There is no direct PDF button. Click Print Receipt and select 'Save as PDF' in your browser's print dialog." },
      { q: "Does the tool save my old receipts?", a: "No. Nothing is stored in the browser or on a server. Print the receipt or save it as PDF before closing the tab." },
      { q: "Can I add a receipt number and date?", a: "Today's date appears on the receipt automatically. There is no receipt-number field — write it by hand on the printed copy if your shop needs one." },
      { q: "Is this receipt valid for accounting or tax filing?", a: "It is only a printable payment receipt for the customer. It is not accounting software and does not file GST or maintain your books." },
      { q: "Total galat aa raha hai, kya check karun?", a: "Check every row's quantity and rate, and delete any leftover sample row. The total is the sum of quantity × rate for all visible rows." },
    ],
    relatedSlugs: ["invoice-generator", "shop-rate-card-maker", "gst-calculator", "cafe-income-expense-tracker"],
  },
  "age-dob-calculator": {
    badgeLabel: "Exam Eligibility",
    h1: "Age Calculator by Date of Birth – Age as on Exam Cutoff Date",
    subtitle:
      "Enter date of birth and the cutoff date from the exam notification to get exact age in years, months and days, plus total days.",
    trustPills: ["Years, Months & Days", "Exam Cutoff Date", "Instant Result"],
    workspaceTabs: ["Date of Birth Input", "Age As On Date", "Exact Age Result", "Total Days Count"],
    aboutTitle: "About Age / DOB Calculator",
    aboutSubtitle: "Check a candidate's exact age on a given date for sarkari naukri, scholarship and admission forms.",
    aboutIntroHeading: "Why Exact Age Matters in Online Forms",
    aboutIntroBody:
      "Most government job and admission notifications fix a cutoff date and an age limit as on that date. A difference of even a few days can decide eligibility. This calculator takes the candidate's date of birth and the 'age as on' date, then shows the exact age in years, months and days so the operator can compare it with the notification before submitting the form.",
    advantagesHeading: "Why Form-Filling Counters Use This Calculator",
    advantages: [
      "Separate Date of Birth and 'Age As On (Exam Cutoff Date)' fields match how notifications state eligibility",
      "Result is shown in years, months and days — not just completed years",
      "Total days are also shown for forms or checks that ask for age in days",
      "Result updates instantly when either date changes, useful when correcting a wrong DOB entry",
      "Clear warning if the cutoff date is before the date of birth",
    ],
    tableHeading: "What the Calculator Shows",
    tableHeaders: ["Input / Output", "Meaning", "Counter Use"],
    tableRows: [
      { col1: "Date of Birth", col2: "Candidate's DOB as on documents", col3: "Copy exactly from the certificate or ID the form accepts" },
      { col1: "Age As On Date", col2: "Cutoff date given in the notification", col3: "Do not use today's date unless the notification says so" },
      { col1: "Exact Age", col2: "Years, months and days between the two dates", col3: "Compare with minimum and maximum age limits" },
      { col1: "Total Days", col2: "Full day count between the dates", col3: "Helpful for age-in-days questions" },
    ],
    tipText:
      "Tip: Always take the cutoff date from the official notification of that exam. Using today's date by mistake is the most common reason for a wrong eligibility judgement.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Sarkari Naukri and Competitive Exams",
            paragraphs: [
              "Before filling a form, check whether the candidate falls within the age limit as on the notification's cutoff date, including any category relaxation the notification itself mentions.",
            ],
          },
          {
            subHeading: "Scholarship, Admission and School Forms",
            paragraphs: [
              "Parents and students can check a child's exact age on a given date for school admission or scholarship forms where age is counted as on a fixed date.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Enter Dates Carefully",
            paragraphs: [
              "Use the date picker and re-read both dates before trusting the result. Day and month are easy to swap when typing quickly at a busy counter.",
            ],
          },
          {
            subHeading: "Common Problems and Solutions",
            paragraphs: [
              "If you see 'Please ensure Cutoff Date is after Date of Birth', one of the years is typed wrong. This calculator only does date arithmetic — it does not know any exam's age limit or relaxation rules, so always verify eligibility, relaxation and the cutoff date from the official notification before submitting.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Dates Stay on Your Device",
            paragraphs: [
              "The calculation runs locally in your browser. Dates you enter are not uploaded or stored, and the tool does not use localStorage, so the page resets on refresh.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Age Calculator", "DOB Calculator", "Exam Age Eligibility", "Age As On Date", "Sarkari Form Help"],
    howToTitle: "How to Calculate Exact Age",
    howToSubtitle: "Two dates in, exact age out.",
    steps: [
      { step: "Step 1", title: "Enter Date of Birth", desc: "Select the candidate's date of birth exactly as written in their documents." },
      { step: "Step 2", title: "Enter the Cutoff Date", desc: "Set 'Age As On' to the cutoff date given in the official notification." },
      { step: "Step 3", title: "Read the Exact Age", desc: "Note the years, months, days and total days shown in the result box." },
      { step: "Step 4", title: "Verify with the Notification", desc: "Compare the age with the official minimum, maximum and relaxation rules before submitting the form." },
    ],
    howToProTip:
      "Pro Tip: If a candidate is near the limit, calculate once more after re-checking the DOB from the original document — one wrong digit changes the answer.",
    specs: [
      { label: "INPUTS", value: "Date of birth + cutoff date", badge: "2 Dates" },
      { label: "RESULT", value: "Years, months and days", badge: "Exact" },
      { label: "EXTRA OUTPUT", value: "Total days between dates", badge: "Included" },
      { label: "EXAM RULES", value: "Not built in — check notification", badge: "Verify" },
      { label: "DATA STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "Age kis date par calculate karni chahiye — aaj ki date ya cutoff date?", a: "Use the cutoff date printed in the official notification. Only use today's date if the notification itself says age will be counted as on the application date." },
      { q: "Does this tool tell me if I am eligible for an exam?", a: "No. It only calculates exact age. Eligibility, age relaxation and category rules must be checked in the official notification." },
      { q: "Why does the result show months and days, not only years?", a: "Many forms judge eligibility to the exact day. Years, months and days together show precisely where the candidate stands against the limit." },
      { q: "What does 'Total days' mean?", a: "It is the full number of days between the date of birth and the cutoff date, useful when a form or check asks for age in days." },
      { q: "My result shows an error message. What is wrong?", a: "The cutoff date is earlier than the date of birth, usually because of a wrong year. Correct both dates and the result will appear." },
      { q: "Is my date of birth saved anywhere?", a: "No. The calculation happens in your browser only and nothing is stored or uploaded." },
    ],
    relatedSlugs: ["date-difference-calculator", "exam-form-preset-converter", "holiday-calendar", "biodata-maker"],
  },
  "hindi-krutidev-unicode": {
    badgeLabel: "Hindi Typing",
    h1: "KrutiDev to Unicode Converter – Hindi Font Converter Online",
    subtitle:
      "Convert Hindi text between KrutiDev 010 and Unicode (Mangal) in both directions, then copy the result for forms, documents and websites.",
    trustPills: ["Both-Way Conversion", "One-Click Copy", "No Software Install"],
    workspaceTabs: ["Unicode (Mangal) Box", "KrutiDev 010 Box", "Convert Both Ways", "Copy Button"],
    aboutTitle: "About Hindi KrutiDev ↔ Unicode Converter",
    aboutSubtitle: "Move Hindi text between the old KrutiDev typing font and modern Unicode without retyping.",
    aboutIntroHeading: "Why Hindi Text Needs Font Conversion",
    aboutIntroBody:
      "Many old Hindi documents, court and office files, and DTP work were typed in KrutiDev 010, which only displays correctly with that font installed. Websites, online forms and mobile phones need Unicode Hindi (Mangal). This tool converts text in both directions — KrutiDev to Unicode for online use, and Unicode back to KrutiDev when an office or printer still asks for the old font.",
    advantagesHeading: "Why Typing Counters Use This Converter",
    advantages: [
      "Two side-by-side boxes, one for Unicode (Mangal) and one for KrutiDev 010",
      "Separate convert buttons for Unicode → KrutiDev and KrutiDev → Unicode",
      "Copy button on each box to paste the result into Word, a form or WhatsApp",
      "Works in the browser, so no KrutiDev font installation is needed just to convert",
      "Useful for old Hindi files received from customers at the counter",
    ],
    tableHeading: "Which Direction Do You Need?",
    tableHeaders: ["Your Text Now", "Convert To", "Typical Use"],
    tableRows: [
      { col1: "KrutiDev 010 (old file)", col2: "Unicode (Mangal)", col3: "Online forms, websites, mobile sharing" },
      { col1: "Unicode Hindi", col2: "KrutiDev 010", col3: "Office or DTP work that still uses the old font" },
      { col1: "Mixed or copied text", col2: "Convert, then proofread", col3: "Check matras and half letters before final use" },
    ],
    tipText:
      "Tip: After converting, always read the full text once. Half letters (aadha akshar), 'ra' forms and some matras can need manual correction.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Cyber Cafe and Typing Work",
            paragraphs: [
              "A customer brings an old Hindi application or affidavit typed in KrutiDev and wants it in a form that opens on any phone or computer. Convert it to Unicode, copy, and paste into the document or online form.",
            ],
          },
          {
            subHeading: "Students and Office Staff",
            paragraphs: [
              "Students preparing Hindi assignments and staff maintaining old office records can reuse existing Hindi text instead of retyping the whole page in a different font.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Convert in the Right Direction",
            paragraphs: [
              "Paste KrutiDev text in the KrutiDev 010 box and use 'Convert KrutiDev → Unicode'. Paste Unicode Hindi in the Unicode box for the reverse. Converting in the wrong direction gives unreadable text — simply convert again the other way.",
            ],
          },
          {
            subHeading: "Common Problems and Solutions",
            paragraphs: [
              "This converter uses a character mapping table, so complex conjuncts, halant combinations and some matra positions may not convert perfectly. Proofread names, numbers and legal words carefully, and fix any broken characters by hand before printing or submitting.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Text Stays in Your Browser",
            paragraphs: [
              "Conversion happens locally on your device. Your Hindi text is not uploaded to a server and is not saved in localStorage, so it disappears when the page is refreshed or closed.",
            ],
          },
        ],
      },
    ],
    focusTags: ["KrutiDev to Unicode", "Unicode to KrutiDev", "Hindi Font Converter", "Mangal Converter", "Hindi Typing"],
    howToTitle: "How to Convert Hindi Text",
    howToSubtitle: "Paste, convert, copy — in either direction.",
    steps: [
      { step: "Step 1", title: "Paste Your Text", desc: "Paste KrutiDev text in the KrutiDev 010 box, or Unicode Hindi in the Unicode (Mangal) box." },
      { step: "Step 2", title: "Click Convert", desc: "Use the arrow button for the direction you need." },
      { step: "Step 3", title: "Proofread the Result", desc: "Read the converted text and fix any half-letter or matra mistakes." },
      { step: "Step 4", title: "Copy and Paste", desc: "Click Copy and paste the text into your document, form or message." },
    ],
    howToProTip:
      "Pro Tip: Convert a small paragraph first and check it. If names and matras look correct, convert the full document with confidence.",
    specs: [
      { label: "DIRECTIONS", value: "KrutiDev ↔ Unicode, both ways", badge: "2-Way" },
      { label: "UNICODE FONT", value: "Mangal-style Unicode Hindi", badge: "Standard" },
      { label: "COPY", value: "One-click copy on each box", badge: "Quick" },
      { label: "ACCURACY", value: "Proofread conjuncts and matras", badge: "Check" },
      { label: "DATA STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "KrutiDev text Unicode me kyun convert karna padta hai?", a: "KrutiDev text only looks correct when that font is installed. Unicode Hindi opens correctly on websites, online forms and mobile phones without any special font." },
      { q: "Can I convert Unicode back to KrutiDev?", a: "Yes. Paste the Unicode Hindi in the Unicode box and click 'Convert Unicode → KrutiDev'." },
      { q: "Some letters look broken after conversion. Why?", a: "Half letters, halant combinations and some matras do not always map cleanly between the two systems. Proofread and correct those characters manually." },
      { q: "Do I need to install the KrutiDev font to use this tool?", a: "No installation is needed for conversion. The KrutiDev box shows the coded text, and the Unicode result can be copied anywhere." },
      { q: "Can I convert a full document at once?", a: "You can paste a large amount of text, but converting and proofreading in parts is safer for long legal or office documents." },
      { q: "Is my Hindi text uploaded anywhere?", a: "No. Conversion runs in your browser and the text is not stored or sent to a server." },
    ],
    relatedSlugs: ["font-converter", "unicode-to-krutidev", "hindi-typing-tool", "online-text-editor"],
  },
  "shop-rate-card-maker": {
    badgeLabel: "Shop Display",
    h1: "Shop Rate Card Maker – Print Cyber Cafe Price List",
    subtitle:
      "Edit your shop name and service prices, add more rows, and print a clean rate list (rate chart) for your counter wall.",
    trustPills: ["Editable Price Rows", "Live Preview", "Print-Ready List"],
    workspaceTabs: ["Shop Name Header", "Add / Delete Rows", "Price Editing", "Print Rate Card"],
    aboutTitle: "About Shop Rate Card Maker",
    aboutSubtitle: "A clear printed price list stops bargaining confusion at the counter.",
    aboutIntroHeading: "Why Every Counter Needs a Displayed Rate List",
    aboutIntroBody:
      "When prices for printouts, passport photos, lamination and form filling are displayed clearly, customers trust the shop and staff spend less time explaining charges. This tool starts with common cyber cafe services and sample prices — replace them with your own rates, add extra services, delete rows you do not need, and print the rate card for your counter or wall.",
    advantagesHeading: "Why Shop Owners Use This Rate Card Maker",
    advantages: [
      "Ready sample rows for printout, photo, lamination, form and PAN-type services to edit quickly",
      "Shop name appears in a bold coloured header on the printed card",
      "Add Service Row button for extra services, and a delete button on each row you do not need",
      "Price field accepts any text, so you can write ₹10, '₹10 onwards' or 'As per work'",
      "Live preview updates as you type, so spelling and prices can be checked before printing",
    ],
    tableHeading: "Rate Card Elements",
    tableHeaders: ["Element", "What You Can Change", "Benefit"],
    tableRows: [
      { col1: "Header", col2: "Shop name text", col3: "Customers see whose rate list it is" },
      { col1: "Service Rows", col2: "Service name and price per row", col3: "Clear charges, fewer disputes" },
      { col1: "Extra Rows", col2: "Add rows, or delete unwanted ones", col3: "Cover exactly the services you offer" },
      { col1: "Output", col2: "Browser print of the card", col3: "Paste on wall or keep at counter" },
    ],
    tipText:
      "Tip: Print the rate card, laminate it once, and it will survive months on the counter wall. Update and reprint whenever prices change.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Cyber Cafe, CSC and Print Shops",
            paragraphs: [
              "Display rates for B/W and colour printouts, passport photos, PVC lamination, online forms and similar counter services so customers can decide before ordering.",
            ],
          },
          {
            subHeading: "Small Service Shops",
            paragraphs: [
              "Photocopy shops, mobile repair counters, coaching centres and salons can adapt the same rows for their own services and prices.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Write Prices the Way Customers Ask",
            paragraphs: [
              "Mention the unit in the service name, like 'B/W Printout (Per Page)' or 'Passport Photo (8 Copies)', so there is no confusion about what the price covers.",
            ],
          },
          {
            subHeading: "Common Problems and Solutions",
            paragraphs: [
              "Rows can be added with Add Service Row and removed with the delete button on each row, so unwanted sample rows can simply be deleted. Sample prices are only examples — always replace them with your actual shop rates before printing, and turn off 'Headers and footers' in the print dialog for a clean page.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Your Prices Stay on Your Device",
            paragraphs: [
              "Shop name and rates are handled locally in your browser and never uploaded. There is no localStorage saving, so note your final rates before refreshing the page.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Rate Card Maker", "Price List Maker", "Cyber Cafe Rate Chart", "Shop Rate List", "Print Price List"],
    howToTitle: "How to Make a Shop Rate Card",
    howToSubtitle: "Edit the sample rows and print your price list.",
    steps: [
      { step: "Step 1", title: "Enter Shop Name", desc: "Replace the sample name with your shop name for the header." },
      { step: "Step 2", title: "Edit Services and Prices", desc: "Change each sample service and price to your actual counter rates." },
      { step: "Step 3", title: "Add More Services", desc: "Click Add Service Row for extra services; delete any row you do not need." },
      { step: "Step 4", title: "Print the Card", desc: "Check the preview and click Print Rate Card, or save as PDF from the print dialog." },
    ],
    howToProTip:
      "Pro Tip: Keep the most-asked services — printout, photo, form filling — at the top of the list where customers look first.",
    specs: [
      { label: "ROWS", value: "Editable rows, add or delete freely", badge: "Flexible" },
      { label: "PRICE FIELD", value: "Free text, e.g. ₹10 onwards", badge: "Any Format" },
      { label: "HEADER", value: "Shop name with colour band", badge: "Branded" },
      { label: "OUTPUT", value: "Print / Save as PDF via browser", badge: "Printable" },
      { label: "DATA STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "Sample prices kya mere shop ke liye sahi hain?", a: "No, they are only examples to edit. Replace every price with your own shop's actual rates before printing." },
      { q: "Can I delete a row I do not need?", a: "Yes — each row has a delete button. Remove unwanted sample rows, or add new ones with Add Service Row." },
      { q: "Can I write prices like '₹50 onwards'?", a: "Yes. The price field is free text, so ranges and notes like 'As per work' also fit." },
      { q: "How do I save the rate card as PDF or image?", a: "Click Print Rate Card and choose 'Save as PDF' in the browser print dialog. For an image, take a screenshot of the preview." },
      { q: "Can I change the card colour or design?", a: "The design and green header are fixed. Only the shop name, services and prices can be edited." },
      { q: "Are my shop rates saved for next time?", a: "No. Nothing is stored, so keep a printed copy or PDF and re-enter rates when prices change." },
    ],
    relatedSlugs: ["cash-receipt-generator", "shop-rate-list-banner", "poster-banner-maker", "invoice-generator"],
  },
  "visiting-card-maker": {
    badgeLabel: "Business Cards",
    h1: "Visiting Card Maker Online – Download Business Card PNG",
    subtitle:
      "Enter company, name, role, phone, email and address, pick a brand colour, and download a visiting card image or print it.",
    trustPills: ["Download PNG Image", "Brand Colour Picker", "Live Card Preview"],
    workspaceTabs: ["Contact Details Form", "Gradient Card Design", "Brand Colour", "PNG Download"],
    aboutTitle: "About Visiting Card Maker",
    aboutSubtitle: "A simple, clean visiting card for shop owners, CSC operators and small businesses.",
    aboutIntroHeading: "A Visiting Card Without a Designer Visit",
    aboutIntroBody:
      "Cyber cafe owners, CSC operators, tutors, electricians and other small business owners often need a basic visiting card quickly. This tool takes your company name, your name, role, phone, email and address, applies your chosen brand colour as a gradient design, and gives a PNG image you can share on WhatsApp or take to a print shop.",
    advantagesHeading: "Why Small Businesses Use This Card Maker",
    advantages: [
      "Six simple fields — company, name, role, phone, email and address",
      "Brand colour picker changes the whole card gradient instantly",
      "Live preview in standard visiting-card proportions while you type",
      "Download PNG button saves a 700 × 400 card image for sharing or printing",
      "Print A4 option for a quick paper copy at your own counter",
    ],
    tableHeading: "Visiting Card Details",
    tableHeaders: ["Detail", "Example Use", "Note"],
    tableRows: [
      { col1: "Company & Name", col2: "Shop name and your name in bold", col3: "Keep both short so text fits the card" },
      { col1: "Role", col2: "Owner, CSC Operator, Tutor", col3: "One line works best" },
      { col1: "Phone, Email, Address", col2: "Contact lines at the card bottom", col3: "Double-check the phone number digits" },
      { col1: "PNG Download", col2: "700 × 400 image file", col3: "Good for WhatsApp sharing and basic printing" },
    ],
    tipText:
      "Tip: Read the phone number aloud from the preview before downloading. One wrong digit makes the whole card useless.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Shop Owners and CSC Operators",
            paragraphs: [
              "Make a card for your cyber cafe, CSC centre, print shop or coaching class and share the PNG with customers who ask for your number.",
            ],
          },
          {
            subHeading: "Freelancers and Home Services",
            paragraphs: [
              "Tutors, repair technicians, tailors and other local service providers can create a basic card without paying a designer for a first version.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Keep Text Short",
            paragraphs: [
              "The card has fixed text sizes, so long company names or addresses can run to the edge. Shorten the address to area and city, and keep the role to a few words.",
            ],
          },
          {
            subHeading: "Common Problems and Solutions",
            paragraphs: [
              "This is a single-sided design with no logo upload, photo, QR code or back side. The PNG is 700 × 400 pixels, which is fine for sharing and small prints; for bulk offset printing, a print shop may ask for a higher-resolution design file. Check the downloaded PNG once before sharing it.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Your Contact Details Stay Local",
            paragraphs: [
              "Details you type are processed in your browser only and are not uploaded or saved in localStorage. The PNG is created on your device when you click Download.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Visiting Card Maker", "Business Card Maker", "Card Design Online", "Shop Card", "Download Card PNG"],
    howToTitle: "How to Make a Visiting Card",
    howToSubtitle: "Fill details, pick a colour, download the PNG.",
    steps: [
      { step: "Step 1", title: "Enter Your Details", desc: "Type company, name, role, phone, email and address." },
      { step: "Step 2", title: "Pick a Brand Colour", desc: "Use the colour picker to match your shop board or logo colour." },
      { step: "Step 3", title: "Check the Preview", desc: "Confirm spelling and phone number on the live card preview." },
      { step: "Step 4", title: "Download or Print", desc: "Click Download PNG to save the image, or Print A4 for a paper copy." },
    ],
    howToProTip:
      "Pro Tip: Share the downloaded PNG on WhatsApp as your digital visiting card — customers can save your number directly from the image.",
    specs: [
      { label: "FIELDS", value: "Company, name, role, phone, email, address", badge: "6 Fields" },
      { label: "DESIGN", value: "Single-sided colour gradient", badge: "Simple" },
      { label: "DOWNLOAD", value: "PNG image, 700 × 400 px", badge: "PNG" },
      { label: "LOGO / QR / BACK SIDE", value: "Not included", badge: "Basic" },
      { label: "DATA STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "Visiting card ka PNG download hoga ya sirf print hoga?", a: "Both are possible. Download PNG saves a 700 × 400 image, and Print A4 prints the page from your browser." },
      { q: "Can I add my shop logo or photo to the card?", a: "No. This simple maker has text fields and a colour picker only — no logo, photo or QR code upload." },
      { q: "Is the PNG good enough for bulk printing?", a: "It suits WhatsApp sharing and small digital prints. For large offset print runs, the print shop may need a higher-resolution file." },
      { q: "Can I make a double-sided card?", a: "No, the design is single-sided. You can create a second card with your service list and print it as the back if needed." },
      { q: "My address is long and goes to the edge. What should I do?", a: "Shorten it to landmark, area and city. The card uses fixed text sizes, so shorter lines fit better." },
      { q: "Are my phone and email saved anywhere?", a: "No. Everything stays in your browser and clears when the page is refreshed." },
    ],
    relatedSlugs: ["logo-maker", "id-card-designer", "poster-banner-maker", "shop-rate-card-maker"],
  },
  "id-card-designer": {
    badgeLabel: "ID Cards",
    h1: "ID Card Designer Online – School & Employee ID Card Maker",
    subtitle:
      "Add organisation name, photo, name, ID number, class or department, blood group and validity, then download the ID card as a PNG or print it.",
    trustPills: ["Photo Upload", "Header Colour Picker", "Download PNG"],
    workspaceTabs: ["Student / Employee Fields", "Photo on Card", "Blood Group & Validity", "Live Card Preview"],
    aboutTitle: "About ID Card Designer",
    aboutSubtitle: "A simple vertical ID card for schools, coaching centres, offices and shops.",
    aboutIntroHeading: "Quick ID Cards Without Design Software",
    aboutIntroBody:
      "Small schools, coaching institutes, shops and offices often need a few ID cards urgently — for a new student, a new staff member, or a replacement card. This designer takes the organisation name, person's name, ID number, class or department, blood group and validity, adds a photo, and shows a ready card preview to download as PNG, print and laminate.",
    advantagesHeading: "Why Schools and Offices Use This Designer",
    advantages: [
      "Photo upload shows the person's picture directly on the card preview",
      "Fields for ID number, class/department, blood group and valid-till date cover normal school and office needs",
      "Header colour picker to match school or company colours",
      "Vertical card layout that suits a lanyard or pocket holder after lamination",
      "Download PNG button saves the card image; Print A4 also available",
      "No design software needed — fill the form, download and print",
    ],
    tableHeading: "ID Card Fields",
    tableHeaders: ["Field", "What to Enter", "Note"],
    tableRows: [
      { col1: "Organisation", col2: "School, institute or company name", col3: "Shown in the coloured header band" },
      { col1: "Photo", col2: "Portrait photo of the person", col3: "Use a clear front-facing photo" },
      { col1: "Name & Department", col2: "Person's name and class or department", col3: "Keep the name spelling as per records" },
      { col1: "ID, Blood Group, Validity", col2: "ID number, blood group, valid till", col3: "Verify blood group from records, do not guess" },
    ],
    tipText:
      "Tip: Use a plain-background portrait photo. A busy background makes the small card photo hard to recognise.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Schools and Coaching Centres",
            paragraphs: [
              "Prepare student ID cards with class, roll or ID number and validity for a new session, or make a single replacement card when one is lost.",
            ],
          },
          {
            subHeading: "Offices, Shops and Events",
            paragraphs: [
              "Small offices can issue staff cards, and event organisers can print basic volunteer or participant cards with name and department.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Photo and Print Size",
            paragraphs: [
              "Upload a portrait photo so the face fills the photo box. Print one test copy first and check the size against your card holder or lamination pouch, adjusting printer scale if needed.",
            ],
          },
          {
            subHeading: "Common Problems and Solutions",
            paragraphs: [
              "This designer makes one card at a time, with a PNG download and browser printing — there is no back side, barcode, QR code or bulk sheet layout. For printing many PVC cards on a sheet, use a dedicated ID card print layout tool instead. This card is a simple printed ID, not a government identity document.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Photo and Details Stay on Your Device",
            paragraphs: [
              "The uploaded photo and typed details are used only in your browser preview and are not uploaded to a server or saved in localStorage. Refreshing the page clears them.",
            ],
          },
        ],
      },
    ],
    focusTags: ["ID Card Designer", "Student ID Card Maker", "Employee ID Card", "School ID Card", "Photo ID Maker"],
    howToTitle: "How to Design an ID Card",
    howToSubtitle: "Fill the fields, add a photo, download or print.",
    steps: [
      { step: "Step 1", title: "Enter Organisation and Person Details", desc: "Type organisation, name, ID number, class/department, blood group and validity." },
      { step: "Step 2", title: "Upload the Photo", desc: "Choose a clear portrait photo from your device." },
      { step: "Step 3", title: "Pick the Header Colour", desc: "Match the header band to your school or company colour." },
      { step: "Step 4", title: "Download, Print and Laminate", desc: "Click Download PNG for the card image, or Print A4, cut to size, and laminate." },
    ],
    howToProTip:
      "Pro Tip: Print on thicker paper or photo paper before lamination so the card feels firm in the holder.",
    specs: [
      { label: "LAYOUT", value: "Vertical single card preview", badge: "Portrait" },
      { label: "PHOTO", value: "Upload from device", badge: "Included" },
      { label: "FIELDS", value: "ID, department, blood group, validity", badge: "Complete" },
      { label: "OUTPUT", value: "PNG download + browser print", badge: "PNG + Print" },
      { label: "DATA STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "Kya ID card ka PNG ya PDF download hoga?", a: "PNG download hoga — Download PNG button se card ki image save ho jayegi. PDF chahiye to Print A4 me 'Save as PDF' choose karein." },
      { q: "Can I print many student cards together on one sheet?", a: "No, this designer shows one card at a time. For bulk card sheets, use a multi-card ID print layout tool." },
      { q: "Is there a back side with address and phone?", a: "No. This is a front-side design with photo, name, department, ID, blood group and validity only." },
      { q: "What photo should I upload?", a: "A clear, front-facing portrait with a plain background works best in the small photo box." },
      { q: "Can this replace a government ID card?", a: "No. It makes a simple school or office ID card. It is not Aadhaar, PAN or any government identity document." },
      { q: "Is the uploaded photo stored anywhere?", a: "No. The photo stays in your browser preview and is cleared on refresh." },
    ],
    relatedSlugs: ["id-card-print", "multi-id-a4-sheet", "visiting-card-maker", "passport-photo-maker"],
  },
  "invitation-card-maker": {
    badgeLabel: "Invitation Cards",
    h1: "Invitation Card Maker Online – Birthday & Event Invitation",
    subtitle:
      "Type the occasion, host name, event title, date, venue and a note to create an invitation card you can download as PNG or print in minutes.",
    trustPills: ["Live Card Preview", "Download PNG", "No Design Skills Needed"],
    workspaceTabs: ["Occasion & Host", "Date and Venue", "Personal Note Line", "Elegant Border Design"],
    aboutTitle: "About Invitation Card Maker",
    aboutSubtitle: "A simple invitation (nimantran patra) for birthdays and small family events — PNG or print.",
    aboutIntroHeading: "A Neat Invitation Without Visiting a Press",
    aboutIntroBody:
      "For a child's birthday, a housewarming, an anniversary or a small family function, a clean printed invitation looks far better than a plain message. This maker takes the occasion, host family name, event title, date and time, venue and a short note, and arranges them in an elegant double-border card with an accent colour you can pick, ready to download as PNG for WhatsApp or print.",
    advantagesHeading: "Why Families and Shops Use This Maker",
    advantages: [
      "Six simple fields cover occasion, host, title, date, venue and note",
      "Ready double-border design, so no layout or font selection is needed",
      "Live preview updates while typing, making spelling checks easy",
      "Works for birthday, anniversary, housewarming and similar small events by changing the occasion text",
      "Download PNG to share on WhatsApp, or print at home / the cafe counter",
    ],
    tableHeading: "Invitation Card Fields",
    tableHeaders: ["Field", "What to Write", "Example"],
    tableRows: [
      { col1: "Occasion", col2: "Type of event in the top line", col3: "Birthday Invitation, Griha Pravesh" },
      { col1: "Host & Title", col2: "Inviting family and event name", col3: "Sharma Family invites you to Aarav's 5th Birthday" },
      { col1: "Date & Venue", col2: "Day, date, time and place", col3: "Sunday, 20 Dec, 6 PM, Community Hall" },
      { col1: "Note", col2: "Short personal line at the bottom", col3: "Your presence is the greatest gift" },
    ],
    tipText:
      "Tip: Write the full venue with a nearby landmark. Guests who are new to the area reach on time and call less for directions.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Birthday and Family Functions",
            paragraphs: [
              "Parents can print a few invitation cards for a child's birthday to give to relatives and neighbours, instead of ordering a full print run.",
            ],
          },
          {
            subHeading: "Cyber Cafe Counter Service",
            paragraphs: [
              "Operators can offer quick invitation printing for walk-in customers who need 5–20 cards for a small function the same day.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Check Date, Time and Venue Twice",
            paragraphs: [
              "Read the preview slowly before printing. A wrong date or missing AM/PM is the most common invitation mistake and cannot be fixed after distribution.",
            ],
          },
          {
            subHeading: "Common Problems and Solutions",
            paragraphs: [
              "The layout is fixed and there is no photo, map or RSVP number field, but the accent colour can be changed and the card downloads as a PNG image for sharing, besides browser printing. Keep the title and venue lines short so they fit the card neatly. For a wedding card with detailed family names and rituals, a dedicated marriage card design is more suitable.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Event Details Stay in Your Browser",
            paragraphs: [
              "Names, dates and venue typed here are processed locally and are not uploaded or stored in localStorage. The card clears when the page is refreshed.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Invitation Card Maker", "Birthday Invitation", "Nimantran Patra", "Event Invitation", "Printable Invitation"],
    howToTitle: "How to Make an Invitation Card",
    howToSubtitle: "Fill six fields, download or print your invitation.",
    steps: [
      { step: "Step 1", title: "Enter Occasion and Host", desc: "Type the occasion line and the inviting family or host name." },
      { step: "Step 2", title: "Add Title, Date and Venue", desc: "Write the event title, full date with time, and venue with landmark." },
      { step: "Step 3", title: "Add a Personal Note", desc: "Write a short welcome line for the bottom of the card." },
      { step: "Step 4", title: "Download or Print the Card", desc: "Check the preview, then Download PNG to share on WhatsApp or Print A4 for paper copies." },
    ],
    howToProTip:
      "Pro Tip: Print one sample first, check it in hand, and only then print the full set — colours and spacing look different on paper.",
    specs: [
      { label: "FIELDS", value: "Occasion, host, title, date, venue, note", badge: "6 Fields" },
      { label: "DESIGN", value: "Fixed double-border layout", badge: "Elegant" },
      { label: "OUTPUT", value: "PNG download + browser print", badge: "PNG + Print" },
      { label: "PHOTO / MAP / RSVP", value: "Not included", badge: "Simple" },
      { label: "DATA STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "Kya invitation card WhatsApp par bhejne ke liye download hoga?", a: "Haan — Download PNG button se card ki image download karke seedha WhatsApp par bhej sakte hain. Print A4 se paper copies bhi milengi." },
      { q: "Can I use this for a wedding invitation?", a: "It can hold a simple wedding announcement, but it has no fields for detailed family names, rituals or multiple events. A marriage card creator suits that better." },
      { q: "Can I change the card colour or add a photo?", a: "The accent colour can be changed with the colour picker. There is no photo option; the six text fields and accent colour are what you edit." },
      { q: "Where do I write my mobile number for RSVP?", a: "Add it in the note line, for example 'Please confirm: 98XXXXXXXX', since there is no separate RSVP field." },
      { q: "How many cards print on one page?", a: "The browser prints the card preview on the page. Print one test page first and adjust printer settings if you want multiple copies per sheet." },
      { q: "Are my event details saved?", a: "No. Details stay in your browser only and clear on refresh." },
    ],
    relatedSlugs: ["marriage-card-creator", "poster-banner-maker", "visiting-card-maker", "certificate-maker"],
  },
  "poster-banner-maker": {
    badgeLabel: "Poster & Banner",
    h1: "Poster & Banner Maker – YouTube Thumbnail, Social Post, A4 Flyer",
    subtitle:
      "Choose YouTube thumbnail (16:9), social media post (1:1) or A4 flyer size, type headline, subheading and button/CTA text, pick gradient colours, and download a PNG poster.",
    trustPills: ["3 Size Presets", "Download PNG", "Bold Headline Design"],
    workspaceTabs: ["YouTube Thumbnail 16:9", "Social Post 1:1", "A4 Flyer 1240×1754", "Colours + CTA Editable"],
    aboutTitle: "About Poster, Banner & Thumbnail Maker",
    aboutSubtitle: "Quick text posters for shop offers, online form alerts and social media posts.",
    aboutIntroHeading: "Announce Services and Offers in One Bold Poster",
    aboutIntroBody:
      "Cyber cafes regularly announce new services — online forms open, PAN card work, passport photos, scholarship forms. This maker turns a headline and subheading into a bold gradient poster in YouTube thumbnail, square social post or A4 flyer proportions, ready to download as PNG and share on WhatsApp, Instagram or the shop wall.",
    advantagesHeading: "Why Shops and Creators Use This Maker",
    advantages: [
      "Three ready presets: YouTube thumbnail (16:9), social post (1:1) and A4 flyer",
      "Large bold headline with a supporting subheading line for service details",
      "Download PNG saves 1280 × 720 (thumbnail), 1280 × 1280 (social) or 1240 × 1754 (A4), CTA included",
      "Gradient background colours and CTA/button text are editable",
      "Gradient background design needs no image editing skill",
      "Print A4 option for a paper flyer at the counter",
    ],
    tableHeading: "Poster Size Presets",
    tableHeaders: ["Preset", "Shape", "Best For"],
    tableRows: [
      { col1: "YouTube Thumbnail", col2: "16:9 wide, downloads 1280 × 720", col3: "Video thumbnails and wide banners" },
      { col1: "Social Media Post", col2: "1:1 square, downloads 1280 × 1280", col3: "Instagram and WhatsApp status posts" },
      { col1: "A4 Flyer / Poster", col2: "A4 portrait, downloads 1240 × 1754", col3: "Printed notice for shop wall or counter" },
    ],
    tipText:
      "Tip: Keep the headline to 3–5 big words. People read posters in two seconds — details belong in the subheading.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Cyber Cafe and CSC Announcements",
            paragraphs: [
              "Announce that a form has opened, a new service has started, or a festival offer is running, and share the PNG in local WhatsApp groups.",
            ],
          },
          {
            subHeading: "Small Creators and Tutors",
            paragraphs: [
              "YouTube creators can make a simple text thumbnail, and tutors can post class or batch announcements as square social posts.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Short Text Fits Best",
            paragraphs: [
              "The headline and subheading are drawn in fixed sizes without wrapping. Very long lines can run beyond the image edges in the downloaded PNG, so keep both lines short and check the downloaded file before sharing.",
            ],
          },
          {
            subHeading: "Common Problems and Solutions",
            paragraphs: [
              "Background gradient colours and the bottom CTA/button text are editable, and the CTA is drawn into the downloaded PNG. There is no photo or logo upload. The A4 preset downloads a true portrait 1240 × 1754 PNG, ready to print as an A4 flyer. This is a simple text poster, not a full design tool with layers and images.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Poster Text Stays Local",
            paragraphs: [
              "Headline and subheading are processed in your browser and the PNG is created on your device. Nothing is uploaded or saved in localStorage.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Poster Maker", "Banner Maker", "YouTube Thumbnail Maker", "Social Media Post", "A4 Flyer Maker"],
    howToTitle: "How to Make a Poster or Thumbnail",
    howToSubtitle: "Pick a size, type headline, subheading and CTA, choose colours, download.",
    steps: [
      { step: "Step 1", title: "Choose a Preset Size", desc: "Select YouTube thumbnail, social post or A4 flyer from the dropdown." },
      { step: "Step 2", title: "Type Headline and Subheading", desc: "Write a short bold headline and one supporting detail line." },
      { step: "Step 3", title: "Check the Preview", desc: "Confirm the text fits inside the poster shape." },
      { step: "Step 4", title: "Download PNG or Print", desc: "Click Download PNG to share online, or Print A4 for a paper flyer." },
    ],
    howToProTip:
      "Pro Tip: Make the square 1:1 version for WhatsApp status — it fills the phone screen better than a wide banner.",
    specs: [
      { label: "PRESETS", value: "16:9, 1:1 and A4 preview", badge: "3 Sizes" },
      { label: "PNG SIZE", value: "1280 × 720 / 1280 × 1280 / A4 1240 × 1754", badge: "Per Preset" },
      { label: "TEXT FIELDS", value: "Headline + subheading", badge: "Simple" },
      { label: "PHOTO / LOGO UPLOAD", value: "Not included", badge: "Text Only" },
      { label: "DATA STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "Poster me photo ya logo add ho sakta hai?", a: "No photo or logo upload. Headline, subheading, CTA text and gradient colours are editable, and the CTA appears in the downloaded PNG." },
      { q: "What size is the downloaded PNG?", a: "YouTube thumbnail downloads at 1280 × 720, social post at 1280 × 1280, and the A4 flyer preset at 1240 × 1754 portrait." },
      { q: "My headline is cut at the edges in the PNG. Why?", a: "Long lines do not wrap automatically. Shorten the headline and subheading, then download again." },
      { q: "Can I change the background colour and button text?", a: "Yes — both gradient colours and the CTA/button text are editable, and the CTA is included in the downloaded PNG." },
      { q: "How do I print an A4 flyer?", a: "Choose the A4 preset and download the 1240 × 1754 portrait PNG, or use Print A4 directly." },
      { q: "Is my poster text saved anywhere?", a: "No. It stays in your browser and clears on refresh; save the PNG to keep your poster." },
    ],
    relatedSlugs: ["pro-poster-maker", "shop-promotion", "logo-maker", "shop-rate-card-maker"],
  },
  "logo-maker": {
    badgeLabel: "Simple Logo",
    h1: "Simple Logo Maker Online – Text & Icon Logo for Your Shop",
    subtitle:
      "Type your brand name and tagline, choose a symbol and colour, preview a clean logo and download it as PNG for your shop, cafe or small business.",
    trustPills: ["Icon + Text Logo", "Colour Picker", "Instant Preview"],
    workspaceTabs: ["Brand Name & Tagline", "6 Symbol Choices", "Brand Colour", "PNG Download"],
    aboutTitle: "About Simple Logo Maker",
    aboutSubtitle: "A basic icon-and-text logo to start your shop identity without a designer.",
    aboutIntroHeading: "A Starting Logo for a New Shop or Service",
    aboutIntroBody:
      "A new cyber cafe, CSC centre, coaching class or online seller needs some identity for the shop board, WhatsApp profile and visiting card. This maker combines a symbol in a coloured rounded box with your brand name and tagline, so you can try names and colours quickly and see a clean result instantly.",
    advantagesHeading: "Why New Businesses Try This Logo Maker",
    advantages: [
      "Brand name and tagline fields with a bold, spaced-letter design",
      "Six ready symbols — lightning, printer, globe, shield, diamond and rocket",
      "Colour picker applies your brand colour to the icon box and name",
      "Instant preview helps compare colour combinations in seconds",
      "Download PNG saves the logo image; Print A4 for a paper copy",
    ],
    tableHeading: "Logo Elements",
    tableHeaders: ["Element", "Your Choice", "Tip"],
    tableRows: [
      { col1: "Symbol", col2: "One of 6 ready icons", col3: "Pick the one closest to your work, like printer for a print shop" },
      { col1: "Brand Name", col2: "Shop or business name", col3: "Short names look stronger in a logo" },
      { col1: "Tagline", col2: "One short line below the name", col3: "Example: Digital Seva Kendra" },
      { col1: "Colour", col2: "Any colour from the picker", col3: "Use the same colour on your board and cards" },
    ],
    tipText:
      "Tip: Try the logo in one strong colour first. If it looks clear in a single colour, it will work on boards, stamps and printouts.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "New Cyber Cafe or CSC Centre",
            paragraphs: [
              "Create a first logo for the shop board, rate card and WhatsApp profile while the business is getting started.",
            ],
          },
          {
            subHeading: "Tutors, Sellers and Local Services",
            paragraphs: [
              "Home tutors, online sellers and repair services can make a simple identity for social media profiles and printed material.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Keep Name and Tagline Short",
            paragraphs: [
              "Long brand names shrink the visual impact. Use the short shop name in the logo and put full details on the visiting card or rate card instead.",
            ],
          },
          {
            subHeading: "Common Problems and Solutions",
            paragraphs: [
              "This is a simple text-and-symbol logo, not professional branding — there are only 6 symbols, one layout and no font choices. Download PNG saves the logo image (no SVG/vector version). For a registered trademark or a unique brand identity, a professional designer is the right choice.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Brand Ideas Stay on Your Device",
            paragraphs: [
              "Brand name, tagline and colour choices are handled locally in your browser and are not uploaded or saved in localStorage.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Logo Maker", "Simple Logo Design", "Shop Logo", "Brand Name Logo", "Icon Logo Maker"],
    howToTitle: "How to Make a Simple Logo",
    howToSubtitle: "Name, tagline, symbol and colour — done in a minute.",
    steps: [
      { step: "Step 1", title: "Type Brand Name and Tagline", desc: "Enter your shop name and a short tagline below it." },
      { step: "Step 2", title: "Choose a Symbol", desc: "Select one of the six symbols that fits your work." },
      { step: "Step 3", title: "Pick Your Colour", desc: "Use the colour picker to set the icon and name colour." },
      { step: "Step 4", title: "Save the Design", desc: "Click Download PNG to save the logo image, or Print A4 for a paper copy." },
    ],
    howToProTip:
      "Pro Tip: Download the PNG and crop it square for a WhatsApp or Instagram profile picture.",
    specs: [
      { label: "SYMBOLS", value: "6 ready icon choices", badge: "Simple" },
      { label: "LAYOUT", value: "Icon box + name + tagline", badge: "Fixed" },
      { label: "COLOUR", value: "Any colour via picker", badge: "Flexible" },
      { label: "DOWNLOAD", value: "PNG image download + Print A4", badge: "PNG" },
      { label: "DATA STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "Logo ka PNG ya SVG download hoga?", a: "PNG download hoga — Download PNG button se logo ki image save ho jayegi. SVG/vector version nahi milta." },
      { q: "Can I upload my own icon or drawing?", a: "No. You choose from six ready symbols and add your brand name, tagline and colour." },
      { q: "Is this logo suitable for trademark registration?", a: "No. It is a simple starter logo using common symbols. For a unique, registrable brand identity, consult a professional designer." },
      { q: "Can I change the font style?", a: "No, the font and layout are fixed. Only name, tagline, symbol and colour can be changed." },
      { q: "Where can I use this logo?", a: "Shop boards, rate cards, visiting cards, WhatsApp profiles and social media pages are good starting uses." },
      { q: "Are my brand details saved?", a: "No. They stay in your browser only and clear on refresh, so download the PNG of the final design." },
    ],
    relatedSlugs: ["visiting-card-maker", "poster-banner-maker", "shop-rate-card-maker", "certificate-maker"],
  },
  "printable-calendar-maker": {
    badgeLabel: "Calendar",
    h1: "Printable Calendar Maker – Monthly Calendar with Your Shop Name",
    subtitle:
      "Choose any month and year, add your shop or school name as the header, and download (PNG) or print a clean monthly calendar with Sundays in red.",
    trustPills: ["Any Month & Year", "Sundays in Red", "Custom Header Name"],
    workspaceTabs: ["Month Selector", "Year Input", "Shop Name Header", "PNG Download / Print"],
    aboutTitle: "About Printable Calendar Maker",
    aboutSubtitle: "One-month calendars for counters, classrooms, offices and homes.",
    aboutIntroHeading: "A Calendar With Your Own Name on Top",
    aboutIntroBody:
      "Shops give calendars to customers, teachers pin them in classrooms, and offices keep one near the desk. This maker generates any month of any year with a custom header — your shop name, school name or family name — in a clean grid where Sundays are marked red, ready to download as PNG or print on A4.",
    advantagesHeading: "Why Shops and Schools Use This Maker",
    advantages: [
      "Month dropdown and year box cover past, current and future calendars",
      "Custom header line for shop, school or institute name",
      "Sundays automatically shown in red, like printed Indian calendars",
      "Clean date grid that is easy to read from a distance on a wall",
      "Download PNG for sharing, or Print A4 for a paper calendar",
    ],
    tableHeading: "Calendar Options",
    tableHeaders: ["Option", "What You Set", "Use"],
    tableRows: [
      { col1: "Header", col2: "Shop, school or family name", col3: "Branding on every printed calendar" },
      { col1: "Month", col2: "Any of the 12 months", col3: "Print one month or all twelve" },
      { col1: "Year", col2: "Any year number", col3: "Next year's calendar in advance" },
      { col1: "Sundays", col2: "Marked red automatically", col3: "Weekly off visible at a glance" },
    ],
    tipText:
      "Tip: To make a full-year set, print each month one by one and staple or spiral-bind the 12 pages at your print shop.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Shop and CSC Counter Calendars",
            paragraphs: [
              "Print monthly calendars with your shop name and give them to regular customers, or pin the current month near the counter for date reference during form filling.",
            ],
          },
          {
            subHeading: "Classroom, Office and Home",
            paragraphs: [
              "Teachers can display the month in class, offices can plan leave and meetings, and families can mark school and exam dates by hand on the printout.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "One Month at a Time",
            paragraphs: [
              "The maker shows a single month. For a full year, change the month and print again — twelve prints make a complete set.",
            ],
          },
          {
            subHeading: "Common Problems and Solutions",
            paragraphs: [
              "There are no holiday lists, festival dates, notes boxes or photo options, and Saturdays are not marked separately — only Sundays are red. Check festival and holiday dates from your own official calendar before marking them by hand. Turn off 'Headers and footers' in the print dialog for a clean page.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Nothing to Upload or Save",
            paragraphs: [
              "The calendar is generated locally in your browser from the month, year and header you type. Nothing is uploaded or stored in localStorage.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Printable Calendar", "Monthly Calendar Maker", "Calendar with Shop Name", "A4 Calendar", "2026 Calendar Print"],
    howToTitle: "How to Make a Printable Calendar",
    howToSubtitle: "Set header, month and year, then download or print.",
    steps: [
      { step: "Step 1", title: "Type the Header Name", desc: "Write your shop, school or family name for the top line." },
      { step: "Step 2", title: "Select Month and Year", desc: "Choose the month from the dropdown and type the year." },
      { step: "Step 3", title: "Check the Calendar", desc: "Confirm the month name, year and Sunday dates in the preview." },
      { step: "Step 4", title: "Download or Print It", desc: "Click Download PNG to share, or Print A4 for a paper calendar." },
    ],
    howToProTip:
      "Pro Tip: Add your shop phone number in the header line, like 'Smart Cyber Cafe – 98XXXXXXXX', so customers keep your number all month.",
    specs: [
      { label: "RANGE", value: "Any month, any year", badge: "Flexible" },
      { label: "HEADER", value: "Custom name line", badge: "Branded" },
      { label: "SUNDAYS", value: "Shown in red", badge: "Marked" },
      { label: "HOLIDAYS / NOTES", value: "Not included", badge: "Basic Grid" },
      { label: "OUTPUT", value: "PNG download + Print A4", badge: "PNG + Print" },
    ],
    faqs: [
      { q: "Kya poore saal ka calendar ek saath print hoga?", a: "The maker shows one month at a time. Change the month and print twelve times for a full-year set." },
      { q: "Are holidays and festivals marked?", a: "No. Only Sundays are shown in red. Mark holidays yourself from an official calendar." },
      { q: "Can I add my shop name and phone number?", a: "Yes, type both in the header line and they will appear at the top of the calendar." },
      { q: "Can I make next year's calendar now?", a: "Yes. Type any year in the year box and the month grid updates for that year." },
      { q: "How do I save or share the calendar?", a: "Click Download PNG to save the month as an image for sharing, or Print A4 and choose 'Save as PDF' for a PDF file." },
      { q: "Is any data stored by this tool?", a: "No. The calendar is made in your browser and nothing is saved." },
    ],
    relatedSlugs: ["holiday-calendar", "poster-banner-maker", "shop-rate-card-maker", "date-difference-calculator"],
  },
  "word-to-pdf": {
    badgeLabel: "Document Converter",
    h1: "Word to PDF Converter Online – DOCX to PDF Free",
    subtitle:
      "Upload a .docx file, check the extracted text in the editor, fix the title, and export a clean A4 PDF — best for simple text documents.",
    trustPills: ["DOCX Upload", "Editable Text Preview", "A4 PDF Export"],
    workspaceTabs: ["Upload DOCX", "Edit Extracted Text", "Document Title", "Export as PDF"],
    aboutTitle: "About Word to PDF Converter",
    aboutSubtitle: "Turn a simple Word document into a shareable A4 PDF at the counter.",
    aboutIntroHeading: "When a Customer Brings a Word File but Needs a PDF",
    aboutIntroBody:
      "Students and job applicants often carry applications, assignments and letters as Word files, while portals and offices ask for PDF. This converter reads the paragraph text from a .docx file, shows it in an editor where you can correct it, and exports an A4 PDF. It extracts plain text only, so it suits simple documents rather than designed layouts.",
    advantagesHeading: "Why Counters Use This Converter",
    advantages: [
      "Upload a .docx and see how many paragraphs were extracted",
      "Extracted text opens in an editor, so spelling and line breaks can be fixed before export",
      "Document title field becomes the heading and PDF file name",
      "Exports a clean A4 PDF with wrapped lines and automatic page breaks",
      "Copy Text button if the customer only needs the plain text",
    ],
    tableHeading: "What Converts and What Does Not",
    tableHeaders: ["Document Part", "Result in PDF", "Advice"],
    tableRows: [
      { col1: "Paragraph text", col2: "Extracted and exported", col3: "Best for letters, applications, notes" },
      { col1: "Bold, colour, fonts, tables", col2: "Formatting is lost", col3: "Check the editor and re-add structure with line breaks" },
      { col1: "Images and logos", col2: "Not carried into the PDF", col3: "Use the original Word file if images matter" },
      { col1: "Old .doc files", col2: "Not supported, only .docx", col3: "Save the file as .docx in Word first" },
    ],
    tipText:
      "Tip: Read the extracted text in the editor before exporting. Two minutes of correction saves a rejected or messy PDF.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Applications, Letters and Assignments",
            paragraphs: [
              "Convert a student's assignment, a leave application or a simple letter from Word to PDF for uploading on a portal or sending to an office.",
            ],
          },
          {
            subHeading: "Cyber Cafe Counter Work",
            paragraphs: [
              "When a customer brings a .docx on a pen drive or phone and asks for a PDF print, extract, check and export without opening desktop Word.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Best for Simple Documents",
            paragraphs: [
              "This tool extracts plain paragraph text. Tables, images, headers, footers, colours and exact layout are lost, and non-English script such as Hindi may not appear correctly in the exported PDF. For a designed resume or a table-heavy document, export the PDF from Word itself to preserve formatting.",
            ],
          },
          {
            subHeading: "Common Problems and Solutions",
            paragraphs: [
              "If the text looks empty or garbled, the file is probably an old .doc or a corrupted file — save it again as .docx and retry. Long lines are wrapped automatically in the PDF, and extra pages are added as needed.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Your File Is Read Locally",
            paragraphs: [
              "The .docx file is opened and processed inside your browser; it is not uploaded to a server. Extracted text is not saved in localStorage and clears when the page is refreshed.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Word to PDF", "DOCX to PDF", "Convert Word File", "Document Converter", "A4 PDF Export"],
    howToTitle: "How to Convert Word to PDF",
    howToSubtitle: "Upload DOCX, check the text, export the PDF.",
    steps: [
      { step: "Step 1", title: "Upload the DOCX File", desc: "Click Upload File and choose the .docx document." },
      { step: "Step 2", title: "Check Extracted Text", desc: "Read the paragraphs in the editor and fix any spelling or line-break issues." },
      { step: "Step 3", title: "Set the Document Title", desc: "Edit the title — it becomes the PDF heading and file name." },
      { step: "Step 4", title: "Export as PDF", desc: "Click Export as PDF to download the A4 file." },
    ],
    howToProTip:
      "Pro Tip: After extraction, add blank lines between sections in the editor so the PDF reads like a properly spaced document.",
    specs: [
      { label: "INPUT", value: ".docx paragraph text", badge: "DOCX Only" },
      { label: "FORMATTING", value: "Plain text — styling lost", badge: "Simple Docs" },
      { label: "OUTPUT", value: "A4 PDF, wrapped text", badge: "PDF" },
      { label: "EDITING", value: "Fix text before export", badge: "Built-In" },
      { label: "DATA STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "Kya Word file ki formatting, table aur photo PDF me aayegi?", a: "No. Only paragraph text is extracted. Bold, colours, tables and images are lost, so this suits simple letters and notes." },
      { q: "Does it support old .doc files?", a: "No, only .docx. Open the .doc in Word and save it as .docx first." },
      { q: "Can I correct the text before making the PDF?", a: "Yes. Extracted text opens in the editor — fix spelling, add blank lines, then export." },
      { q: "Hindi text in my Word file disappeared in the PDF. Why?", a: "The PDF export uses a basic English font, so Hindi and other non-English scripts may not render. Keep such documents in Word or export from Word directly." },
      { q: "What decides the PDF file name?", a: "The Document Title field. It is also printed as the heading at the top of the PDF." },
      { q: "Is my Word file uploaded to a server?", a: "No. The file is read inside your browser and nothing is stored after refresh." },
    ],
    relatedSlugs: ["pdf-to-word", "online-text-editor", "txt-to-pdf", "a4-page-setup-formatter"],
  },
  "excel-to-pdf": {
    badgeLabel: "Document Converter",
    h1: "Excel to PDF Converter Online – XLSX Sheet to PDF",
    subtitle:
      "Upload an .xlsx file to extract the first sheet's rows as text, check them in the editor, and export a printable A4 PDF.",
    trustPills: ["XLSX Upload", "Row-wise Text Extract", "A4 PDF Export"],
    workspaceTabs: ["Upload XLSX", "Edit Extracted Rows", "Document Title", "Export as PDF"],
    aboutTitle: "About Excel to PDF Converter",
    aboutSubtitle: "Print or share spreadsheet rows as a simple PDF when Excel is not available.",
    aboutIntroHeading: "Spreadsheet Rows as a Readable PDF",
    aboutIntroBody:
      "Fee lists, student lists, stock lists and mark sheets often live in Excel, but the person receiving them may only open PDF. This converter reads the first sheet of an .xlsx file, joins each row's cells with a separator, and shows the rows in an editor before exporting an A4 PDF. It is a plain-text extract, not a formatted sheet printout.",
    advantagesHeading: "Why Counters Use This Converter",
    advantages: [
      "Upload .xlsx and see how many rows were loaded from the first sheet",
      "Rows open in an editor so headings and spacing can be cleaned before export",
      "Document title becomes the PDF heading and file name",
      "A4 PDF export with automatic line wrapping and page breaks",
      "Copy Text option for pasting rows into a message or document",
    ],
    tableHeading: "What Converts and What Does Not",
    tableHeaders: ["Sheet Part", "Result in PDF", "Advice"],
    tableRows: [
      { col1: "First sheet cell values", col2: "Rows of text separated by |", col3: "Good for simple lists" },
      { col1: "Other sheets", col2: "Not read", col3: "Move needed data to the first sheet first" },
      { col1: "Colours, borders, column widths", col2: "Formatting is lost", col3: "Print from Excel for a designed sheet" },
      { col1: "Formulas and dates", col2: "Stored values only; dates may show as numbers", col3: "Check and correct in the editor" },
    ],
    tipText:
      "Tip: Put clear headings in the first row of your sheet. They become the first line of the PDF and make the list easy to understand.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Lists for Notice Boards and Customers",
            paragraphs: [
              "Turn a fee list, price list, student list or result list into a PDF that can be printed, pasted on a notice board or sent on WhatsApp.",
            ],
          },
          {
            subHeading: "Counter Printing Without Excel",
            paragraphs: [
              "When a customer brings an .xlsx file and the counter PC has no spreadsheet software, extract the rows and print a readable PDF copy.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Keep Sheets Simple",
            paragraphs: [
              "Only the first sheet is read, cells are joined with ' | ', and formatting, merged cells, charts and images are lost. Very wide sheets become long wrapped lines, so remove extra columns before converting.",
            ],
          },
          {
            subHeading: "Common Problems and Solutions",
            paragraphs: [
              "Old .xls files are not supported — save as .xlsx first. If dates appear as plain numbers or a formula result looks blank, correct those cells in the editor before exporting. Hindi text in cells may not render in the exported PDF font.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Spreadsheet Stays on Your Device",
            paragraphs: [
              "The .xlsx file is parsed locally in your browser and never uploaded. Extracted rows are not saved in localStorage and clear on refresh.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Excel to PDF", "XLSX to PDF", "Spreadsheet to PDF", "Sheet Print", "Document Converter"],
    howToTitle: "How to Convert Excel to PDF",
    howToSubtitle: "Upload XLSX, check rows, export the PDF.",
    steps: [
      { step: "Step 1", title: "Upload the XLSX File", desc: "Click Upload File and choose the .xlsx spreadsheet." },
      { step: "Step 2", title: "Check the Rows", desc: "Read the extracted rows in the editor and fix headings, dates or spacing." },
      { step: "Step 3", title: "Set the Title", desc: "Edit the document title for the PDF heading and file name." },
      { step: "Step 4", title: "Export as PDF", desc: "Click Export as PDF to download the A4 file." },
    ],
    howToProTip:
      "Pro Tip: Delete blank and extra columns in Excel before converting — fewer columns means each row fits on one readable line.",
    specs: [
      { label: "INPUT", value: ".xlsx, first sheet only", badge: "XLSX Only" },
      { label: "ROW FORMAT", value: "Cells joined with | separator", badge: "Plain Text" },
      { label: "FORMATTING", value: "Colours and borders lost", badge: "Simple Lists" },
      { label: "OUTPUT", value: "A4 PDF, wrapped lines", badge: "PDF" },
      { label: "DATA STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "Kya Excel ki saari sheets PDF me aayengi?", a: "No, only the first sheet is read. Move the needed data to the first sheet or convert each file separately." },
      { q: "Will the PDF look like my formatted Excel table?", a: "No. Rows become plain text lines with ' | ' between cells. Colours, borders and column widths are lost." },
      { q: "Does it support old .xls files?", a: "No, only .xlsx. Save the file as .xlsx in Excel first." },
      { q: "Dates are showing as numbers. What should I do?", a: "Date cells may extract as serial numbers. Correct them in the editor before exporting, or write dates as text in the sheet." },
      { q: "Can I edit rows before exporting?", a: "Yes. Extracted rows open in the editor, so you can fix headings and values first." },
      { q: "Is my spreadsheet uploaded anywhere?", a: "No. It is read inside your browser and cleared on refresh." },
    ],
    relatedSlugs: ["csv-to-pdf", "pdf-to-excel", "word-to-pdf", "online-text-editor"],
  },
  "pdf-to-word": {
    badgeLabel: "Document Converter",
    h1: "PDF to Word Converter Online – Extract PDF Text to DOC",
    subtitle:
      "Upload a PDF, extract its text into the editor, correct it, and download an editable Word (.doc) file — layout is not preserved.",
    trustPills: ["Editable DOC Download", "Text Extraction", "Fix Text Before Saving"],
    workspaceTabs: ["Upload PDF", "Edit Extracted Text", "Document Title", "Download Word (.DOC)"],
    aboutTitle: "About PDF to Word Converter",
    aboutSubtitle: "Get editable text out of a PDF for corrections, reuse and retyping work.",
    aboutIntroHeading: "When You Need to Edit Text Locked in a PDF",
    aboutIntroBody:
      "Notices, question papers, letters and study material often arrive as PDF, but the counter needs editable text — to correct a name, reuse a paragraph, or prepare a fresh document. This tool extracts the text from each PDF page into an editor and downloads it as a Word (.doc) file. It recovers text only; the original layout, tables and images are not recreated.",
    advantagesHeading: "Why Counters Use This Converter",
    advantages: [
      "Extracts text from all pages and reports the page count",
      "Text opens in an editor so errors can be fixed before downloading",
      "Downloads an editable .doc file that opens in Word and similar apps",
      "Copy Text button for pasting a paragraph directly into another document",
      "Saves retyping long notices and letters by hand",
    ],
    tableHeading: "What You Get From the PDF",
    tableHeaders: ["PDF Type", "Extraction Result", "Advice"],
    tableRows: [
      { col1: "Text-based PDF (typed)", col2: "Text extracted page by page", col3: "Proofread spacing and line order" },
      { col1: "Scanned photo PDF", col2: "Little or no text found", col3: "This tool has no OCR; retype or use a scanner app" },
      { col1: "Tables and columns", col2: "Text runs together in lines", col3: "Rebuild the table manually in Word" },
      { col1: "Images and signatures", col2: "Not included in the .doc", col3: "Keep the original PDF for images" },
    ],
    tipText:
      "Tip: After extraction, search the editor for the most important names and numbers and verify them against the PDF before downloading.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Notices, Letters and Study Material",
            paragraphs: [
              "Extract a school notice, office letter or notes PDF into editable text to prepare a corrected copy or a fresh document based on it.",
            ],
          },
          {
            subHeading: "Form and Application Help",
            paragraphs: [
              "Pull text from an old application or biodata PDF so the customer does not have to dictate every line again at the counter.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Text Only — Layout Is Not Preserved",
            paragraphs: [
              "Words are joined in reading order per page, so columns, tables, headers and exact spacing will not match the original. Plan to reformat the .doc in Word after downloading.",
            ],
          },
          {
            subHeading: "Common Problems and Solutions",
            paragraphs: [
              "Scanned or photo PDFs contain no selectable text, so extraction returns almost nothing — this tool does not do OCR. Password-protected PDFs may also fail to open. The downloaded file is a .doc, not .docx; Word can save it as .docx afterwards if needed.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "PDF Is Processed in Your Browser",
            paragraphs: [
              "The PDF is read locally on your device and is not uploaded to a server. Extracted text is not saved in localStorage and clears on refresh.",
            ],
          },
        ],
      },
    ],
    focusTags: ["PDF to Word", "PDF to DOC", "Extract PDF Text", "Editable PDF Text", "Document Converter"],
    howToTitle: "How to Convert PDF to Word",
    howToSubtitle: "Upload PDF, check the text, download the DOC.",
    steps: [
      { step: "Step 1", title: "Upload the PDF", desc: "Click Upload File and choose the text-based PDF." },
      { step: "Step 2", title: "Check Extracted Text", desc: "Read the text in the editor and fix spacing, spelling or order issues." },
      { step: "Step 3", title: "Set the Title", desc: "Edit the document title — it becomes the .doc heading and file name." },
      { step: "Step 4", title: "Download Word File", desc: "Click Download Word (.DOC) and open it in Word for final formatting." },
    ],
    howToProTip:
      "Pro Tip: Fix headings and paragraph breaks in the editor itself — it is faster than reformatting everything later in Word.",
    specs: [
      { label: "INPUT", value: "Text-based PDF, all pages", badge: "PDF" },
      { label: "OUTPUT", value: "Editable Word .doc file", badge: "DOC" },
      { label: "LAYOUT", value: "Not preserved — text only", badge: "Reformat Later" },
      { label: "SCANNED PDF / OCR", value: "Not supported", badge: "No OCR" },
      { label: "DATA STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "Kya PDF ka design aur table Word file me same aayega?", a: "No. Only text is extracted. Layout, tables, columns and images are not preserved, so reformat the .doc in Word." },
      { q: "Why is the extracted text empty?", a: "The PDF is probably a scanned photo with no selectable text. This tool has no OCR, so such files cannot be extracted." },
      { q: "Is the download .doc or .docx?", a: "It downloads a .doc file that opens in Word. You can save it as .docx from Word if needed." },
      { q: "Can I edit the text before downloading?", a: "Yes. Extracted text opens in the editor where you can correct it first." },
      { q: "Will Hindi PDF text extract correctly?", a: "It depends on how the PDF was made. Check the extracted text carefully, as some Hindi fonts extract in broken order." },
      { q: "Is my PDF uploaded to a server?", a: "No. Extraction happens in your browser and nothing is stored after refresh." },
    ],
    relatedSlugs: ["word-to-pdf", "pdf-to-text", "online-text-editor", "pdf-to-excel"],
  },
  "pdf-to-excel": {
    badgeLabel: "Document Converter",
    h1: "PDF to Excel Converter Online – PDF Text to CSV File",
    subtitle:
      "Upload a PDF and download its extracted text as a CSV file that opens in Excel — best for simple lists, not formatted tables.",
    trustPills: ["CSV Download for Excel", "Text Extraction", "Edit Before Saving"],
    workspaceTabs: ["Upload PDF", "Edit Extracted Lines", "Document Title", "Download Excel (.CSV)"],
    aboutTitle: "About PDF to Excel Converter",
    aboutSubtitle: "Move simple PDF lists into a spreadsheet file you can sort and edit.",
    aboutIntroHeading: "From PDF List to Editable Spreadsheet Rows",
    aboutIntroBody:
      "Result lists, fee lists and name lists are often shared as PDF, but the office needs them in Excel to sort, filter or correct entries. This tool extracts text from each PDF page, shows it in an editor, and downloads a CSV file that Excel opens directly. It is a text extract, so table structure has to be cleaned up in the spreadsheet.",
    advantagesHeading: "Why Offices and Counters Use This Converter",
    advantages: [
      "Extracts text from all PDF pages and reports the page count",
      "Editor lets you add commas and line breaks to shape rows before downloading",
      "CSV file opens directly in Excel, LibreOffice and Google Sheets",
      "Copy Text option for pasting into an existing sheet",
      "Avoids retyping long name and number lists by hand",
    ],
    tableHeading: "What the CSV Will Look Like",
    tableHeaders: ["PDF Content", "CSV Result", "Cleanup Needed"],
    tableRows: [
      { col1: "Simple one-line entries", col2: "Text lines ready to split", col3: "Use Excel Text to Columns if needed" },
      { col1: "Proper table with columns", col2: "Values joined with commas per page", col3: "Check column alignment carefully" },
      { col1: "Scanned photo PDF", col2: "Little or no text", col3: "No OCR — retype or scan with OCR app" },
      { col1: "Numbers with commas", col2: "Commas can split cells wrongly", col3: "Fix affected rows in the editor" },
    ],
    tipText:
      "Tip: Spend one minute in the editor putting each record on its own line. The CSV will open far more cleanly in Excel.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Result, Fee and Name Lists",
            paragraphs: [
              "Convert a PDF list of students, customers or payments into CSV so the office can sort names, total amounts or remove duplicates in Excel.",
            ],
          },
          {
            subHeading: "Counter Data Entry Help",
            paragraphs: [
              "When a customer needs PDF data in a sheet for a form or record, extract the text instead of typing every row manually.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Expect Cleanup in Excel",
            paragraphs: [
              "Text items are joined with commas page by page, so columns will rarely align perfectly. Treat the CSV as raw material: check totals, dates and ID numbers against the PDF before using the data.",
            ],
          },
          {
            subHeading: "Common Problems and Solutions",
            paragraphs: [
              "Scanned PDFs give almost no text because there is no OCR. Amounts written with commas, like 1,000, can split into two cells — remove such commas in the editor. The output is CSV, not a formatted .xlsx workbook with colours and formulas.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "PDF Stays on Your Device",
            paragraphs: [
              "Extraction runs locally in your browser. The PDF and its text are not uploaded or saved in localStorage, and clear on refresh.",
            ],
          },
        ],
      },
    ],
    focusTags: ["PDF to Excel", "PDF to CSV", "Extract Table Text", "Spreadsheet Converter", "Document Converter"],
    howToTitle: "How to Convert PDF to Excel (CSV)",
    howToSubtitle: "Upload PDF, tidy the lines, download the CSV.",
    steps: [
      { step: "Step 1", title: "Upload the PDF", desc: "Click Upload File and choose the text-based PDF." },
      { step: "Step 2", title: "Tidy the Extracted Text", desc: "Put records on separate lines and fix commas inside numbers." },
      { step: "Step 3", title: "Set the Title", desc: "Edit the title — it becomes the CSV file name." },
      { step: "Step 4", title: "Download and Open in Excel", desc: "Click Download Excel (.CSV) and clean up columns in your spreadsheet." },
    ],
    howToProTip:
      "Pro Tip: In Excel, use Data → Text to Columns to split comma-joined values into proper columns after opening the CSV.",
    specs: [
      { label: "INPUT", value: "Text-based PDF, all pages", badge: "PDF" },
      { label: "OUTPUT", value: "CSV file for Excel / Sheets", badge: "CSV" },
      { label: "TABLE STRUCTURE", value: "Not preserved — cleanup needed", badge: "Raw Extract" },
      { label: "SCANNED PDF / OCR", value: "Not supported", badge: "No OCR" },
      { label: "DATA STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "Kya PDF ki table Excel me same columns ke saath aayegi?", a: "Usually not. Text is joined with commas, so columns need cleanup in Excel. It works best for simple lists." },
      { q: "Is the download an .xlsx file?", a: "No, it is a .csv file. Excel, LibreOffice and Google Sheets all open CSV directly, and you can save it as .xlsx afterwards." },
      { q: "Why did I get almost no text?", a: "The PDF is likely a scanned image with no selectable text, and this tool has no OCR." },
      { q: "Amounts like 1,000 split into two cells. How to fix?", a: "Remove the comma inside numbers in the editor before downloading, or merge the split cells in Excel." },
      { q: "Can I edit the text before downloading?", a: "Yes. Extracted text opens in the editor so you can arrange lines and commas first." },
      { q: "Is my PDF uploaded anywhere?", a: "No. Processing is local in your browser and nothing is stored." },
    ],
    relatedSlugs: ["excel-to-pdf", "csv-to-pdf", "pdf-to-word", "pdf-to-text"],
  },
  "txt-to-pdf": {
    badgeLabel: "Document Converter",
    h1: "TXT to PDF Converter Online – Text File to A4 PDF",
    subtitle:
      "Upload a .txt file or type plain text, add a title, and export a clean A4 PDF that is easy to print and share.",
    trustPills: ["TXT Upload or Type", "A4 PDF Export", "Copy Text Option"],
    workspaceTabs: ["Upload TXT File", "Type or Edit Text", "Document Title", "Export as PDF"],
    aboutTitle: "About TXT to PDF Converter",
    aboutSubtitle: "Turn plain text notes into a proper PDF document.",
    aboutIntroHeading: "Plain Text Deserves a Proper Document",
    aboutIntroBody:
      "Notes, lists, typed applications and copied messages often sit as plain text, which looks unprofessional when printed or sent to an office. This converter takes a .txt file or typed text, adds a title heading, wraps lines neatly on A4 pages, and exports a PDF ready to print or share on WhatsApp.",
    advantagesHeading: "Why Students and Counters Use This Converter",
    advantages: [
      "Upload a .txt file or simply type and paste text in the editor",
      "Title field becomes the PDF heading and file name",
      "Long lines wrap automatically and extra A4 pages are added as needed",
      "Edit text before export — fix spelling and spacing in the same screen",
      "Copy Text button for reusing the text elsewhere",
    ],
    tableHeading: "Text to PDF Behaviour",
    tableHeaders: ["Your Text", "PDF Result", "Tip"],
    tableRows: [
      { col1: "Short note", col2: "One clean A4 page with title", col3: "Good for applications and lists" },
      { col1: "Long document", col2: "Multiple A4 pages automatically", col3: "Add blank lines between sections" },
      { col1: "Very long lines", col2: "Wrapped to fit the page", col3: "No text is cut off at the edge" },
      { col1: "Hindi / special script", col2: "May not render in PDF font", col3: "Use English text for reliable output" },
    ],
    tipText:
      "Tip: Give a clear title like 'Leave Application – Amit Kumar'. It prints as the heading and makes the PDF easy to find later.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Notes, Lists and Typed Applications",
            paragraphs: [
              "Convert class notes, a typed application, a price list or instructions saved as text into a PDF for printing or sending to an office.",
            ],
          },
          {
            subHeading: "Counter Printing Jobs",
            paragraphs: [
              "When a customer brings text on a phone or pen drive, paste it, add a title, and hand over a neat printed PDF copy.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Format With Line Breaks",
            paragraphs: [
              "The PDF uses a fixed clean font and size. Use blank lines for paragraphs and short lines for lists, since bold, colours and tables are not available in plain text.",
            ],
          },
          {
            subHeading: "Common Problems and Solutions",
            paragraphs: [
              "Hindi and other non-English scripts may disappear or break in the exported PDF because of the basic font — keep such text in a Word document instead. If an uploaded file shows strange characters, it may not be a plain .txt file; copy its text and paste it into the editor.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Text Stays in Your Browser",
            paragraphs: [
              "Uploaded or typed text is processed locally and never sent to a server. Nothing is saved in localStorage, so copy or export before refreshing.",
            ],
          },
        ],
      },
    ],
    focusTags: ["TXT to PDF", "Text to PDF", "Plain Text Converter", "Notes to PDF", "A4 PDF Maker"],
    howToTitle: "How to Convert TXT to PDF",
    howToSubtitle: "Add text, set a title, export the PDF.",
    steps: [
      { step: "Step 1", title: "Upload or Paste Text", desc: "Upload a .txt file or type/paste text directly in the editor." },
      { step: "Step 2", title: "Edit and Format", desc: "Fix spelling and add blank lines between paragraphs." },
      { step: "Step 3", title: "Set the Title", desc: "Write a clear title for the PDF heading and file name." },
      { step: "Step 4", title: "Export as PDF", desc: "Click Export as PDF to download the A4 document." },
    ],
    howToProTip:
      "Pro Tip: Number your list items manually (1. 2. 3.) in the editor — plain text has no automatic numbering in the PDF.",
    specs: [
      { label: "INPUT", value: ".txt file or typed text", badge: "Plain Text" },
      { label: "OUTPUT", value: "A4 PDF with title heading", badge: "PDF" },
      { label: "PAGES", value: "Auto page breaks for long text", badge: "Multi-Page" },
      { label: "SCRIPT SUPPORT", value: "English / Latin text reliable", badge: "Check Hindi" },
      { label: "DATA STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "Kya bina file upload kiye text type karke PDF ban sakta hai?", a: "Yes. Type or paste text directly in the editor, add a title, and export the PDF." },
      { q: "Will long lines be cut off in the PDF?", a: "No. Long lines wrap automatically to fit the A4 page width." },
      { q: "Can I make bold headings inside the text?", a: "No, plain text has no bold or colour. Use capital letters and blank lines to separate headings." },
      { q: "Hindi text is missing in my PDF. Why?", a: "The export font supports basic English/Latin characters. Hindi script may not render, so use a Word document for Hindi text." },
      { q: "What decides the PDF file name?", a: "The Document Title field, which also prints as the heading." },
      { q: "Is my text uploaded anywhere?", a: "No. Everything happens in your browser and clears on refresh." },
    ],
    relatedSlugs: ["online-text-editor", "word-to-pdf", "a4-page-setup-formatter", "word-character-counter"],
  },
  "html-to-pdf": {
    badgeLabel: "Document Converter",
    h1: "HTML to PDF Converter Online – Web Page Text to PDF",
    subtitle:
      "Upload an .html file to extract its readable text, tidy it in the editor, and export a simple A4 PDF.",
    trustPills: ["HTML File Upload", "Readable Text Extract", "A4 PDF Export"],
    workspaceTabs: ["Upload HTML File", "Edit Extracted Text", "Document Title", "Export as PDF"],
    aboutTitle: "About HTML to PDF Converter",
    aboutSubtitle: "Save the readable text of a web page file as a printable PDF.",
    aboutIntroHeading: "When a Saved Web Page Needs to Become a Document",
    aboutIntroBody:
      "Saved web pages, exported reports and email HTML files are hard to print or forward as documents. This converter reads an .html file, removes the code and styling, and keeps the readable text in an editor where you can arrange paragraphs before exporting an A4 PDF. It extracts text only — the page design is not recreated.",
    advantagesHeading: "Why Counters and Students Use This Converter",
    advantages: [
      "Upload .html or .htm files saved from a browser or exported from a tool",
      "Tags and style code are stripped automatically, leaving readable text",
      "Editor lets you add paragraph breaks and remove unwanted lines before export",
      "Title field becomes the PDF heading and file name",
      "Copy Text option for reusing the extracted content",
    ],
    tableHeading: "What Survives the Conversion",
    tableHeaders: ["Page Part", "PDF Result", "Advice"],
    tableRows: [
      { col1: "Headings and paragraphs", col2: "Kept as plain text", col3: "Add line breaks in the editor" },
      { col1: "Colours, layout, buttons", col2: "Removed with the code", col3: "Use browser print for exact page design" },
      { col1: "Images", col2: "Not included", col3: "Save images separately if needed" },
      { col1: "Tables", col2: "Text runs together", col3: "Rebuild important tables manually" },
    ],
    tipText:
      "Tip: After extraction, press Enter to separate headings and paragraphs. Five minutes of tidying makes the PDF readable.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Saved Pages and Exported Reports",
            paragraphs: [
              "Convert a saved result page, an exported report or an HTML email file into a PDF that can be printed, filed or forwarded.",
            ],
          },
          {
            subHeading: "Study and Reference Material",
            paragraphs: [
              "Students can turn saved web articles into plain PDF notes without ads, menus and page clutter.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Text Extraction, Not Page Rendering",
            paragraphs: [
              "This tool strips HTML tags and collapses spacing, so the result is flowing plain text, often in one block. It does not render the page like a browser. For a pixel-perfect copy of a web page, use the browser's own Print → Save as PDF.",
            ],
          },
          {
            subHeading: "Common Problems and Solutions",
            paragraphs: [
              "If the text looks joined together, add paragraph breaks in the editor. Script-heavy pages may include leftover code words — delete those lines before exporting. Hindi text may not render in the PDF export font.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "File Is Read Locally",
            paragraphs: [
              "The HTML file is opened inside your browser only and is not uploaded. Extracted text is not saved in localStorage and clears on refresh.",
            ],
          },
        ],
      },
    ],
    focusTags: ["HTML to PDF", "Web Page to PDF", "Extract HTML Text", "Document Converter", "A4 PDF Export"],
    howToTitle: "How to Convert HTML to PDF",
    howToSubtitle: "Upload the HTML file, tidy the text, export.",
    steps: [
      { step: "Step 1", title: "Upload the HTML File", desc: "Click Upload File and choose the .html or .htm file." },
      { step: "Step 2", title: "Tidy the Extracted Text", desc: "Add paragraph breaks and delete menu or code leftovers." },
      { step: "Step 3", title: "Set the Title", desc: "Write a clear title for the PDF heading and file name." },
      { step: "Step 4", title: "Export as PDF", desc: "Click Export as PDF to download the A4 document." },
    ],
    howToProTip:
      "Pro Tip: Put the main heading in capital letters on its own line so the plain-text PDF still shows clear sections.",
    specs: [
      { label: "INPUT", value: ".html / .htm file", badge: "HTML" },
      { label: "EXTRACTION", value: "Readable text, tags removed", badge: "Plain Text" },
      { label: "DESIGN / IMAGES", value: "Not preserved", badge: "Text Only" },
      { label: "OUTPUT", value: "A4 PDF with title heading", badge: "PDF" },
      { label: "DATA STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "Kya web page ka design aur photo PDF me same aayega?", a: "No. Only readable text is extracted; layout, colours and images are removed. For an exact page copy, use the browser's Print → Save as PDF." },
      { q: "Why is all the text in one block?", a: "Tags and spacing are stripped during extraction. Add paragraph breaks in the editor before exporting." },
      { q: "Can I paste HTML code instead of uploading?", a: "You can paste text in the editor, but tag removal happens on file upload. Uploading the .html file gives cleaner text." },
      { q: "Some code words appear in the text. What to do?", a: "Delete those leftover lines in the editor — script-heavy pages can leave fragments behind." },
      { q: "What decides the PDF file name?", a: "The Document Title field, which also prints as the heading." },
      { q: "Is my HTML file uploaded anywhere?", a: "No. It is read in your browser and cleared on refresh." },
    ],
    relatedSlugs: ["txt-to-pdf", "online-text-editor", "word-to-pdf", "rtf-to-pdf"],
  },
  "csv-to-pdf": {
    badgeLabel: "Document Converter",
    h1: "CSV to PDF Converter Online – CSV Data to Printable PDF",
    subtitle:
      "Upload a .csv file, check its rows in the editor, add a title, and export a readable A4 PDF for printing or sharing.",
    trustPills: ["CSV Upload", "Editable Rows", "A4 PDF Export"],
    workspaceTabs: ["Upload CSV File", "Edit Data Rows", "Document Title", "Export as PDF"],
    aboutTitle: "About CSV to PDF Converter",
    aboutSubtitle: "Print spreadsheet-style CSV data as a simple PDF document.",
    aboutIntroHeading: "CSV Data That Anyone Can Open and Print",
    aboutIntroBody:
      "Banks, portals and software often export data as CSV, but many customers cannot open or print it neatly. This converter loads the CSV rows into an editor and exports them as an A4 PDF with a title. Rows appear as text lines with commas, so it suits simple lists that need a printable copy.",
    advantagesHeading: "Why Counters Use This Converter",
    advantages: [
      "Upload .csv files exported from banks, portals or spreadsheet software",
      "Rows open in an editor — remove extra columns or fix headings before export",
      "Title field becomes the PDF heading and file name",
      "Long rows wrap on A4 pages with automatic page breaks",
      "Copy Text option for pasting data into another file",
    ],
    tableHeading: "How CSV Rows Appear in the PDF",
    tableHeaders: ["CSV Content", "PDF Result", "Tip"],
    tableRows: [
      { col1: "Header row", col2: "First text line of the PDF", col3: "Keep headings short and clear" },
      { col1: "Data rows", col2: "One line per row, commas visible", col3: "Replace commas with spaces in the editor if you prefer" },
      { col1: "Wide data (many columns)", col2: "Lines wrap to next line", col3: "Delete unneeded columns before export" },
      { col1: "Long list", col2: "Multiple A4 pages", col3: "Check page count before printing" },
    ],
    tipText:
      "Tip: In the editor, use Find-style cleanup — replace ',,' gaps and remove columns the reader does not need, so each row fits one line.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Statements, Lists and Exports",
            paragraphs: [
              "Turn a CSV export of transactions, students, stock or contacts into a PDF that can be printed, signed, filed or sent to someone without spreadsheet software.",
            ],
          },
          {
            subHeading: "Counter Printing Help",
            paragraphs: [
              "When a customer brings a CSV file and asks for a printout, load it, add a title with their name, and hand over a readable PDF print.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Plain Lines, Not a Formatted Table",
            paragraphs: [
              "The PDF shows each CSV row as a text line; it does not draw table borders or align columns. For a polished table, open the CSV in Excel and print from there.",
            ],
          },
          {
            subHeading: "Common Problems and Solutions",
            paragraphs: [
              "If rows look messy, the CSV may use semicolons or quoted fields — clean them in the editor. Very wide files wrap heavily, so trim columns first. Hindi values may not render in the PDF export font.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Data Stays on Your Device",
            paragraphs: [
              "The CSV file is read locally in your browser and never uploaded. Rows are not saved in localStorage and clear on refresh — important for bank or customer data.",
            ],
          },
        ],
      },
    ],
    focusTags: ["CSV to PDF", "CSV Print", "Data List to PDF", "Spreadsheet Converter", "A4 PDF Export"],
    howToTitle: "How to Convert CSV to PDF",
    howToSubtitle: "Upload CSV, clean the rows, export the PDF.",
    steps: [
      { step: "Step 1", title: "Upload the CSV File", desc: "Click Upload File and choose the .csv file." },
      { step: "Step 2", title: "Clean the Rows", desc: "Remove extra columns and fix headings in the editor." },
      { step: "Step 3", title: "Set the Title", desc: "Write a title for the PDF heading and file name." },
      { step: "Step 4", title: "Export as PDF", desc: "Click Export as PDF to download the A4 document." },
    ],
    howToProTip:
      "Pro Tip: Add the date in the title, like 'Stock List – 18 Dec 2026', so printed copies are easy to identify later.",
    specs: [
      { label: "INPUT", value: ".csv file rows", badge: "CSV" },
      { label: "ROW FORMAT", value: "Text lines with commas", badge: "Plain Lines" },
      { label: "TABLE BORDERS", value: "Not drawn", badge: "Simple" },
      { label: "OUTPUT", value: "A4 PDF with title heading", badge: "PDF" },
      { label: "DATA STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "Kya CSV ki table PDF me border ke saath aayegi?", a: "No. Rows print as plain text lines with commas. For a bordered table, print from Excel instead." },
      { q: "Can I remove columns before making the PDF?", a: "Yes. Edit the rows in the editor and delete values you do not want to print." },
      { q: "Wide rows are wrapping to the next line. How to fix?", a: "Remove unneeded columns or shorten headings so each row fits the page width." },
      { q: "What decides the PDF file name?", a: "The Document Title field, which also prints as the heading." },
      { q: "My CSV uses semicolons. Will it work?", a: "The file will load as text lines; clean the separators in the editor before exporting." },
      { q: "Is bank or customer CSV data safe here?", a: "The file is processed in your browser only, never uploaded, and cleared on refresh." },
    ],
    relatedSlugs: ["excel-to-pdf", "pdf-to-excel", "txt-to-pdf", "online-text-editor"],
  },
  "rtf-to-pdf": {
    badgeLabel: "Document Converter",
    h1: "RTF to PDF Converter Online – Rich Text File to PDF",
    subtitle:
      "Upload an .rtf file to extract its text, correct it in the editor, and export a clean A4 PDF.",
    trustPills: ["RTF Upload", "Editable Text Extract", "A4 PDF Export"],
    workspaceTabs: ["Upload RTF File", "Edit Extracted Text", "Document Title", "Export as PDF"],
    aboutTitle: "About RTF to PDF Converter",
    aboutSubtitle: "Open old rich-text documents and save their content as PDF.",
    aboutIntroHeading: "Old RTF Files, New PDF Copies",
    aboutIntroBody:
      "RTF files come from older word processors, office software and document exports. Many phones and portals cannot open them, but everyone opens PDF. This converter extracts the readable text from an .rtf file into an editor and exports an A4 PDF, so the content can be printed, filed or shared.",
    advantagesHeading: "Why Counters Use This Converter",
    advantages: [
      "Upload .rtf files received from offices, courts or old software",
      "Formatting codes are stripped automatically, leaving readable text",
      "Editor allows corrections and paragraph spacing before export",
      "Title field becomes the PDF heading and file name",
      "Copy Text option for reusing the content in a fresh document",
    ],
    tableHeading: "What Survives the Conversion",
    tableHeaders: ["RTF Content", "PDF Result", "Advice"],
    tableRows: [
      { col1: "Paragraph text", col2: "Extracted as plain text", col3: "Proofread before exporting" },
      { col1: "Bold, colour, fonts", col2: "Formatting is lost", col3: "Use Word for designed documents" },
      { col1: "Tables and images", col2: "Not carried over", col3: "Keep the original RTF for those parts" },
      { col1: "Special symbols", col2: "May appear broken", col3: "Fix them in the editor" },
    ],
    tipText:
      "Tip: Read the extracted text fully once. RTF files from old software sometimes hide extra code words that are easy to delete in the editor.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Office and Court Documents",
            paragraphs: [
              "Convert an RTF letter, application or record received from an office into a PDF that can be printed at the counter or uploaded to a portal.",
            ],
          },
          {
            subHeading: "Old Files on Pen Drives",
            paragraphs: [
              "Customers bring old RTF files they cannot open on their phone. Extract the text, export a PDF, and share it back in a format they can read.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Plain Text Extraction",
            paragraphs: [
              "This tool removes RTF formatting codes and keeps the words. Bold, tables, images and exact layout are lost, and Hindi or special characters may break. For a faithful copy, open the RTF in Word and export the PDF from there.",
            ],
          },
          {
            subHeading: "Common Problems and Solutions",
            paragraphs: [
              "If stray backslash codes appear in the editor, delete those fragments before exporting. If the file is actually a renamed Word document, extraction may fail — save it as .docx and use the Word to PDF tool instead.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "File Stays in Your Browser",
            paragraphs: [
              "The RTF file is read locally on your device and is not uploaded. Extracted text is not saved in localStorage and clears on refresh.",
            ],
          },
        ],
      },
    ],
    focusTags: ["RTF to PDF", "Rich Text Converter", "Old Document to PDF", "Document Converter", "A4 PDF Export"],
    howToTitle: "How to Convert RTF to PDF",
    howToSubtitle: "Upload RTF, check the text, export the PDF.",
    steps: [
      { step: "Step 1", title: "Upload the RTF File", desc: "Click Upload File and choose the .rtf document." },
      { step: "Step 2", title: "Clean the Extracted Text", desc: "Delete leftover code fragments and fix paragraph spacing." },
      { step: "Step 3", title: "Set the Title", desc: "Write a title for the PDF heading and file name." },
      { step: "Step 4", title: "Export as PDF", desc: "Click Export as PDF to download the A4 document." },
    ],
    howToProTip:
      "Pro Tip: After cleaning, copy the text into the Online Text Editor if you want to prepare a fresh, well-spaced document from it.",
    specs: [
      { label: "INPUT", value: ".rtf rich text file", badge: "RTF" },
      { label: "EXTRACTION", value: "Plain text, codes removed", badge: "Text Only" },
      { label: "FORMATTING", value: "Bold, tables, images lost", badge: "Simple Docs" },
      { label: "OUTPUT", value: "A4 PDF with title heading", badge: "PDF" },
      { label: "DATA STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "Kya RTF file ki formatting PDF me same rahegi?", a: "No. Only the text is extracted. Bold, colours, tables and images are lost." },
      { q: "Some backslash codes appear in the text. Why?", a: "Complex RTF files can leave formatting fragments. Delete them in the editor before exporting." },
      { q: "Can I edit the text before making the PDF?", a: "Yes. Extracted text opens in the editor for corrections and spacing." },
      { q: "What if my file is actually a Word document?", a: "Save it as .docx and use the Word to PDF converter for cleaner extraction." },
      { q: "What decides the PDF file name?", a: "The Document Title field, which also prints as the heading." },
      { q: "Is my RTF file uploaded anywhere?", a: "No. It is processed in your browser and cleared on refresh." },
    ],
    relatedSlugs: ["word-to-pdf", "txt-to-pdf", "html-to-pdf", "online-text-editor"],
  },
  "online-text-editor": {
    badgeLabel: "Text Editor",
    h1: "Online Text Editor – Write, Edit, Print & Export PDF",
    subtitle:
      "Type or paste text, load a file, set a title, then export an A4 PDF, print it, or copy the text — no software needed.",
    trustPills: ["Type or Upload File", "Export A4 PDF", "Copy & Print"],
    workspaceTabs: ["Large Writing Area", "File Upload", "Document Title", "PDF / Print / Copy"],
    aboutTitle: "About Online Text Editor",
    aboutSubtitle: "A simple writing page for applications, letters, notes and lists.",
    aboutIntroHeading: "Write a Document on Any Computer, Instantly",
    aboutIntroBody:
      "Counter computers may not have Word installed, and customers often need a quick application, letter or note typed and printed. This editor gives a clean writing area with a title field, file upload to load existing text, and one-click PDF export, printing and copy. It is a plain-text editor, so it stays fast and distraction-free.",
    advantagesHeading: "Why Counters and Students Use This Editor",
    advantages: [
      "Large text area for typing applications, letters, notes and lists",
      "Upload a text-based file to load its content for editing",
      "Title field becomes the PDF heading and file name",
      "Export as PDF, Print A4 and Copy Text from the same screen",
      "No account, installation or saving confusion — write and export",
    ],
    tableHeading: "Editor Actions",
    tableHeaders: ["Action", "What It Does", "When to Use"],
    tableRows: [
      { col1: "Upload File", col2: "Loads file text into the editor", col3: "Editing an existing document" },
      { col1: "Export as PDF", col2: "Downloads an A4 PDF with title", col3: "Sharing or portal upload" },
      { col1: "Print A4", col2: "Prints through the browser", col3: "Immediate paper copy" },
      { col1: "Copy Text", col2: "Copies all text to clipboard", col3: "Pasting into a form or message" },
    ],
    tipText:
      "Tip: Write the title first, then the body. A clear title makes both the printed page and the PDF file name professional.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Applications and Letters at the Counter",
            paragraphs: [
              "Type a leave application, a request letter or a declaration for a walk-in customer, export the PDF, and print it for signature.",
            ],
          },
          {
            subHeading: "Students and Job Seekers",
            paragraphs: [
              "Draft answers, notes, a covering letter or a list on any computer and save it as PDF without installing office software.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Plain Text, Clean Output",
            paragraphs: [
              "There is no bold, italic, colour or table toolbar. Use capital letters for headings and blank lines for paragraphs. The exported PDF uses a fixed clean font and size.",
            ],
          },
          {
            subHeading: "Common Problems and Solutions",
            paragraphs: [
              "Work is not auto-saved — refreshing the page loses the text, so export or copy before closing. Hindi text can be typed and copied, but may not render in the exported PDF font; for Hindi documents, copy the text into a Word file instead.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Your Writing Stays Local",
            paragraphs: [
              "Text you type or upload is handled inside your browser and is not sent to a server or saved in localStorage. This also means you must export a copy to keep your work.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Online Text Editor", "Write Application Online", "Text to PDF", "Notepad Online", "Letter Typing"],
    howToTitle: "How to Use the Online Text Editor",
    howToSubtitle: "Write, title, then export, print or copy.",
    steps: [
      { step: "Step 1", title: "Type or Upload Text", desc: "Write in the editor, paste text, or upload a file to load its content." },
      { step: "Step 2", title: "Set the Document Title", desc: "Give a clear title for the heading and PDF file name." },
      { step: "Step 3", title: "Review the Text", desc: "Check spelling, names, dates and paragraph spacing." },
      { step: "Step 4", title: "Export, Print or Copy", desc: "Download the PDF, print on A4, or copy the text for pasting elsewhere." },
    ],
    howToProTip:
      "Pro Tip: Before a long typing job, export a PDF midway as a backup, then continue editing — the page does not auto-save.",
    specs: [
      { label: "EDITOR TYPE", value: "Plain text, no formatting toolbar", badge: "Simple" },
      { label: "INPUT", value: "Type, paste or upload file", badge: "Flexible" },
      { label: "OUTPUT", value: "A4 PDF, print or clipboard", badge: "3 Ways" },
      { label: "AUTO-SAVE", value: "None — export to keep work", badge: "Manual" },
      { label: "DATA STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "Kya editor me bold, italic ya table ban sakta hai?", a: "No. This is a plain-text editor. Use capital letters for headings and blank lines for spacing." },
      { q: "Is my writing saved automatically?", a: "No. Export the PDF or copy the text before refreshing or closing the page, otherwise the work is lost." },
      { q: "Can I open an existing file in the editor?", a: "Yes. Upload File loads text-based files into the editor for correction and export." },
      { q: "Hindi type karke PDF banega?", a: "Hindi can be typed and copied, but it may not appear correctly in the exported PDF font. Copy Hindi text into Word for a reliable document." },
      { q: "What decides the PDF file name?", a: "The Document Title field, which also prints as the heading." },
      { q: "Is my text uploaded to a server?", a: "No. Writing stays in your browser and clears on refresh." },
    ],
    relatedSlugs: ["txt-to-pdf", "word-character-counter", "a4-page-setup-formatter", "letter-generator"],
  },
  "biodata-maker": {
    badgeLabel: "Biodata",
    h1: "Biodata Maker Online – Marriage & Job Biodata Format",
    subtitle:
      "Fill name, date of birth, height, education, occupation, parents, address and phone to get a clean printable biodata.",
    trustPills: ["Ready Biodata Format", "Live Preview", "Print from Browser"],
    workspaceTabs: ["Personal Details", "Education & Occupation", "Family Details", "Print Biodata"],
    aboutTitle: "About Biodata Maker",
    aboutSubtitle: "A neat one-page biodata (vivaran) for marriage proposals and job applications.",
    aboutIntroHeading: "A Clean Biodata Without Formatting Struggles",
    aboutIntroBody:
      "Families exchanging marriage proposals and candidates applying for local jobs still ask for a printed biodata. This maker arranges name, date of birth, height, education, occupation, father, mother, address and phone in a clean bordered format with a live preview, ready to print and share.",
    advantagesHeading: "Why Families and Candidates Use This Maker",
    advantages: [
      "Nine ready fields cover personal, education, occupation and family details",
      "Bordered BIODATA layout with label-and-value rows that are easy to read",
      "Live preview updates while typing, so mistakes are caught before printing",
      "Works for both marriage biodata and basic job biodata by editing field values",
      "Print A4 for a paper copy or save as PDF to share on WhatsApp",
    ],
    tableHeading: "Biodata Fields Included",
    tableHeaders: ["Section", "Fields", "Note"],
    tableRows: [
      { col1: "Personal", col2: "Name, date of birth, height", col3: "Write DOB as on documents" },
      { col1: "Education & Work", col2: "Education, occupation", col3: "Keep degree and job titles short" },
      { col1: "Family", col2: "Father, mother", col3: "Full names as families expect" },
      { col1: "Contact", col2: "Address, phone", col3: "Double-check the phone number" },
    ],
    tipText:
      "Tip: Read the phone number and date of birth aloud from the preview. These two fields cause the most biodata reprints.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Marriage Biodata (Shaadi Biodata)",
            paragraphs: [
              "Prepare a simple biodata for family meetings and proposal exchange, then print copies or share the PDF in family WhatsApp groups.",
            ],
          },
          {
            subHeading: "Job and Admission Biodata",
            paragraphs: [
              "Candidates applying to local shops, offices and institutes can print a basic biodata when a full resume is not asked for. For detailed work history, use a CV/resume maker instead.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Keep Details Accurate and Short",
            paragraphs: [
              "Write education and occupation in one line each. Long addresses can make rows uneven, so use area, city and state in short form.",
            ],
          },
          {
            subHeading: "Common Problems and Solutions",
            paragraphs: [
              "There is no photo upload, horoscope/kundli field, caste or income field, and no design or colour choices — the format is fixed. Extra details can be added inside an existing field, for example writing income next to occupation. Printing is through the browser, or save as PDF from the print dialog.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Personal Details Stay on Your Device",
            paragraphs: [
              "Biodata details are processed locally in your browser and are not uploaded or saved in localStorage. Refreshing clears the form, so print or save the PDF first.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Biodata Maker", "Marriage Biodata", "Shaadi Biodata Format", "Job Biodata", "Printable Biodata"],
    howToTitle: "How to Make a Biodata",
    howToSubtitle: "Fill nine fields, check the preview, print.",
    steps: [
      { step: "Step 1", title: "Enter Personal Details", desc: "Type name, date of birth and height." },
      { step: "Step 2", title: "Add Education and Occupation", desc: "Write your qualification and current work in short lines." },
      { step: "Step 3", title: "Add Family and Contact", desc: "Enter father, mother, address and phone number." },
      { step: "Step 4", title: "Print or Save as PDF", desc: "Check the preview, then Print A4 or save as PDF to share." },
    ],
    howToProTip:
      "Pro Tip: Save the PDF with the person's name as the file name before sharing, so families can find it easily in downloads.",
    specs: [
      { label: "FIELDS", value: "9 personal, family and contact fields", badge: "Complete" },
      { label: "LAYOUT", value: "Fixed bordered BIODATA format", badge: "Clean" },
      { label: "PHOTO", value: "Not included", badge: "Text Only" },
      { label: "OUTPUT", value: "Print / Save as PDF via browser", badge: "Printable" },
      { label: "DATA STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "Kya biodata me photo lag sakti hai?", a: "No. This simple maker is text-only with nine fields. Paste a printed photo on the paper copy if needed." },
      { q: "Can I add caste, income or kundli details?", a: "There are no separate fields for them. You can add such details inside a related field, for example next to occupation." },
      { q: "Is this biodata enough for a job application?", a: "For local jobs asking for a basic biodata, yes. For detailed experience and skills, use a CV/resume maker." },
      { q: "How do I share the biodata on WhatsApp?", a: "Use Print A4 and choose 'Save as PDF', then share the PDF file." },
      { q: "Can I change the design or colour?", a: "No, the bordered format is fixed. Only the field values can be edited." },
      { q: "Are my personal details saved anywhere?", a: "No. Details stay in your browser and clear on refresh." },
    ],
    relatedSlugs: ["cv-resume-maker", "bio-data-maker", "job-application-maker", "age-dob-calculator"],
  },
  "invoice-generator": {
    badgeLabel: "Invoice & Quotation",
    h1: "Invoice Generator Online – GST Bill & Quotation Maker",
    subtitle:
      "Choose Tax Invoice or Quotation, add items with quantity and price, set a GST percentage, and print a bill with auto subtotal and grand total.",
    trustPills: ["Tax Invoice / Quotation", "Auto GST Calculation", "Add / Remove Items"],
    workspaceTabs: ["Invoice Type Switch", "Invoice No. / Date / GSTIN", "GST Percentage", "Print Bill"],
    aboutTitle: "About Invoice & Quotation Generator",
    aboutSubtitle: "Printable bills and estimates for shops, print hubs and service providers.",
    aboutIntroHeading: "A Professional-Looking Bill in Two Minutes",
    aboutIntroBody:
      "Small shops and service providers need bills for customers and quotations before starting work, but full accounting software is heavy for a counter. This generator switches between Tax Invoice and Quotation, takes shop and customer names, invoice number, date and GSTIN, item rows and a GST percentage, and calculates subtotal, GST amount and grand total automatically for printing.",
    advantagesHeading: "Why Shops Use This Invoice Maker",
    advantages: [
      "One switch changes the document between Tax Invoice and Quotation / Estimate",
      "Add or remove item rows with description, quantity and price",
      "GST percentage field with automatic tax amount and grand total",
      "Live bill preview with item table, subtotal and totals",
      "Print A4 for a paper bill or save as PDF to send the customer",
    ],
    tableHeading: "Invoice Elements",
    tableHeaders: ["Element", "What You Enter", "Note"],
    tableRows: [
      { col1: "Document Type", col2: "Tax Invoice or Quotation", col3: "Quotation for estimates before work" },
      { col1: "Shop & Customer", col2: "Business name and bill-to name", col3: "Shown at the top of the bill" },
      { col1: "Items", col2: "Description, quantity, price", col3: "Amount per row calculated automatically" },
      { col1: "GST & Total", col2: "Single GST percentage on subtotal", col3: "Verify the correct rate for your service" },
    ],
    tipText:
      "Tip: For a quotation, set GST to 0 if you are quoting a final price, and mention validity by hand so old rates are not disputed later.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Counter Bills for Services",
            paragraphs: [
              "Print a bill for printing, scanning, form filling, repair or similar services where the customer needs an item-wise amount with GST shown separately.",
            ],
          },
          {
            subHeading: "Quotations Before Work",
            paragraphs: [
              "Give an estimate for bulk printing, design work or a service package before starting, so the customer approves the amount in writing.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Check GST Rate and Totals",
            paragraphs: [
              "One GST percentage is applied to the whole subtotal. If different items have different tax rates, this simple bill cannot split them — verify rates and rules with your accountant or official sources.",
            ],
          },
          {
            subHeading: "Common Problems and Solutions",
            paragraphs: [
              "Invoice number, date and GSTIN fields are included (fill them for a proper tax invoice, and check the GST rate/split — CGST+SGST vs IGST — for your sale). There are no address, discount, amount-in-words or signature fields, and no records are saved, so keep a printed or PDF copy for your records. This is a printable bill maker, not accounting or GST filing software.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Billing Data Stays Local",
            paragraphs: [
              "Shop, customer and item details are processed in your browser only and are not uploaded or saved in localStorage. Save a PDF copy before refreshing.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Invoice Generator", "GST Bill Maker", "Quotation Maker", "Shop Bill", "Estimate Maker"],
    howToTitle: "How to Make an Invoice or Quotation",
    howToSubtitle: "Choose type, add items, set GST, print.",
    steps: [
      { step: "Step 1", title: "Choose Document Type", desc: "Select Tax Invoice for a bill or Quotation for an estimate." },
      { step: "Step 2", title: "Enter Shop and Customer", desc: "Type your business name and the customer's name." },
      { step: "Step 3", title: "Add Items and GST", desc: "Fill description, quantity and price for each row, then set the GST percentage." },
      { step: "Step 4", title: "Check Totals and Print", desc: "Verify subtotal, GST and grand total, then Print A4 or save as PDF." },
    ],
    howToProTip:
      "Pro Tip: Save each bill as PDF with the customer name and date in the file name — it becomes your simple billing record folder.",
    specs: [
      { label: "DOCUMENT TYPES", value: "Tax Invoice and Quotation", badge: "2 Types" },
      { label: "GST", value: "Single percentage on subtotal", badge: "Auto Calc" },
      { label: "ITEMS", value: "Add / remove rows freely", badge: "Flexible" },
      { label: "INVOICE NO. / DATE / GSTIN", value: "Fields included", badge: "Tax Invoice Ready" },
      { label: "DATA STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "Kya isse GST return file ho jayega?", a: "No. This only prints a bill or quotation. GST filing and accounts must be done through proper accounting channels." },
      { q: "Where do I write invoice number, date and GSTIN?", a: "In their own fields above the items — invoice number and GSTIN are optional text fields, and the date has a date picker. They print on the bill when filled." },
      { q: "Can different items have different GST rates?", a: "No. One GST percentage applies to the full subtotal. For mixed rates, consult your accountant and use proper billing software." },
      { q: "How do I make a quotation instead of a bill?", a: "Change the document type dropdown to Quotation / Estimate before printing." },
      { q: "Can I download the invoice as PDF?", a: "Use Print A4 and choose 'Save as PDF' in the browser print dialog." },
      { q: "Are my bills saved for later?", a: "No. Nothing is stored, so save a PDF or printed copy of every bill." },
    ],
    relatedSlugs: ["cash-receipt-generator", "gst-calculator", "shop-rate-card-maker", "cafe-income-expense-tracker"],
  },
  "certificate-maker": {
    badgeLabel: "Certificates",
    h1: "Certificate Maker Online – Course & Award Certificate",
    subtitle:
      "Enter institute name, certificate heading, recipient, course, date and signer to print a formal certificate with a double-border design.",
    trustPills: ["Formal Border Design", "Live Preview", "Print from Browser"],
    workspaceTabs: ["Institute & Heading", "Recipient and Course", "Date & Signer Line", "Print Certificate"],
    aboutTitle: "About Certificate Maker",
    aboutSubtitle: "Printable certificates for computer institutes, coaching centres and events.",
    aboutIntroHeading: "Certificates for Courses, Competitions and Appreciation",
    aboutIntroBody:
      "Computer institutes, coaching classes, schools and event organisers regularly give certificates for course completion, participation and achievement. This maker takes the organisation name, heading, recipient name, course or achievement, date and signer, and arranges them in a formal double-border certificate ready to print and sign.",
    advantagesHeading: "Why Institutes Use This Maker",
    advantages: [
      "Six fields cover organisation, heading, recipient, course, date and signer",
      "Formal double-border design with centred layout, no designing needed",
      "Recipient name highlighted prominently in the middle",
      "Heading is editable, so completion, participation and appreciation certificates all work",
      "Print A4 for paper certificates or save as PDF to share digitally",
    ],
    tableHeading: "Certificate Fields",
    tableHeaders: ["Field", "What to Write", "Example"],
    tableRows: [
      { col1: "Organisation", col2: "Institute or organiser name", col3: "National Computer Institute" },
      { col1: "Heading", col2: "Certificate type", col3: "Certificate of Completion" },
      { col1: "Recipient & Course", col2: "Person's name and course/achievement", col3: "Priya Kumari – DCA Course" },
      { col1: "Date & Signer", col2: "Issue date and signing authority", col3: "Director / Authorized Signatory" },
    ],
    tipText:
      "Tip: Print on slightly thick or glossy paper and sign with a blue pen. The same design looks far more formal on good paper.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Computer and Skill Institutes",
            paragraphs: [
              "Issue course completion certificates for DCA, typing, spoken English or similar short courses at the end of a batch.",
            ],
          },
          {
            subHeading: "Schools, Events and Competitions",
            paragraphs: [
              "Prepare participation and winner certificates for school functions, sports days, quizzes and local competitions.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Spell Names Exactly as Records",
            paragraphs: [
              "Check the recipient name and course spelling against your register before printing a batch. Reprinting one certificate is easy; correcting a distributed set is not.",
            ],
          },
          {
            subHeading: "Common Problems and Solutions",
            paragraphs: [
              "The design and colour are fixed, and there is no logo, seal, signature image, photo or certificate number field — add seal and signature by hand after printing. Each certificate is made one at a time; for a large batch, change the name and print again. This maker prints your text; the issuing organisation remains responsible for the certificate's validity.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Names Stay on Your Device",
            paragraphs: [
              "Certificate details are processed locally in your browser and are not uploaded or saved in localStorage. They clear on refresh.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Certificate Maker", "Course Certificate", "Award Certificate", "Completion Certificate", "Printable Certificate"],
    howToTitle: "How to Make a Certificate",
    howToSubtitle: "Fill six fields, check the preview, print and sign.",
    steps: [
      { step: "Step 1", title: "Enter Organisation and Heading", desc: "Type the institute name and certificate heading." },
      { step: "Step 2", title: "Add Recipient and Course", desc: "Write the person's name and the course or achievement." },
      { step: "Step 3", title: "Add Date and Signer", desc: "Enter the issue date and the signing authority's title." },
      { step: "Step 4", title: "Print and Sign", desc: "Print A4 or save as PDF, then add signature and seal by hand." },
    ],
    howToProTip:
      "Pro Tip: For a batch, print all certificates first, then sign and stamp them together so every copy looks consistent.",
    specs: [
      { label: "FIELDS", value: "Org, heading, recipient, course, date, signer", badge: "6 Fields" },
      { label: "DESIGN", value: "Fixed double-border layout", badge: "Formal" },
      { label: "LOGO / SEAL / SIGN IMAGE", value: "Add by hand after printing", badge: "Manual" },
      { label: "OUTPUT", value: "Print / Save as PDF via browser", badge: "Printable" },
      { label: "DATA STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "Kya certificate par institute ka logo aur seal lagega?", a: "There is no logo or seal upload. Print the certificate and add your seal and signature by hand." },
      { q: "Can I make participation or appreciation certificates?", a: "Yes. Change the heading field and write the event or achievement in the course field." },
      { q: "How do I print certificates for a full batch?", a: "Change the recipient name and print one by one. Keep a list and tick off names to avoid duplicates." },
      { q: "Can I download the certificate as PDF or image?", a: "Use Print A4 and 'Save as PDF' for a file. There is no image download button." },
      { q: "Can I change the design colour?", a: "No, the border design and colour are fixed. Only the six text fields can be edited." },
      { q: "Are recipient names stored anywhere?", a: "No. Details stay in your browser and clear on refresh." },
    ],
    relatedSlugs: ["invitation-card-maker", "letter-generator", "biodata-maker", "id-card-designer"],
  },
  "letter-generator": {
    badgeLabel: "Official Letters",
    h1: "Letter Generator Online – Leave, Resignation, Joining & Experience",
    subtitle:
      "Choose leave application, resignation, joining or experience letter, fill name, organisation, role and date, and download the letter as PDF.",
    trustPills: ["4 Letter Types", "Download Letter PDF", "Ready Formal Format"],
    workspaceTabs: ["Leave Application", "Resignation Letter", "Joining Letter", "Experience Letter"],
    aboutTitle: "About Official Letter Generator",
    aboutSubtitle: "Ready-format office letters for employees, applicants and small employers.",
    aboutIntroHeading: "Formal Letters Without Searching for Formats",
    aboutIntroBody:
      "Employees regularly need leave applications, resignation letters and joining letters, and small employers issue experience letters — but many people are unsure of the correct format. This generator offers four ready templates. Fill the person's name, organisation, role and letter date, preview the letter, and download it as a PDF for printing and signature.",
    advantagesHeading: "Why Employees and Counters Use This Generator",
    advantages: [
      "Four ready templates: leave, resignation, joining and experience letter",
      "Only three fields to fill — name, organisation and designation/role",
      "Full letter preview updates instantly when the type or details change",
      "Download Letter PDF button for a ready-to-print A4 file",
      "Print A4 option for an immediate paper copy at the counter",
    ],
    tableHeading: "Letter Types Available",
    tableHeaders: ["Letter", "Who Uses It", "Purpose"],
    tableRows: [
      { col1: "Leave Application", col2: "Employee to manager/HR", col3: "Request leave for personal or family reasons" },
      { col1: "Resignation Letter", col2: "Employee to HR manager", col3: "Formal notice of leaving the job" },
      { col1: "Joining Letter", col2: "New employee to HR", col3: "Report joining against the appointment letter" },
      { col1: "Experience Letter", col2: "Employer for ex-employee", col3: "Certify role and satisfactory conduct" },
    ],
    tipText:
      "Tip: Set the letter date in the date field before downloading, then read the letter once and add specific leave dates or reasons by hand if your office expects them.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Employees and Job Seekers",
            paragraphs: [
              "Prepare a leave application before a family function, a resignation letter when changing jobs, or a joining letter on the first day at a new office.",
            ],
          },
          {
            subHeading: "Small Employers and Counter Service",
            paragraphs: [
              "Shop and office owners can issue a basic experience letter for a departing staff member, and cyber cafe operators can type letters for walk-in customers in minutes.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Templates Are General — Personalise After Download",
            paragraphs: [
              "Each template is a standard general format. The leave letter has no leave dates or reason fields, and the experience letter has no tenure dates, so add those details by hand or edit the text using the Online Text Editor before final printing.",
            ],
          },
          {
            subHeading: "Common Problems and Solutions",
            paragraphs: [
              "Set the date with the date input and check it at the top of the letter preview before downloading. Verify name, organisation and role spelling, and follow your organisation's own policy for notice period and approvals — this tool only provides the letter format.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Letter Details Stay Local",
            paragraphs: [
              "Name, organisation and role are processed in your browser only and are not uploaded or saved in localStorage. The PDF is created on your device.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Letter Generator", "Leave Application Format", "Resignation Letter", "Joining Letter", "Experience Letter"],
    howToTitle: "How to Generate an Official Letter",
    howToSubtitle: "Pick the letter type, fill the fields including date, download.",
    steps: [
      { step: "Step 1", title: "Choose Letter Type", desc: "Select leave, resignation, joining or experience letter." },
      { step: "Step 2", title: "Fill Name, Organisation, Role", desc: "Enter the person's name, organisation and designation." },
      { step: "Step 3", title: "Read the Preview", desc: "Check the full letter text, date and spelling carefully." },
      { step: "Step 4", title: "Download or Print", desc: "Click Download Letter PDF, then print and sign the letter." },
    ],
    howToProTip:
      "Pro Tip: Keep a signed photocopy or the PDF of every submitted letter — it is your proof of what was given and when.",
    specs: [
      { label: "TEMPLATES", value: "Leave, resignation, joining, experience", badge: "4 Types" },
      { label: "FIELDS", value: "Name, organisation, role", badge: "3 Fields" },
      { label: "OUTPUT", value: "Downloadable A4 PDF letter", badge: "PDF" },
      { label: "CUSTOM DATES / REASON", value: "Add by hand or in text editor", badge: "General Format" },
      { label: "DATA STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "Leave application me chhutti ki date aur reason kahan likhun?", a: "Letter ki date ke liye date field hai, lekin chhutti ki dates/reason ke liye alag field nahi hai — woh printout par haath se likhein, ya format ko Online Text Editor me copy karke poora edit karein." },
      { q: "Can I edit the letter text before downloading?", a: "The preview is fixed text. For full editing, retype or adjust the letter in the Online Text Editor and export from there." },
      { q: "The date on the letter is not today. What should I do?", a: "Change it in the date field — the preview and downloaded PDF update with the date you pick." },
      { q: "Is the experience letter valid for a new job?", a: "It provides a standard format on plain paper. Validity depends on the issuing employer — print it on the organisation's letterhead with signature and seal." },
      { q: "How do I print the letter?", a: "Download the PDF and print it, or use Print A4 directly from the page." },
      { q: "Are my details saved anywhere?", a: "No. Details stay in your browser and clear on refresh." },
    ],
    relatedSlugs: ["online-text-editor", "job-application-maker", "certificate-maker", "biodata-maker"],
  },
  "a4-page-setup-formatter": {
    badgeLabel: "A4 Formatting",
    h1: "A4 Page Setup Formatter – Font Size & Line Spacing for Print",
    subtitle:
      "Paste or upload text, adjust font size and line spacing for comfortable reading, then export or print it as an A4 document.",
    trustPills: ["Font Size Control", "Line Spacing Control", "A4 PDF Export"],
    workspaceTabs: ["Upload or Paste Text", "Font Size 10–24", "Spacing 1.0–2.5", "Export / Print A4"],
    aboutTitle: "About A4 Page Setup Formatter",
    aboutSubtitle: "Make typed text readable on paper with the right size and spacing.",
    aboutIntroHeading: "Readable Printouts for Notes, Notices and Applications",
    aboutIntroBody:
      "Text pasted from messages or files often prints too small or too cramped. This formatter lets you load text, increase the font size, and add line spacing so the document is easy to read — useful for elderly readers, notice boards, class notes and applications — then export it as an A4 PDF or print it.",
    advantagesHeading: "Why Counters and Students Use This Formatter",
    advantages: [
      "Font size control from 10 to 24 for small notes or large, easy-read print",
      "Line spacing control from 1.0 to 2.5 for cramped or airy layouts",
      "Upload a file or paste text directly into the editor",
      "Title field becomes the PDF heading and file name",
      "Export as PDF, Print A4 and Copy Text options on one screen",
    ],
    tableHeading: "Formatting Controls",
    tableHeaders: ["Control", "Range", "Best For"],
    tableRows: [
      { col1: "Font Size", col2: "10 to 24", col3: "Larger size for notices and elderly readers" },
      { col1: "Line Spacing", col2: "1.0 to 2.5", col3: "More spacing for notes and corrections by hand" },
      { col1: "Document Title", col2: "Free text", col3: "Heading and PDF file name" },
      { col1: "Output", col2: "PDF export or browser print", col3: "Print preview shows final page fit" },
    ],
    tipText:
      "Tip: For a notice board, use font size 20 or above with spacing 1.8 — it stays readable from a few steps away.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Notices and Easy-Read Printouts",
            paragraphs: [
              "Format a society notice, shop announcement or instruction sheet in large, spaced text so everyone can read it without strain.",
            ],
          },
          {
            subHeading: "Notes and Applications",
            paragraphs: [
              "Students can print notes with wide spacing for handwritten additions, and applicants can present a clean, well-spaced application on A4.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Size and Spacing Apply to the PDF Too",
            paragraphs: [
              "Font size and line spacing apply to the on-screen editor, the browser print layout and the exported PDF, so the PDF matches what you set. Very large settings make long documents run to more pages — check the result before printing a full set.",
            ],
          },
          {
            subHeading: "Common Problems and Solutions",
            paragraphs: [
              "Very large font with wide spacing makes long documents run to many pages — check the print preview page count before printing. There are no margin, alignment, bold or table controls; use blank lines and capital headings for structure. Hindi text may not render in the exported PDF font.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Text Stays in Your Browser",
            paragraphs: [
              "Pasted or uploaded text is handled locally and is not uploaded or saved in localStorage. Export or copy your work before refreshing.",
            ],
          },
        ],
      },
    ],
    focusTags: ["A4 Formatter", "Page Setup", "Font Size for Print", "Line Spacing", "Readable Printout"],
    howToTitle: "How to Format Text for A4 Printing",
    howToSubtitle: "Load text, set size and spacing, print or export.",
    steps: [
      { step: "Step 1", title: "Upload or Paste Text", desc: "Load a file or paste the document text into the editor." },
      { step: "Step 2", title: "Set Font Size and Spacing", desc: "Adjust font size (10–24) and line spacing (1.0–2.5) until it reads comfortably." },
      { step: "Step 3", title: "Add a Title", desc: "Write a clear document title for the heading and file name." },
      { step: "Step 4", title: "Print or Export", desc: "Export as PDF (your font size and spacing are applied) or Print A4." },
    ],
    howToProTip:
      "Pro Tip: Always check the browser print preview page count after increasing font size — paper saved is money saved at the counter.",
    specs: [
      { label: "FONT SIZE", value: "10 to 24 in editor, print and PDF export", badge: "Adjustable" },
      { label: "LINE SPACING", value: "1.0 to 2.5", badge: "Adjustable" },
      { label: "PDF EXPORT", value: "Your font size + line spacing applied", badge: "Matches Preview" },
      { label: "MARGINS / ALIGNMENT", value: "Not adjustable", badge: "Basic" },
      { label: "DATA STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "Font size badhaya to PDF me bhi bada aayega kya?", a: "Haan — font size aur line spacing exported PDF me bhi apply hote hain, sirf preview me nahi. Bada size rakhne par pages zyada ban sakte hain, isliye pehle check kar lein." },
      { q: "What font size is best for a notice?", a: "Size 20 or above with spacing around 1.8 reads well from a distance. Check the print preview before printing." },
      { q: "Can I set margins or centre alignment?", a: "No. Only font size, line spacing and title can be changed. Use blank lines and capital headings for structure." },
      { q: "Can I upload an existing file?", a: "Yes. Upload File loads text-based files into the editor for formatting." },
      { q: "Why did my document become many pages?", a: "Large font and wide spacing need more pages. Reduce size or spacing and check the print preview." },
      { q: "Is my text saved anywhere?", a: "No. It stays in your browser and clears on refresh, so export a copy to keep it." },
    ],
    relatedSlugs: ["online-text-editor", "txt-to-pdf", "word-character-counter", "paper-size-margin-calculator"],
  },
  "word-character-counter": {
    badgeLabel: "Text Tools",
    h1: "Word & Character Counter Online – Count Words, Characters, Sentences",
    subtitle:
      "Paste or type text to instantly count words, characters, characters without spaces, sentences and paragraphs.",
    trustPills: ["Live Counting", "5 Text Statistics", "Upload or Paste Text"],
    workspaceTabs: ["Words Count", "Characters With / Without Spaces", "Sentences & Paragraphs", "Copy / Export Text"],
    aboutTitle: "About Word & Character Counter",
    aboutSubtitle: "Check length limits for essays, applications, forms and social posts.",
    aboutIntroHeading: "Know Your Text Length Before You Submit",
    aboutIntroBody:
      "Essays have word limits, online forms cap characters, and application answers must fit a box. This counter shows words, characters, characters without spaces, sentences and paragraphs live as you type or paste, so students, writers and form-fillers can trim or expand text to fit the limit exactly.",
    advantagesHeading: "Why Students and Writers Use This Counter",
    advantages: [
      "Five live counts: words, characters, characters without spaces, sentences, paragraphs",
      "Counts update instantly while typing, pasting or deleting",
      "Upload a text file to count a full document without copy-paste",
      "Title field plus Export as PDF if the counted text also needs printing",
      "Copy Text button to move the final version into a form or document",
    ],
    tableHeading: "What Each Count Means",
    tableHeaders: ["Statistic", "How It Is Counted", "Used For"],
    tableRows: [
      { col1: "Words", col2: "Groups separated by spaces", col3: "Essay and assignment limits" },
      { col1: "Characters", col2: "Every character including spaces", col3: "Form and SMS-style limits" },
      { col1: "No Spaces", col2: "Characters excluding spaces", col3: "Limits that ignore spaces" },
      { col1: "Sentences & Paragraphs", col2: "End marks and line breaks", col3: "Checking structure and readability" },
    ],
    tipText:
      "Tip: When a form gives a character limit, watch the Characters count while typing — it includes spaces, just like most portals do.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Essays, Assignments and Exams",
            paragraphs: [
              "Students check whether an essay or answer is within the word limit before writing the final copy or submitting online.",
            ],
          },
          {
            subHeading: "Online Forms and Applications",
            paragraphs: [
              "Applicants trim a statement of purpose, bio or answer to fit a character limit instead of discovering the overflow at submission time.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "How Counting Works Here",
            paragraphs: [
              "Words are split on spaces, sentences on full stops, question and exclamation marks, and paragraphs on line breaks. Abbreviations like 'Dr.' or decimal numbers can add an extra sentence count, so treat sentence count as approximate.",
            ],
          },
          {
            subHeading: "Common Problems and Solutions",
            paragraphs: [
              "Different portals count slightly differently — some include the title or extra spaces. Keep a small margin below the limit. Uploaded files load as plain text, so formatting-based counts from Word may differ by a few words.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Your Text Is Counted Locally",
            paragraphs: [
              "Counting happens inside your browser. Text is not uploaded or saved in localStorage, and it clears on refresh — copy your final version before closing.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Word Counter", "Character Counter", "Count Words Online", "Essay Word Limit", "Text Statistics"],
    howToTitle: "How to Count Words and Characters",
    howToSubtitle: "Paste text and read the live counts.",
    steps: [
      { step: "Step 1", title: "Paste, Type or Upload", desc: "Add your text in the editor or upload a text file." },
      { step: "Step 2", title: "Read the Five Counts", desc: "Check words, characters, no-spaces, sentences and paragraphs at the top." },
      { step: "Step 3", title: "Trim or Expand", desc: "Edit the text until it fits your word or character limit." },
      { step: "Step 4", title: "Copy or Export", desc: "Copy the final text into your form, or export it as PDF." },
    ],
    howToProTip:
      "Pro Tip: Keep 5–10 characters spare below a form limit — portals sometimes count line breaks differently.",
    specs: [
      { label: "COUNTS", value: "Words, chars, no-spaces, sentences, paragraphs", badge: "5 Stats" },
      { label: "UPDATING", value: "Live as you type or paste", badge: "Instant" },
      { label: "INPUT", value: "Type, paste or upload file", badge: "Flexible" },
      { label: "EXTRA OUTPUT", value: "Copy text or export A4 PDF", badge: "Included" },
      { label: "DATA STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "Character count me spaces bhi gine jate hain?", a: "Yes, the Characters count includes spaces. The separate 'No Spaces' count shows characters without spaces." },
      { q: "How are words counted?", a: "Words are groups of characters separated by spaces or line breaks, updated live as you edit." },
      { q: "Why is my sentence count slightly higher?", a: "Abbreviations and decimals with full stops, like 'Dr.' or '2.5', can be counted as sentence ends. Treat the sentence count as approximate." },
      { q: "Can I count words in a file?", a: "Yes. Upload File loads the text and the counts update for the full document." },
      { q: "Will the portal count match this counter exactly?", a: "Usually it is very close, but portals may count line breaks or titles differently. Keep a small margin below the limit." },
      { q: "Is my text stored anywhere?", a: "No. Counting is local in your browser and the text clears on refresh." },
    ],
    relatedSlugs: ["online-text-editor", "text-cleaner-sorter", "case-converter", "a4-page-setup-formatter"],
  },
};
