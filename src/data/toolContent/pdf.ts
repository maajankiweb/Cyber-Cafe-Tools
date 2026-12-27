import type { ToolPageCustomContent } from "../toolPageContent";

export const PDF_CONTENT: Record<string, ToolPageCustomContent> = {
  "pdf-compressor": {
    badgeLabel: "PDF • SIZE REDUCER",
    h1: "Compress PDF Online Free — Reduce PDF File Size in KB/MB",
    subtitle:
      "Shrink a PDF for scholarship, job, ration card and admission portal uploads — Basic mode optimizes structure keeping text, Strong mode rasterizes pages for scanned PDFs — with before/after sizes shown.",
    trustPills: ["Runs in Your Browser", "No File Upload", "Before/After KB Shown"],
    workspaceTabs: ["Basic: Keep Text & Quality", "Strong: Scanned PDFs", "Before/After Sizes Shown", "Instant Download"],
    aboutTitle: "About PDF Compressor",
    aboutSubtitle: "For the daily counter problem: 'Sir, portal 200 KB se zyada file nahi le raha.'",
    aboutIntroHeading: "Why PDFs Get Rejected for Size — and What This Tool Actually Does",
    aboutIntroBody:
      "Government and college portals often cap document uploads at a few hundred KB, while a scanned marksheet or income certificate (aay praman patra) PDF can easily cross 2–5 MB. This compressor offers two modes. Basic re-saves the PDF with compressed object streams, packing its internal structure more tightly without touching images, so text stays sharp and selectable — but the saving is usually small and some files will not shrink at all. Strong converts each page to a compressed image (rasterizes), which can shrink scanned PDFs a lot, but selectable text, links and form fields are lost and fine print may look softer. The result message shows before/after sizes and plainly says when the PDF did not get smaller.",
    advantagesHeading: "What This Compressor Does (and Does Not Do)",
    advantages: [
      "Basic mode: re-saves with object streams, removing structural bloat; text, links and quality fully preserved.",
      "Strong mode: rasterizes pages to compressed images — best for scanned PDFs, but text/links/form fields are lost.",
      "Shows input size on load and output size in KB after processing, so counter staff can confirm the result instantly.",
      "Before/after sizes are shown after processing, including an honest message when it did not shrink (with a hint to try Strong).",
      "Honest limitation: there is no target-KB option, so an exact size like 'under 100 KB' cannot be guaranteed; a text-heavy PDF may even grow in Strong mode.",
      "Works fully offline after the page loads, because processing happens in browser memory, not on a server.",
    ],
    tableHeading: "Expected Results by PDF Type",
    tableHeaders: ["Your PDF Type", "Likely Saving", "Recommendation"],
    tableRows: [
      { col1: "Text PDF from Word/Excel or a portal", col2: "Basic: small saving, text kept", col3: "Try Basic first" },
      { col1: "Scanned pages saved as images", col2: "Strong: often much smaller", col3: "Use Strong; text layer is lost" },
      { col1: "Already-optimized PDF", col2: "Almost no change, may grow slightly", col3: "Keep the original file" },
      { col1: "Portal needs an exact KB limit", col2: "Not guaranteed here", col3: "Reduce scan DPI/quality at the source, then re-check size" },
    ],
    tipText:
      "If Basic barely shrinks it, the weight is in the scanned images, not the PDF structure — switch to Strong compression. The result message tells you the before/after size and says clearly when it did not get smaller.",
    aboutSections: [
      {
        heading: "Practical Use Cases at a Cyber Cafe or CSC",
        subBlocks: [
          {
            subHeading: "Portal uploads with a size cap",
            paragraphs: [
              "Scholarship (chhatravriti), job application, ration card and admission forms frequently reject files above a fixed KB limit. When a customer's PDF is just slightly over the limit, Basic mode may slip it under without touching quality; for a scanned bundle well over the limit, Strong mode is the one that cuts image weight.",
            ],
          },
          {
            subHeading: "Email and WhatsApp sharing",
            paragraphs: [
              "Students sending project reports or operators emailing scanned bundles to an office benefit from a smaller file that uploads faster on slow connections, keeping selectable text in Basic mode (Strong mode trades it for size).",
            ],
          },
        ],
      },
      {
        heading: "Recommended Approach and Common Problems",
        subBlocks: [
          {
            subHeading: "Check the KB numbers before and after",
            paragraphs: [
              "Compare the before/after sizes in the result message. If Basic did not shrink it, the message says so and suggests Strong for scanned/image PDFs. If even Strong does not shrink it, the file is already optimized or mostly text — keep the smaller original.",
            ],
          },
          {
            subHeading: "Output same size or slightly bigger?",
            paragraphs: [
              "This happens with PDFs that were already compressed well. In Basic mode image-heavy scans barely change because images are not recompressed — try Strong. In Strong mode a text-heavy PDF can even grow. It is not an error; the message states the sizes, so keep whichever file is smaller.",
            ],
          },
        ],
        bullets: [
          "Basic first for text-based PDFs from Word, Excel or portal receipts (text stays selectable).",
          "Strong for scanned bundles — pages become images, so check fine print afterwards.",
          "Remove blank or duplicate pages first — fewer pages always means a smaller file.",
          "Password-locked PDFs that need a password to open cannot be processed here.",
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Your document never leaves the computer",
            paragraphs: [
              "The PDF is read into your browser's memory, re-saved locally and offered as a download. It is not uploaded to our server, which matters when the file is a customer's marksheet, income certificate or bank document. As with any tool, use a computer you trust and close the tab when finished on a shared counter PC.",
            ],
          },
          {
            subHeading: "Original file stays untouched",
            paragraphs: [
              "Compression creates a new downloaded copy; the customer's original PDF on the pen drive or desktop is not modified, so you can always go back to it if the portal still rejects the smaller version.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Compress PDF", "Reduce PDF Size KB", "PDF Size Reducer", "Portal Upload PDF", "CSC PDF Tool", "Shrink PDF Online"],
    howToTitle: "How to Compress a PDF",
    howToSubtitle: "Pick Basic or Strong, process, compare sizes.",
    steps: [
      { step: "Step 1", title: "Upload the PDF", desc: "Click the upload box and select the customer's PDF. The loaded size in KB is shown immediately." },
      { step: "Step 2", title: "Choose mode and process", desc: "Basic keeps text/quality; Strong rasterizes for scanned PDFs. Then press Compress PDF." },
      { step: "Step 3", title: "Compare and download", desc: "Check the before/after sizes in the result message — it says if it did not shrink — then download." },
      { step: "Step 4", title: "Upload to the portal", desc: "Use the smaller copy for the form; keep the original as backup." },
    ],
    howToProTip:
      "Pro tip: if a scanned PDF must go under a strict limit, use Strong mode — image weight is where the real saving hides. Keep the Basic/original copy if selectable text matters.",
    specs: [
      { label: "BASIC MODE", value: "Structure only; text/links/quality preserved", badge: "Lossless" },
      { label: "STRONG MODE", value: "Pages rasterized to images; text lost", badge: "Scanned PDFs" },
      { label: "TARGET KB OPTION", value: "Not available", badge: "No Guarantee" },
      { label: "TEXT QUALITY", value: "Basic: selectable. Strong: image only", badge: "Mode Dependent" },
      { label: "PRIVACY", value: "Processed locally in browser", badge: "No Upload" },
      { label: "OUTPUT", value: "Single PDF download", badge: "Instant" },
    ],
    faqs: [
      {
        q: "PDF compress karne par size kitna kam hoga?",
        a: "It depends on the file and mode. Basic (structure only) gives a small saving and keeps text; Strong rasterizes pages and can shrink scanned PDFs a lot, but text is lost. Before/after sizes are shown, and the message says plainly when it did not get smaller.",
      },
      {
        q: "Can I compress a PDF to exactly 100 KB or 200 KB for a portal?",
        a: "No. There is no target-size setting, and no tool can promise an exact KB for every file. If you must hit a strict limit, re-scan at lower DPI (150–200, grayscale) or compress the page images before making the PDF, then check the size.",
      },
      {
        q: "Will the text quality or readability drop?",
        a: "In Basic mode, no — structure only, text remains selectable. In Strong mode pages become compressed images, so selectable text, links and form fields are lost and fine print may look softer.",
      },
      {
        q: "Why did my PDF become the same size or slightly bigger?",
        a: "The original was probably already well compressed. If Basic did not shrink a scanned PDF, try Strong; if Strong made a text PDF bigger, keep the original. The result message shows both sizes either way.",
      },
      {
        q: "Is my customer's document uploaded to a server?",
        a: "No. Compression runs entirely in your browser's memory. The file is not sent to or stored on any server, which is important for marksheets, certificates and bank papers handled at a counter.",
      },
      {
        q: "Can it compress a password-protected PDF like e-Aadhaar?",
        a: "Unlock it first with the PDF Password Remover using its known password, then compress the unlocked copy.",
      },
    ],
    relatedSlugs: ["merge-pdf", "delete-pdf-pages", "image-compressor", "pdf-page-extractor"],
  },

  "split-rotate-pdf": {
    badgeLabel: "PDF • SPLIT & ROTATE",
    h1: "Split and Rotate PDF Pages Online — Extract Pages Free",
    subtitle:
      "Keep only the pages you need (like 1-3, 5) and fix sideways scans with 90°, 180° or 270° rotation in one step, without uploading the file anywhere.",
    trustPills: ["Runs in Your Browser", "Lossless Page Copy", "Range Like 1-3, 5"],
    workspaceTabs: ["Pages to Keep Range", "Rotate 90/180/270°", "One Combined Output PDF", "Original File Untouched"],
    aboutTitle: "About Split & Rotate PDF",
    aboutSubtitle: "For the scanned bundle where page 4 is ulta (upside down) and page 7 is not needed at all.",
    aboutIntroHeading: "Pick Pages and Fix Orientation Together",
    aboutIntroBody:
      "Customers often bring one big scanned PDF — a full marksheet set, a property paper bundle, or a college project — when the portal or the printer needs only a few pages, and half the scans were fed into the scanner sideways. This tool lets you type the pages to keep, such as 1-3, 5, choose a rotation, and download one clean PDF containing exactly those pages, upright. Pages are copied losslessly with pdf-lib, so text and image quality stay exactly as in the original.",
    advantagesHeading: "Features That Matter at the Counter",
    advantages: [
      "Flexible page range: single pages and ranges together, for example 1-3, 5, 8-10.",
      "Rotation options of 0°, 90° clockwise, 180° and 270°, added to each kept page's existing rotation.",
      "Lossless copying — no re-rendering, so scanned text and stamps stay as sharp as the original.",
      "One output PDF in the order of your range, ready for portal upload or printing.",
      "Strict range validation: empty, reversed, out-of-range or mistyped ranges show a clear error instead of silently keeping all pages.",
      "Fully local processing, so sensitive bundles like registry papers never leave the counter PC.",
    ],
    tableHeading: "Range and Rotation Guide",
    tableHeaders: ["You Type / Choose", "Result", "Typical Use"],
    tableRows: [
      { col1: "1-3, 5", col2: "Pages 1, 2, 3 and 5 in one PDF", col3: "Upload only required annexures" },
      { col1: "2", col2: "Only page 2", col3: "Single certificate from a bundle" },
      { col1: "Rotate 90° Clockwise", col2: "All kept pages turn right", col3: "Landscape scans fed sideways" },
      { col1: "Rotate 180°", col2: "All kept pages flip upright", col3: "Pages scanned upside down" },
    ],
    tipText:
      "Rotation applies equally to every page you keep. If only one page in the bundle is sideways, extract that page separately, rotate it, and merge it back — or use the Page Organizer to rotate pages individually.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Splitting a bundle for a portal",
            paragraphs: [
              "A student brings a 12-page scanned PDF but the scholarship form wants only the marksheet and income certificate pages. Typing those page numbers produces a small, correct PDF in seconds instead of re-scanning everything at the counter.",
            ],
          },
          {
            subHeading: "Fixing sideways or ulta scans before printing",
            paragraphs: [
              "Print shops regularly receive phone-scanned documents rotated 90° or 180°. Rotating here before printing saves paper and avoids handing the customer a sideways printout that has to be redone free of cost.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Writing the range correctly",
            paragraphs: [
              "Use commas between items and a hyphen for ranges: 1-3, 5 means pages 1, 2, 3 and 5. Validation is strict: an empty box, a reversed range like 5-2, a page beyond the document length, or a typo produces an error message naming the problem — nothing is silently kept or dropped. Fix the range and process again.",
            ],
          },
          {
            subHeading: "Only some pages are rotated wrongly",
            paragraphs: [
              "This tool rotates all kept pages by the same amount. For mixed bundles, either process the odd page separately or use the PDF Page Organizer, where each page thumbnail has its own rotate button.",
            ],
          },
        ],
        bullets: [
          "Check the output page count in the success message against your range.",
          "Rotation is added to the page's existing rotation, so 90° on an already-rotated page may need 270° instead.",
          "The output is one combined PDF, not separate files per page.",
          "Password-locked PDFs that need a password to open cannot be split here.",
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Local processing for sensitive bundles",
            paragraphs: [
              "Splitting and rotating happen in your browser's memory using pdf-lib. The bundle — whether it is registry papers, marksheets or bank documents — is not uploaded to a server, and the original file on disk is never modified.",
            ],
          },
          {
            subHeading: "Shared counter computers",
            paragraphs: [
              "Because nothing is stored online, the main precaution is local: download the result to the customer's pen drive or print it, then close the tab so the next customer does not see the previous file name or pages.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Split PDF", "Rotate PDF Pages", "Extract PDF Pages", "PDF Page Range", "Fix Sideways PDF", "CSC PDF Tools"],
    howToTitle: "How to Split and Rotate a PDF",
    howToSubtitle: "Type the pages, pick the rotation, download.",
    steps: [
      { step: "Step 1", title: "Upload the PDF", desc: "Select the bundle PDF; its size in KB is shown after loading." },
      { step: "Step 2", title: "Enter pages to keep", desc: "Type a range like 1-3, 5 in the Pages to Keep box." },
      { step: "Step 3", title: "Choose rotation", desc: "Select No Rotation, 90°, 180° or 270° from the dropdown." },
      { step: "Step 4", title: "Process and download", desc: "Press Process PDF, verify the page count, and download the new PDF." },
    ],
    howToProTip:
      "Pro tip: to split a long PDF into two halves for two different uploads, run the tool twice — once with 1-6 and once with 7-12 — keeping the original untouched.",
    specs: [
      { label: "PAGE SELECTION", value: "Ranges and singles, e.g. 1-3, 5", badge: "Flexible" },
      { label: "ROTATION", value: "0°, 90°, 180°, 270° for all kept pages", badge: "4 Options" },
      { label: "QUALITY", value: "Lossless page copy via pdf-lib", badge: "No Re-render" },
      { label: "OUTPUT", value: "One combined PDF", badge: "Single File" },
      { label: "PRIVACY", value: "Processed locally in browser", badge: "No Upload" },
      { label: "INVALID RANGE", value: "Clear error; nothing processed", badge: "Strict Validation" },
    ],
    faqs: [
      {
        q: "PDF ke kuch pages alag kaise karun, jaise sirf page 2 aur 5?",
        a: "Upload the PDF and type 2, 5 in the Pages to Keep box, keep rotation at No Rotation, and press Process PDF. You will get one new PDF containing only pages 2 and 5, with the original file unchanged.",
      },
      {
        q: "Does splitting reduce the quality of scanned pages?",
        a: "No. Pages are copied losslessly with pdf-lib. Images and text are not re-rendered or compressed, so the extracted pages look exactly like the original.",
      },
      {
        q: "Can I rotate only one page and leave the others?",
        a: "Not in this tool — the chosen rotation applies to every kept page. Use the PDF Page Organizer for per-page rotation, or extract the single page here, rotate it, and merge it back.",
      },
      {
        q: "What happens if I type a wrong page range?",
        a: "You get a specific error — for example that the range is reversed, outside this PDF's page count, or not a valid page/range — and nothing is processed. Correct the range (like 1-3, 5) and try again.",
      },
      {
        q: "Will I get separate PDF files for each page?",
        a: "No, the output is a single PDF containing the pages you selected, in order. Run the tool once per page if you truly need separate files.",
      },
      {
        q: "Is the document uploaded to a server for splitting?",
        a: "No. Everything runs in your browser's memory. This is safer for registry papers, marksheets and other sensitive bundles handled at a cyber cafe counter.",
      },
    ],
    relatedSlugs: ["pdf-page-extractor", "pdf-page-organizer", "merge-pdf", "delete-pdf-pages"],
  },

  "pdf-password-remover": {
    badgeLabel: "PDF • UNLOCK",
    h1: "Remove PDF Password Online — Unlock PDF for Printing",
    subtitle:
      "Enter the password you already know and download a copy that opens without it — for e-Aadhaar, bank statements and print-restricted PDFs. It cannot crack or bypass an unknown password.",
    trustPills: ["Runs in Your Browser", "No Password Cracking", "Original File Untouched"],
    workspaceTabs: ["Password Field", "Unlock With Known Password", "e-Aadhaar Password Guidance", "Instant Download"],
    aboutTitle: "About PDF Password Remover",
    aboutSubtitle: "For the daily e-Aadhaar and bank statement print job — with honest limits explained.",
    aboutIntroHeading: "Two Kinds of PDF Passwords — Know the Difference",
    aboutIntroBody:
      "PDFs carry two different protections. An owner password only restricts actions like printing, copying or editing, while the file still opens freely. A user (open) password stops the file from opening at all until the correct password is typed — e-Aadhaar and many bank statements work this way. This tool has a password field: enter the password that opens the PDF and it genuinely unlocks it, rebuilding an unencrypted copy from the rendered pages. Because pages are rebuilt as images, selectable text, links and form fields are lost and the file size may grow. It cannot guess, crack or bypass an unknown password. If the PDF opens without a password but has print/copy restrictions, leave the field empty. A file that was never protected simply downloads as a clean copy.",
    advantagesHeading: "What It Can and Cannot Do",
    advantages: [
      "Unlocks a PDF with the password you enter, producing a copy that opens without a password.",
      "Fully local: the document is processed in browser memory, never uploaded — important for Aadhaar and bank papers.",
      "Shows the output page count and size in KB so you can confirm the copy before printing.",
      "Honest limit: it cannot crack or bypass an unknown password — you must know the correct password. The unlocked copy is rebuilt from page images, so selectable text, links and form fields are lost and size may increase.",
      "For e-Aadhaar, UIDAI's publicly known password format is the first four letters of the person's name in CAPITALS followed by the birth year — the customer should confirm their own details.",
      "The original locked file stays untouched; you download a separate copy.",
    ],
    tableHeading: "Which Situation Are You In?",
    tableHeaders: ["Your PDF Behaviour", "Will This Tool Work?", "What To Do"],
    tableRows: [
      { col1: "Opens fine, but printing/copying is blocked", col2: "Yes", col3: "Upload here, leave password empty, download the unlocked copy" },
      { col1: "Asks for a password before opening (e-Aadhaar, bank statement)", col2: "Yes, with the known password", col3: "Type the password in the password field and unlock" },
      { col1: "Password forgotten or unknown", col2: "No", col3: "Re-download the document or reset it from the issuing portal/bank" },
      { col1: "Wrong password entered", col2: "No — error shown", col3: "Re-check the password (e-Aadhaar format below) and retry" },
    ],
    tipText:
      "For e-Aadhaar, type the password (first 4 letters of name in CAPS + birth year, as per UIDAI guidance) into the password field here and unlock — the downloaded copy opens and prints without a password. Remember its text will not be selectable, as pages are rebuilt as images.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "e-Aadhaar and bank statement printing",
            paragraphs: [
              "The most common counter request is printing an e-Aadhaar or a password-protected bank statement. Enter the customer's known password in the password field and unlock directly here; the copy then prints freely. For e-Aadhaar the password format is first four letters of the name in CAPITALS plus birth year (UIDAI guidance). Warn the customer the unlocked copy's text is not selectable.",
            ],
          },
          {
            subHeading: "Office PDFs with copy/print blocks",
            paragraphs: [
              "Some office circulars, admit cards and receipts open normally but refuse printing or text copying. Unlocking them here (password field left empty) drops those owner restrictions so the counter printer works again; note the rebuilt copy is image-based, so copy-paste of text will not work.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Approach and Common Problems",
        subBlocks: [
          {
            subHeading: "If it says the PDF needs a password",
            paragraphs: [
              "That means the password field was empty or the password was wrong. Enter the correct password that opens the PDF and try again — the tool cannot bypass an unknown password. Check capitalisation; for e-Aadhaar it is the first four letters of the name in CAPITALS plus the birth year.",
            ],
          },
          {
            subHeading: "Password format reminders to give customers",
            paragraphs: [
              "For e-Aadhaar, UIDAI publicly states the password is the first four letters of the name in capital letters plus the year of birth. Bank statement passwords vary by bank and are usually explained in the email or SMS that delivered the statement — ask the customer to check that message rather than guessing.",
            ],
          },
        ],
        bullets: [
          "Only unlock documents the customer owns or is authorised to use.",
          "Never keep a customer's password written down at the counter after the job.",
          "Verify the downloaded copy opens and prints before the customer leaves.",
          "If the password is truly unknown, re-downloading from the source portal is the correct route.",
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "No upload of Aadhaar or bank documents",
            paragraphs: [
              "Processing happens in your browser's memory; the PDF is not sent to a server. That said, an unlocked copy is more sensitive than a locked one — hand it directly to the customer, avoid saving it on the shared counter desktop, and delete stray downloads after printing.",
            ],
          },
          {
            subHeading: "This is not a password-cracking tool",
            paragraphs: [
              "The password field only accepts a password you already know; the tool makes no attempt to guess or crack passwords, and a wrong password simply errors. Anyone promising to crack an unknown PDF password online is asking you to upload a sensitive document to a stranger — avoid that for customer files.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Remove PDF Password", "Unlock PDF", "e-Aadhaar PDF Password", "PDF Print Unlock", "Bank Statement PDF", "CSC Counter Tool"],
    howToTitle: "How to Unlock a PDF for Printing",
    howToSubtitle: "Upload, enter the known password, download the unlocked copy.",
    steps: [
      { step: "Step 1", title: "Upload the PDF", desc: "Select the locked file; its size in KB is shown." },
      { step: "Step 2", title: "Enter the password", desc: "Type the password that opens this PDF (leave empty if it only has print/copy restrictions)." },
      { step: "Step 3", title: "Press Unlock PDF", desc: "The PDF is opened with your password and rebuilt without encryption, locally in your browser." },
      { step: "Step 4", title: "Download and test print", desc: "Download the copy, open it once to confirm, then print for the customer." },
    ],
    howToProTip:
      "Pro tip: after unlocking an e-Aadhaar here, offer the PVC card print from the unlocked copy — and delete the unlocked file from the counter PC once the customer leaves.",
    specs: [
      { label: "REMOVES", value: "Open password + print/copy restrictions (known password)", badge: "Real Unlock" },
      { label: "OPEN PASSWORD", value: "Unlocks with correct password; cannot crack unknown", badge: "Honest Limit" },
      { label: "PASSWORD FIELD", value: "Yes — enter the password that opens the PDF", badge: "Included" },
      { label: "TEXT / LINKS", value: "Lost — pages rebuilt as images; size may grow", badge: "Trade-off" },
      { label: "PRIVACY", value: "Processed locally in browser", badge: "No Upload" },
      { label: "OUTPUT", value: "Unlocked PDF copy with page count shown", badge: "Verified" },
      { label: "ORIGINAL FILE", value: "Never modified", badge: "Safe" },
    ],
    faqs: [
      {
        q: "e-Aadhaar PDF ka password kya hota hai aur print kaise karun?",
        a: "As per UIDAI's public guidance, the e-Aadhaar password is the first four letters of the person's name in CAPITAL letters followed by the year of birth. Upload the PDF here, type that password in the password field, and download the unlocked copy for printing.",
      },
      {
        q: "Can this tool remove a password I do not know?",
        a: "No. It only removes a password you already know — enter it in the password field. It cannot crack, guess or bypass an unknown password; re-download the document from the issuing portal or bank, or reset it through them.",
      },
      {
        q: "The PDF opens but printing is disabled. Will this help?",
        a: "Yes. Upload the file, leave the password field empty, and download the unlocked copy, which prints freely. Note it is rebuilt from page images, so text is not selectable.",
      },
      {
        q: "Why did I get an error saying the PDF needs a password?",
        a: "The password was missing or incorrect. Enter the correct password that opens the PDF in the password field and try again — unknown passwords cannot be bypassed.",
      },
      {
        q: "Is it safe to unlock a customer's Aadhaar or bank PDF here?",
        a: "The file is processed locally in your browser and is not uploaded. Still, treat the unlocked copy carefully: give it to the customer, avoid storing it on the shared counter computer, and delete temporary downloads after printing.",
      },
      {
        q: "Does unlocking change the document content or quality?",
        a: "The unlocked copy is rebuilt from rendered page images, so selectable text, links and form fields are lost and the file size may increase. Visual quality stays high, but keep the original locked file if you need searchable text.",
      },
    ],
    relatedSlugs: ["pdf-password-protector", "pvc-auto-crop", "aadhaar-pan-mask-tool", "pdf-viewer"],
  },

  "pdf-watermark-pagenum": {
    badgeLabel: "PDF • STAMP & PAGE NUMBERS",
    h1: "Add Page Numbers and Stamp Text to PDF Online",
    subtitle:
      "Stamp your shop name or 'Verified Copy' text plus 'Page X of N' at the bottom of every PDF page — ideal for document sets, project reports and counter copies.",
    trustPills: ["Runs in Your Browser", "Every Page Stamped", "Custom Stamp Text"],
    workspaceTabs: ["Custom Footer Stamp Text", "Automatic Page X of N", "All Pages in One Click", "Text Stays Selectable"],
    aboutTitle: "About PDF Page Number & Stamp",
    aboutSubtitle: "Neat, numbered document sets that look professional and stay in order.",
    aboutIntroHeading: "A Footer Stamp Plus Automatic Page Numbers",
    aboutIntroBody:
      "When a cyber cafe prints a multi-page document set — a project report, a tender bundle, or a customer's application annexures — loose pages get mixed up and nobody knows which shop prepared the set. This tool draws your custom stamp text, such as your cafe name with 'Verified Copy', at the bottom-left of every page, followed automatically by 'Page 1 of 10', 'Page 2 of 10' and so on. The stamp is added as real text over the existing pages with pdf-lib, so the original content and quality remain untouched.",
    advantagesHeading: "Features of the Stamp Tool",
    advantages: [
      "Custom stamp text field — put your shop name, 'True Copy', 'Verified Copy' or any short English phrase.",
      "Automatic 'Page X of N' numbering on every page, calculated from the real page count.",
      "Applied to all pages in one click, in a clean 9pt bold footer at the bottom-left margin.",
      "Original pages are preserved losslessly; only the footer text is drawn on top.",
      "Honest limits: position, size and colour are fixed, it is a footer stamp — not a diagonal watermark across the page.",
      "Use English text for the stamp; Hindi Devanagari letters do not render correctly in the built-in font.",
    ],
    tableHeading: "Stamp Ideas for Counter Work",
    tableHeaders: ["Stamp Text Example", "Where It Helps", "Note"],
    tableRows: [
      { col1: "Sharma Cyber Cafe • Verified Copy", col2: "Customer document sets", col3: "Builds shop recall on every page" },
      { col1: "True Copy", col2: "Attested photocopy sets", col3: "Pair with a physical sign/stamp if required" },
      { col1: "Project Report 2026", col2: "Student submissions", col3: "Page numbers keep sheets in order" },
      { col1: "Office Copy — Do Not Circulate", col2: "Internal bundles", col3: "Footer text, not a security watermark" },
    ],
    tipText:
      "This is a footer stamp at the bottom of every page, not a diagonal watermark. Keep it short — very long text is shrunk and truncated to fit, so shop name plus two or three words works best.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Numbered sets for offices and tenders",
            paragraphs: [
              "Offices and tender submissions often expect every page numbered so missing sheets are obvious. Stamping 'Page X of N' on the full bundle before printing gives that assurance without handwriting numbers on dozens of pages.",
            ],
          },
          {
            subHeading: "Shop branding on customer copies",
            paragraphs: [
              "Adding your cafe name to the footer of printed sets is quiet advertising: when the customer later needs a correction or another print, your shop name is right there on the document they already have.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Choosing stamp text that fits",
            paragraphs: [
              "The footer stamp is 9pt bold, bottom-left, shrinking automatically (and truncating if needed) so long text still fits the page width. Short English text reads cleanest. Avoid Hindi Devanagari in the stamp because the built-in Helvetica font cannot draw it properly — use Roman Hindi like 'Satya Pratilipi' if needed.",
            ],
          },
          {
            subHeading: "Stamp overlapping existing footer content",
            paragraphs: [
              "If the original PDF already has text at the very bottom-left, the stamp will draw over it. In that case, first crop a few millimetres from the bottom with the PDF Crop Tool, or accept the overlap if the original footer is unimportant.",
            ],
          },
        ],
        bullets: [
          "This is a footer stamp, not a diagonal semi-transparent watermark.",
          "Size, colour and position cannot be changed in this workspace.",
          "Every page is stamped — there is no option to skip the first page.",
          "For header-plus-footer text with page placeholders, use the Header & Footer tool instead.",
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Local stamping, no upload",
            paragraphs: [
              "The stamp is drawn in your browser using pdf-lib; the document is never uploaded. That matters for tender bundles and personal document sets that customers would not want on an unknown server.",
            ],
          },
          {
            subHeading: "A stamp is not a security feature",
            paragraphs: [
              "Footer text can be covered or removed by anyone with a PDF editor, so treat it as labelling, not protection. For genuinely sensitive copies, combine it with masking of ID numbers and a purpose note like 'For Bank KYC Only'.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Add Page Numbers to PDF", "PDF Stamp", "Page X of N", "Verified Copy Stamp", "PDF Footer Text", "Cyber Cafe Branding"],
    howToTitle: "How to Add Page Numbers and a Stamp",
    howToSubtitle: "Upload, type your stamp, download the numbered PDF.",
    steps: [
      { step: "Step 1", title: "Upload the PDF", desc: "Select the document set; its size in KB is shown after loading." },
      { step: "Step 2", title: "Type the stamp text", desc: "Replace the default text with your shop name or 'Verified Copy' in English." },
      { step: "Step 3", title: "Press Process PDF", desc: "The stamp and Page X of N are drawn on every page locally." },
      { step: "Step 4", title: "Download and print", desc: "Verify the page count in the success message and download the stamped PDF." },
    ],
    howToProTip:
      "Pro tip: stamp first, then print double-sided — the page numbers make it easy for the customer to collate the set if sheets get shuffled.",
    specs: [
      { label: "STAMP POSITION", value: "Bottom-left footer, fixed", badge: "Footer" },
      { label: "PAGE NUMBERING", value: "Automatic Page X of N", badge: "All Pages" },
      { label: "FONT", value: "Helvetica Bold 9pt, English text", badge: "Fixed Style" },
      { label: "QUALITY", value: "Original pages preserved losslessly", badge: "No Re-render" },
      { label: "DIAGONAL WATERMARK", value: "Not supported in this tool", badge: "Honest Limit" },
      { label: "PRIVACY", value: "Processed locally in browser", badge: "No Upload" },
    ],
    faqs: [
      {
        q: "PDF ke har page par page number kaise lagau?",
        a: "Upload the PDF, keep or edit the stamp text, and press Process PDF. Every page automatically gets 'Page 1 of N', 'Page 2 of N' and so on in the bottom footer, along with your stamp text.",
      },
      {
        q: "Can I put my cyber cafe name on every page?",
        a: "Yes. Type your shop name in the Footer Stamp Text field, for example 'Sharma Cyber Cafe • Verified Copy'. It will appear at the bottom-left of every page before the page number.",
      },
      {
        q: "Is this a diagonal watermark across the page?",
        a: "No. It is a small footer stamp at the bottom-left, designed for labelling and numbering. It does not draw large semi-transparent text across the middle of the page.",
      },
      {
        q: "Can I change the stamp size, colour or position, or skip page 1?",
        a: "Not in this workspace — the style is fixed at 9pt bold in the bottom-left and applies to all pages. For separate header and footer text, try the PDF Header & Footer tool.",
      },
      {
        q: "Will Hindi text work in the stamp?",
        a: "Devanagari letters do not render correctly with the built-in font. Use English or Roman Hindi text such as 'Satya Pratilipi' for a clean result.",
      },
      {
        q: "Does stamping affect the original document quality?",
        a: "No. The footer is drawn as text over the existing pages with pdf-lib. Original text stays selectable and images keep their quality; your source file is not modified.",
      },
    ],
    relatedSlugs: ["pdf-header-footer", "merge-pdf", "pdf-editor", "aadhaar-pan-mask-tool"],
  },

  "pdf-to-png": {
    badgeLabel: "PDF • TO PNG IMAGES",
    h1: "PDF to PNG Converter Online — Convert PDF Pages to PNG Images",
    subtitle:
      "Turn each PDF page into a crisp PNG image with individual downloads or one ZIP file — handy when a portal accepts images only, or a page must be shared on WhatsApp.",
    trustPills: ["Runs in Your Browser", "PNG Per Page", "Download All as ZIP"],
    workspaceTabs: ["Page Thumbnails Preview", "Single Page Download", "ZIP of All Pages", "Quality Scale Choice"],
    aboutTitle: "About PDF to PNG Converter",
    aboutSubtitle: "When the form wants a photo of the document, not the PDF.",
    aboutIntroHeading: "Why PNG, and When JPG Is Better",
    aboutIntroBody:
      "Many admission, scholarship and job portals accept only JPG or PNG uploads, while customers bring marksheets, certificates and receipts as PDFs. This converter renders each page with PDF.js at your selected quality scale and gives you a PNG image per page; downloads re-render every page at that quality. PNG is lossless, so text edges, stamps and QR codes stay perfectly sharp — but PNG files are larger than JPG. For a strict KB limit, JPG usually wins; for maximum clarity of a certificate or a screenshot-like page, PNG is the safer choice.",
    advantagesHeading: "Features of This Converter",
    advantages: [
      "Preview thumbnails show the first 40 pages; downloads include every page, re-rendered at the selected quality.",
      "Download any single page as page-1.png, page-2.png and so on, or grab all pages together as one ZIP.",
      "Lossless PNG output keeps small text, seals and QR codes crisp for verification.",
      "Rendering happens locally with PDF.js — customer documents are not uploaded to a converter server.",
      "Preview is capped at 40 thumbnails, but no pages are dropped from downloads — the ZIP re-renders all pages.",
      "Quality scale is selectable; downloads are rendered fresh at the scale you choose, not copied from the preview.",
    ],
    tableHeading: "PNG vs JPG for Document Pages",
    tableHeaders: ["Need", "Better Format", "Why"],
    tableRows: [
      { col1: "Portal with a strict KB limit", col2: "JPG", col3: "Much smaller file for scanned pages" },
      { col1: "Certificate with seal and QR code", col2: "PNG", col3: "Lossless, edges and QR stay sharp" },
      { col1: "Sharing one page on WhatsApp", col2: "Either", col3: "PNG is clearer; JPG sends faster on slow data" },
      { col1: "Printing a page big and sharp", col2: "Neither here", col3: "Print the PDF directly at 100% scale instead" },
    ],
    tipText:
      "If the portal rejects the PNG for size, convert the same PDF with the PDF to JPG tool instead — scanned pages are usually several times smaller as JPG with no visible quality loss.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Portal uploads that accept images only",
            paragraphs: [
              "A customer has a caste certificate or marksheet as PDF, but the form's upload button accepts only PNG/JPG. Converting the needed page to PNG at the counter avoids re-scanning the physical document, which the customer may not even be carrying.",
            ],
          },
          {
            subHeading: "Sharing a single page quickly",
            paragraphs: [
              "Operators often need to WhatsApp one page — a receipt, an admit card, a notice — to a customer. A PNG of that page opens instantly on any phone without a PDF reader, and the text remains readable when zoomed.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Approach and Common Problems",
        subBlocks: [
          {
            subHeading: "Long PDFs and the 40-thumbnail preview",
            paragraphs: [
              "Only the first 40 pages show as preview thumbnails, but downloads are not capped: single-page downloads and the ZIP re-render every page of the PDF at your selected quality scale, so pages beyond 40 are included, not silently dropped.",
            ],
          },
          {
            subHeading: "PNG file too large for the portal",
            paragraphs: [
              "PNG's lossless quality makes scanned pages heavy. If size is the problem, switch to JPG output, or compress the PNG afterwards with an image compressor. Also check whether the portal actually needs every page or just one.",
            ],
          },
        ],
        bullets: [
          "The thumbnail grid previews the first 40 pages; the ZIP still contains every page.",
          "Changing the quality scale affects downloads, which re-render at the selected scale.",
          "Password-locked PDFs that need a password to open cannot be rendered here.",
          "For print-sharp output, print the original PDF rather than a converted image.",
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Rendered locally, not on a converter site",
            paragraphs: [
              "Pages are drawn in your browser with PDF.js and saved straight to your computer. Unlike free converter websites, the customer's certificate is not uploaded to a third-party server where its retention policy is unknown.",
            ],
          },
          {
            subHeading: "Handle the images like the original",
            paragraphs: [
              "A PNG of an Aadhaar or marksheet is just as sensitive as the PDF. Send it only to the customer, and clear stray page images from the Downloads folder on a shared counter PC after the job.",
            ],
          },
        ],
      },
    ],
    focusTags: ["PDF to PNG", "Convert PDF to Image", "PDF Page PNG", "PDF to PNG ZIP", "Portal Image Upload", "PDF.js Converter"],
    howToTitle: "How to Convert PDF Pages to PNG",
    howToSubtitle: "Upload, preview the pages, download one or all.",
    steps: [
      { step: "Step 1", title: "Upload the PDF", desc: "Select the PDF; the first 40 pages preview as thumbnails with the total page count shown." },
      { step: "Step 2", title: "Check the previews", desc: "Confirm the pages you need are visible and readable in the grid." },
      { step: "Step 3", title: "Download single pages", desc: "Click Download under any page to save just that PNG." },
      { step: "Step 4", title: "Or download the ZIP", desc: "Use Download All as ZIP to get every page, re-rendered at your selected quality, in one file." },
    ],
    howToProTip:
      "Pro tip: for a multi-page certificate set, download the ZIP once and rename the PNGs by document name before uploading — portals and customers both find named files easier to verify.",
    specs: [
      { label: "OUTPUT FORMAT", value: "PNG image per page", badge: "Lossless" },
      { label: "RENDER SCALE", value: "1.5× (about 108 DPI on A4)", badge: "Screen Sharp" },
      { label: "PREVIEW LIMIT", value: "First 40 thumbnails; downloads include all pages", badge: "No Page Drop" },
      { label: "BULK DOWNLOAD", value: "ZIP of all pages at selected quality", badge: "One Click" },
      { label: "ENGINE", value: "PDF.js in your browser", badge: "Local" },
      { label: "PRIVACY", value: "No server upload", badge: "Private" },
    ],
    faqs: [
      {
        q: "PDF ko PNG image me kaise badlun?",
        a: "Upload the PDF here and its pages appear as thumbnails (first 40 previewed). Click Download under any page to save that page as a PNG, or use Download All as ZIP to get every page together at your selected quality. Everything happens in your browser.",
      },
      {
        q: "How many pages can I convert at once?",
        a: "All pages can be downloaded — the ZIP re-renders every page at the selected quality. Only the on-screen preview is capped at the first 40 thumbnails.",
      },
      {
        q: "PNG or JPG — which should I upload to a portal?",
        a: "If the portal has a strict KB limit, JPG is usually much smaller for scanned pages. If clarity of seals, small text or QR codes matters most and size is not tight, PNG's lossless output is better.",
      },
      {
        q: "Can I increase the image resolution for printing?",
        a: "Choose the quality scale before downloading; pages are re-rendered at that scale. Higher scale means sharper but larger images. For sharp printing, printing the original PDF at 100% is still best.",
      },
      {
        q: "Are my documents uploaded to a server for conversion?",
        a: "No. PDF.js renders the pages inside your browser and the PNGs download directly to your computer. Nothing is sent to or stored on a server.",
      },
      {
        q: "Why does a password-protected PDF fail to convert?",
        a: "A PDF that needs a password to open cannot be rendered. Open it with the known password in your browser, save an unlocked copy via Print → Save as PDF, and convert that copy.",
      },
    ],
    relatedSlugs: ["pdf-to-jpg", "png-to-pdf", "split-rotate-pdf", "image-compressor"],
  },

  "pdf-page-extractor": {
    badgeLabel: "PDF • EXTRACT PAGES",
    h1: "Extract Pages from PDF Online — Save Selected Pages as PDF",
    subtitle:
      "Pick pages visually from thumbnails or type a range like 1, 3-5, and save exactly those pages as a new PDF — perfect for pulling one certificate out of a big bundle.",
    trustPills: ["Visual Page Picker", "Runs in Your Browser", "Lossless Extraction"],
    workspaceTabs: ["Thumbnail Selection", "Range Box Like 1, 3-5", "Click Pages On/Off", "One Extracted PDF"],
    aboutTitle: "About PDF Page Extractor",
    aboutSubtitle: "See the pages, tap the ones you need, download — no guessing page numbers.",
    aboutIntroHeading: "Visual Selection Beats Counting Pages",
    aboutIntroBody:
      "At a busy counter, counting 'the income certificate is page 7, the caste certificate is page 9' inside a customer's scanned bundle is error-prone. This extractor shows thumbnails of the pages so the operator can click exactly the sheets needed, or type a range like 1, 3-5 to select them in bulk. The chosen pages are copied losslessly into a new PDF with pdf-lib, keeping full original quality for portal upload or printing.",
    advantagesHeading: "Features of the Extractor",
    advantages: [
      "Thumbnail grid with clear selected/unselected states — click any page to toggle it.",
      "Range box stays in sync: typing 1, 3-5 selects those pages, clicking thumbnails updates your selection visually.",
      "Lossless page copying, so extracted certificates keep original sharpness and selectable text.",
      "Selection starts with all pages chosen, making it fast to deselect a few unwanted sheets instead.",
      "Thumbnails preview the first 40 pages, but the range box can select any page — including beyond 40 — for extraction.",
      "Runs locally with PDF.js and pdf-lib; the bundle never leaves the counter computer.",
    ],
    tableHeading: "Selection Methods Compared",
    tableHeaders: ["Method", "Best For", "How It Works"],
    tableRows: [
      { col1: "Click thumbnails", col2: "Unordered bundles, unsure of page numbers", col3: "Toggle each page on or off visually" },
      { col1: "Type a range", col2: "Known pages, long selections", col3: "Enter 1, 3-5 and pages select automatically" },
      { col1: "Deselect from all", col2: "Removing 2–3 pages from a set", col3: "Start with all selected, click off the extras" },
    ],
    tipText:
      "Before extracting, glance at the green-highlighted thumbnails and count them against what the portal asked for — one extra blank page is the most common reason a document set looks unprofessional.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "One certificate from a scanned bundle",
            paragraphs: [
              "Customers often carry a single PDF containing every document — Aadhaar, marksheet, income and caste certificates. When a form asks for just the income certificate, extracting that one page gives a clean single-page PDF instead of uploading the whole personal bundle.",
            ],
          },
          {
            subHeading: "Sharing only the relevant pages",
            paragraphs: [
              "Sending a full bank statement or property bundle when only two pages matter exposes unnecessary personal information. Extracting just the needed pages is both cleaner and more private for the customer.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Approach and Common Problems",
        subBlocks: [
          {
            subHeading: "Bundles longer than 40 pages",
            paragraphs: [
              "Thumbnails preview the first 40 pages, but extraction follows the range box, which can name any page in the PDF. To extract page 55, type 55 (or a range including it) in the range box — no need to split first. Invalid ranges show a clear error.",
            ],
          },
          {
            subHeading: "Nothing selected error",
            paragraphs: [
              "If every page is clicked off, extraction stops with a reminder to select at least one page. Type a simple range like 1-3 in the box to reselect quickly instead of clicking thumbnails one by one.",
            ],
          },
        ],
        bullets: [
          "Extracted pages keep their original order in the new PDF.",
          "Quality is lossless — no re-rendering or compression is applied.",
          "The output is one PDF, not separate files per page.",
          "Password-locked PDFs must be unlocked with the known password first.",
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Local extraction of sensitive bundles",
            paragraphs: [
              "Thumbnails are rendered and pages are copied inside your browser; the bundle is not uploaded anywhere. This is the safe way to handle a customer's complete document set at a shared counter.",
            ],
          },
          {
            subHeading: "Extracting less is itself a privacy win",
            paragraphs: [
              "Uploading only the pages a portal actually needs means the customer's other documents are not sitting in yet another database. Prefer extraction over sending whole bundles whenever the form allows it.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Extract PDF Pages", "PDF Page Picker", "Save Selected Pages", "PDF Split Visual", "Certificate Extractor", "CSC PDF Tool"],
    howToTitle: "How to Extract Pages from a PDF",
    howToSubtitle: "Upload, select pages by click or range, download.",
    steps: [
      { step: "Step 1", title: "Upload the PDF", desc: "Select the bundle; page thumbnails appear with all pages selected." },
      { step: "Step 2", title: "Select the pages", desc: "Click thumbnails to toggle pages, or type a range like 1, 3-5." },
      { step: "Step 3", title: "Verify the selection", desc: "Check the highlighted pages match what the form or customer needs." },
      { step: "Step 4", title: "Extract and download", desc: "Click Extract Selected Pages to save the new PDF." },
    ],
    howToProTip:
      "Pro tip: extracting a single page and then converting it with PDF to PNG is the fastest route when a portal wants one certificate as an image.",
    specs: [
      { label: "SELECTION", value: "Thumbnail clicks + range box", badge: "Visual" },
      { label: "PREVIEW / RANGE", value: "40 thumbnails; range selects any page", badge: "Beyond 40 OK" },
      { label: "QUALITY", value: "Lossless pdf-lib page copy", badge: "Original" },
      { label: "OUTPUT", value: "One PDF with selected pages", badge: "Single File" },
      { label: "ENGINE", value: "PDF.js thumbnails, local", badge: "In-Browser" },
      { label: "PRIVACY", value: "No server upload", badge: "Private" },
    ],
    faqs: [
      {
        q: "Bade PDF me se sirf ek page kaise nikalu?",
        a: "Upload the PDF, click off every thumbnail except the page you need — or type just that page number in the range box — then click Extract Selected Pages. You get a clean one-page PDF at original quality.",
      },
      {
        q: "What does typing 1, 3-5 in the range box do?",
        a: "It selects pages 1, 3, 4 and 5 automatically in the thumbnail grid. You can then fine-tune by clicking individual pages before extracting.",
      },
      {
        q: "Does extraction reduce page quality?",
        a: "No. Pages are copied losslessly with pdf-lib, so text stays selectable and scanned images keep their original sharpness.",
      },
      {
        q: "My PDF has more than 40 pages. Can I extract page 55?",
        a: "Yes. Thumbnails preview only the first 40 pages, but typing 55 in the range box selects and extracts it directly.",
      },
      {
        q: "In what order do extracted pages appear?",
        a: "In their original document order, regardless of the order in which you clicked them. Use the Page Organizer if you need a different sequence.",
      },
      {
        q: "Is the customer's bundle uploaded anywhere?",
        a: "No. Rendering and extraction happen in your browser's memory. The file is not sent to or stored on any server.",
      },
    ],
    relatedSlugs: ["split-rotate-pdf", "pdf-page-organizer", "merge-pdf", "delete-pdf-pages"],
  },

  "pdf-page-organizer": {
    badgeLabel: "PDF • REORDER PAGES",
    h1: "Reorder PDF Pages Online — Organize, Rotate and Delete Pages",
    subtitle:
      "Fix a wrongly ordered scan bundle: move pages up or down, rotate sideways sheets, delete blank pages, then export one clean PDF in the correct sequence.",
    trustPills: ["Visual Thumbnails", "Runs in Your Browser", "Lossless Export"],
    workspaceTabs: ["Move Page Up/Down", "Rotate 90° Per Page", "Delete Blank Pages", "Export Organized PDF"],
    aboutTitle: "About PDF Page Organizer",
    aboutSubtitle: "For the bundle where page 3 came before page 2 and one sheet is ulta.",
    aboutIntroHeading: "Put Every Page in Its Right Place",
    aboutIntroBody:
      "Phone scanning apps and hurried counter scans often produce bundles in the wrong order: the marksheet's back before its front, an annexure before the main form, a sideways page in the middle. This organizer shows thumbnails of the pages with simple controls on each — move up, move down, rotate 90°, delete — so the operator can fix the sequence visually and export one corrected PDF. Pages are copied losslessly, so quality is identical to the original scan.",
    advantagesHeading: "Controls on Every Page Thumbnail",
    advantages: [
      "Move up and move down arrows swap a page with its neighbour, one step at a time.",
      "Rotate button turns that single page 90° clockwise per click — ideal for one sideways sheet in a bundle.",
      "Delete button removes blank, duplicate or wrong-customer pages before export.",
      "Each thumbnail is labelled with its original page number, so you always know where a sheet came from.",
      "Export builds the PDF in exactly the order shown on screen, losslessly via pdf-lib.",
      "First 100 pages load for reordering; pages beyond 100 are appended unchanged on export, never dropped.",
    ],
    tableHeading: "Fixing Common Bundle Problems",
    tableHeaders: ["Problem", "Control to Use", "Result"],
    tableRows: [
      { col1: "Two pages swapped", col2: "Move up / move down", col3: "Correct reading order restored" },
      { col1: "One page sideways (ulta)", col2: "Rotate 90° on that page", col3: "Only that page turns upright" },
      { col1: "Blank or duplicate page", col2: "Delete (trash icon)", col3: "Page removed from export" },
      { col1: "Bundle over 100 pages", col2: "Organize first 100; rest appended unchanged", col3: "No pages silently dropped" },
    ],
    tipText:
      "Scroll through the thumbnails once before exporting and read the original page numbers in sequence — catching one misplaced sheet here is cheaper than reprinting the whole set.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Correcting scan order for submissions",
            paragraphs: [
              "College projects, tender documents and application annexures must read in sequence. When a customer's phone scan jumbles the order, reorganizing here takes a minute and produces a submission-ready PDF without re-scanning a single page.",
            ],
          },
          {
            subHeading: "Cleaning a bundle before printing",
            paragraphs: [
              "Removing blank separator pages and rotating the one sideways sheet before printing saves paper and ink, and the customer receives a neat set instead of a visibly careless one.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Approach and Common Problems",
        subBlocks: [
          {
            subHeading: "Moving a page a long distance",
            paragraphs: [
              "Pages move one position per click, so shifting page 12 to position 2 takes ten clicks. For big rearrangements, it is often faster to extract groups of pages and merge them back in the right order using the Extractor and Merge tools.",
            ],
          },
          {
            subHeading: "The 100-page reorder limit",
            paragraphs: [
              "The first 100 pages load as thumbnails for moving, rotating and deleting. In a longer PDF, pages beyond 100 cannot be reordered here but are appended unchanged at the end of the export, and the success message notes this — they are never silently dropped.",
            ],
          },
        ],
        bullets: [
          "Rotation preview turns the thumbnail so you can confirm orientation before export.",
          "Deleted pages are removed only from the export; the original file is untouched.",
          "Export quality is lossless — no re-rendering of pages.",
          "Password-locked PDFs must be unlocked with the known password first.",
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Reorganized locally, never uploaded",
            paragraphs: [
              "Thumbnails render with PDF.js and the export is assembled with pdf-lib, both inside your browser. A customer's complete application bundle is not sent to any server during reordering.",
            ],
          },
          {
            subHeading: "Watch for another customer's page",
            paragraphs: [
              "Mixed bundles sometimes contain a stray page belonging to a previous customer. Deleting it here protects that person's privacy — and is a good reason to always eyeball the thumbnails before printing or uploading.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Reorder PDF Pages", "Organize PDF", "Rotate Single PDF Page", "Delete PDF Page Visual", "Fix Scan Order", "PDF Page Manager"],
    howToTitle: "How to Reorder PDF Pages",
    howToSubtitle: "Upload, fix the sequence with thumbnail controls, export.",
    steps: [
      { step: "Step 1", title: "Upload the PDF", desc: "Select the bundle; up to 100 page thumbnails appear in current order." },
      { step: "Step 2", title: "Move pages into place", desc: "Use the up and down arrows on each thumbnail to fix the sequence." },
      { step: "Step 3", title: "Rotate or delete", desc: "Turn sideways pages with the rotate button and remove blank pages with the trash icon." },
      { step: "Step 4", title: "Export the PDF", desc: "Click Export Organized PDF and verify the page count in the success message." },
    ],
    howToProTip:
      "Pro tip: after organizing, add page numbers with the Stamp & Page Number tool so the corrected order is visible on every printed sheet.",
    specs: [
      { label: "CONTROLS", value: "Move up/down, rotate 90°, delete per page", badge: "Visual" },
      { label: "PAGE LIMIT", value: "First 100 reorderable; beyond appended unchanged", badge: "No Page Drop" },
      { label: "QUALITY", value: "Lossless pdf-lib page copy", badge: "Original" },
      { label: "LABELS", value: "Original page number on each thumbnail", badge: "Traceable" },
      { label: "OUTPUT", value: "One organized PDF", badge: "Single File" },
      { label: "PRIVACY", value: "Processed locally in browser", badge: "No Upload" },
    ],
    faqs: [
      {
        q: "PDF ke pages ka order galat hai, sahi kaise karun?",
        a: "Upload the PDF and use the up and down arrows under each page thumbnail to move sheets into the correct sequence. When the thumbnails read in order, click Export Organized PDF to download the corrected file.",
      },
      {
        q: "Can I rotate just one sideways page?",
        a: "Yes. Each thumbnail has its own rotate button that turns only that page 90° clockwise per click. Click again for 180° or 270° if needed; the preview thumbnail turns so you can confirm.",
      },
      {
        q: "What happens to pages I delete here?",
        a: "They are excluded from the exported PDF only. Your original file on disk is never modified, so a mistakenly deleted page can be recovered by starting again from the original.",
      },
      {
        q: "My PDF has 80 pages. Can I organize it here?",
        a: "The first 100 pages load for reordering. Pages beyond 100 are appended unchanged at the end of the export (the success message notes this), so nothing is dropped — split first only if you need to reorder the tail pages too.",
      },
      {
        q: "Does reorganizing reduce quality?",
        a: "No. Pages are copied losslessly with pdf-lib in the order shown. Text remains selectable and scans keep their original sharpness.",
      },
      {
        q: "Is the document uploaded to a server?",
        a: "No. Thumbnails and export are produced inside your browser. The customer's bundle stays on the counter computer.",
      },
    ],
    relatedSlugs: ["pdf-page-extractor", "split-rotate-pdf", "merge-pdf", "pdf-watermark-pagenum"],
  },

  "pdf-password-protector": {
    badgeLabel: "PDF • PASSWORD PROTECT",
    h1: "Password Protect PDF Online — Lock PDF with Password",
    subtitle:
      "Add a real open password to a PDF before sending salary slips, statements or personal documents — with an optional owner password and print permission control.",
    trustPills: ["Real PDF Encryption", "Runs in Your Browser", "Print Permission Option"],
    workspaceTabs: ["Open Password", "Optional Owner Password", "Allow/Block Printing", "Protected PDF Download"],
    aboutTitle: "About PDF Password Protector",
    aboutSubtitle: "Lock the file before it travels on WhatsApp or email.",
    aboutIntroHeading: "How This Protection Works — Including Its Trade-Off",
    aboutIntroBody:
      "When a customer asks you to email a salary slip, bank statement or personal document, a password stops casual opening if the message goes to the wrong person. This tool rebuilds the PDF page by page as images and encrypts the result with the password you set, using the jsPDF encryption engine. The password protection is real — the file genuinely asks for the password before opening. The trade-off is that pages become pictures: text is no longer selectable or searchable, and links, bookmarks and form fields do not carry over. For documents meant only to be viewed and printed, that is usually acceptable; for documents someone must copy text from, think twice.",
    advantagesHeading: "Features and Honest Trade-Offs",
    advantages: [
      "Open (user) password required to view the file — set any password the receiver will be told separately.",
      "Optional owner password for administration; if left blank, the open password is used for both.",
      "Allow-printing checkbox: permit printing after unlocking, or block it for view-only sharing.",
      "Pages render at 1.8× scale as high-quality JPEG images, so the protected copy still looks sharp on screen and print.",
      "Trade-off: text becomes an image — no copy-paste, search, links or form fields in the protected copy.",
      "File size can grow compared with the original, especially for text-heavy PDFs.",
    ],
    tableHeading: "Before You Lock: Quick Decision Guide",
    tableHeaders: ["Situation", "Protect Here?", "Reason"],
    tableRows: [
      { col1: "Salary slip / statement to email", col2: "Yes", col3: "View-and-print document; password adds safety" },
      { col1: "Document receiver must copy text from", col2: "Think twice", col3: "Text becomes an image, not selectable" },
      { col1: "Fillable form to send out", col2: "No", col3: "Form fields do not survive image rebuild" },
      { col1: "Very long PDF (100+ pages)", col2: "Careful", col3: "Every page is rendered; it may take time and grow large" },
    ],
    tipText:
      "Share the password through a different channel than the file — for example, PDF on email and password by phone call or a separate message. A password sent in the same email protects nothing.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Sending personal documents safely",
            paragraphs: [
              "Salary slips, bank statements, rent agreements and ID copies often travel by email or WhatsApp from the counter. Locking them with a password the customer chooses — commonly something they can remember and share verbally — reduces the damage if the file reaches a wrong number.",
            ],
          },
          {
            subHeading: "View-only sharing with print blocked",
            paragraphs: [
              "Unticking 'Allow printing after unlocking' creates a view-only copy, useful when an office wants a document seen but not casually printed and circulated. Note that determined users can still screenshot pages; this is a deterrent, not absolute control.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Choosing and recording the password",
            paragraphs: [
              "Use a password the receiver can type correctly — avoid confusing characters when it will be shared verbally. There is no recovery: if the password is forgotten, the protected copy cannot be opened, and the only fix is protecting the original again with a new password.",
            ],
          },
          {
            subHeading: "Output larger or text not selectable",
            paragraphs: [
              "Both are expected results of the image-rebuild method, not errors. If selectable text matters, keep and share the original through a safer channel instead. If size matters, protect fewer pages by extracting only the needed ones first.",
            ],
          },
        ],
        bullets: [
          "Test-open the protected file once before sending it to the customer.",
          "Never write the customer's password on the printed copy or keep it at the counter.",
          "The original unprotected PDF remains unchanged on disk — guard it accordingly.",
          "Already password-locked PDFs must be unlocked with the known password before re-protecting.",
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Encryption happens on your computer",
            paragraphs: [
              "Pages are rendered and encrypted inside your browser; the document and the password are not sent to a server. That is the right way to handle salary and bank documents, unlike uploading them to an unknown 'lock PDF' website.",
            ],
          },
          {
            subHeading: "What a PDF password does and does not do",
            paragraphs: [
              "It stops the file opening without the password in normal readers, which is meaningful protection in transit. It does not stop a receiver who knows the password from sharing the contents further, and weak passwords can be guessed — choose something not obvious like a birth date alone.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Password Protect PDF", "Lock PDF with Password", "Encrypt PDF Online", "PDF Open Password", "Secure PDF Sharing", "Owner Password PDF"],
    howToTitle: "How to Password Protect a PDF",
    howToSubtitle: "Upload, set the password, download the locked copy.",
    steps: [
      { step: "Step 1", title: "Upload the PDF", desc: "Select the document to protect; the page count is shown after loading." },
      { step: "Step 2", title: "Set the open password", desc: "Type the password the receiver will enter to open the file. Add an owner password only if needed." },
      { step: "Step 3", title: "Choose print permission", desc: "Keep 'Allow printing after unlocking' ticked, or untick it for view-only sharing." },
      { step: "Step 4", title: "Protect and test", desc: "Click Protect & Download PDF, then open the copy once to confirm the password works." },
    ],
    howToProTip:
      "Pro tip: protect only the pages that need it — extract the salary slip page from a bundle first, then lock that single page for a smaller, safer file.",
    specs: [
      { label: "ENCRYPTION", value: "Real PDF password via jsPDF engine", badge: "Genuine Lock" },
      { label: "METHOD", value: "Pages rebuilt as 1.8× JPEG images", badge: "Rasterized" },
      { label: "TEXT AFTER LOCKING", value: "Not selectable or searchable", badge: "Trade-Off" },
      { label: "PRINT CONTROL", value: "Allow or block printing checkbox", badge: "Optional" },
      { label: "OWNER PASSWORD", value: "Optional; defaults to open password", badge: "Admin" },
      { label: "PRIVACY", value: "Processed locally in browser", badge: "No Upload" },
    ],
    faqs: [
      {
        q: "PDF par password kaise lagau taaki bina password na khule?",
        a: "Upload the PDF, type an open password, and click Protect & Download PDF. The downloaded copy genuinely asks for that password before opening in any standard PDF reader. Share the password with the receiver through a separate channel.",
      },
      {
        q: "Why can I not copy or search text in the protected PDF?",
        a: "This tool rebuilds each page as an image before encrypting, so the protected copy has no text layer. It looks the same and prints well, but copy-paste and search do not work. Keep the original if selectable text is needed.",
      },
      {
        q: "What is the difference between open and owner password?",
        a: "The open (user) password is needed to view the file. The owner password controls permissions such as printing. If you leave the owner field blank, the open password is used for both, which is fine for most counter jobs.",
      },
      {
        q: "I forgot the password I set. Can it be recovered?",
        a: "No. There is no backdoor or recovery. Protect the original document again with a new password — which is why the original file should be kept safely until the receiver confirms they could open the copy.",
      },
      {
        q: "Why is the protected file bigger than the original?",
        a: "Every page is stored as a high-quality image, which is heavier than compact text. For long documents, extract only the needed pages first, then protect the smaller file.",
      },
      {
        q: "Is my document or password uploaded anywhere?",
        a: "No. Rendering and encryption run in your browser's memory. Neither the document nor the password is sent to a server.",
      },
    ],
    relatedSlugs: ["pdf-password-remover", "pdf-page-extractor", "aadhaar-pan-mask-tool", "merge-pdf"],
  },

  "pdf-header-footer": {
    badgeLabel: "PDF • HEADER & FOOTER",
    h1: "Add Header and Footer to PDF Online — With Page Numbers",
    subtitle:
      "Put a title line at the top and 'Page {page} of {total}' at the bottom of every page in one click — for reports, notes and document sets that need a professional finish.",
    trustPills: ["Runs in Your Browser", "{page} and {total} Support", "All Pages at Once"],
    workspaceTabs: ["Custom Header Text", "Custom Footer Text", "Automatic Page Numbers", "Original Quality Kept"],
    aboutTitle: "About PDF Header & Footer Adder",
    aboutSubtitle: "The finishing touch that makes a printout look like an office document.",
    aboutIntroHeading: "One Header, One Footer, Every Page Numbered",
    aboutIntroBody:
      "Student project reports, coaching notes, office circulars and application bundles look incomplete when pages carry no title or number — and loose sheets become impossible to reorder. This tool draws your header text at the top-left and your footer text at the bottom-left of every page. Writing {page} and {total} in either field inserts the real page number and total count automatically, so 'Page {page} of {total}' becomes 'Page 3 of 12' on the third sheet. The original pages are preserved exactly; only the two text lines are added on top.",
    advantagesHeading: "Features of the Header & Footer Tool",
    advantages: [
      "Separate header and footer fields, so a document title can sit on top while numbering sits below.",
      "Placeholders {page} and {total} work in both fields and are replaced with real numbers per page.",
      "Applied to every page in one click with pdf-lib, keeping original text selectable and images untouched.",
      "Leave a field empty to add only a header or only a footer — empty lines are skipped.",
      "Font size is adjustable with the size input; text is Helvetica, left-aligned, dark grey (colour/alignment fixed).",
      "Use English text; Hindi Devanagari does not render correctly in the built-in font.",
    ],
    tableHeading: "Header and Footer Examples",
    tableHeaders: ["Header Example", "Footer Example", "Suits"],
    tableRows: [
      { col1: "B.Sc. Project Report — 2026", col2: "Page {page} of {total}", col3: "Student submissions" },
      { col1: "Confidential Document", col2: "Office Copy • Page {page}", col3: "Internal circulars" },
      { col1: "Sharma Coaching — Physics Notes", col2: "Chapter 4 • Page {page} of {total}", col3: "Coaching material" },
      { col1: "(leave empty)", col2: "Page {page} of {total}", col3: "Numbering only, clean top margin" },
    ],
    tipText:
      "Check the first page after applying: if the original document already has a title near the top edge, your header may sit close to it. Shortening the header text or cropping a few millimetres from the top first keeps the layout clean.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Project reports and assignments",
            paragraphs: [
              "Students frequently arrive with a report PDF that has no page numbers, and colleges expect them. Adding a title header and 'Page X of Y' footer at the counter takes under a minute and makes the submission look properly prepared.",
            ],
          },
          {
            subHeading: "Coaching notes and office sets",
            paragraphs: [
              "Coaching institutes printing chapter notes and offices circulating multi-page orders both benefit from a consistent header identifying the document and numbered pages that can be collated after photocopying.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Using the placeholders correctly",
            paragraphs: [
              "Type {page} and {total} exactly, with curly braces and no spaces, wherever the numbers should appear. They work in the header too, though numbering is conventionally placed in the footer. Any other text is printed as typed on every page.",
            ],
          },
          {
            subHeading: "Overlap with existing page content",
            paragraphs: [
              "Header and footer are drawn at fixed positions near the page edges. If the source PDF already uses those margins, lines can overlap. Cropping a few millimetres from the top and bottom with the PDF Crop Tool before applying header/footer usually resolves it.",
            ],
          },
        ],
        bullets: [
          "Every page is stamped — there is no 'skip first page' option for cover sheets.",
          "Font size is set with the size input; very long text shrinks/truncates to fit the page width.",
          "Long header text can run across the page width — keep it short.",
          "For a shop stamp plus numbering in one footer line, the Stamp & Page Number tool is simpler.",
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Added locally, document stays private",
            paragraphs: [
              "Header and footer text is drawn in your browser with pdf-lib. Project reports and office documents are not uploaded to a server, and the original file remains unchanged on disk.",
            ],
          },
          {
            subHeading: "Labelling, not protection",
            paragraphs: [
              "A 'Confidential' header is a visual label only; it does not restrict opening, copying or printing. For real restriction, use the Password Protector after adding your header and footer.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Add Header Footer PDF", "PDF Page Numbers", "Page X of Y PDF", "Report Header Footer", "PDF Footer Text", "Document Numbering"],
    howToTitle: "How to Add Header and Footer to a PDF",
    howToSubtitle: "Upload, type both lines, apply to all pages.",
    steps: [
      { step: "Step 1", title: "Upload the PDF", desc: "Select the document; its page count is shown after loading." },
      { step: "Step 2", title: "Type the header", desc: "Enter the title line, or clear the field if you want no header." },
      { step: "Step 3", title: "Type the footer", desc: "Use Page {page} of {total} for automatic numbering, or your own text." },
      { step: "Step 4", title: "Apply and download", desc: "Click Apply Header & Footer and check the first page of the downloaded PDF." },
    ],
    howToProTip:
      "Pro tip: for a report with a cover page, extract the cover, add header/footer to the rest, then merge the cover back on top so the title page stays clean.",
    specs: [
      { label: "FIELDS", value: "Separate header and footer text", badge: "Two Lines" },
      { label: "PLACEHOLDERS", value: "{page} and {total} auto-replaced", badge: "Smart Numbering" },
      { label: "STYLE", value: "Helvetica, adjustable font size, left-aligned", badge: "Size Input" },
      { label: "COVERAGE", value: "Every page, no skip option", badge: "All Pages" },
      { label: "QUALITY", value: "Original pages preserved losslessly", badge: "No Re-render" },
      { label: "PRIVACY", value: "Processed locally in browser", badge: "No Upload" },
    ],
    faqs: [
      {
        q: "PDF me header footer aur page number kaise lagau?",
        a: "Upload the PDF, type your title in the Header Text box and 'Page {page} of {total}' in the Footer Text box, then click Apply Header & Footer. The placeholders become real numbers on every page of the downloaded file.",
      },
      {
        q: "Can I add only page numbers without a header?",
        a: "Yes. Clear the header field completely and keep the footer as 'Page {page} of {total}'. Empty fields are skipped, so only the footer numbering is added.",
      },
      {
        q: "Can I change the font size, colour or alignment?",
        a: "Font size can be changed with the size input. Colour and alignment stay fixed (Helvetica, left-aligned, dark grey). Keep the text reasonably short; overlong lines shrink to fit.",
      },
      {
        q: "Will the first cover page also get a header and footer?",
        a: "Yes, every page is stamped. If the cover must stay clean, extract it first, apply header/footer to the remaining pages, and merge the cover back using the Merge PDF tool.",
      },
      {
        q: "Does Hindi text work in the header?",
        a: "Devanagari letters do not render correctly with the built-in font. Use English or Roman Hindi text for a clean result.",
      },
      {
        q: "Is my document uploaded to a server?",
        a: "No. The text is drawn locally in your browser with pdf-lib, and the original file is not modified.",
      },
    ],
    relatedSlugs: ["pdf-watermark-pagenum", "pdf-page-extractor", "merge-pdf", "pdf-crop-tool"],
  },

  "pdf-to-text": {
    badgeLabel: "PDF • TO TEXT",
    h1: "PDF to Text Converter Online — Extract Text from PDF Free",
    subtitle:
      "Pull the readable text out of a PDF into an editable box, then copy it or download a .TXT file — for notices, circulars, question papers and typed documents.",
    trustPills: ["Runs in Your Browser", "Copy or Download TXT", "Page-Wise Separators"],
    workspaceTabs: ["Instant Text Extraction", "Editable Result Box", "One-Click Copy", "Download .TXT File"],
    aboutTitle: "About PDF to Text Converter",
    aboutSubtitle: "When you need the words, not the pages.",
    aboutIntroHeading: "Extracting the Text Layer — and Its One Big Condition",
    aboutIntroBody:
      "Typed PDFs — government notices, office circulars, admit-card instructions, e-books, typed agreements — contain a real text layer that can be lifted out cleanly. This tool reads that layer page by page with PDF.js and presents it in an editable box with '--- Page N ---' separators, ready to copy into Word, WhatsApp or a form, or download as a .TXT file. The condition: scanned PDFs are just photographs of pages with no text layer, so they extract little or nothing. This tool does no OCR, and no honest tool can extract text from a scan without it.",
    advantagesHeading: "Features of the Text Extractor",
    advantages: [
      "Automatic extraction on upload — text appears page by page with clear page separators.",
      "Editable result box, so you can fix spacing or delete unwanted lines before copying.",
      "One-click Copy Text for pasting into Word, email or a portal form field.",
      "Download .TXT saves a UTF-8 text file that opens anywhere, including on phones.",
      "Honest limit: layout is not preserved — tables, columns and headings flatten into running text that may need cleanup.",
      "Scanned or photo PDFs yield empty results because there is no text layer and no OCR is performed.",
    ],
    tableHeading: "What Extracts Well and What Does Not",
    tableHeaders: ["PDF Type", "Extraction Result", "Advice"],
    tableRows: [
      { col1: "Typed notice / circular / e-book", col2: "Clean running text", col3: "Copy directly; minor spacing cleanup" },
      { col1: "Typed PDF with tables", col2: "Text present, table structure lost", col3: "Rebuild the table manually in Excel/Word" },
      { col1: "Scanned marksheet / certificate", col2: "Empty or near-empty", col3: "No text layer — needs OCR, not this tool" },
      { col1: "Hindi typed PDF", col2: "Varies by font encoding", col3: "Check the result; some fonts extract jumbled" },
    ],
    tipText:
      "Quick test before promising a customer: try selecting text in the PDF with your mouse. If words highlight, extraction will work. If the whole page behaves like one image, it is a scan and this tool will return almost nothing.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Reusing notice and circular text",
            paragraphs: [
              "Cyber cafes often retype government notices, vacancy details or school circulars for WhatsApp forwards and printouts. Extracting the text layer gives an editable copy in seconds instead of manual typing with its spelling errors.",
            ],
          },
          {
            subHeading: "Students and job applicants",
            paragraphs: [
              "Extracting syllabus PDFs, previous-year question papers or instruction booklets into text makes searching, highlighting key lines and copying into notes far easier than scrolling page images.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Approach and Common Problems",
        subBlocks: [
          {
            subHeading: "Empty or garbled output",
            paragraphs: [
              "Empty output almost always means a scanned PDF with no text layer. Garbled characters usually mean an old Hindi font encoding (such as Kruti Dev style fonts) whose codes do not map to Unicode. In both cases the PDF itself is the limitation, not a tool error — check by trying to select text in a reader.",
            ],
          },
          {
            subHeading: "Cleaning up extracted text",
            paragraphs: [
              "Words are joined in reading order with spaces, so multi-column pages and tables can interleave lines. Use the editable box to fix the worst of it, or paste into Word and tidy there. Page separators help you keep track of where each chunk came from.",
            ],
          },
        ],
        bullets: [
          "All pages are extracted; there is no page-range option.",
          "Images, stamps and signatures in the PDF do not appear in the text.",
          "Password-locked PDFs must be unlocked with the known password first.",
          "For a Word document with layout, this plain-text output is only a starting point.",
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Extracted locally, nothing uploaded",
            paragraphs: [
              "PDF.js reads the text layer inside your browser; the document and its extracted text are not sent to a server. That is important when the PDF is an agreement, a statement or an official letter.",
            ],
          },
          {
            subHeading: "Mind the clipboard on shared PCs",
            paragraphs: [
              "Copied text stays on the system clipboard until something else is copied. On a shared counter computer, copy something harmless afterwards if the extracted text was sensitive.",
            ],
          },
        ],
      },
    ],
    focusTags: ["PDF to Text", "Extract Text from PDF", "PDF to TXT", "Copy Text from PDF", "Notice Text Extractor", "PDF Text Layer"],
    howToTitle: "How to Extract Text from a PDF",
    howToSubtitle: "Upload a typed PDF and the text appears instantly.",
    steps: [
      { step: "Step 1", title: "Upload the PDF", desc: "Select a typed PDF; extraction starts automatically on load." },
      { step: "Step 2", title: "Review the text", desc: "Scroll the editable box, checking page separators and fixing obvious spacing issues." },
      { step: "Step 3", title: "Copy or download", desc: "Click Copy Text to paste elsewhere, or Download .TXT to save the file." },
      { step: "Step 4", title: "Clean up as needed", desc: "Tidy tables or columns in Word/Excel if the layout mattered." },
    ],
    howToProTip:
      "Pro tip: extract first, then use Find (Ctrl+F) in the text box to locate dates, amounts or eligibility lines in a long notice instead of reading every page.",
    specs: [
      { label: "METHOD", value: "PDF.js text-layer extraction", badge: "No OCR" },
      { label: "OUTPUT", value: "Editable text, copy or .TXT download", badge: "UTF-8" },
      { label: "PAGE MARKERS", value: "--- Page N --- separators", badge: "Traceable" },
      { label: "LAYOUT", value: "Not preserved; tables flatten", badge: "Plain Text" },
      { label: "SCANNED PDFs", value: "Extract little or nothing", badge: "Honest Limit" },
      { label: "PRIVACY", value: "Processed locally in browser", badge: "No Upload" },
    ],
    faqs: [
      {
        q: "PDF se text copy kaise karun?",
        a: "Upload the PDF here and its text appears in the box, page by page. Click Copy Text to paste it into Word or WhatsApp, or Download .TXT to save it as a file. This works when the PDF has a real text layer, like a typed notice or e-book.",
      },
      {
        q: "Why is the extracted text empty for my scanned marksheet?",
        a: "A scan is a photograph of the page with no text layer, and this tool does not perform OCR. Empty output is expected for scanned documents; the text would need an OCR tool or manual typing.",
      },
      {
        q: "Will tables and columns stay in shape?",
        a: "No. Text is extracted in reading order as plain running text, so table rows and multi-column layouts flatten and may interleave. The words are all there, but structure must be rebuilt manually if needed.",
      },
      {
        q: "Does Hindi PDF text extract correctly?",
        a: "It depends on the font. Unicode Hindi usually extracts well, while older Kruti Dev-style encodings often come out jumbled. Check the result in the editable box before relying on it.",
      },
      {
        q: "Can I extract only some pages?",
        a: "All pages are extracted together with page separators. Delete unwanted sections in the editable box before copying, or extract the needed pages as a smaller PDF first.",
      },
      {
        q: "Is my document uploaded for extraction?",
        a: "No. PDF.js reads the text layer inside your browser. Neither the PDF nor the extracted text is sent to a server.",
      },
    ],
    relatedSlugs: ["pdf-viewer", "pdf-compare-tool", "pdf-to-word", "document-scanner-pdf"],
  },

  "pdf-metadata-viewer": {
    badgeLabel: "PDF • METADATA VIEWER",
    h1: "PDF Metadata Viewer Online — See Title, Author and Page Size",
    subtitle:
      "Inspect a PDF's hidden details — title, author, subject, keywords, creator, producer and each page's size in millimetres — without changing the file.",
    trustPills: ["Read-Only Inspection", "Runs in Your Browser", "Page Sizes in mm"],
    workspaceTabs: ["Title & Author", "Creator & Producer", "Keywords & Subject", "Page Dimensions List"],
    aboutTitle: "About PDF Metadata Viewer",
    aboutSubtitle: "Know what a PDF says about itself before you print, upload or forward it.",
    aboutIntroHeading: "The Information Hidden Inside Every PDF",
    aboutIntroBody:
      "Every PDF carries metadata: a title, author, subject, keywords, and the names of the software that created and produced it, plus the physical size of each page. At a counter this answers practical questions — is this really the final version, which software made it, and are the pages actually A4 or some odd size that will print with big margins? This viewer reads those fields with pdf-lib and shows them read-only, along with page dimensions in millimetres, so nothing about the customer's file is altered.",
    advantagesHeading: "What the Viewer Shows",
    advantages: [
      "Title, author, subject and keywords exactly as stored in the document.",
      "Creator and producer fields, revealing the software that authored and generated the PDF.",
      "Page count plus each page's dimensions in millimetres (first 12 pages listed).",
      "Completely read-only — viewing cannot accidentally modify the customer's file.",
      "Runs locally with pdf-lib; the document is not uploaded for inspection.",
      "Honest limit: creation/modification dates, file size and PDF version are not displayed in this workspace.",
    ],
    tableHeading: "Reading the Metadata Fields",
    tableHeaders: ["Field", "What It Tells You", "Counter Use"],
    tableRows: [
      { col1: "Title / Author", col2: "Document name and who made it", col3: "Confirm it is the right file/version" },
      { col1: "Creator / Producer", col2: "Software that authored/generated it", col3: "Spot scanner vs Word vs portal PDFs" },
      { col1: "Keywords / Subject", col2: "Topic tags set by the author", col3: "Quick content identification" },
      { col1: "Page dimensions (mm)", col2: "True page size, e.g. 210 × 297 for A4", col3: "Predict print margins and scaling" },
    ],
    tipText:
      "If page dimensions are not near 210 × 297 mm, the PDF is not A4 — expect white borders or scaling when printing, and warn the customer before charging for a full print run.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Verifying a customer's file before work",
            paragraphs: [
              "When a customer brings three similarly named PDFs, metadata title and author help identify the intended final version before printing or uploading — cheaper than discovering the mistake after a portal submission.",
            ],
          },
          {
            subHeading: "Checking page size before printing",
            paragraphs: [
              "Print shops lose money on unexpected page sizes that waste paper or shrink content. Glancing at the millimetre dimensions tells you whether to print at 100%, fit to page, or discuss cropping with the customer first.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Approach and Common Problems",
        subBlocks: [
          {
            subHeading: "Blank fields are normal",
            paragraphs: [
              "Many scanners and phone apps leave title, author and keywords empty. Blank metadata does not mean the PDF is damaged; it simply means the creating software did not fill those fields in. Page count and dimensions are still reliable.",
            ],
          },
          {
            subHeading: "Metadata can be wrong or outdated",
            paragraphs: [
              "Metadata is whatever the author or software last set — a revised document may still carry an old title. Treat it as a helpful label, not proof of content, and open the document itself for anything important.",
            ],
          },
        ],
        bullets: [
          "Only the first 12 pages' dimensions are listed, though the page count covers the whole file.",
          "This viewer never modifies or downloads the file.",
          "To change any field, use the PDF Metadata Editor instead.",
          "Password-locked PDFs that need a password to open may not load.",
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Inspection without upload",
            paragraphs: [
              "Metadata is read in your browser's memory with pdf-lib. The document is not sent anywhere, so checking a customer's agreement or statement here does not expose it to a third-party site.",
            ],
          },
          {
            subHeading: "Metadata itself can leak information",
            paragraphs: [
              "Author names and software details travel with the file wherever it is forwarded. If a customer is about to share a document widely, viewing its metadata first — and cleaning it with the editor if needed — is a sensible precaution.",
            ],
          },
        ],
      },
    ],
    focusTags: ["PDF Metadata Viewer", "PDF Title Author", "PDF Page Size mm", "Check PDF Details", "PDF Creator Producer", "Document Inspection"],
    howToTitle: "How to View PDF Metadata",
    howToSubtitle: "Upload and read — nothing is changed.",
    steps: [
      { step: "Step 1", title: "Upload the PDF", desc: "Select the file; metadata is read automatically on load." },
      { step: "Step 2", title: "Read the fields", desc: "Check title, author, subject, keywords, creator and producer." },
      { step: "Step 3", title: "Check page sizes", desc: "Review the millimetre dimensions to confirm A4 or spot odd sizes." },
      { step: "Step 4", title: "Decide the next step", desc: "Print, upload, or open the Metadata Editor if fields need fixing." },
    ],
    howToProTip:
      "Pro tip: check dimensions before a bulk print job — one non-A4 page size in a bundle explains most 'print chhota aa raha hai' complaints.",
    specs: [
      { label: "FIELDS SHOWN", value: "Title, author, subject, keywords, creator, producer", badge: "6 Fields" },
      { label: "PAGE SIZES", value: "Millimetres, first 12 pages listed", badge: "Print Check" },
      { label: "MODE", value: "Read-only, file never modified", badge: "Safe" },
      { label: "DATES / VERSION", value: "Not displayed in this workspace", badge: "Honest Limit" },
      { label: "ENGINE", value: "pdf-lib in your browser", badge: "Local" },
      { label: "PRIVACY", value: "No server upload", badge: "Private" },
    ],
    faqs: [
      {
        q: "PDF ki details jaise author aur page size kaise dekhu?",
        a: "Upload the PDF here and its title, author, subject, keywords, creator and producer appear instantly, along with each page's size in millimetres. The file is only read, never modified or uploaded.",
      },
      {
        q: "How do I know if the PDF pages are A4 size?",
        a: "Look at the page dimensions list: A4 is about 210 × 297 mm. Significantly different numbers mean the pages will print with borders or scaling, so adjust printer settings or warn the customer first.",
      },
      {
        q: "Why are title and author blank for my scanned PDF?",
        a: "Scanners and phone apps often do not fill metadata fields. Blank values are normal and do not indicate damage; page count and dimensions are still shown accurately.",
      },
      {
        q: "Can metadata prove who created a document?",
        a: "Not reliably. Metadata is just text set by software or the author and can be edited or outdated. Treat it as a label for identification, not as proof of origin.",
      },
      {
        q: "Does viewing metadata change my file?",
        a: "No. This workspace is read-only and produces no download. Use the PDF Metadata Editor if you actually want to change the fields.",
      },
      {
        q: "Is the PDF uploaded for inspection?",
        a: "No. pdf-lib reads the metadata inside your browser. The document never leaves your computer.",
      },
    ],
    relatedSlugs: ["pdf-metadata-editor", "pdf-viewer", "file-inspector-hash", "pdf-crop-tool"],
  },

  "pdf-metadata-editor": {
    badgeLabel: "PDF • METADATA EDITOR",
    h1: "Edit PDF Metadata Online — Change Title, Author and Keywords",
    subtitle:
      "Fix or clean a PDF's title, author, subject, keywords, creator and producer fields, then download the updated copy — content and pages untouched.",
    trustPills: ["Runs in Your Browser", "Content Untouched", "Clean Before Sharing"],
    workspaceTabs: ["Edit 6 Metadata Fields", "Keywords Comma-Separated", "Page Sizes Shown", "Download Updated PDF"],
    aboutTitle: "About PDF Metadata Editor",
    aboutSubtitle: "Make the file's label match its contents — or remove labels before sharing.",
    aboutIntroHeading: "Why Bother Editing Metadata?",
    aboutIntroBody:
      "A resume PDF whose title still says 'final_final2' or whose author is the cyber cafe's PC name looks careless to an employer. A document about to be shared widely may carry an author name the sender would rather not broadcast. This editor loads the current title, author, subject, keywords, creator and producer, lets you rewrite or blank any of them, and downloads a copy with the new values. Pages, text and images are not touched — only the document's descriptive fields change.",
    advantagesHeading: "Features of the Metadata Editor",
    advantages: [
      "All six standard fields editable: title, author, subject, keywords, creator and producer.",
      "Current values load automatically, so you edit what exists instead of starting blind.",
      "Keywords accept a comma-separated list, stored as proper PDF keyword entries.",
      "Page count and page dimensions in millimetres shown alongside, for a final sanity check.",
      "Content is preserved exactly — only metadata changes in the downloaded copy.",
      "Honest limit: this edits the standard document-info fields; it is not a guarantee that every hidden trace (such as embedded XMP data) is scrubbed.",
    ],
    tableHeading: "Field-by-Field Guidance",
    tableHeaders: ["Field", "Good Practice", "Example"],
    tableRows: [
      { col1: "Title", col2: "Clear document name", col3: "Ramesh Kumar — Resume 2026" },
      { col1: "Author", col2: "Person or organisation responsible", col3: "Ramesh Kumar" },
      { col1: "Subject", col2: "One-line description", col3: "Application for Clerk Post" },
      { col1: "Keywords", col2: "Comma-separated topics", col3: "resume, clerk, accounts" },
    ],
    tipText:
      "Before sending a resume or proposal, set Title to the document's real name — many email clients and portals display the metadata title, not the file name, in their preview.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Professional resumes and proposals",
            paragraphs: [
              "Job applicants printing or emailing resumes from a cafe PC often inherit the shop computer's username as author. Setting the candidate's own name and a clean title makes the file look intentional when a recruiter opens it.",
            ],
          },
          {
            subHeading: "Cleaning documents before wide sharing",
            paragraphs: [
              "Circulars, price lists and notices forwarded to many people need not carry the original author's personal name or internal subject notes. Blanking or generalising the fields here is a quick hygiene step before sharing.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Approach and Common Problems",
        subBlocks: [
          {
            subHeading: "Blanking a field completely",
            paragraphs: [
              "Clear the input box and save; the downloaded copy carries an empty value for that field. Verify by opening the copy in the Metadata Viewer if the cleaning matters — trust, but check.",
            ],
          },
          {
            subHeading: "What this editor does not remove",
            paragraphs: [
              "Only the six standard fields are edited. Embedded XMP metadata, document IDs and content-level traces may remain, so do not promise a customer complete anonymity from this tool alone. For sensitive sharing, also review the visible content itself.",
            ],
          },
        ],
        bullets: [
          "The original file is unchanged; you download an updated copy.",
          "Creator and producer can be set to neutral values like the organisation name.",
          "Keywords should be comma-separated: resume, accounts, clerk.",
          "Password-locked PDFs must be unlocked with the known password first.",
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Edited locally, never uploaded",
            paragraphs: [
              "Metadata is read and rewritten in your browser with pdf-lib. The document — resume, agreement or circular — is not sent to a server for what is a ten-second local job.",
            ],
          },
          {
            subHeading: "Metadata hygiene cuts both ways",
            paragraphs: [
              "Removing an author name protects privacy, but falsifying authorship on official documents can create legal trouble. Edit metadata to correct and clean your own documents, not to misrepresent someone else's.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Edit PDF Metadata", "Change PDF Title Author", "PDF Keywords Editor", "Clean PDF Metadata", "Resume PDF Title", "Document Properties"],
    howToTitle: "How to Edit PDF Metadata",
    howToSubtitle: "Upload, rewrite the fields, download the updated copy.",
    steps: [
      { step: "Step 1", title: "Upload the PDF", desc: "Current metadata values load into the form automatically." },
      { step: "Step 2", title: "Edit the fields", desc: "Rewrite or blank title, author, subject, keywords, creator and producer." },
      { step: "Step 3", title: "Save and download", desc: "Click Save Metadata & Download PDF to get the updated copy." },
      { step: "Step 4", title: "Verify if needed", desc: "Open the copy in the Metadata Viewer to confirm the new values." },
    ],
    howToProTip:
      "Pro tip: set the title before uploading a resume to a job portal — some portals list documents by metadata title in the recruiter's dashboard.",
    specs: [
      { label: "EDITABLE FIELDS", value: "Title, author, subject, keywords, creator, producer", badge: "6 Fields" },
      { label: "KEYWORDS FORMAT", value: "Comma-separated list", badge: "Standard" },
      { label: "CONTENT", value: "Pages and text completely untouched", badge: "Metadata Only" },
      { label: "XMP / HIDDEN DATA", value: "Not guaranteed scrubbed", badge: "Honest Limit" },
      { label: "OUTPUT", value: "Updated PDF copy download", badge: "Original Safe" },
      { label: "PRIVACY", value: "Processed locally in browser", badge: "No Upload" },
    ],
    faqs: [
      {
        q: "PDF ka title aur author name kaise badlu?",
        a: "Upload the PDF, edit the Title and Author boxes (current values load automatically), and click Save Metadata & Download PDF. The downloaded copy carries your new values while its pages stay exactly the same.",
      },
      {
        q: "Can I remove my name from a PDF before sharing it?",
        a: "Yes — clear the Author field (and Creator/Producer if they contain your name) and save. Note this edits the standard fields; embedded XMP data may still exist, so it is cleaning, not guaranteed anonymity.",
      },
      {
        q: "How should I enter keywords?",
        a: "Type them comma-separated, for example: resume, accounts, clerk. They are stored as individual keyword entries in the PDF.",
      },
      {
        q: "Does editing metadata change the document content?",
        a: "No. Only the six descriptive fields change. Pages, text, images and layout in the downloaded copy are identical to the original, which itself remains unmodified.",
      },
      {
        q: "Why does the portal show a strange document name?",
        a: "Many portals and email previews display the metadata title rather than the file name. Setting a clear Title here fixes what recruiters and officers see in their list.",
      },
      {
        q: "Is my document uploaded for editing?",
        a: "No. pdf-lib reads and rewrites the metadata inside your browser. Nothing is sent to a server.",
      },
    ],
    relatedSlugs: ["pdf-metadata-viewer", "cv-resume-maker", "pdf-viewer", "pdf-editor"],
  },

  "pdf-crop-tool": {
    badgeLabel: "PDF • CROP PAGES",
    h1: "Crop PDF Pages Online — Trim Margins in Millimetres",
    subtitle:
      "Trim equal margins from the top, bottom, left and right of every page to remove scanner borders and wasted white space before printing or uploading.",
    trustPills: ["Runs in Your Browser", "Millimetre Precision", "All Pages at Once"],
    workspaceTabs: ["Top/Bottom/Left/Right mm", "Same Crop Every Page", "Removes Scanner Borders", "Instant Download"],
    aboutTitle: "About PDF Crop Tool",
    aboutSubtitle: "Cut the black scanner border and empty margins off every page in one go.",
    aboutIntroHeading: "Why Cropped PDFs Print and Upload Better",
    aboutIntroBody:
      "Scanned documents often carry thick white or black borders, and phone-scanned pages include desk edges and shadows. Those margins waste printer paper, shrink the actual content when fitted to A4, and make uploads look untidy. This tool lets you enter how many millimetres to trim from each of the four sides — top, bottom, left and right — and applies the same crop box to every page. The visible page becomes exactly the useful content area, ready for cleaner printing and portal submission.",
    advantagesHeading: "Features of the Crop Tool",
    advantages: [
      "Four independent millimetre inputs, so a fat bottom margin can be trimmed more than the sides.",
      "Same crop applied to all pages in one click — ideal for uniformly scanned bundles.",
      "Defaults of 10 mm per side give a sensible starting trim for typical scanner borders.",
      "A safety floor keeps the resulting page at least 50 points in each dimension, preventing a zero-size page.",
      "Honest limit: cropping sets the visible crop box; the trimmed content still exists in the file and can be revealed by other editors.",
      "Because of that, cropping is not redaction — never use it to hide Aadhaar numbers or signatures.",
    ],
    tableHeading: "Typical Crop Amounts",
    tableHeaders: ["Situation", "Suggested Trim", "Result"],
    tableRows: [
      { col1: "Thin scanner border", col2: "5–10 mm all sides", col3: "Clean edges, content untouched" },
      { col1: "Big white bottom margin", col2: "Bottom 30–60 mm", col3: "Content fills the printed page better" },
      { col1: "Phone scan with desk edges", col2: "10–20 mm all sides", col3: "Shadows and table edges removed" },
      { col1: "Hiding sensitive numbers", col2: "Do not crop", col3: "Use a masking tool; crop is reversible" },
    ],
    tipText:
      "Crop in small steps and check the result: trimming 10 mm too much can cut off page numbers, seals or signatures sitting near the edge. Keep the original until the customer approves the cropped copy.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Cleaning scanned bundles for print",
            paragraphs: [
              "A 20-page scanned bundle with black borders prints ugly and wastes ink on every sheet. One uniform crop removes the borders from all pages at once, and the content then prints larger and cleaner on A4.",
            ],
          },
          {
            subHeading: "Preparing pages for portal upload",
            paragraphs: [
              "Certificates scanned with huge margins look small and sometimes fail readability checks. Trimming the empty space makes the actual document fill the frame when an officer views the upload.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Choosing millimetre values",
            paragraphs: [
              "Start with the 10 mm defaults and inspect the output. Increase a side only where the border is visibly thicker. Remember the crop is identical on every page, so check the page with content closest to the edge before committing to aggressive values.",
            ],
          },
          {
            subHeading: "Content got cut off",
            paragraphs: [
              "Reduce the trim on that side and re-run from the original file — the source is never modified. Mixed bundles where pages have different margins may need splitting and cropping in groups instead.",
            ],
          },
        ],
        bullets: [
          "Inputs accept 0–100 mm per side; 0 leaves that side untouched.",
          "Crop is a view box, not deletion — file size barely changes.",
          "For hiding ID numbers, use the Aadhaar/PAN Mask Tool instead.",
          "Password-locked PDFs must be unlocked with the known password first.",
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Cropped locally, nothing uploaded",
            paragraphs: [
              "The crop box is set in your browser with pdf-lib; the document is not sent to a server. The original file stays untouched, so an over-crop is always recoverable.",
            ],
          },
          {
            subHeading: "Crop is not a privacy tool",
            paragraphs: [
              "Anyone with a PDF editor can enlarge the crop box and see the trimmed area again. Never rely on cropping to conceal Aadhaar digits, account numbers or signatures — mask them properly so the pixels themselves are covered.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Crop PDF", "Trim PDF Margins", "Remove PDF Borders", "PDF Crop Millimetres", "Clean Scanned PDF", "Print Ready PDF"],
    howToTitle: "How to Crop PDF Pages",
    howToSubtitle: "Enter millimetres per side and apply to all pages.",
    steps: [
      { step: "Step 1", title: "Upload the PDF", desc: "Select the document; its page count is shown after loading." },
      { step: "Step 2", title: "Enter trim values", desc: "Set Top, Bottom, Left and Right in millimetres (default 10 each)." },
      { step: "Step 3", title: "Crop and download", desc: "Click Crop All Pages & Download to save the trimmed copy." },
      { step: "Step 4", title: "Check the edges", desc: "Open the copy and confirm no seals, signatures or page numbers were cut." },
    ],
    howToProTip:
      "Pro tip: crop first, then add header/footer — the fresh margins give your page numbers a clean place to sit without overlapping the original content.",
    specs: [
      { label: "CROP INPUTS", value: "Top, bottom, left, right in mm (0–100)", badge: "Precise" },
      { label: "COVERAGE", value: "Same crop on every page", badge: "Uniform" },
      { label: "METHOD", value: "Sets PDF crop box via pdf-lib", badge: "Reversible" },
      { label: "REDACTION", value: "Not suitable — content still in file", badge: "Honest Limit" },
      { label: "FILE SIZE", value: "Barely changes after cropping", badge: "Expected" },
      { label: "PRIVACY", value: "Processed locally in browser", badge: "No Upload" },
    ],
    faqs: [
      {
        q: "PDF ke page ke kinare (border) kaise kaatun?",
        a: "Upload the PDF, enter how many millimetres to trim from top, bottom, left and right (10 mm each is a good start), and click Crop All Pages & Download. The same trim applies to every page of the downloaded copy.",
      },
      {
        q: "Can I crop each page differently?",
        a: "No, one set of values applies to all pages, which suits uniformly scanned bundles. For mixed margins, split the PDF into groups and crop each group separately.",
      },
      {
        q: "Does cropping permanently delete the trimmed area?",
        a: "No. It sets the visible crop box; the underlying content remains in the file and can be revealed in other editors. File size therefore barely changes.",
      },
      {
        q: "Can I hide my Aadhaar number by cropping it out?",
        a: "No — that is unsafe, because the cropped-out area can be restored. Use the Aadhaar/PAN Mask Tool to cover digits properly before sharing.",
      },
      {
        q: "What if I crop too much and cut off a signature?",
        a: "Re-run the tool from the original file with a smaller value on that side. The source PDF is never modified, so nothing is lost.",
      },
      {
        q: "Is the document uploaded for cropping?",
        a: "No. The crop is applied locally in your browser with pdf-lib; the file never leaves your computer.",
      },
    ],
    relatedSlugs: ["aadhaar-pan-mask-tool", "pdf-header-footer", "document-scanner-pdf", "pdf-print-layout"],
  },

  "pdf-repair-tool": {
    badgeLabel: "PDF • REPAIR",
    h1: "Repair Corrupt PDF Online — Fix Damaged PDF Structure",
    subtitle:
      "Rebuild a PDF that refuses to open or upload properly by copying its pages into a fresh document with a clean cross-reference table — for minor structural damage.",
    trustPills: ["Runs in Your Browser", "Rebuilds File Structure", "Pages Recovered Count Shown"],
    workspaceTabs: ["Cross-Reference Rebuild", "Page-by-Page Recovery", "Fresh Clean Document", "Honest Success Check"],
    aboutTitle: "About PDF Repair Tool",
    aboutSubtitle: "A second chance for the file that 'khul hi nahi raha' at the counter.",
    aboutIntroHeading: "What Repair Can Fix — and What It Cannot",
    aboutIntroBody:
      "PDFs get mildly damaged all the time: an interrupted download, a pen-drive copy error, or buggy scanner software can corrupt the file's internal cross-reference table so readers complain or portals reject the upload even though the pages themselves are intact. This tool loads the document, copies every readable page into a brand-new PDF, and saves it with a freshly built structure. It fixes that class of minor structural problems. It cannot resurrect a file whose page data itself is destroyed, truncated halfway, or locked behind an unknown password — no browser tool honestly can.",
    advantagesHeading: "How the Repair Works",
    advantages: [
      "Parses the damaged file leniently and copies all readable pages into a new, clean document.",
      "Rebuilds the cross-reference table from scratch, fixing the most common cause of 'file is damaged' errors.",
      "Reports exactly how many pages were recovered, so you can compare against the expected count.",
      "Saved without object streams for maximum compatibility with strict portal validators.",
      "Honest limit: severely truncated or encrypted files will fail with a clear message instead of a fake success.",
      "Bookmarks, form fields and some metadata may not carry into the rebuilt copy — page content is the priority.",
    ],
    tableHeading: "Damage Types and Repair Chances",
    tableHeaders: ["Symptom", "Likely Cause", "Repair Outlook"],
    tableRows: [
      { col1: "'File damaged' but pages preview somewhere", col2: "Broken cross-reference table", col3: "Good — this tool's main case" },
      { col1: "Portal rejects a PDF that opens fine", col2: "Malformed structure/metadata", col3: "Often fixed by the rebuild" },
      { col1: "File is half the expected size, pages missing", col2: "Truncated download/copy", col3: "Poor — missing data cannot be invented" },
      { col1: "Asks for a password, password unknown", col2: "Encryption, not damage", col3: "Not repairable; re-download the document" },
    ],
    tipText:
      "Always keep the damaged original until the repaired copy is verified page by page. If repair fails, re-downloading from the source portal or re-scanning is faster than repeated repair attempts.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Portal upload rejections",
            paragraphs: [
              "A certificate PDF opens on the counter PC but the scholarship portal calls it invalid. Rebuilding its structure here often produces a clean copy the portal validator accepts, saving the customer a trip home for the original document.",
            ],
          },
          {
            subHeading: "Files damaged in transfer",
            paragraphs: [
              "Documents copied through faulty pen drives or interrupted WhatsApp downloads sometimes arrive with broken internal references. If the pages are still readable, the rebuild recovers a usable document without asking the sender to resend.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Approach and Common Problems",
        subBlocks: [
          {
            subHeading: "Verify the recovered page count",
            paragraphs: [
              "The success message states how many pages were recovered. Compare it with what the document should contain and flip through the repaired copy before printing or uploading — a silently missing annexure is worse than an honest failure.",
            ],
          },
          {
            subHeading: "When repair fails outright",
            paragraphs: [
              "A failure message means the file is too severely damaged for in-browser recovery, or it is encrypted. The correct next step is obtaining a fresh copy from the source — the issuing portal, the sender, or a re-scan of the physical document.",
            ],
          },
        ],
        bullets: [
          "Repaired output may be larger than the original; that is normal for a clean rebuild.",
          "Interactive elements like form fields and bookmarks may be lost in the copy.",
          "Repair does not remove passwords or decrypt protected files.",
          "Try repair before re-scanning — it takes seconds and preserves original quality.",
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Rebuilt locally, damaged file stays private",
            paragraphs: [
              "Recovery runs in your browser with pdf-lib; the damaged document — often an important certificate or agreement — is not uploaded to a repair website of unknown trustworthiness.",
            ],
          },
          {
            subHeading: "Beware 'repair' sites asking for uploads",
            paragraphs: [
              "Free online repair services require uploading the very document you are trying to save. For customer files, local repair here, or a fresh copy from the source, is the safer path.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Repair PDF", "Fix Corrupt PDF", "Damaged PDF Recovery", "PDF Not Opening", "Rebuild PDF Structure", "Portal Invalid PDF"],
    howToTitle: "How to Repair a Damaged PDF",
    howToSubtitle: "Upload the problem file and download the rebuilt copy.",
    steps: [
      { step: "Step 1", title: "Upload the damaged PDF", desc: "Select the file that will not open or upload correctly." },
      { step: "Step 2", title: "Rebuild the document", desc: "Click Rebuild & Download Repaired PDF; pages are copied into a fresh structure." },
      { step: "Step 3", title: "Check recovered pages", desc: "Compare the recovered page count in the message with the expected total." },
      { step: "Step 4", title: "Verify before use", desc: "Open the repaired copy, flip through pages, then print or upload." },
    ],
    howToProTip:
      "Pro tip: if the repaired file is too large for a portal, run it through the PDF Compressor afterwards — the clean structure usually compresses predictably.",
    specs: [
      { label: "METHOD", value: "Copy pages into fresh document, rebuild xref", badge: "Structural Fix" },
      { label: "BEST FOR", value: "Minor corruption, invalid-structure rejections", badge: "Common Cases" },
      { label: "CANNOT FIX", value: "Truncated data, unknown-password encryption", badge: "Honest Limit" },
      { label: "RECOVERY REPORT", value: "Exact recovered page count shown", badge: "Verified" },
      { label: "SIDE EFFECTS", value: "Bookmarks/form fields may not carry over", badge: "Content First" },
      { label: "PRIVACY", value: "Processed locally in browser", badge: "No Upload" },
    ],
    faqs: [
      {
        q: "PDF khul nahi raha, 'file damaged' aa raha hai. Kya ye theek hoga?",
        a: "Often, yes — if the damage is structural, such as a broken cross-reference table from an interrupted download. Upload the file and click Rebuild & Download. If the page data itself is destroyed or the file is truncated, repair will fail honestly and you should get a fresh copy from the source.",
      },
      {
        q: "The PDF opens here but the portal rejects it as invalid. Can repair help?",
        a: "Frequently. Portals validate structure strictly, and the rebuild produces a clean, standard document that validators usually accept. Verify the recovered page count before re-uploading.",
      },
      {
        q: "Will bookmarks and form fields survive repair?",
        a: "Not necessarily. Repair prioritises page content; bookmarks, interactive form fields and some metadata may not carry into the rebuilt copy. Check the result if those elements matter.",
      },
      {
        q: "Can repair remove a password or open an encrypted PDF?",
        a: "No. Encryption is not damage. A password-locked PDF needs its known password; if that is lost, re-download the document from the issuing portal or bank.",
      },
      {
        q: "Why is the repaired file bigger than the original?",
        a: "The rebuilt copy is saved in a plain, highly compatible structure without object-stream compression. A somewhat larger file is normal and usually compresses well afterwards if needed.",
      },
      {
        q: "Is my damaged document uploaded to a server?",
        a: "No. Recovery happens in your browser with pdf-lib. The file is not sent anywhere, unlike upload-based repair websites.",
      },
    ],
    relatedSlugs: ["pdf-compressor", "pdf-viewer", "merge-pdf", "pdf-password-remover"],
  },

  "pdf-sign-tool": {
    badgeLabel: "PDF • SIGN DOCUMENT",
    h1: "Sign PDF Online — Draw Your Signature on PDF Free",
    subtitle:
      "Draw a handwritten signature with mouse, finger touch or pen and place it on any page of a PDF — for applications, declarations and office copies that need a visible sign.",
    trustPills: ["Draw Signature Pad", "Runs in Your Browser", "Place on Any Page"],
    workspaceTabs: ["Signature Drawing Pad", "Target Page Choice", "X/Y Position Control", "Signed PDF Download"],
    aboutTitle: "About PDF Sign Tool",
    aboutSubtitle: "A visible handwritten-style signature, placed exactly where it belongs.",
    aboutIntroHeading: "A Signature Image — Not a Digital Signature Certificate",
    aboutIntroBody:
      "Many everyday documents — job applications, college declarations, office undertakings, rent receipts — simply need a visible signature on the page before printing or uploading. This tool gives you a drawing pad to sign with mouse, touch or stylus pen, then stamps that signature image onto the page and position you choose. Be clear with customers about what this is: a picture of a signature, like signing a printout and scanning it. It is not a DSC (Digital Signature Certificate) or cryptographic e-sign, and it does not carry legal digital-signature validity where a DSC is specifically required, such as certain MCA, GST or tender filings.",
    advantagesHeading: "Features of the Sign Tool",
    advantages: [
      "Freehand drawing pad with a Clear Pad button to redo a shaky attempt instantly.",
      "Target Page field places the signature on any specific page, not just the first.",
      "X and Y position percentages control exactly where on the page the signature lands.",
      "Signature is embedded as a transparent PNG, so it sits naturally over the page without a white box.",
      "Page preview beside the controls helps you judge placement before applying.",
      "Drawing works with mouse, finger touch and pen; a blank pad is blocked with a reminder instead of producing an unsigned copy. One signature is placed per run.",
    ],
    tableHeading: "Signature Placement Guide",
    tableHeaders: ["Document Type", "Typical Page", "Suggested Position"],
    tableRows: [
      { col1: "Application / declaration", col2: "Last page", col3: "X 65%, Y 12% (bottom-right)" },
      { col1: "Agreement signing block", col2: "Signature page", col3: "Match the printed line: adjust X/Y" },
      { col1: "Receipt / acknowledgement", col2: "Page 1", col3: "X 65%, Y 10% above the name line" },
    ],
    tipText:
      "Sign slowly in one or two strokes and check the pad before applying. Y position counts from the bottom of the page, so a small Y value places the signature near the footer where signature lines usually are.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Applications and declarations",
            paragraphs: [
              "Job applications, scholarship declarations and college forms often need a signed copy uploaded as PDF. Signing here avoids the print-sign-scan cycle, saving the customer time and the shop a scanning job.",
            ],
          },
          {
            subHeading: "Office copies and receipts",
            paragraphs: [
              "Acknowledgement copies, delivery receipts and internal approvals can be signed and forwarded immediately, with the signature placed precisely over the designated line.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Getting placement right",
            paragraphs: [
              "X and Y are percentages of the available page area; Y starts from the bottom. The defaults (X 65%, Y 12%) suit a bottom-right signature block. The preview shows the target page but not the signature overlay, so download and inspect once, then adjust and re-apply if it sits off the line.",
            ],
          },
          {
            subHeading: "Signing multiple pages",
            paragraphs: [
              "One signature is placed per run. For documents needing initials on every page, re-upload the signed output and repeat for the next page — or sign the key page here and add page numbers so the set stays coherent.",
            ],
          },
        ],
        bullets: [
          "Mouse, finger touch and stylus pen all draw on the pad; applying with a blank pad shows an error.",
          "Signature width is fixed at a standard size; only position and page are adjustable.",
          "This is a signature image, not a DSC or Aadhaar e-sign.",
          "Password-locked PDFs must be unlocked with the known password first.",
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Signature never leaves the computer",
            paragraphs: [
              "The drawn signature and the document are combined in your browser; neither is uploaded. A signature image is sensitive — do not leave signed copies in the Downloads folder of a shared counter PC.",
            ],
          },
          {
            subHeading: "Use only your own signature, with consent",
            paragraphs: [
              "Sign only documents you are authorised to sign, or draw the customer's signature in their presence at their request. Placing someone else's signature without consent can amount to forgery, however convenient the tool makes it.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Sign PDF Online", "Draw Signature PDF", "Add Signature to PDF", "E-Sign Document Image", "Signature Pad PDF", "Application Sign"],
    howToTitle: "How to Sign a PDF",
    howToSubtitle: "Draw, position, apply, download.",
    steps: [
      { step: "Step 1", title: "Upload the PDF", desc: "Select the document; page previews load beside the controls." },
      { step: "Step 2", title: "Draw your signature", desc: "Sign in the pad with mouse, finger or pen; use Clear Pad to redo if needed." },
      { step: "Step 3", title: "Set page and position", desc: "Choose the target page and X/Y percentages for the signature block." },
      { step: "Step 4", title: "Apply and verify", desc: "Click Apply & Download PDF and open the copy to confirm placement." },
    ],
    howToProTip:
      "Pro tip: for a signature line near the bottom-right, start with X 65% and Y 12%, check the download, then nudge Y by 2–3% at a time until it sits on the line.",
    specs: [
      { label: "SIGNATURE TYPE", value: "Hand-drawn image (transparent PNG)", badge: "Visible Sign" },
      { label: "DSC / CRYPTO SIGN", value: "Not supported — not a digital certificate", badge: "Honest Limit" },
      { label: "DRAWING INPUT", value: "Mouse, touch and pen; blank pad blocked", badge: "All Inputs" },
      { label: "PLACEMENT", value: "Any page, X/Y percentage position", badge: "Precise" },
      { label: "PER RUN", value: "One signature on one page", badge: "Repeat if Needed" },
      { label: "PRIVACY", value: "Processed locally in browser", badge: "No Upload" },
    ],
    faqs: [
      {
        q: "PDF par signature kaise karun bina print kiye?",
        a: "Upload the PDF, draw your signature in the pad with mouse, finger or pen, choose the page and X/Y position, and click Apply & Download PDF. The signature image is placed on that page — no printing or scanning needed.",
      },
      {
        q: "Is this a valid digital signature (DSC) for MCA or tender filing?",
        a: "No. This places a picture of a handwritten signature, similar to signing a printout. Where a DSC token or Aadhaar e-sign is legally required, you must use that certified process instead.",
      },
      {
        q: "Can I sign on my phone with my finger?",
        a: "Yes — the pad supports finger touch and stylus pen as well as mouse. Sign slowly for a controlled signature; a blank pad is blocked so you cannot accidentally download an unsigned copy.",
      },
      {
        q: "How do I place the signature exactly on the signature line?",
        a: "Adjust the X and Y percentages — Y counts from the bottom of the page. Start near X 65%, Y 12% for a bottom-right block, download, inspect, and nudge the values until it sits on the line.",
      },
      {
        q: "Can I sign every page of a long agreement?",
        a: "One signature is placed per run. Re-upload the signed output and repeat for each additional page, or sign the main signature page and add page numbers to keep the set coherent.",
      },
      {
        q: "Is my signature uploaded anywhere?",
        a: "No. The signature is drawn and embedded locally in your browser. Delete signed copies from shared counter computers after handing them to the customer.",
      },
    ],
    relatedSlugs: ["signature-maker", "pdf-editor", "pdf-form-filler", "pdf-watermark-pagenum"],
  },

  "pdf-print-layout": {
    badgeLabel: "PDF • PRINT LAYOUT",
    h1: "PDF Print Layout — 2 Pages or 4 Pages on One A4 Sheet",
    subtitle:
      "Fit 2 or 4 PDF pages onto a single A4 sheet to save paper and printing cost — ideal for notes, question papers and draft printouts.",
    trustPills: ["2-Up and 4-Up A4", "Runs in Your Browser", "Vector Quality Kept"],
    workspaceTabs: ["2 Pages per Sheet", "4 Pages per Sheet", "Auto Fit to Cell", "Print-Ready PDF"],
    aboutTitle: "About PDF Print Layout Tool",
    aboutSubtitle: "Half or quarter the paper, same readable document.",
    aboutIntroHeading: "N-Up Printing Without Printer-Driver Fiddling",
    aboutIntroBody:
      "Students printing 60 pages of notes and offices printing draft circulars pay per sheet, so fitting multiple pages on one A4 is real money saved. Printer drivers hide this option in confusing menus that differ on every counter PC. This tool instead produces a new PDF where each A4 sheet already contains 2 pages stacked vertically, or 4 pages in a 2×2 grid, scaled to fit with even padding. Print that PDF normally at 100% on any printer and the layout is guaranteed — no driver settings to remember.",
    advantagesHeading: "Features of the Print Layout Tool",
    advantages: [
      "2-Up mode stacks two pages on one portrait A4 sheet — the sweet spot for readable notes.",
      "4-Up mode places four pages in a 2×2 grid for maximum paper saving on drafts.",
      "Pages are embedded as vectors, not images, so text stays crisp at the reduced size.",
      "Automatic scaling fits each page into its cell with balanced padding, preserving aspect ratio.",
      "Works for any page count; the last sheet simply carries fewer pages if needed.",
      "Honest limits: A4 portrait only, no cut marks, borders or duplex/booklet ordering options.",
    ],
    tableHeading: "Choosing 2-Up vs 4-Up",
    tableHeaders: ["Layout", "Sheets for 40 Pages", "Best For"],
    tableRows: [
      { col1: "Normal (1 page/sheet)", col2: "40 sheets", col3: "Official submissions, large text" },
      { col1: "2-Up", col2: "20 sheets", col3: "Notes, question papers, readable drafts" },
      { col1: "4-Up", col2: "10 sheets", col3: "Reference drafts, small-text tolerance" },
      { col1: "4-Up + double-sided print", col2: "5 sheets", col3: "Maximum saving for personal study copies" },
    ],
    tipText:
      "Test one sheet before a bulk run: 4-Up shrinks text to roughly half size, which is fine for young eyes and drafts but tiring for detailed tables or elderly readers — 2-Up is the safer default.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Student notes and question papers",
            paragraphs: [
              "Coaching notes, previous-year papers and e-book chapters are the classic case: students want the content cheaply, not presentation quality. 2-Up or 4-Up layout cuts their printing bill in half or better, a genuine selling point for the shop.",
            ],
          },
          {
            subHeading: "Office drafts and reference copies",
            paragraphs: [
              "Draft circulars, price lists and internal reference sets do not need full-size sheets. A 4-Up print keeps the information on the desk while using a quarter of the paper.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Readability versus saving",
            paragraphs: [
              "Original font size decides the limit. A document already in small print becomes unreadable at 4-Up, while large-print notes stay comfortable. When in doubt, print one test sheet of each and let the customer choose with eyes open.",
            ],
          },
          {
            subHeading: "Printing the layout PDF correctly",
            paragraphs: [
              "Print the generated PDF at Actual Size (100%) with no additional 'fit' or N-up setting in the printer dialog — the layout is already baked in. Applying driver N-up on top would shrink pages twice.",
            ],
          },
        ],
        bullets: [
          "Output sheets are A4 portrait; landscape source pages scale into the cells.",
          "No cut marks or borders are drawn between the mini-pages.",
          "This is not booklet imposition — pages stay in normal reading order per sheet.",
          "Password-locked PDFs must be unlocked with the known password first.",
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Layout built locally",
            paragraphs: [
              "Pages are rearranged in your browser with pdf-lib; the document is not uploaded. Notes, papers and office drafts stay on the counter computer throughout.",
            ],
          },
          {
            subHeading: "Original remains for official use",
            paragraphs: [
              "Keep the customer's original full-size PDF unchanged for any official submission, and treat the N-up version as the economical reading/printing copy it is meant to be.",
            ],
          },
        ],
      },
    ],
    focusTags: ["2 Pages Per Sheet PDF", "4-Up Print Layout", "Save Paper Printing", "N-Up PDF", "Notes Print Layout", "A4 Print Saver"],
    howToTitle: "How to Make a 2-Up or 4-Up Print Layout",
    howToSubtitle: "Upload, choose pages per sheet, download and print at 100%.",
    steps: [
      { step: "Step 1", title: "Upload the PDF", desc: "Select the notes or document; its page count is shown." },
      { step: "Step 2", title: "Choose the layout", desc: "Pick 2 pages per A4 sheet for readability or 4 for maximum saving." },
      { step: "Step 3", title: "Generate the layout", desc: "Click Generate Print Layout PDF to build the combined sheets." },
      { step: "Step 4", title: "Print at 100%", desc: "Print the downloaded PDF at Actual Size with no extra driver scaling." },
    ],
    howToProTip:
      "Pro tip: combine 4-Up layout with double-sided printing for personal study copies — a 40-page chapter becomes just 5 physical sheets.",
    specs: [
      { label: "LAYOUTS", value: "2-Up stacked, 4-Up 2×2 grid", badge: "A4 Portrait" },
      { label: "QUALITY", value: "Vector pages embedded, text stays crisp", badge: "Lossless" },
      { label: "SCALING", value: "Auto-fit per cell with padding", badge: "Balanced" },
      { label: "CUT MARKS / BORDERS", value: "Not drawn", badge: "Honest Limit" },
      { label: "BOOKLET MODE", value: "Not supported; normal page order", badge: "Simple N-Up" },
      { label: "PRIVACY", value: "Processed locally in browser", badge: "No Upload" },
    ],
    faqs: [
      {
        q: "Ek A4 page par 2 ya 4 PDF pages kaise print karun?",
        a: "Upload the PDF, choose 2 pages per sheet or 4 pages per sheet, and click Generate Print Layout PDF. Print the downloaded file at 100% (Actual Size) — the layout is already built into the sheets, so no printer-driver settings are needed.",
      },
      {
        q: "Will the text still be readable at 4-Up?",
        a: "Pages shrink to about half their linear size, so normal 12pt text becomes roughly 6pt. That suits drafts and young readers; for detailed tables or comfortable reading, 2-Up is the better choice. Print one test sheet first.",
      },
      {
        q: "Does the layout reduce print quality?",
        a: "No. Pages are embedded as vectors and scaled, not converted to images, so text and lines remain as sharp as the printer can render at that size.",
      },
      {
        q: "Can I make a booklet (fold-and-staple) layout?",
        a: "No. Pages are placed in normal reading order on each sheet, not in booklet imposition order. This tool is for paper saving, not booklet production.",
      },
      {
        q: "What if the page count is not divisible by 2 or 4?",
        a: "The last sheet simply contains the remaining pages with empty space in the unused cells. Nothing is dropped or duplicated.",
      },
      {
        q: "Is my document uploaded to create the layout?",
        a: "No. The layout PDF is assembled locally in your browser with pdf-lib; the file never leaves your computer.",
      },
    ],
    relatedSlugs: ["pdf-grayscale-converter", "pdf-crop-tool", "merge-pdf", "document-scanner-pdf"],
  },

  "pdf-grayscale-converter": {
    badgeLabel: "PDF • BLACK & WHITE",
    h1: "Convert PDF to Grayscale Online — Black and White PDF",
    subtitle:
      "Turn a colour PDF into a clean black-and-white copy for cheaper printing and photocopy-style submissions, processed entirely in your browser.",
    trustPills: ["Runs in Your Browser", "Saves Colour Ink", "All Pages Converted"],
    workspaceTabs: ["True Grayscale Conversion", "Print-Cost Saver", "Uniform B/W Output", "Instant Download"],
    aboutTitle: "About PDF Grayscale Converter",
    aboutSubtitle: "Colour document, black-and-white budget.",
    aboutIntroHeading: "Why Convert to Grayscale Before Printing",
    aboutIntroBody:
      "Colour printing costs several times more per page than black-and-white, yet customers bring colour PDFs — e-books, notes with coloured headings, scanned forms — that read perfectly well in grayscale. If the counter printer is set to colour by default, one forgotten setting wastes expensive ink on a 50-page job. This converter renders each page, converts every pixel to its grayscale luminance value, and rebuilds a black-and-white PDF. Print that file on any setting and no colour ink is used, guaranteed by the file itself.",
    advantagesHeading: "Features and Honest Trade-Offs",
    advantages: [
      "Every page converted with a proper luminance formula (0.299R + 0.587G + 0.114B), so tones look natural, not washed out.",
      "Pages render at 1.5× scale and rebuild as quality JPEG images, keeping text readable for print.",
      "One click converts the whole document — no per-page settings to manage.",
      "Trade-off: pages become images, so text is no longer selectable or searchable in the grayscale copy.",
      "Light colours (pale yellow highlights, light blue text) can become very faint in grayscale — check such pages after conversion.",
      "File size may not shrink much, since pages are stored as images; the saving is in print cost, not kilobytes.",
    ],
    tableHeading: "When Grayscale Helps or Hurts",
    tableHeaders: ["Document Type", "Grayscale?", "Reason"],
    tableRows: [
      { col1: "Notes / e-book chapters", col2: "Yes", col3: "Reads fine in B/W, big ink saving" },
      { col1: "Forms for photocopy-style submission", col2: "Yes", col3: "Matches the expected B/W copy" },
      { col1: "ID cards / photos for PVC print", col2: "No", col3: "Colour is the whole point" },
      { col1: "Charts where colour carries meaning", col2: "Careful", col3: "Similar colours merge into one grey" },
    ],
    tipText:
      "After converting, open the copy and check any page with light-coloured text or highlights. If something became too faint, print that single page from the original in colour and the rest in grayscale.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Cheap bulk printing of notes",
            paragraphs: [
              "Students printing chapters and coaching material care about cost per page. A grayscale copy printed double-sided — optionally combined with a 2-Up layout — brings a long document within a student's budget while staying perfectly readable.",
            ],
          },
          {
            subHeading: "Uniform B/W document sets",
            paragraphs: [
              "Application bundles mixing colour scans and B/W pages look inconsistent. Converting the set to uniform grayscale gives the photocopy-style uniformity offices expect, and prevents accidental colour charges at the printer.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Approach and Common Problems",
        subBlocks: [
          {
            subHeading: "Faint highlights and light text",
            paragraphs: [
              "Pale yellow highlighting and light blue pen marks convert to very light grey and can nearly disappear. There is no contrast or threshold control in this tool, so inspect highlighted pages and keep those in colour if the marks matter.",
            ],
          },
          {
            subHeading: "Long documents take a little time",
            paragraphs: [
              "Each page is rendered and converted individually, so a 100-page PDF needs patience and browser memory. For very long files, split into parts, convert each, and merge back if a single file is required.",
            ],
          },
        ],
        bullets: [
          "Text in the grayscale copy is an image — not selectable or searchable.",
          "Links and bookmarks do not carry into the rebuilt copy.",
          "No brightness/contrast adjustment is available in this workspace.",
          "Password-locked PDFs must be unlocked with the known password first.",
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Converted locally, page by page",
            paragraphs: [
              "Rendering and grayscale conversion happen in your browser with PDF.js and canvas processing. The document is not uploaded, which matters for personal notes, statements and office files alike.",
            ],
          },
          {
            subHeading: "Keep the colour original safe",
            paragraphs: [
              "The grayscale copy is a print-economy version; the customer's colour original remains the master. Return or retain it as the customer directs rather than replacing it with the B/W copy.",
            ],
          },
        ],
      },
    ],
    focusTags: ["PDF to Grayscale", "Black and White PDF", "Convert PDF B/W", "Save Colour Ink", "Grayscale Print PDF", "Cheap PDF Printing"],
    howToTitle: "How to Convert a PDF to Grayscale",
    howToSubtitle: "Upload, convert all pages, download the B/W copy.",
    steps: [
      { step: "Step 1", title: "Upload the colour PDF", desc: "Select the document; its page count is shown after loading." },
      { step: "Step 2", title: "Convert to black & white", desc: "Click Convert to Black & White PDF and let each page process." },
      { step: "Step 3", title: "Download the copy", desc: "Save the grayscale PDF once the success message appears." },
      { step: "Step 4", title: "Spot-check faint pages", desc: "Open the copy and verify highlighted or light-coloured pages stayed readable." },
    ],
    howToProTip:
      "Pro tip: grayscale plus 2-Up layout plus double-sided printing is the cheapest readable combination for student notes — quote it as a budget print option.",
    specs: [
      { label: "METHOD", value: "Per-pixel luminance grayscale, page rebuild", badge: "True B/W" },
      { label: "RENDER SCALE", value: "1.5× pages as quality JPEG images", badge: "Print Readable" },
      { label: "TEXT AFTER CONVERSION", value: "Image only — not selectable", badge: "Trade-Off" },
      { label: "CONTRAST CONTROL", value: "Not available in this workspace", badge: "Honest Limit" },
      { label: "MAIN SAVING", value: "Colour ink / print cost, not file size", badge: "Cost Saver" },
      { label: "PRIVACY", value: "Processed locally in browser", badge: "No Upload" },
    ],
    faqs: [
      {
        q: "Colour PDF ko black and white kaise karun printing ke liye?",
        a: "Upload the PDF and click Convert to Black & White PDF. Every page is converted to grayscale and rebuilt into a downloadable copy that prints without using colour ink on any printer setting.",
      },
      {
        q: "Why is text not selectable in the grayscale copy?",
        a: "Pages are rendered and rebuilt as images during conversion, so the copy has no text layer. It prints and reads the same, but copy-paste and search do not work — keep the original for those needs.",
      },
      {
        q: "My yellow highlights almost disappeared. Why?",
        a: "Pale colours convert to very light grey. This tool has no contrast control, so check highlighted pages after conversion and print those specific pages from the colour original if the marks matter.",
      },
      {
        q: "Will the grayscale file be smaller?",
        a: "Not necessarily — pages are stored as images, which can offset the saving from dropping colour. The real saving is print cost: no colour ink is used when printing the grayscale copy.",
      },
      {
        q: "Can I convert only some pages to grayscale?",
        a: "The whole document converts in one run. Extract the pages you want in B/W first, convert that smaller PDF, and merge with the colour pages if a mixed set is needed.",
      },
      {
        q: "Is the document uploaded for conversion?",
        a: "No. Pages are rendered and converted inside your browser. The file never leaves your computer.",
      },
    ],
    relatedSlugs: ["pdf-print-layout", "image-grayscale-converter", "pdf-compressor", "document-scanner-pdf"],
  },

  "pdf-compare-tool": {
    badgeLabel: "PDF • COMPARE",
    h1: "Compare Two PDFs Online — Side-by-Side Text Comparison",
    subtitle:
      "Load the original and the modified PDF and read their extracted text side by side with page counts, to spot what changed between two versions.",
    trustPills: ["Side-by-Side Text", "Runs in Your Browser", "Page Counts Shown"],
    workspaceTabs: ["Original PDF (A)", "Modified PDF (B)", "Page-Wise Text", "Manual Difference Check"],
    aboutTitle: "About PDF Compare Tool",
    aboutSubtitle: "Two versions, one screen, no guessing what changed.",
    aboutIntroHeading: "Side-by-Side Text — With Honest Expectations",
    aboutIntroBody:
      "A customer returns with a 'corrected' agreement, a revised price list, or a second version of a notice, and asks what actually changed. This tool extracts the text layer of both PDFs with PDF.js, marks each page, and shows the two texts in side-by-side boxes with their page counts, plus a summary line stating whether the extracted text is identical or differs, with word and page counts for each side. Be clear about the method: it does not highlight changed words or compare images and layout. It is a reading aid for typed documents — the comparison itself is done by your eyes, which for short documents is fast and reliable.",
    advantagesHeading: "Features and Honest Limits",
    advantages: [
      "Separate upload slots for Original (A) and Modified (B), each showing its page count.",
      "Text extracted page by page with [Page N] markers, so differences can be located by page.",
      "Side-by-side read-only panes keep both versions visible while scrolling.",
      "Works best on typed PDFs — agreements, notices, price lists, circulars.",
      "Summary line reports identical vs differs with word/page counts; honest limit: no diff highlighting of changed words.",
      "Scanned PDFs have no text layer, so image-only changes (a new stamp, a replaced photo) will not show.",
    ],
    tableHeading: "What This Comparison Can and Cannot Catch",
    tableHeaders: ["Change Type", "Visible Here?", "Note"],
    tableRows: [
      { col1: "Edited sentence or amount in typed PDF", col2: "Yes, by reading across", col3: "Compare the same [Page N] sections" },
      { col1: "Pages added or removed", col2: "Yes", col3: "Page counts differ at the top" },
      { col1: "New stamp, signature or photo", col2: "No", col3: "Images are not compared" },
      { col1: "Scanned document revisions", col2: "No", col3: "No text layer to extract" },
    ],
    tipText:
      "Start with the page counts: if they differ, pages were added or removed. Then compare page by page using the [Page N] markers, and use your browser's Find (Ctrl+F) on a key amount or name in each pane to jump straight to it.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Checking a revised agreement or quotation",
            paragraphs: [
              "When a party sends a 'final' version of an agreement or quotation, comparing its text against the earlier draft side by side helps catch changed amounts, dates or clauses before the customer signs or pays.",
            ],
          },
          {
            subHeading: "Verifying corrected notices and lists",
            paragraphs: [
              "Offices reissue circulars, merit lists and price lists with small corrections. Loading both versions shows whether the correction actually landed and whether anything else quietly changed.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Approach and Common Problems",
        subBlocks: [
          {
            subHeading: "Empty panes mean scanned PDFs",
            paragraphs: [
              "If one or both panes stay empty, that PDF is a scan without a text layer. The tool cannot compare page images. In that case, open both in the PDF Viewer and visually compare the relevant pages instead.",
            ],
          },
          {
            subHeading: "Layout changes are invisible here",
            paragraphs: [
              "Font, spacing, table borders and image swaps do not appear in extracted text. If presentation matters — a redesigned letterhead, a moved signature block — verify visually in a viewer as well.",
            ],
          },
        ],
        bullets: [
          "Compare the same [Page N] section in both panes, not the whole text at once.",
          "Use Ctrl+F for amounts, dates and names to jump to critical lines.",
          "Hindi text extraction depends on font encoding; jumbled text limits comparison.",
          "Password-locked PDFs must be unlocked with the known password first.",
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Both documents stay on your computer",
            paragraphs: [
              "Text extraction for both files runs in your browser with PDF.js. Agreements and quotations under negotiation are not uploaded to a comparison website — an important precaution for commercially sensitive versions.",
            ],
          },
          {
            subHeading: "Comparison is not legal verification",
            paragraphs: [
              "Reading differences here helps you ask the right questions, but it does not certify that two documents are identical or that a version is authentic. For high-value agreements, a careful full read by the parties remains essential.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Compare PDFs", "PDF Difference Check", "Two PDF Versions", "Side by Side PDF Text", "Agreement Compare", "Document Version Check"],
    howToTitle: "How to Compare Two PDFs",
    howToSubtitle: "Load both versions and read their text side by side.",
    steps: [
      { step: "Step 1", title: "Upload Original PDF (A)", desc: "Select the first version; its page count and text appear." },
      { step: "Step 2", title: "Upload Modified PDF (B)", desc: "Select the second version in the right-hand slot." },
      { step: "Step 3", title: "Compare page counts", desc: "Different counts mean pages were added or removed." },
      { step: "Step 4", title: "Read across page by page", desc: "Match [Page N] sections in both panes and note the differences." },
    ],
    howToProTip:
      "Pro tip: search each pane with Ctrl+F for the total amount and the date — in most revised quotations and agreements, those are the lines that matter most.",
    specs: [
      { label: "METHOD", value: "PDF.js text extraction, side-by-side panes", badge: "Reading Aid" },
      { label: "AUTO HIGHLIGHTING", value: "Not available — manual comparison", badge: "Honest Limit" },
      { label: "PAGE MARKERS", value: "[Page N] in both texts, counts shown", badge: "Locatable" },
      { label: "IMAGES / LAYOUT", value: "Not compared", badge: "Text Only" },
      { label: "SCANNED PDFs", value: "No text to compare", badge: "Typed PDFs Only" },
      { label: "PRIVACY", value: "Processed locally in browser", badge: "No Upload" },
    ],
    faqs: [
      {
        q: "Do PDF files me kya change hua, kaise pata karun?",
        a: "Upload the original in slot A and the modified version in slot B. A summary line first tells you whether the extracted text is identical or differs, with word and page counts; the texts then appear side by side with page markers so you can spot changed lines, amounts or dates.",
      },
      {
        q: "Does it automatically highlight the differences?",
        a: "No highlighting — but a summary line does state whether the extracted text is identical or differs, with word/page counts. The tool then presents both texts side by side and locating the exact changes is done by reading. For short typed documents this is quick; use Ctrl+F to jump to key amounts or names.",
      },
      {
        q: "Why is one pane empty?",
        a: "That PDF is probably a scan with no text layer, so nothing could be extracted. Compare such documents visually in the PDF Viewer instead.",
      },
      {
        q: "Can it detect a changed stamp, photo or signature?",
        a: "No. Only the text layer is compared. Image, stamp, signature and layout changes are invisible here and must be checked visually.",
      },
      {
        q: "How do I quickly check if pages were added or removed?",
        a: "Compare the page counts shown under each upload slot. Different counts immediately tell you the versions differ in length before you read a single line.",
      },
      {
        q: "Are both documents uploaded to a server?",
        a: "No. Text extraction for both files happens in your browser. Neither version leaves your computer.",
      },
    ],
    relatedSlugs: ["pdf-to-text", "pdf-viewer", "text-compare-diff", "pdf-metadata-viewer"],
  },

  "pdf-viewer": {
    badgeLabel: "PDF • VIEWER",
    h1: "Online PDF Viewer — Open and Read PDF in Browser Free",
    subtitle:
      "Open a PDF instantly to check its pages before printing or uploading, with page navigation and zoom — no software installation and no file upload.",
    trustPills: ["Opens Instantly", "Runs in Your Browser", "Zoom 60%–250%"],
    workspaceTabs: ["Prev/Next Navigation", "Zoom In/Out", "Page Count Display", "No Installation Needed"],
    aboutTitle: "About Online PDF Viewer",
    aboutSubtitle: "A quick look inside the file before you print, upload or forward it.",
    aboutIntroHeading: "Check Before You Print or Submit",
    aboutIntroBody:
      "Half of counter mistakes come from not looking inside the file: the wrong version, a missing page, a sideways scan, a blank sheet in the middle. This viewer renders the PDF page by page in your browser with PDF.js, showing the current page, total page count, and zoom controls from 60% to 250%. It is deliberately simple — a fast visual check on any computer, including one without a PDF reader installed — rather than a full-featured reader with search and annotations.",
    advantagesHeading: "Features of the Viewer",
    advantages: [
      "Instant opening: select the file and page 1 renders immediately, with total page count shown.",
      "Prev/Next navigation with a clear 'Page X of N' indicator.",
      "Zoom in and out in 25% steps between 60% and 250% for reading small print.",
      "Pages render as crisp images via PDF.js, so layout looks exactly as printed.",
      "Honest limits: no text search, no thumbnails sidebar, no print or download button in this workspace.",
      "Password-locked PDFs cannot open here — there is no password prompt.",
    ],
    tableHeading: "Viewer Capabilities at a Glance",
    tableHeaders: ["Need", "Supported?", "Note"],
    tableRows: [
      { col1: "Read pages and zoom", col2: "Yes", col3: "60%–250% in 25% steps" },
      { col1: "Check total page count", col2: "Yes", col3: "Shown in the navigation bar" },
      { col1: "Search text inside PDF", col2: "No", col3: "Use PDF to Text, then Ctrl+F" },
      { col1: "Open password-locked PDF", col2: "No", col3: "Unlock with known password first" },
    ],
    tipText:
      "Before printing a customer's bundle, flip through every page here once. Thirty seconds of checking catches blank pages, duplicates and sideways scans that otherwise become free reprints.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Pre-print and pre-upload verification",
            paragraphs: [
              "Confirming page count, order and readability before printing a bundle or uploading to a portal prevents the most common counter errors. The viewer gives that check on any PC, even one where Acrobat is not installed or is broken.",
            ],
          },
          {
            subHeading: "Reading a document on a shared computer",
            paragraphs: [
              "Customers sometimes need to read an admit card, notice or agreement carefully before deciding. Zooming to 150–250% makes small print comfortable without printing a single sheet.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Approach and Common Problems",
        subBlocks: [
          {
            subHeading: "File will not open",
            paragraphs: [
              "The usual causes are a password lock (this viewer has no password prompt) or genuine file damage. Unlock password files with the known password in the PDF Password Remover first; for damaged files, try the PDF Repair Tool.",
            ],
          },
          {
            subHeading: "Text cannot be selected or searched",
            paragraphs: [
              "Pages are rendered as images for faithful display, so mouse selection and Ctrl+F do not work on the page. Extract the text with the PDF to Text tool when you need to search or copy content.",
            ],
          },
        ],
        bullets: [
          "One page renders at a time, keeping even long PDFs light on memory.",
          "Zoom re-renders the page sharply rather than stretching a blurry image.",
          "There is no print button here — print the original file from your reader.",
          "Close the tab after viewing a customer's personal document on a shared PC.",
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Viewed locally, never uploaded",
            paragraphs: [
              "PDF.js renders pages inside your browser; the document is not sent to a viewing service. That makes this the safe way to peek inside a customer's agreement, statement or certificate at the counter.",
            ],
          },
          {
            subHeading: "Screen privacy still matters",
            paragraphs: [
              "Local processing protects the file in transit, but the rendered page is visible on screen. Angle the monitor away from the queue for sensitive documents and close the tab when done.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Online PDF Viewer", "Open PDF in Browser", "Read PDF Free", "PDF Page Check", "Zoom PDF Pages", "No Install PDF Reader"],
    howToTitle: "How to View a PDF Online",
    howToSubtitle: "Upload, navigate pages, zoom as needed.",
    steps: [
      { step: "Step 1", title: "Upload the PDF", desc: "Select the file; page 1 renders with the total page count." },
      { step: "Step 2", title: "Navigate pages", desc: "Use Prev and Next to move through the document." },
      { step: "Step 3", title: "Zoom for small print", desc: "Use the + and − controls between 60% and 250%." },
      { step: "Step 4", title: "Decide and close", desc: "Print, upload or fix the file as needed, then close the tab." },
    ],
    howToProTip:
      "Pro tip: check the last page first in long bundles — missing annexures and cut-off signature pages hide at the end, not the beginning.",
    specs: [
      { label: "RENDERING", value: "PDF.js page images, one at a time", badge: "Faithful Layout" },
      { label: "ZOOM", value: "60% to 250% in 25% steps", badge: "Readable" },
      { label: "NAVIGATION", value: "Prev/Next with Page X of N", badge: "Simple" },
      { label: "TEXT SEARCH", value: "Not available in this viewer", badge: "Honest Limit" },
      { label: "PASSWORD PDFs", value: "Cannot open; no password prompt", badge: "Unlock First" },
      { label: "PRIVACY", value: "Processed locally in browser", badge: "No Upload" },
    ],
    faqs: [
      {
        q: "Bina software install kiye PDF kaise kholun?",
        a: "Upload the PDF here and page 1 opens instantly in your browser, with Prev/Next navigation and zoom up to 250%. Nothing is installed and the file is not uploaded to any server.",
      },
      {
        q: "Can I search for a word inside the PDF?",
        a: "Not in this viewer — pages render as images. Use the PDF to Text tool to extract the text, then search it with Ctrl+F.",
      },
      {
        q: "Why will my e-Aadhaar or bank statement not open here?",
        a: "Those files need an open password, and this viewer has no password prompt. Unlock them with the known password in the PDF Password Remover tool, then view the unlocked copy here.",
      },
      {
        q: "Can I print directly from the viewer?",
        a: "There is no print button in this workspace. Use the viewer to verify pages, then print the original file from your usual PDF reader at 100% scale.",
      },
      {
        q: "Is there a page limit for viewing?",
        a: "Pages render one at a time on demand, so even long documents stay light. Navigation is Prev/Next only, which suits checking rather than jumping around a huge book.",
      },
      {
        q: "Is my document uploaded to view it?",
        a: "No. PDF.js renders the pages locally in your browser. The file never leaves your computer.",
      },
    ],
    relatedSlugs: ["pdf-to-text", "pdf-repair-tool", "pdf-metadata-viewer", "pdf-page-extractor"],
  },

  "pdf-editor": {
    badgeLabel: "PDF • TEXT STAMP EDITOR",
    h1: "Online PDF Editor — Add Text and Stamps to PDF",
    subtitle:
      "Add a text stamp like VERIFIED, PAID or your shop name onto any PDF page with colour and size control — for marking copies quickly at the counter.",
    trustPills: ["Add Text Stamps", "Runs in Your Browser", "Colour & Size Control"],
    workspaceTabs: ["Custom Stamp Text", "Colour Picker", "Font Size 8–72", "Any Page, X/Y Position"],
    aboutTitle: "About Online PDF Editor",
    aboutSubtitle: "Honest scope: add text stamps on top — not rewrite the document.",
    aboutIntroHeading: "What This Editor Does (and Does Not Do)",
    aboutIntroBody:
      "Counter work constantly needs a word added on top of a PDF: VERIFIED on a checked copy, PAID on a receipt, RECEIVED with a date on an application, or the shop name on a printout. This editor draws one such text stamp onto the page you choose, in the colour and size you set. It does not edit the document's existing text, move paragraphs, or change figures inside the PDF — that requires the original source file, and tools claiming otherwise usually just cover old text with white boxes. Knowing the boundary keeps expectations right and documents honest.",
    advantagesHeading: "Features of the Text Stamp Editor",
    advantages: [
      "Custom stamp text — VERIFIED, PAID, RECEIVED, a date, or your shop name.",
      "Colour picker for the classic red stamp look or any shade you prefer.",
      "Font size adjustable from 8 to 72 points, from a small note to a bold page stamp.",
      "Target Page plus X/Y percentage position place the stamp exactly where needed.",
      "Bold Helvetica text renders crisply and stays as real text in the output PDF.",
      "Honest limits: one stamp per run, no editing of existing text, no images or shapes, English text only.",
    ],
    tableHeading: "Stamp Ideas and Settings",
    tableHeaders: ["Stamp Text", "Suggested Size/Colour", "Use Case"],
    tableRows: [
      { col1: "VERIFIED", col2: "18–24pt, red", col3: "Checked document copies" },
      { col1: "PAID", col2: "24–36pt, green or red", col3: "Receipts and bills" },
      { col1: "RECEIVED — 18 Dec 2026", col2: "12–14pt, dark blue", col3: "Application acknowledgements" },
      { col1: "Shop name + mobile", col2: "10–12pt, grey/black", col3: "Branding on printouts" },
    ],
    tipText:
      "Y position counts from the bottom of the page: a high Y (like 85%) stamps near the top, a low Y near the footer. Download once and inspect placement before printing a full set.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Marking checked and paid copies",
            paragraphs: [
              "After verifying a document set or receiving payment, stamping VERIFIED or PAID directly on the PDF copy creates a clear record that travels with the file, instead of relying on memory or a separate register entry.",
            ],
          },
          {
            subHeading: "Acknowledgements with date",
            paragraphs: [
              "Stamping RECEIVED with the date on an application copy gives the customer visible proof of submission and the office a consistent marking style across counters.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Approach and Common Problems",
        subBlocks: [
          {
            subHeading: "Placement trial and error",
            paragraphs: [
              "The preview shows the target page but not the stamp overlay, so the first download is your proof. Adjust X/Y by a few percent and re-apply until the stamp sits in clear space without covering important text.",
            ],
          },
          {
            subHeading: "'Edit' requests this tool cannot fulfil",
            paragraphs: [
              "Changing a name, date or amount inside the original text is not possible here — the stamp only adds text on top. For genuine corrections, the document must be regenerated from its source or reissued by the authority; covering figures with stamps can create serious legal problems.",
            ],
          },
        ],
        bullets: [
          "One stamp per run; re-upload the output to add another stamp or page.",
          "Hindi Devanagari text does not render correctly in the built-in font — use English or Roman Hindi.",
          "For a drawn signature instead of text, use the PDF Sign Tool.",
          "Password-locked PDFs must be unlocked with the known password first.",
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Stamped locally, document stays private",
            paragraphs: [
              "The stamp is drawn in your browser with pdf-lib; the document is not uploaded to an editor website. Receipts, applications and office copies remain on the counter computer.",
            ],
          },
          {
            subHeading: "Stamps are labels, not proof",
            paragraphs: [
              "A VERIFIED or PAID stamp added here is a visual label anyone could add. Treat it as workflow marking, not as authentication, and keep underlying records — registers, payment proofs — as the real evidence.",
            ],
          },
        ],
      },
    ],
    focusTags: ["PDF Editor Add Text", "PDF Stamp VERIFIED PAID", "Add Text to PDF", "PDF Text Overlay", "Receipt Stamp PDF", "Counter PDF Marking"],
    howToTitle: "How to Add a Text Stamp to a PDF",
    howToSubtitle: "Type the stamp, style it, place it, download.",
    steps: [
      { step: "Step 1", title: "Upload the PDF", desc: "Select the document; page previews load beside the controls." },
      { step: "Step 2", title: "Type and style the stamp", desc: "Enter text like VERIFIED, pick a colour and font size." },
      { step: "Step 3", title: "Set page and position", desc: "Choose the target page and X/Y percentages (Y counts from the bottom)." },
      { step: "Step 4", title: "Apply and verify", desc: "Click Apply & Download PDF and inspect the stamp placement." },
    ],
    howToProTip:
      "Pro tip: stamp PAID with the date in one line — 'PAID 18-12-2026' — so the receipt copy answers both whether and when payment happened.",
    specs: [
      { label: "EDITING SCOPE", value: "Adds one text stamp on top per run", badge: "Overlay Only" },
      { label: "EXISTING TEXT", value: "Cannot be edited or removed", badge: "Honest Limit" },
      { label: "STYLE", value: "Bold Helvetica, size 8–72, any colour", badge: "Customisable" },
      { label: "PLACEMENT", value: "Any page, X/Y percentage position", badge: "Precise" },
      { label: "LANGUAGE", value: "English/Roman text; Devanagari unsupported", badge: "Font Limit" },
      { label: "PRIVACY", value: "Processed locally in browser", badge: "No Upload" },
    ],
    faqs: [
      {
        q: "PDF par VERIFIED ya PAID stamp kaise lagau?",
        a: "Upload the PDF, type VERIFIED or PAID in the stamp text box, choose colour and size, set the page and position, and click Apply & Download PDF. The stamp is drawn on that page of the downloaded copy.",
      },
      {
        q: "Can I edit or correct text already inside the PDF?",
        a: "No. This editor adds a text stamp on top; it cannot change existing names, dates or amounts. Genuine corrections need the source document or reissue by the issuing authority.",
      },
      {
        q: "How do I position the stamp correctly?",
        a: "Use the X and Y percentages — Y counts from the bottom, so 85% is near the top and 10% near the footer. The preview does not show the stamp overlay, so download once, inspect, and adjust if needed.",
      },
      {
        q: "Can I add multiple stamps or stamp every page?",
        a: "One stamp is placed per run. Re-upload the output to add more stamps or cover additional pages. For the same footer text on every page, the Header & Footer or Stamp & Page Number tool is faster.",
      },
      {
        q: "Will Hindi text work in the stamp?",
        a: "Devanagari does not render correctly with the built-in bold Helvetica font. Use English or Roman Hindi such as 'SATYA PRATILIPI' for a clean stamp.",
      },
      {
        q: "Is my document uploaded for editing?",
        a: "No. The stamp is drawn locally in your browser with pdf-lib; the file never leaves your computer.",
      },
    ],
    relatedSlugs: ["pdf-sign-tool", "pdf-watermark-pagenum", "pdf-header-footer", "pdf-form-filler"],
  },

  "pdf-form-filler": {
    badgeLabel: "PDF • FILL FORM",
    h1: "Fill PDF Form Online — Fillable PDF Form Filler Free",
    subtitle:
      "Open a fillable PDF form, type into its detected fields — text boxes, checkboxes, dropdowns, radio groups and option lists — and download the completed copy, with an optional flatten to lock answers in.",
    trustPills: ["Auto Field Detection", "Runs in Your Browser", "Flatten Option"],
    workspaceTabs: ["Text Fields", "Checkboxes", "Dropdowns", "Flatten to Read-Only"],
    aboutTitle: "About PDF Form Filler",
    aboutSubtitle: "For proper fillable forms — typed neatly, no handwriting, no print-scan cycle.",
    aboutIntroHeading: "Fillable Forms vs Flat PDFs: The Key Distinction",
    aboutIntroBody:
      "Some PDFs are true fillable forms (AcroForms) with interactive fields built in — many bank, insurance, school admission and office application forms work this way. Others are flat scans or printouts with blank lines meant for handwriting. This tool detects the interactive fields in a fillable PDF and presents them as a clean list of text boxes, checkboxes, dropdowns, radio groups and option lists to complete, then writes your answers back into the form. If no fields are detected, the PDF is flat, and the honest options are printing and handwriting, or adding text stamps with the PDF Editor.",
    advantagesHeading: "Features of the Form Filler",
    advantages: [
      "Automatic detection of fillable fields with a count shown, so you know immediately whether the form is interactive.",
      "Text fields, checkboxes, dropdowns, radio groups and option lists each get the right input control; the result reports how many fields were saved and any that were skipped.",
      "Existing values load into the fields, making corrections to a partly filled form easy.",
      "Optional flattening converts filled fields into fixed page content, so answers cannot be altered afterwards.",
      "Answers are written with pdf-lib locally — personal form data is not uploaded to a server.",
      "Honest limits: signature fields are not handled (they are reported as skipped), and flat scanned forms have no fields to fill.",
    ],
    tableHeading: "Field Types and Support",
    tableHeaders: ["Field Type in PDF", "Support Here", "Note"],
    tableRows: [
      { col1: "Text box", col2: "Yes", col3: "Type the answer; existing value pre-loaded" },
      { col1: "Checkbox", col2: "Yes", col3: "Tick or untick as required" },
      { col1: "Dropdown / option list", col2: "Yes", col3: "Choose from the form's own options" },
      { col1: "Radio buttons", col2: "Yes", col3: "Choose from the group's options" },
      { col1: "Signature field", col2: "No", col3: "Reported as skipped; sign after printing" },
    ],
    tipText:
      "Before handing over the filled form, open the downloaded copy and read every field once. Field names in the list come from the form designer and can be cryptic — confirm each answer landed in the right box.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Bank, insurance and admission forms",
            paragraphs: [
              "Fillable application forms typed at the counter look professional, avoid handwriting rejections, and can be corrected before printing. The customer reviews the typed answers on screen instead of discovering mistakes on paper.",
            ],
          },
          {
            subHeading: "Office and HR paperwork",
            paragraphs: [
              "Leave applications, joining forms and declarations distributed as fillable PDFs can be completed and returned digitally, with flattening switched on when the office wants answers locked against later changes.",
            ],
          },
        ],
      },
      {
        heading: "Recommended Approach and Common Problems",
        subBlocks: [
          {
            subHeading: "'No interactive fields found' message",
            paragraphs: [
              "That means the PDF is flat — a scan or a print-designed form without AcroForm fields. This tool cannot invent fields. Print and handwrite, or place text over the blank lines using the PDF Editor's stamp, one line at a time.",
            ],
          },
          {
            subHeading: "When to flatten, and Hindi answers",
            paragraphs: [
              "Flatten when the filled form is final and will be forwarded — answers become fixed content. Leave it off if the receiver must still edit. For Hindi answers, note that standard PDF form fonts may not render Devanagari correctly in the saved appearance; test one field and check the output before completing the whole form.",
            ],
          },
        ],
        bullets: [
          "Verify every field in the downloaded copy; cryptic field names can mislead.",
          "Radio-button choices may not save — check those answers specifically.",
          "Flattened forms cannot be edited later; keep an unflattened copy as backup.",
          "Password-locked forms must be unlocked with the known password first.",
        ],
      },
      {
        heading: "Privacy and Security",
        subBlocks: [
          {
            subHeading: "Personal data stays on the counter PC",
            paragraphs: [
              "Form answers — names, addresses, account details — are written into the PDF inside your browser with pdf-lib. They are not submitted to or stored on any server, unlike upload-based form fillers.",
            ],
          },
          {
            subHeading: "Handle the filled copy carefully",
            paragraphs: [
              "A completed form is a concentrated bundle of personal data. Hand it to the customer, avoid keeping copies on the shared desktop, and delete stray downloads after printing or sending.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Fill PDF Form", "Fillable PDF Filler", "AcroForm Filler", "Type on PDF Form", "Flatten PDF Form", "Application Form PDF"],
    howToTitle: "How to Fill a PDF Form Online",
    howToSubtitle: "Upload, answer the detected fields, download the completed form.",
    steps: [
      { step: "Step 1", title: "Upload the form PDF", desc: "Select the fillable form; detected fields are counted and listed." },
      { step: "Step 2", title: "Fill each field", desc: "Type text answers, tick checkboxes and choose dropdown, radio or option-list values." },
      { step: "Step 3", title: "Choose flatten or not", desc: "Tick flatten to lock answers as read-only, or leave editable." },
      { step: "Step 4", title: "Download and verify", desc: "Click Download Filled PDF and read every field in the copy." },
    ],
    howToProTip:
      "Pro tip: fill the form once without flattening and keep that as your editable master; flatten only the final copy you send, so corrections never mean starting over.",
    specs: [
      { label: "FORM TYPE", value: "Interactive AcroForm PDFs", badge: "Auto-Detected" },
      { label: "FIELD SUPPORT", value: "Text, checkbox, dropdown, radio, option list", badge: "Common Types" },
      { label: "SIGNATURE FIELDS", value: "Unsupported — counted as skipped in result", badge: "Honest Limit" },
      { label: "FLATTEN OPTION", value: "Lock answers as fixed content", badge: "Read-Only" },
      { label: "FLAT SCANNED FORMS", value: "No fields — use Editor stamps or handwriting", badge: "By Design" },
      { label: "PRIVACY", value: "Processed locally in browser", badge: "No Upload" },
    ],
    faqs: [
      {
        q: "PDF form online kaise bharu bina print kiye?",
        a: "Upload the fillable PDF form here. Its fields are detected automatically and shown as text boxes, checkboxes, dropdowns, radio groups and option lists. Fill them, optionally tick flatten, and click Download Filled PDF — the result reports saved and skipped field counts.",
      },
      {
        q: "It says no interactive fields found. What now?",
        a: "Your PDF is a flat form — a scan or print-designed sheet without fillable fields. Print and handwrite it, or add text over the blank lines using the PDF Editor tool.",
      },
      {
        q: "What does flattening the form do?",
        a: "Flattening converts your answers from editable fields into fixed page content, so they cannot be changed afterwards. Use it for final submissions, but keep an unflattened copy if corrections might be needed.",
      },
      {
        q: "Can I fill answers in Hindi?",
        a: "You can type Hindi, but standard PDF form fonts may not render Devanagari correctly in the saved file. Fill one field, download, and check the appearance before completing the whole form.",
      },
      {
        q: "Do radio buttons and signature fields work?",
        a: "Radio groups and option lists fill normally. Signature fields are not handled and are named in the skipped count after download, so sign those by hand after printing. Always verify the downloaded copy.",
      },
      {
        q: "Is my form data uploaded to a server?",
        a: "No. Fields are read and answers written locally in your browser with pdf-lib. Personal form data never leaves your computer.",
      },
    ],
    relatedSlugs: ["pdf-editor", "pdf-sign-tool", "job-application-maker", "pdf-viewer"],
  },
};
