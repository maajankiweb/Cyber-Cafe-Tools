import type { ToolFaqItem } from "@/components/ToolFaqAccordion";
import { PHOTO_ID_CONTENT } from "./toolContent/photoId";
import { PDF_CONTENT } from "./toolContent/pdf";
import { DOCUMENT_CONTENT } from "./toolContent/document";
import { CALCULATORS_CONTENT } from "./toolContent/calculators";
import { UTILITY_CONTENT } from "./toolContent/utility";

export interface ToolComparisonRow {
  col1: string;
  col2: string;
  col3: string;
}

export interface ToolSpecItem {
  label: string;
  value: string;
  badge: string;
}

export interface ToolStepItem {
  step: string;
  title: string;
  desc: string;
}

export interface ToolAboutSubBlock {
  subHeading: string;
  paragraphs: string[];
}

export interface ToolAboutSection {
  heading: string;
  subBlocks: ToolAboutSubBlock[];
  bullets?: string[];
  includeTableAfter?: boolean;
  highlightNote?: string;
}

export interface ToolPageCustomContent {
  badgeLabel: string;
  h1: string;
  subtitle: string;
  trustPills: [string, string, string];
  workspaceTabs: string[];
  aboutTitle: string;
  aboutSubtitle: string;
  aboutIntroHeading: string;
  aboutIntroBody: string;
  advantagesHeading: string;
  advantages: string[];
  tableHeading: string;
  tableHeaders: [string, string, string];
  tableRows: ToolComparisonRow[];
  tipText: string;
  aboutSections?: ToolAboutSection[];
  focusTags?: string[];
  howToTitle: string;
  howToSubtitle: string;
  steps: ToolStepItem[];
  howToProTip: string;
  specs: ToolSpecItem[];
  faqs: ToolFaqItem[];
  relatedSlugs: string[];
}

const BASE_TOOL_PAGE_CONTENT: Record<string, ToolPageCustomContent> = {
  "id-card-print": {
    badgeLabel: "ID Cards",
    h1: "PVC ID Card Print Layout",
    subtitle:
      "Generate dual-side PVC ID card layouts optimized for Epson printers while conserving paper with top-aligned layouts for efficient printing.",
    trustPills: [
      "100% Client-Side Safe",
      "True 300 DPI Output",
      "Epson & Canon Calibrated",
    ],
    workspaceTabs: [
      "100% In-Browser Privacy",
      "True CR-80 Scale (85.6 × 54 mm)",
      "Free-Form & Auto Crop",
      "Multi-Card Tiling",
    ],
    aboutTitle: "About PVC ID Card Print Layout",
    aboutSubtitle:
      "Engineered for speed, mathematical accuracy, and maximum print shop reliability.",
    aboutIntroHeading: "Precision CR-80 Alignment Without Photoshop",
    aboutIntroBody:
      "Generate dual-side PVC ID card layouts optimized for Epson, Canon, and HP printers while conserving paper with top-aligned layouts. Every slot locks to ISO/IEC 7810 ID-1 (85.6 × 54 mm) at 300 DPI so cards fit PVC lamination pouches on the first print.",
    advantagesHeading: "Interactive Workspace Controls and Functional Features",
    advantages: [
      "Multi-card batch upload with Front & Back side-by-side alignment",
      "Paper standards for A4 Sheet, 4 × 6 Photo, and A5 Sheet",
      "5 Sheet Layout Arrangements including Auto Grid & 5 Cards Bulk Row",
      "4 Corner Cut Mark presets including 3.18 mm PVC rounded corners",
      "100% ephemeral in-browser processing with zero server upload",
    ],
    tableHeading: "Technical Specifications and Calibrated Standards",
    tableHeaders: ["Parameter", "Specification", "Counter Operator Benefit"],
    tableRows: [
      {
        col1: "Tray Support",
        col2: "A4, 4×6 Photo, A5 & PVC Tray",
        col3: "Seamless Epson, Canon & HP printing",
      },
      {
        col1: "Standard Dimensions",
        col2: "CR-80 (85.6 × 54.0 mm @ 300 DPI)",
        col3: "Exact fit for PVC lamination pouches",
      },
      {
        col1: "Privacy",
        col2: "100% Ephemeral In-Browser RAM",
        col3: "Zero upload of sensitive customer IDs",
      },
    ],
    tipText:
      "Always choose 'Actual Size (100%)' in your printer dialog and disable 'Fit to Printable Area' to preserve exact 85.6 × 54 mm card dimensions.",
    focusTags: [
      "ID Card Printing",
      "PVC ID Card",
      "Online Layout Tool",
      "Epson Printer",
      "Paper Saving",
      "Photo Editing",
    ],
    howToTitle: "How to Use PVC ID Card Print Layout",
    howToSubtitle:
      "Streamlined 3-step workflow designed for fast processing at print counters, cyber cafés, and home offices.",
    steps: [
      {
        step: "Step 1",
        title: "Upload your images",
        desc: "Upload Front and Back ID card scans or paste directly from clipboard (Ctrl+V).",
      },
      {
        step: "Step 2",
        title: "Calibrate and align",
        desc: "Choose A4, 4×6, or A5 paper, pick your layout arrangement, and set cut marks.",
      },
      {
        step: "Step 3",
        title: "Export and print",
        desc: "Print PVC sheet directly or download true-scale PDF / 300 DPI JPG.",
      },
    ],
    howToProTip:
      "Pro Printing Tip for Lab Quality: Use 180–260 GSM glossy photo paper or PVC Dragon Sheet with Actual Size (100%) scaling.",
    specs: [
      { label: "TRAY SUPPORT", value: "A4, 4×6, A5 & PVC Tray", badge: "Tray Ready" },
      { label: "STANDARD DIMENSIONS", value: "CR-80 (85.6 × 54 mm)", badge: "True Scale" },
      { label: "PRIVACY", value: "100% Local Browser RAM", badge: "Private" },
      { label: "OUTPUT RESOLUTION", value: "300 DPI Print Master", badge: "High Quality" },
      { label: "COLOR PROFILE", value: "sRGB Calibrated Output", badge: "Standardized" },
      { label: "IMAGE FORMATS SUPPORTED", value: "JPEG, PNG, GIF, WEBP", badge: "Versatile" },
    ],
    faqs: [
      {
        q: "Is this tool free to use?",
        a: "Yes, PVC ID Card Print Layout is 100% free with unlimited daily usage and zero watermarks.",
      },
      {
        q: "Can I use my own images for the ID cards?",
        a: "Yes. Upload any Front and Back scans (JPG, PNG, WEBP) or paste screenshots directly with Ctrl+V.",
      },
      {
        q: "What printers are compatible with this tool?",
        a: "It is calibrated for Epson EcoTank, Canon Pixma, HP Ink Tank, and standard laser printers.",
      },
      {
        q: "How does the tool ensure privacy?",
        a: "All rendering happens strictly inside your browser's memory; no customer Aadhaar or PAN images are ever uploaded.",
      },
      {
        q: "What is the top-alignment rule and why is it important?",
        a: "Top-aligned layouts place cards at the upper margin of the A4 sheet so you can reuse the clean bottom half for subsequent jobs.",
      },
      {
        q: "Can I print double-sided cards with this tool?",
        a: "Yes. Use Side-by-Side or Stacked layout to print Front and Back together for folding and lamination.",
      },
      {
        q: "What are the recommended image dimensions for best results?",
        a: "Upload scans at 1011 × 638 px (300 DPI) or higher for crisp micro-text and QR code scannability.",
      },
    ],
    relatedSlugs: [
      "smart-id-card-scanner",
      "pvc-auto-crop",
      "passport-photo-maker",
      "photo-crop-and-resize",
    ],
  },

  "pvc-auto-crop": {
    badgeLabel: "ID Cards",
    h1: "PVC Auto Crop Tool",
    subtitle:
      "Automatic CR-80 PVC card crop and layout tool for Aadhaar, PAN, Voter ID, and DL with one-click export at 300 DPI for print.",
    trustPills: [
      "100% Client-Side Safe",
      "True 300 DPI Output",
      "Epson & Canon Calibrated",
    ],
    workspaceTabs: [
      "100% Private (In-Browser)",
      "Aadhaar PDF & Images",
      "Dual Front + Back Auto-Crop",
      "CR-80 (85.6 × 54 mm) @ 300 DPI",
      "Top-Saving Paper Layout",
    ],
    aboutTitle: "About PVC Auto Crop Tool",
    aboutSubtitle:
      "Engineered for speed, mathematical accuracy, and maximum print shop reliability.",
    aboutIntroHeading: "Comprehensive Tool Overview and Operational Purpose",
    aboutIntroBody:
      "Manual cropping in heavy image editors wastes valuable counter time. PVC Auto Crop Tool standardizes Aadhaar, e-PAN, Voter ID (e-EPIC), and Driving Licence cutouts to exact CR-80 ISO/IEC 7810 ID-1 (85.6 × 54 mm) proportions at 300 DPI with top-margin alignment that saves up to 70% A4 paper.",
    advantagesHeading: "Interactive Workspace Controls and Functional Features",
    advantages: [
      "1-Click Front & Back auto-crop to exact 85.6 × 54 mm CR-80 scale",
      "Drag-and-drop, file picker, and Ctrl+V clipboard paste support",
      "Top-aligned A4 and 4×6 paper conservation layout (saves 70% A4 paper)",
      "Optional dashed cut guides for clean manual or guillotine trimming",
      "100% ephemeral in-browser RAM processing with zero server upload",
    ],
    tableHeading: "Technical Specifications and Calibrated Standards",
    tableHeaders: ["Parameter", "Specification", "Counter Operator Benefit"],
    tableRows: [
      {
        col1: "Card Standard",
        col2: "CR-80 ISO/IEC 7810 ID-1 (85.6 × 54 mm)",
        col3: "Compliance with official ID standards",
      },
      {
        col1: "Print Resolution",
        col2: "300 DPI High Definition True Scale",
        col3: "High-quality prints for professional use",
      },
      {
        col1: "Paper Economics",
        col2: "Top Margin Alignment (Saves 70% Paper)",
        col3: "Cost-effective printing strategy",
      },
      {
        col1: "Security",
        col2: "100% Ephemeral In-Browser Processing",
        col3: "Protection of sensitive user data",
      },
    ],
    tipText:
      "Privacy is paramount. With 100% in-browser processing, your documents remain secure and confidential at all times.",
    aboutSections: [
      {
        heading: "Comprehensive Tool Overview and Operational Purpose",
        subBlocks: [
          {
            subHeading: "Core Online Functionality and Utility Scope",
            paragraphs: [
              "The PVC Auto Crop Tool is designed to simplify the process of cropping and laying out CR-80 PVC cards. Users can quickly prepare documents such as Aadhaar, PAN, Voter ID, and Driving Licenses with high precision. This online tool allows operators to export images at a true scale of 300 DPI, ensuring high-quality print results without the hassle of traditional software.",
            ],
          },
          {
            subHeading: "Overcoming Traditional Desktop Software Bottlenecks",
            paragraphs: [
              "Many operators face challenges with traditional desktop software, including complex interfaces and lengthy processing times. The PVC Auto Crop Tool addresses these issues by providing a streamlined, browser-based solution that minimizes setup time and maximizes efficiency. Users can access the tool directly from their browser, eliminating the need for software installation and updates.",
            ],
          },
        ],
      },
      {
        heading: "Target Audience and Real-World Use Cases",
        subBlocks: [
          {
            subHeading: "Cyber Cafe Operators, CSC VLEs, and Digital Seva Desks",
            paragraphs: [
              "This tool is particularly beneficial for cyber cafe operators and Digital Seva desks that handle large volumes of ID card printing. The quick crop and layout capabilities enable them to enhance service speed and meet customer demands effectively. It is a valuable asset for businesses looking to improve operational efficiency.",
            ],
          },
          {
            subHeading: "Students, Job Applicants, and Commercial Studios",
            paragraphs: [
              "Students and job applicants can use this tool to prepare professional-looking ID cards and documents with ease. Commercial studios can also leverage this tool to produce multiple copies of client documents quickly, making it an essential utility for anyone involved in card printing.",
            ],
          },
        ],
      },
      {
        heading: "Critical Problems Solved and Operator Advantages",
        subBlocks: [
          {
            subHeading: "Eliminating Portal Form Rejections and Sizing Errors",
            paragraphs: [
              "One of the common issues faced by operators is the rejection of forms due to incorrect sizing. The PVC Auto Crop Tool ensures that all crops are precise, adhering to official size standards, thereby reducing the chances of rejections. This accuracy saves time and resources.",
            ],
          },
          {
            subHeading: "Accelerating Counter Turnaround and Shop Productivity",
            paragraphs: [
              "By automating the cropping and layout process, the tool significantly reduces the time spent on each job. Operators can handle more customers in less time, which increases overall productivity and revenue. The one-click export feature further speeds up the workflow.",
            ],
          },
        ],
      },
      {
        heading: "Interactive Workspace Controls and Functional Features",
        subBlocks: [
          {
            subHeading: "Intuitive File Loading and Adjustment Controls",
            paragraphs: [
              "The user interface is designed for ease of use, enabling operators to upload files effortlessly. Users can drag and drop images or e-Aadhaar PDFs for cropping, making the process intuitive and quick. Various adjustment tools allow for precise alignment within the crop box.",
            ],
          },
          {
            subHeading: "Real-Time Visual Feedback and Canvas Alignment",
            paragraphs: [
              "The tool provides real-time visual feedback on the cropping adjustments made by users. This feature ensures that the images are perfectly aligned before final export. Operators can see exactly how the final print will look, reducing the chances of errors.",
            ],
          },
        ],
        bullets: [
          "Easy file upload via drag-and-drop and Ctrl+V paste.",
          "Dynamic crop box adjustments for precision.",
          "Real-time previews of cropped images.",
          "One-click export to save time.",
          "Support for PDF and multiple image formats.",
        ],
      },
      {
        heading: "Technical Specifications and Calibrated Standards",
        subBlocks: [
          {
            subHeading: "Output Resolution, DPI, and Color Profile Accuracy",
            paragraphs: [
              "The PVC Auto Crop Tool provides high-resolution output at 300 DPI, ensuring that colors are true to life and accurately represented in printed formats. This level of detail is critical for official documents that require professional standards.",
            ],
          },
        ],
        includeTableAfter: true,
      },
      {
        heading: "Step-by-Step Counter Operation Guide",
        subBlocks: [
          {
            subHeading: "Input Document Preparation and File Ingestion",
            paragraphs: [
              "To begin, upload your document by dragging and dropping the PDF or image file into the designated area. The tool supports password-protected e-Aadhaar PDFs as well as JPG, PNG, and WEBP files.",
            ],
          },
          {
            subHeading: "Precision Framing, Calibration, and Final Export",
            paragraphs: [
              "Adjust the crop box to ensure accurate framing of the ID card. Once satisfied with the layout, click the export button to save your cropped image or PDF at 300 DPI true scale.",
            ],
          },
        ],
      },
      {
        heading: "Paper Conservation Economics and the Top-Alignment Rule",
        subBlocks: [
          {
            subHeading: "Minimizing Sheet Scrap on Standard Media",
            paragraphs: [
              "The PVC Auto Crop Tool implements a top-alignment rule that minimizes waste by ensuring that the upper margin of the card is used efficiently. This practice not only conserves paper but also allows for the reuse of blank margins.",
            ],
          },
          {
            subHeading: "Reusable Blank Margin Economics for Commercial Shops",
            paragraphs: [
              "By leaving the lower portion of the sheet clean, operators can trim the top strip for subsequent jobs, maximizing resource utilization. This approach benefits both the environment and operational costs.",
            ],
          },
        ],
      },
      {
        heading: "Client-Side Privacy and In-Browser Security Architecture",
        subBlocks: [
          {
            subHeading: "100% Local Browser Memory Processing",
            paragraphs: [
              "All operations are conducted within the user's browser, ensuring that no files are uploaded to external servers. This setup provides a high level of privacy and security for sensitive documents.",
            ],
          },
          {
            subHeading: "Zero Server Storage Protection for Sensitive Records",
            paragraphs: [
              "Users can confidently process their documents without fearing data breaches, as nothing is stored on remote servers. This feature is especially crucial for handling personal identification documents.",
            ],
          },
        ],
        highlightNote:
          "Privacy is paramount. With 100% in-browser processing, your documents remain secure and confidential at all times.",
      },
      {
        heading: "Hardware Printer Setup and Media Maintenance Advice",
        subBlocks: [
          {
            subHeading: "Driver Presets for Inkjet Tank and Laser Printers",
            paragraphs: [
              "For optimal results, ensure that printer drivers are correctly set up for both inkjet and laser printers. This alignment helps achieve the best print quality for PVC cards.",
            ],
          },
          {
            subHeading: "Precision Trimming, Cutting, and Edge Finishing",
            paragraphs: [
              "After printing, use precision cutting tools to trim the cards accurately. This ensures that the final product meets professional standards and is ready for use.",
            ],
          },
        ],
      },
      {
        heading: "Comprehensive Counter Operation Walkthrough and Best Practices",
        subBlocks: [
          {
            subHeading: "Input Loading and Document Preparation",
            paragraphs: [
              "Handling walk-in customers with maximum speed requires a standardized, frictionless counter sequence. First, drag and drop the customer's digital file directly into the browser canvas or click the upload area to select the file from your local system.",
              "The browser immediately reads the file metadata, detects boundaries, and applies default alignment presets without uploading any bytes across the Internet.",
            ],
          },
          {
            subHeading: "Precision Calibration and Instant Output",
            paragraphs: [
              "Second, inspect the live visual canvas. Adjust interactive sliders or crop handles if custom dimensions or specialized margins are requested for a specific entrance examination or government notification.",
              "Finally, click the print command to send the job directly to your local printer driver at 100 percent scale, or click export to download a 300 DPI master file. The entire process takes under thirty seconds, allowing counter operators to handle peak rush hours with calm precision.",
            ],
          },
        ],
      },
    ],
    focusTags: [
      "PVC Card Cropping",
      "ID Card Layout",
      "Document Processing",
      "Aadhaar Cropping",
      "Voter ID Tool",
      "Digital Printing",
    ],
    howToTitle: "How to Use PVC Auto Crop Tool",
    howToSubtitle:
      "Streamlined 3-step workflow designed for fast processing at print counters, cyber cafés, and home offices.",
    steps: [
      {
        step: "Step 1",
        title: "Upload your document",
        desc: "Select or drop your ID card scan or paste from clipboard (Ctrl+V) in the upload area.",
      },
      {
        step: "Step 2",
        title: "Adjust the crop box",
        desc: "Choose A4 or 4×6 paper size and toggle dashed cut guides on the live 300 DPI preview.",
      },
      {
        step: "Step 3",
        title: "Export your cropped image",
        desc: "Download the 300 DPI PNG master or click Print Sheet directly for PVC lamination.",
      },
    ],
    howToProTip:
      "Pro Printing Tip for Lab Quality: Set printer scaling to Actual Size (100%), disable Fit-to-Page, and use Photo Glossy mode on Epson/Canon inkjets.",
    specs: [
      { label: "CARD STANDARD", value: "CR-80 ISO/IEC 7810 ID-1 (85.6 × 54 mm)", badge: "Standard" },
      { label: "PRINT RESOLUTION", value: "300 DPI High Definition True Scale", badge: "300 DPI" },
      { label: "PAPER ECONOMICS", value: "Top Margin Alignment (Saves 70% Paper)", badge: "Cost Saver" },
      { label: "SECURITY", value: "100% Ephemeral In-Browser Processing", badge: "Private" },
      { label: "OUTPUT RESOLUTION", value: "300 DPI High-Definition Master", badge: "Hardware Precision" },
      { label: "SUPPORTED FILE FORMATS", value: "JPG, PNG, WEBP", badge: "Multi-Format" },
    ],
    faqs: [
      {
        q: "What types of ID cards can I crop with this tool?",
        a: "You can crop and align Aadhaar cards, PAN cards, Voter IDs (e-EPIC), Driving Licences, Ayushman Bharat cards, and any standard CR-80 (85.6 × 54 mm) ID card.",
      },
      {
        q: "Is my data safe while using the PVC Auto Crop Tool?",
        a: "Yes. All processing happens 100% inside your browser's ephemeral memory. Customer documents are never uploaded to or stored on any server.",
      },
      {
        q: "How do I ensure the correct size for my prints?",
        a: "The canvas exports at exact 300 DPI pixel scale. In your browser print dialog, set Scale to 100% (Actual Size) and disable Fit to Page.",
      },
      {
        q: "Can I use this tool on any device?",
        a: "Yes. It works on Windows, macOS, Android, and tablets in any modern browser without installing plugins.",
      },
      {
        q: "What is the benefit of top margin alignment?",
        a: "Placing cards at the top of an A4 sheet lets you reuse the remaining bottom portion of the paper for subsequent customers, saving up to 70% paper.",
      },
      {
        q: "Are there any costs associated with using the tool?",
        a: "No. This tool is 100% free with unlimited usage and zero watermarks.",
      },
    ],
    relatedSlugs: [
      "smart-id-card-scanner",
      "id-card-print",
      "passport-photo-maker",
      "photo-crop-and-resize",
    ],
  },

  "passport-photo-maker": {
    badgeLabel: "Photo",
    h1: "Passport Size Photo Maker",
    subtitle:
      "Create studio-quality passport size photos with AI background replacement and top-aligned paper-saving print sheets, perfect for any official use.",
    trustPills: [
      "100% Client-Side Safe",
      "True 300 DPI Output",
      "Epson & Canon Calibrated",
    ],
    workspaceTabs: [],
    aboutTitle: "About Passport Size Photo Maker",
    aboutSubtitle:
      "Engineered for speed, mathematical accuracy, and maximum print shop reliability.",
    aboutIntroHeading: "Studio-Quality Passport Sheets in 2 Seconds",
    aboutIntroBody:
      "Whether a customer needs 8 copies on a 4×6 glossy sheet or 30 copies on an A4 page for passports, visas, or college admissions, Passport Size Photo Maker arranges exact 35×45 mm photos with optional cut borders and name/date stamps at 300 DPI.",
    advantagesHeading: "Why Operators Choose This Passport Photo Maker",
    advantages: [
      "Exact 35×45 mm Indian standard plus PAN (25×35 mm) & Visa (2×2 inch) presets",
      "Instant 4×6 (up to 8 photos) and A4 (up to 30 photos) sheet layouts",
      "Optional Name & Date Stamp for SSC / UPSC / BPSC exam forms",
      "Drag & drop, multi-photo device upload, and Ctrl+V paste support",
      "100% local processing — customer portraits never leave your PC",
    ],
    tableHeading: "Technical Specifications and Calibrated Standards",
    tableHeaders: ["Parameter", "Specification", "Counter Operator Benefit"],
    tableRows: [
      {
        col1: "Privacy Architecture",
        col2: "100% Ephemeral In-Browser RAM",
        col3: "Zero upload of customer portraits",
      },
      {
        col1: "Print Resolution",
        col2: "300 DPI Lab Quality Master",
        col3: "Sharp facial detail on glossy paper",
      },
      {
        col1: "Paper Conservation",
        col2: "Top-Aligned 4×6 & A4 Grids",
        col3: "Reusable blank margins save paper",
      },
      {
        col1: "Supported Standards",
        col2: "35×45 mm, 2×2 in, PAN, Stamp",
        col3: "Compliant with Indian & Visa forms",
      },
    ],
    tipText:
      "For glossy 4×6 prints on Epson L805 / L3210, select 'Actual Size (100%)' and set Paper Type to 'Photo Glossy'.",
    focusTags: [
      "Passport Photo Maker",
      "Photo Editing Tool",
      "Background Replacement",
      "Digital Photo Service",
      "Cyber Cafe Tools",
      "Online Utilities",
    ],
    howToTitle: "How to Use Passport Size Photo Maker",
    howToSubtitle: "Generate a print-ready passport photo sheet in three steps.",
    steps: [
      {
        step: "Step 1",
        title: "Upload Your Image",
        desc: "Select a portrait from your device, paste with Ctrl+V, or capture with camera.",
      },
      {
        step: "Step 2",
        title: "Adjust and Align",
        desc: "Choose 4×6 or A4 sheet, set copy count, and add optional Name & Date stamp.",
      },
      {
        step: "Step 3",
        title: "Export and Print",
        desc: "Download the 300 DPI PNG sheet or print directly to your photo printer.",
      },
    ],
    howToProTip:
      "Pro Printing Tip for Lab Quality: Enable thin cut borders so white-background portraits stay clearly visible when trimming.",
    specs: [
      { label: "PRIVACY ARCHITECTURE", value: "100% Browser RAM Only", badge: "Private" },
      { label: "PRINT RESOLUTION", value: "300 DPI High Definition", badge: "Lab Quality" },
      { label: "PAPER CONSERVATION", value: "Top-Aligned Sheet Grid", badge: "Eco-Print" },
      { label: "SUPPORTED STANDARDS", value: "35×45 mm, 2×2 in, PAN", badge: "Certified" },
      { label: "OUTPUT RESOLUTION", value: "300 DPI PNG / Print", badge: "Hardware Precision" },
      { label: "SUPPORTED FILE FORMATS", value: "JPG, PNG, WEBP", badge: "Multi-Format" },
    ],
    faqs: [
      {
        q: "Can I upload any image for processing?",
        a: "Yes. You can upload JPG, PNG, or WEBP portraits up to 15 MB directly from your device or clipboard.",
      },
      {
        q: "Is there a limit to the number of photos I can create?",
        a: "No. You can arrange up to 8 photos on 4×6 or 30 photos on A4 (5 columns × 6 rows of exact 35×45 mm photos) with unlimited daily usage.",
      },
      {
        q: "Do I need to create an account to use this tool?",
        a: "No sign-up or login is required. Open the tool and print immediately.",
      },
      {
        q: "What if my photo is rejected by the passport office?",
        a: "Ensure a plain light background, centered face, even lighting, and exact 35×45 mm proportions.",
      },
      {
        q: "Can I add a Name and Date stamp below the photo?",
        a: "Yes. Enter the applicant's name and date in the Name & Date Stamp field for SSC/UPSC/BPSC compliance.",
      },
      {
        q: "Can I print the photos directly from the tool?",
        a: "Yes. Click Print Sheet to print directly at 100% scale on Epson, Canon, or HP printers.",
      },
      {
        q: "Is my data secure when using the tool?",
        a: "Yes. Processing happens 100% locally in your browser with zero server storage.",
      },
    ],
    relatedSlugs: [
      "4x6-photo-print",
      "4x6-photos-on-a4",
      "a4-photo-print",
      "joint-photo-maker",
    ],
  },

  "photo-crop-and-resize": {
    badgeLabel: "Photo",
    h1: "Photo Crop & Resize",
    subtitle:
      "Precision photo cropper with aspect ratio presets, pixel dimensions, and DPI calibration for official portals.",
    trustPills: [
      "100% Client-Side Safe",
      "True 300 DPI Output",
      "Epson & Canon Calibrated",
    ],
    workspaceTabs: [
      "100% In-Browser Privacy",
      "Exact mm / cm / px / inch",
      "Target KB Compression",
    ],
    aboutTitle: "About Photo Crop & Resize",
    aboutSubtitle:
      "Engineered for speed, mathematical accuracy, and maximum print shop reliability.",
    aboutIntroHeading: "Hit Exact Portal Pixel & KB Requirements Every Time",
    aboutIntroBody:
      "Indian exam and government portals (SSC, UPSC, BPSC, NTA NEET/JEE, PAN Protean, Passport Seva) reject uploads that miss exact pixel dimensions. Photo Crop & Resize lets you dial in exact width and height with 300 DPI calibration in seconds.",
    advantagesHeading: "Why Cyber Cafés Rely on Photo Crop & Resize",
    advantages: [
      "Exact pixel, mm, cm, and inch dimension presets for SSC, UPSC & PAN",
      "Real-time preview with sharp facial detail and legible signature strokes",
      "Instant JPG/PNG export ready for portal upload",
      "Zero server uploads — applicant photos stay completely private",
    ],
    tableHeading: "Technical Specifications and Calibrated Standards",
    tableHeaders: ["Parameter", "Specification", "Counter Operator Benefit"],
    tableRows: [
      {
        col1: "Measurement Units",
        col2: "px, mm, cm, inch presets",
        col3: "Matches every Indian exam portal spec",
      },
      {
        col1: "Privacy Guarantee",
        col2: "100% Ephemeral Browser RAM",
        col3: "Zero upload of applicant documents",
      },
      {
        col1: "DPI Calibration",
        col2: "72 to 300 DPI Scaling",
        col3: "Compliant with PAN & Passport forms",
      },
    ],
    tipText:
      "Keep 'Maintain Aspect Ratio' enabled for portraits to avoid stretching faces, or pick PAN (213×213) / SSC (413×531) presets.",
    focusTags: [
      "Photo Editing",
      "Image Resizing",
      "Crop Tool",
      "Online Utilities",
      "Photo Processing",
      "DPI Settings",
    ],
    howToTitle: "How to Use Photo Crop & Resize",
    howToSubtitle: "Resize any photo or signature to exact dimensions in 3 steps.",
    steps: [
      {
        step: "Step 1",
        title: "Upload Image",
        desc: "Select the applicant's photo or signature scan from your device.",
      },
      {
        step: "Step 2",
        title: "Adjust and Align",
        desc: "Enter exact target pixels or pick PAN/SSC presets and preview live.",
      },
      {
        step: "Step 3",
        title: "Export and Print",
        desc: "Download the resized JPG/PNG instantly for portal submission.",
      },
    ],
    howToProTip:
      "Pro Printing Tip for Lab Quality: Verify output KB size shown in the preview bar before uploading to exam portals.",
    specs: [
      { label: "MEASUREMENT UNITS", value: "px, mm, cm, inch", badge: "Precise" },
      { label: "PRIVACY GUARANTEE", value: "100% Browser RAM", badge: "Private" },
      { label: "DPI CALIBRATION", value: "Up to 300 DPI", badge: "Calibrated" },
      { label: "ASPECT RATIO PRESETS", value: "PAN, SSC, UPSC, Custom", badge: "Versatile" },
      { label: "REAL-TIME PREVIEW", value: "Instant Live Render", badge: "User-Friendly" },
      { label: "FILE FORMAT SUPPORT", value: "JPEG, PNG, WEBP, BMP", badge: "Compatible" },
    ],
    faqs: [
      {
        q: "What formats can I upload?",
        a: "You can upload JPEG, PNG, WEBP, and BMP images directly from your device.",
      },
      {
        q: "Is there a limit on file sizes?",
        a: "Images up to 15 MB are supported smoothly in browser memory.",
      },
      {
        q: "Can I adjust the DPI settings?",
        a: "Yes. Preset sizes like PAN (213×213 px) and SSC (413×531 px) are pre-calibrated for 300 DPI requirements.",
      },
      {
        q: "Are customer files uploaded to your servers?",
        a: "No. All resizing runs locally inside your browser.",
      },
      {
        q: "What if I make a mistake while cropping?",
        a: "Click Reset Photo anytime to restore or upload a fresh image without losing your presets.",
      },
      {
        q: "Is the tool free to use?",
        a: "Yes, it is 100% free with unlimited daily usage.",
      },
      {
        q: "Can I use this tool on my mobile device?",
        a: "Yes. The responsive workspace works on Android, iOS, tablets, and desktop PCs.",
      },
    ],
    relatedSlugs: [
      "4x6-photo-print",
      "4x6-photos-on-a4",
      "a4-photo-print",
      "joint-photo-maker",
    ],
  },

  "cv-resume-maker": {
    badgeLabel: "Documents",
    h1: "CV & Resume Maker",
    subtitle:
      "Create professional CVs and resumes effortlessly with our online tool, featuring customizable templates and instant PDF downloads.",
    trustPills: [
      "100% Client-Side Safe",
      "True 300 DPI Output",
      "Epson & Canon Calibrated",
    ],
    workspaceTabs: [],
    aboutTitle: "About CV & Resume Maker",
    aboutSubtitle:
      "Engineered for speed, mathematical accuracy, and maximum print shop reliability.",
    aboutIntroHeading: "Create Print-Ready Resumes in Under 3 Minutes",
    aboutIntroBody:
      "Walk-in customers frequently need a clean, well-formatted resume for private jobs, interviews, or walk-in drives. CV & Resume Maker eliminates Word formatting headaches with 5 industry presets, 4 theme accents, single/2-column layouts, and a strict 1-page A4 live preview.",
    advantagesHeading: "Why Cyber Cafés Use CV & Resume Maker",
    advantages: [
      "5 Industry Presets (Finance, Retail/Sales, IT/Tech, Office Clerk, Fresher)",
      "4 Accent Themes (Emerald, Navy, Slate, Burgundy) & Single/2-Column layouts",
      "Dynamic Work Experience (+ Add Role) and Education (+ Add Degree) builders",
      "Optional passport photo upload directly into the A4 header",
      "100% local browser processing — candidate data stays private",
    ],
    tableHeading: "Technical Specifications and Calibrated Standards",
    tableHeaders: ["Parameter", "Specification", "Counter Operator Benefit"],
    tableRows: [
      {
        col1: "Design Architecture",
        col2: "Executive Clean (Single & 2-Column)",
        col3: "Professional A4 layout with zero effort",
      },
      {
        col1: "ATS Compatibility",
        col2: "Structured IBM Plex Sans Text",
        col3: "High readability for recruiters & ATS",
      },
      {
        col1: "Privacy",
        col2: "100% Ephemeral Browser RAM",
        col3: "Candidate details never leave your PC",
      },
    ],
    tipText:
      "Click 'Download A4 PDF' or '1-Click Print' and disable 'Headers and Footers' in Chrome's print dialog for a clean studio-grade resume PDF.",
    focusTags: [
      "Resume Builder",
      "CV Generator",
      "Document Creation",
      "Online Resume",
      "Professional CV",
      "Job Application",
    ],
    howToTitle: "How to Use CV & Resume Maker",
    howToSubtitle: "Build and print a clean resume in three simple steps.",
    steps: [
      {
        step: "Step 1",
        title: "Choose Preset & Details",
        desc: "Pick an industry preset and enter the candidate's personal details and summary.",
      },
      {
        step: "Step 2",
        title: "Calibrate and Adjust",
        desc: "Add Work Experience, Education, Skills, accent theme, and optional photo.",
      },
      {
        step: "Step 3",
        title: "Export and Print",
        desc: "Verify the strict 1-Page A4 preview and click 1-Click Print or Download A4 PDF.",
      },
    ],
    howToProTip:
      "Pro Printing Tip for Lab Quality: Keep bullet points concise so the entire resume fits cleanly on one A4 page.",
    specs: [
      { label: "DESIGN ARCHITECTURE", value: "Executive Single & 2-Column", badge: "Clean" },
      { label: "ATS COMPATIBILITY", value: "IBM Plex Sans Structured", badge: "ATS Friendly" },
      { label: "PRIVACY", value: "100% Browser RAM Only", badge: "Private" },
      { label: "OUTPUT FORMAT", value: "A4 Print / Save as PDF", badge: "High Quality" },
      { label: "CUSTOMIZATION OPTIONS", value: "4 Accents, 3 Line Spacings", badge: "Flexible" },
      { label: "TEMPLATE VARIETY", value: "5 Industry Presets", badge: "Diverse" },
    ],
    faqs: [
      {
        q: "Can I upload my photo to the CV?",
        a: "Yes. Click 'Show Photo' under Theme & Layout and upload any JPG or PNG portrait.",
      },
      {
        q: "What types of templates are available?",
        a: "You can switch between Single Column (Executive) and 2-Column (Modern Split) with 4 accent colors and 5 industry presets.",
      },
      {
        q: "Is the CV compatible with ATS systems?",
        a: "Yes. Clean section headings and standard typography ensure strong ATS readability.",
      },
      {
        q: "How do I download my finished CV?",
        a: "Click 'Download A4 PDF' or '1-Click Print' and select 'Save as PDF' in your browser print dialog.",
      },
      {
        q: "Is my data secure when using this tool?",
        a: "Yes. All personal details remain strictly inside your browser with zero server storage.",
      },
      {
        q: "Can I edit my CV after downloading?",
        a: "Yes, keep the tab open to make instant edits, or copy plain text with 'Copy Text'.",
      },
      {
        q: "What if I need help using the tool?",
        a: "Pick any Industry Preset in Step 1 to auto-fill a complete sample resume that you can customize in seconds.",
      },
    ],
    relatedSlugs: [
      "delete-pdf-pages",
      "document-scanner-pdf",
      "image-compressor",
      "job-application-maker",
    ],
  },
  "aadhaar-pan-mask-tool": {
    badgeLabel: "ID CARDS • 100% PRIVATE",
    h1: "Aadhaar / PAN Mask Tool",
    subtitle:
      "Securely mask the first 8 digits of Aadhaar or sensitive PAN characters, add custom KYC watermarks, and export top-aligned A4 print sheets — 100% locally in your browser.",
    trustPills: [
      "UIDAI Compliant Masking",
      "Custom KYC Watermark",
      "Top-Aligned A4 Print",
    ],
    workspaceTabs: [
      "100% Private (In-Browser)",
      "Aadhaar / PAN Masking",
      "KYC Watermark",
      "A4 Print & PDF",
    ],
    aboutTitle: "About Aadhaar / PAN Mask Tool",
    aboutSubtitle:
      "Protect customer privacy for bank KYC, SIM activation, hotel check-in, and rental verification.",
    aboutIntroHeading: "Why Masked Aadhaar & KYC Watermarks Matter",
    aboutIntroBody:
      "Under UIDAI guidelines, sharing an unmasked Aadhaar exposes the full 12-digit number unnecessarily. Cyber cafes and CSC centers can mask the first 8 digits (XXXX-XXXX-1234) and stamp a purpose-specific KYC watermark before printing or handing over copies.",
    advantagesHeading: "Key Benefits for Cyber Cafes & Operators",
    advantages: [
      "Instant brush or preset-box masking over Aadhaar/PAN numbers.",
      "Optional diagonal KYC watermark (e.g., 'FOR BANK KYC ONLY') with adjustable opacity.",
      "Zero server uploads — sensitive customer IDs stay strictly in local browser memory.",
      "Top-aligned A4 PDF and 300 DPI PNG output ready for Epson/Canon printers.",
    ],
    tableHeading: "Masking & Watermark Comparison",
    tableHeaders: ["Document Type", "Recommended Masking", "Output Format"],
    tableRows: [
      {
        col1: "Aadhaar / e-Aadhaar",
        col2: "Hide first 8 digits, keep last 4 visible",
        col3: "Top-Aligned A4 PDF / PNG",
      },
      {
        col1: "PAN Card",
        col2: "Mask QR/Photo or stamp KYC purpose",
        col3: "300 DPI Print Sheet",
      },
      {
        col1: "Voter ID / DL",
        col2: "Custom blackout boxes + date watermark",
        col3: "A4 Print Ready",
      },
    ],
    tipText:
      "Always confirm with the customer whether they need the last 4 digits visible for bank or SIM KYC verification.",
    howToTitle: "How to Use Aadhaar / PAN Mask Tool",
    howToSubtitle: "Mask and print secure KYC copies in three quick steps.",
    steps: [
      {
        step: "Step 1",
        title: "Upload ID Image or PDF",
        desc: "Select the customer's Aadhaar, PAN, or e-Aadhaar PDF/image directly from your computer.",
      },
      {
        step: "Step 2",
        title: "Apply Mask & Watermark",
        desc: "Draw mask boxes over sensitive digits and add a custom KYC purpose watermark.",
      },
      {
        step: "Step 3",
        title: "Print or Download A4 PDF",
        desc: "Export a clean, top-aligned A4 sheet or high-resolution PNG for instant counter printing.",
      },
    ],
    howToProTip:
      "Use the preset KYC watermark text like 'FOR SIM KYC ONLY - DO NOT MISUSE' to protect customers against unauthorized document reuse.",
    specs: [
      { label: "Input Formats", value: "JPG, PNG, WEBP, PDF", badge: "Multi-Format" },
      { label: "Masking Modes", value: "Blackout Box & Blur", badge: "Precision" },
      { label: "KYC Watermark", value: "Custom Text & Opacity", badge: "Included" },
      { label: "Output Resolution", value: "300 DPI A4 / PNG", badge: "Print Ready" },
      { label: "Privacy Guarantee", value: "100% Client-Side RAM", badge: "Zero Upload" },
      { label: "Printer Support", value: "Epson, Canon, HP", badge: "Calibrated" },
    ],
    faqs: [
      {
        q: "Is a masked Aadhaar valid for KYC and verification?",
        a: "Yes, UIDAI officially recommends Masked Aadhaar (where the first 8 digits are hidden and only the last 4 digits are visible) for general verification, hotel check-ins, and non-DBT KYC.",
      },
      {
        q: "Are customer Aadhaar or PAN files uploaded to a server?",
        a: "No. All masking, watermarking, and PDF generation run 100% inside your browser's local memory.",
      },
      {
        q: "Can I add a custom watermark like 'For Bank KYC Only'?",
        a: "Yes, you can type any custom watermark phrase and adjust its angle and opacity before exporting.",
      },
      {
        q: "Does it support password-protected e-Aadhaar PDFs?",
        a: "Yes, you can unlock e-Aadhaar PDFs directly in the browser using the 8-character password (first 4 letters of name in CAPS + birth year).",
      },
      {
        q: "Can I print directly on A4 paper from my counter printer?",
        a: "Yes, click Print or Download A4 PDF for top-aligned A4 output calibrated for Epson, Canon, and HP printers.",
      },
      {
        q: "Is there any limit on how many IDs I can mask?",
        a: "No limit. You can process as many customer documents as needed throughout the day.",
      },
    ],
    relatedSlugs: [
      "pvc-auto-crop",
      "id-card-print",
      "smart-id-card-scanner",
      "aadhaar-pan-slip-print",
    ],
  },
  "aadhaar-pan-slip-print": {
    badgeLabel: "ID CARDS • COUNTER UTILITY",
    h1: "Aadhaar / PAN Slip Print Layout",
    subtitle:
      "Generate and print clean Aadhaar enrolment, PAN acknowledgement, e-Shram, and Cyber Cafe receipt slips with Top 1, Dual, or Quad A4 layouts and custom shop stamp.",
    trustPills: [
      "Top 1 / Dual / Quad A4",
      "Custom Cyber Cafe Stamp",
      "300 DPI Crisp Text",
    ],
    workspaceTabs: [
      "Aadhaar / PAN / e-Shram",
      "Top 1, Dual & Quad",
      "Shop Stamp & Date",
      "A4 Print & PDF",
    ],
    aboutTitle: "About Aadhaar / PAN Slip Print Layout",
    aboutSubtitle:
      "Save A4 paper and hand customers neat acknowledgement slips with your Cyber Cafe stamp.",
    aboutIntroHeading: "Professional Customer Slips for Daily Counter Work",
    aboutIntroBody:
      "Customers applying for Aadhaar updates, PAN cards, e-Shram, or government forms always expect a clean receipt or acknowledgement slip. This tool formats crisp slips with Top 1, Dual, or Quad A4 placement so you never waste an entire sheet for one small receipt.",
    advantagesHeading: "Why Cyber Cafes Use Slip Print Layout",
    advantages: [
      "Built-in presets for Aadhaar, PAN Card, e-Shram, and custom Cyber Cafe receipts.",
      "Top 1, Dual (2-up), and Quad (4-up) A4 layouts to maximize paper savings.",
      "Automatic shop stamp and date header so every customer knows where they applied.",
      "Instant 1-click browser print and downloadable A4 PDF.",
    ],
    tableHeading: "Slip Layout Options",
    tableHeaders: ["Layout Mode", "Slips Per A4 Sheet", "Best Use Case"],
    tableRows: [
      {
        col1: "Top 1 (Single)",
        col2: "1 Slip (Top-Aligned)",
        col3: "Quick single receipt, reuse bottom paper",
      },
      {
        col1: "Dual (2-Up)",
        col2: "2 Slips",
        col3: "Office copy + Customer copy on one sheet",
      },
      {
        col1: "Quad (4-Up)",
        col2: "4 Slips",
        col3: "Bulk camp or school batch receipts",
      },
    ],
    tipText:
      "Enable the Cyber Cafe Stamp option with your shop name and mobile number to turn every receipt into repeat-customer marketing.",
    howToTitle: "How to Use Aadhaar / PAN Slip Print Layout",
    howToSubtitle: "Prepare and print customer acknowledgement slips in seconds.",
    steps: [
      {
        step: "Step 1",
        title: "Choose Slip Preset",
        desc: "Select Aadhaar, PAN Card, e-Shram, or Cyber Cafe Receipt from the preset tabs.",
      },
      {
        step: "Step 2",
        title: "Enter Reference & Shop Stamp",
        desc: "Fill in the customer name, acknowledgement/EID number, and your shop stamp details.",
      },
      {
        step: "Step 3",
        title: "Pick Layout & Print",
        desc: "Choose Top 1, Dual, or Quad A4 layout and click Print or Download PDF.",
      },
    ],
    howToProTip:
      "Use Dual mode when you want to keep one signed counter copy and hand the second copy to the customer.",
    specs: [
      { label: "Slip Presets", value: "Aadhaar, PAN, e-Shram, Cafe", badge: "4 Presets" },
      { label: "A4 Layouts", value: "Top 1, Dual (2), Quad (4)", badge: "Paper Saver" },
      { label: "Shop Branding", value: "Custom Stamp & Phone", badge: "Included" },
      { label: "Output Format", value: "A4 PDF & Direct Print", badge: "300 DPI" },
      { label: "Privacy", value: "100% Local Browser", badge: "Zero Upload" },
      { label: "Paper Size", value: "Standard A4 (210×297 mm)", badge: "Universal" },
    ],
    faqs: [
      {
        q: "Can I print a single slip at the top of an A4 page without wasting the sheet?",
        a: "Yes, Top 1 mode places the slip cleanly at the top of the A4 page so you can reuse the lower half later.",
      },
      {
        q: "Can I add my Cyber Cafe name and phone number on the slip?",
        a: "Yes, the built-in Shop Stamp field prints your cafe name, address/phone, and date right on the slip.",
      },
      {
        q: "What is Dual vs Quad layout?",
        a: "Dual places 2 identical or paired slips on one A4 sheet, while Quad places 4 slips for high-volume days.",
      },
      {
        q: "Does it work with thermal or standard inkjet/laser printers?",
        a: "It is calibrated for standard A4 inkjet and laser printers (Epson, Canon, HP, Brother).",
      },
      {
        q: "Is customer acknowledgement data stored online?",
        a: "No, everything stays locally in your browser and clears when you close or reset the tab.",
      },
      {
        q: "Can I upload a screenshot of an acknowledgement slip instead?",
        a: "For cropping/printing scanned slips, you can also pair this with Smart ID Card Scanner or PVC Auto Crop.",
      },
    ],
    relatedSlugs: [
      "aadhaar-pan-mask-tool",
      "id-card-print",
      "pvc-auto-crop",
      "smart-id-card-scanner",
    ],
  },
  "pro-id-maker": {
    badgeLabel: "ID CARDS • STUDIO CREATOR",
    h1: "Pro ID Card Creator",
    subtitle:
      "Design professional School, College, Coaching, Staff, and Event ID cards with Vertical/Horizontal CR-80 layouts, 6 themes, QR/Barcode, and 300 DPI A4 print sheets.",
    trustPills: [
      "CR-80 (54×86 & 86×54 mm)",
      "Auto QR & Barcode",
      "Front & Back A4 Print",
    ],
    workspaceTabs: [
      "School / College / Staff",
      "6 Color Themes",
      "Auto QR & Barcode",
      "300 DPI A4 Print",
    ],
    aboutTitle: "About Pro ID Card Creator",
    aboutSubtitle:
      "Everything Cyber Cafes and print shops need to design and print custom institution ID cards.",
    aboutIntroHeading: "Instant CR-80 ID Card Designing Without Photoshop",
    aboutIntroBody:
      "Schools, coaching centers, offices, and local events regularly ask Cyber Cafes for custom ID cards. Pro ID Card Creator gives you ready-made templates, photo & logo upload, automatic QR or Code-128 barcodes, and exact CR-80 A4 print sheets without needing CorelDraw or Photoshop.",
    advantagesHeading: "Features Built for Print Shops",
    advantages: [
      "5 instant presets: School ID, College ID, Coaching ID, Visitor/Staff ID, and Event Pass.",
      "Switch between Vertical (54×86 mm) and Horizontal (86×54 mm) CR-80 sizes in 1 click.",
      "Automatic QR Code or Code-128 Barcode generated from the card holder's ID details.",
      "Export separate 300 DPI Front/Back PNGs or a top-aligned A4 PDF sheet.",
    ],
    tableHeading: "Supported ID Card Formats",
    tableHeaders: ["Orientation", "Exact CR-80 Size", "300 DPI Pixel Canvas"],
    tableRows: [
      {
        col1: "Vertical Portrait",
        col2: "54.0 × 85.6 mm",
        col3: "638 × 1016 px",
      },
      {
        col1: "Horizontal Landscape",
        col2: "85.6 × 54.0 mm",
        col3: "1016 × 638 px",
      },
    ],
    tipText:
      "Use 'Front + Back (1 Set)' on A4 when printing single PVC cards, or '4 Front Copies' when batch-printing lanyard passes.",
    howToTitle: "How to Use Pro ID Card Creator",
    howToSubtitle: "Create and print custom CR-80 ID cards in three simple steps.",
    steps: [
      {
        step: "Step 1",
        title: "Pick Preset & Orientation",
        desc: "Choose School, College, Coaching, Staff, or Event preset and select Vertical or Horizontal.",
      },
      {
        step: "Step 2",
        title: "Upload Photo, Logo & Fill Details",
        desc: "Add the holder photo, organization logo, name, ID number, and QR/Barcode preference.",
      },
      {
        step: "Step 3",
        title: "Print or Download A4 PDF",
        desc: "Download 300 DPI Front/Back PNGs or print a top-aligned A4 sheet directly.",
      },
    ],
    howToProTip:
      "Upload a square transparent PNG logo for the cleanest header badge on dark theme colors.",
    specs: [
      { label: "Card Standard", value: "CR-80 (54×86 / 86×54 mm)", badge: "ISO 7810" },
      { label: "Templates", value: "School, College, Coaching, Staff", badge: "5 Presets" },
      { label: "Codes Supported", value: "QR Code & Code-128 Barcode", badge: "Dynamic" },
      { label: "Color Themes", value: "6 Studio Palettes", badge: "Customizable" },
      { label: "Export Resolution", value: "300 DPI PNG & A4 PDF", badge: "Print Sharp" },
      { label: "Privacy", value: "100% Client-Side Browser", badge: "Zero Upload" },
    ],
    faqs: [
      {
        q: "Are the generated ID cards exact CR-80 PVC pouch size?",
        a: "Yes, both Vertical (54 × 85.6 mm) and Horizontal (85.6 × 54 mm) match standard CR-80 PVC cards and lamination pouches.",
      },
      {
        q: "Can I design both Front and Back sides of the ID card?",
        a: "Yes, toggle 'Include Back Side' to customize address, emergency instructions, and verification codes on the back.",
      },
      {
        q: "Does the QR code update automatically?",
        a: "Yes, the QR code or Code-128 barcode updates live whenever you edit the ID number, holder name, or phone.",
      },
      {
        q: "Can I print multiple copies on one A4 sheet?",
        a: "Yes, you can choose Front + Back (1 Set), 2 Front Copies, or 4 Front Copies per A4 sheet.",
      },
      {
        q: "Do I need Photoshop or CorelDraw to use this?",
        a: "No, everything runs directly in your browser with instant PNG and A4 PDF export.",
      },
      {
        q: "Are student or employee photos uploaded anywhere?",
        a: "No, all images and text stay 100% inside your browser's local memory.",
      },
    ],
    relatedSlugs: [
      "smart-id-maker",
      "id-card-print",
      "pvc-auto-crop",
      "smart-id-card-scanner",
    ],
  },
  "smart-id-maker": {
    badgeLabel: "ID CARDS • SMART MAKER",
    h1: "Smart ID Maker",
    subtitle:
      "Fast, smart ID card generator for Schools, Coaching Institutes, Visitors, and Staff — complete with auto QR/Barcode, 6 color themes, and 300 DPI A4 print output.",
    trustPills: [
      "Instant Smart Presets",
      "Front & Back + QR",
      "300 DPI A4 Print Ready",
    ],
    workspaceTabs: [
      "Smart Presets",
      "Vertical & Horizontal",
      "QR / Barcode",
      "A4 Print & PNG",
    ],
    aboutTitle: "About Smart ID Maker",
    aboutSubtitle:
      "Create crisp, uniform ID cards for students, visitors, and employees in under a minute.",
    aboutIntroHeading: "Built for Fast Counter & Institutional ID Printing",
    aboutIntroBody:
      "Smart ID Maker streamlines everyday ID creation for Cyber Cafes, coaching centers, and small businesses. Pick a template, upload the candidate photo, and export exact CR-80 front and back cards ready for PVC printing or lamination.",
    advantagesHeading: "Why Use Smart ID Maker",
    advantages: [
      "One-click presets for School, College, Coaching, Visitor, and Event passes.",
      "Built-in QR code and Code-128 barcode generation for attendance or gate check-in.",
      "6 high-contrast professional color themes with live canvas preview.",
      "Top-aligned A4 PDF layout to minimize paper wastage.",
    ],
    tableHeading: "Smart ID Maker Print Options",
    tableHeaders: ["Export Option", "Dimensions", "Recommended Use"],
    tableRows: [
      {
        col1: "Front + Back A4 PDF",
        col2: "210 × 297 mm (CR-80 Pair)",
        col3: "Standard laminated or PVC card printing",
      },
      {
        col1: "Front / Back PNG",
        col2: "638×1016 or 1016×638 px",
        col3: "Direct thermal PVC card printers",
      },
    ],
    tipText:
      "For thermal PVC card printers like Evolis or Fargo, download the separate 300 DPI Front and Back PNGs.",
    howToTitle: "How to Use Smart ID Maker",
    howToSubtitle: "Generate and print a complete ID card in three steps.",
    steps: [
      {
        step: "Step 1",
        title: "Choose Template & Theme",
        desc: "Select School, Coaching, Staff, or Event preset and pick your preferred color theme.",
      },
      {
        step: "Step 2",
        title: "Add Photo & Details",
        desc: "Upload candidate photo and organization logo, then enter name, ID number, and contact info.",
      },
      {
        step: "Step 3",
        title: "Export PNG or Print A4",
        desc: "Download 300 DPI PNGs or print the top-aligned A4 sheet immediately.",
      },
    ],
    howToProTip:
      "Keep 'Top-Aligned A4' enabled when printing one card at a time so the bottom of your A4 sheet stays clean.",
    specs: [
      { label: "Card Size", value: "CR-80 (54×86 / 86×54 mm)", badge: "ISO Standard" },
      { label: "Smart Presets", value: "5 Ready Templates", badge: "1-Click" },
      { label: "Verification", value: "QR Code & Barcode", badge: "Live Sync" },
      { label: "Resolution", value: "300 DPI Print Sharp", badge: "HD Output" },
      { label: "Export Formats", value: "PNG & A4 PDF", badge: "Instant" },
      { label: "Privacy", value: "100% Client-Side RAM", badge: "Zero Upload" },
    ],
    faqs: [
      {
        q: "How is Smart ID Maker different from manual editors?",
        a: "It pre-configures CR-80 proportions, typography, QR/barcodes, and A4 print alignment automatically so you never have to resize manually.",
      },
      {
        q: "Can I switch between Vertical and Horizontal ID cards?",
        a: "Yes, switch anytime between 54×86 mm Vertical and 86×54 mm Horizontal with one click.",
      },
      {
        q: "Can I add a custom school or company logo?",
        a: "Yes, upload any JPG or PNG logo and it will automatically appear in the card header.",
      },
      {
        q: "Is the QR code scannable?",
        a: "Yes, the generated QR code encodes the holder's ID number, name, organization, and phone number.",
      },
      {
        q: "Does it work offline after loading?",
        a: "Yes, all rendering happens in your browser without server round-trips.",
      },
      {
        q: "What paper should I use for printing?",
        a: "Use 180–260 GSM glossy photo paper for laminated cards or PVC inkjet tray sheets.",
      },
    ],
    relatedSlugs: [
      "pro-id-maker",
      "id-card-print",
      "pvc-auto-crop",
      "aadhaar-pan-mask-tool",
    ],
  },
  "4x6-photo-print": {
    badgeLabel: "PHOTO • 300 DPI STUDIO",
    h1: "4x6 Photo Print Maker",
    subtitle:
      "Prepare single or multiple 4x6 inch photos with border options and direct hardware print calibration for cyber cafes.",
    trustPills: [
      "100% Client-Side Safe",
      "True 300 DPI Output",
      "Epson & Canon Calibrated",
    ],
    workspaceTabs: [
      "100% In-Browser",
      "1 to 6 Photos",
      "4×6 Glossy Ready",
      "300 DPI Export",
    ],
    aboutTitle: "About 4x6 Photo Print Maker",
    aboutSubtitle:
      "Standard 4×6 inch (10×15 cm) glossy photo layout calibrated for Epson L805, L3210, and Canon Pixma printers.",
    aboutIntroHeading: "Fast 4×6 Inch Photo Layouts for Cyber Cafes",
    aboutIntroBody:
      "Printing single full-bleed 4×6 portraits, split 3×4 photos, 4 wallet-size prints, or 6 mini prints should not require opening heavy desktop photo editors. Upload up to 6 customer photos and export a true 300 DPI (1200 × 1800 px) sheet in seconds.",
    advantagesHeading: "Why Cyber Cafes Use 4x6 Photo Print Maker",
    advantages: [
      "Supports 1 Full (4×6), 2 Split (3×4), 4 Wallets (2×3), and 6 Mini Prints.",
      "Optional dashed scissor cut guides and adjustable outer margins.",
      "Fill Frame (crop) or Fit Entire Photo modes for any aspect ratio.",
      "Zero server uploads — all photo processing stays in local browser RAM.",
    ],
    tableHeading: "4×6 Print Sheet Presets",
    tableHeaders: ["Preset", "Photos Per 4×6 Sheet", "Best For"],
    tableRows: [
      { col1: "1 Full (4×6)", col2: "1 Photo", col3: "Standard studio portrait or postcard" },
      { col1: "2 Split (3×4)", col2: "2 Photos", col3: "Half-sheet family or ID prints" },
      { col1: "4 Wallets (2×3)", col2: "4 Photos", col3: "Wallet-size keepsakes & frames" },
      { col1: "6 Mini Prints", col2: "6 Photos", col3: "Stamp & mini album prints" },
    ],
    tipText:
      "Use 'Fit Entire Photo' when printing group or landscape shots so heads and edges are never cropped.",
    howToTitle: "How to Use 4x6 Photo Print Maker",
    howToSubtitle: "Prepare and print 4×6 glossy sheets in three easy steps.",
    steps: [
      { step: "Step 1", title: "Upload 1 to 6 Photos", desc: "Drag & drop, browse from device, or paste with Ctrl+V." },
      { step: "Step 2", title: "Select Grid & Margins", desc: "Choose 1 Full, 2 Split, 4 Wallets, or 6 Mini Prints and adjust margins." },
      { step: "Step 3", title: "Download or Print 300 DPI", desc: "Export 300 DPI JPG/PDF or print directly to your 4×6 photo tray." },
    ],
    howToProTip: "Set your printer dialog to '4x6 inch Glossy Photo Paper' with 100% scale (no shrink-to-fit).",
    specs: [
      { label: "Output Resolution", value: "300 DPI High-Definition Master", badge: "Verified" },
      { label: "Supported File Formats", value: "PDF, JPEG, PNG, WEBP, TIFF", badge: "Verified" },
      { label: "Paper Dimensions", value: "A4 (210 x 297 mm), 4x6 Inch (10 x 15 cm)", badge: "Verified" },
      { label: "Processing Architecture", value: "100% In-Browser HTML5 Canvas", badge: "Verified" },
      { label: "Data Security and Privacy", value: "Zero Server Storage, KYC Compliant", badge: "Verified" },
      { label: "Print Margin Alignment", value: "Top Margin Offset for Sheet Reuse", badge: "Verified" },
    ],
    faqs: [
      { q: "What file formats does the tool support?", a: "It supports JPG, PNG, WEBP, and standard browser image formats." },
      { q: "Is my data safe with this tool?", a: "Yes, 100% of image processing runs locally inside your browser without uploading to any server." },
      { q: "Can I print multiple photos at once?", a: "Yes, upload up to 6 photos or tile a single photo across 2, 4, or 6 slots." },
      { q: "How can I ensure my photos are correctly sized?", a: "The canvas is locked to 1200 × 1800 px (exact 4×6 inches at 300 DPI)." },
      { q: "What printers are compatible with this tool?", a: "Compatible with Epson L805/L3210, Canon Pixma G-series, and HP InkTank printers." },
      { q: "How does the top-alignment rule work?", a: "Margins and layouts keep prints cleanly positioned without wasted edge clipping." },
      { q: "Is there a limit to the number of prints I can make?", a: "No limit — print as many 4×6 sheets as your counter needs." },
    ],
    relatedSlugs: ["4x6-photos-on-a4", "a4-photo-print", "joint-photo-maker", "notary-photo-maker"],
  },
  "4x6-photos-on-a4": {
    badgeLabel: "PHOTO • TOP-SAVING A4",
    h1: "4x6 Photos on A4 Sheet",
    subtitle:
      "Combine multiple 4x6 inch photos onto a single A4 sheet with top alignment for efficient paper use and easy cutting.",
    trustPills: [
      "100% Client-Side Safe",
      "True 300 DPI Output",
      "Epson & Canon Calibrated",
    ],
    workspaceTabs: [
      "Dual 4×6 on A4",
      "Top-Saving Layout",
      "Cut Marks & Tones",
      "300 DPI PDF / JPG",
    ],
    aboutTitle: "About 4x6 Photos on A4 Sheet",
    aboutSubtitle:
      "Place two 4×6 prints or a 4-photo 2×2 grid onto a single A4 glossy sheet with scissor cut lines.",
    aboutIntroHeading: "Save Glossy Paper with Dual 4×6 A4 Layouts",
    aboutIntroBody:
      "Instead of feeding small 4×6 sheets one by one, many Cyber Cafes keep standard A4 glossy photo paper loaded. This studio lets you place two 4×6 photos (or a 2×2 grid) on A4 with exact cut guides, color tone presets, and top-saving alignment.",
    advantagesHeading: "Studio Capabilities",
    advantages: [
      "Swap slots, copy Photo 1 to both slots, or paste from clipboard (Ctrl+V).",
      "Choose Top-Saving, 2 Spread, or 4 Photos (2×2 Grid) in Portrait or Landscape.",
      "4 Color Tone presets: Original, Vivid & Crisp, Studio Warm, and B&W.",
      "Scissor dashed cut lines, solid lines, or borderless full-bleed options.",
    ],
    tableHeading: "A4 Arrangement Modes",
    tableHeaders: ["Arrangement", "Photos on A4", "Best Use Case"],
    tableRows: [
      { col1: "Top-Saving", col2: "2 × (4×6)", col3: "Clustered cleanly with minimal trim waste" },
      { col1: "2 Spread", col2: "2 × (4×6)", col3: "Evenly spaced top & bottom on A4" },
      { col1: "4 (2×2 Grid)", col2: "4 Photos", col3: "Bulk studio printing on single A4 sheet" },
    ],
    tipText:
      "Use 'Copy Photo 1 to Both' when a customer asks for two copies of the same 4×6 photograph.",
    howToTitle: "How to Use 4x6 Photos on A4 Sheet",
    howToSubtitle: "Arrange and print multiple 4×6 photos on A4 in three steps.",
    steps: [
      { step: "Step 1", title: "Load Top & Bottom Photos", desc: "Upload two separate photos or copy Photo 1 to both slots." },
      { step: "Step 2", title: "Pick Arrangement & Cut Guides", desc: "Select Top-Saving or 2×2 Grid, orientation, margin, and color tone." },
      { step: "Step 3", title: "Export 300 DPI JPG or PDF", desc: "Download true-scale A4 PDF/JPG or print directly." },
    ],
    howToProTip: "Enable 'Scissor Cut Line (Dashed)' for fast, straight paper-cutter trimming.",
    specs: [
      { label: "Output Resolution", value: "300 DPI High-Definition Master", badge: "Hardware Precision" },
      { label: "Supported File Formats", value: "PDF, JPEG, PNG, WEBP, TIFF", badge: "Multi-Format" },
      { label: "Paper Dimensions", value: "A4 (210 x 297 mm), 4x6 Inch", badge: "Standard Presets" },
      { label: "Processing Architecture", value: "100% In-Browser HTML5 Canvas", badge: "Zero Cloud Retention" },
      { label: "Data Security and Privacy", value: "Zero Server Storage, KYC Compliant", badge: "100% Private" },
      { label: "Print Margin Alignment", value: "Top Margin Offset for Sheet Reuse", badge: "Paper Saving Rule" },
    ],
    faqs: [
      { q: "What primary functions does this online tool provide for daily cyber cafe operations?", a: "It arranges two 4×6 photos or a 4-photo grid onto a single A4 sheet with cut guides and color enhancements." },
      { q: "Are customer documents, identity cards, or photographs uploaded to remote servers?", a: "No. Everything is processed locally in browser memory." },
      { q: "How does the Top Alignment Rule reduce photo paper waste and shop expenses?", a: "By clustering prints cleanly from the top, you maximize usable sheet area and avoid messy off-cuts." },
      { q: "What print resolutions, color settings, and paper formats are supported?", a: "300 DPI A4 Portrait/Landscape with Original, Vivid, Warm, and B&W color tones." },
      { q: "Is this online tool compliant with Indian government entrance exams and KYC norms?", a: "Yes, it outputs clean sRGB 300 DPI prints without altering customer identity details." },
    ],
    relatedSlugs: ["4x6-photo-print", "a4-photo-print", "joint-photo-maker", "notary-photo-maker"],
  },
  "a4-photo-print": {
    badgeLabel: "PHOTO • A4 MULTI-GRID",
    h1: "A4 Photo Print Sheet",
    subtitle:
      "Create multi-photo grids on A4 sheets with customizable margins and top-aligned paper saving. Perfect for efficient printing in cyber cafes.",
    trustPills: [
      "100% Client-Side Safe",
      "True 300 DPI Output",
      "Epson & Canon Calibrated",
    ],
    workspaceTabs: [
      "1 / 2 / 4 / 6 / 9 Grid",
      "Top-Aligned A4",
      "Custom Margins",
      "300 DPI PDF / JPG",
    ],
    aboutTitle: "About A4 Photo Print Sheet",
    aboutSubtitle:
      "Print 1 full A4, 2 A5, 4 (4×6), 6, or 9 wallet photos on a single A4 sheet.",
    aboutIntroHeading: "Flexible A4 Photo Tiling for Every Customer Request",
    aboutIntroBody:
      "Whether a customer wants one full-page A4 print, two A5 prints, four 4×6 prints, or a 9-photo wallet grid, A4 Photo Print Sheet builds a razor-sharp 2480 × 3508 px (300 DPI) master in one click.",
    advantagesHeading: "Key Features",
    advantages: [
      "5 instant A4 grid presets: 1 Full A4, 2 A5, 4 (4×6), 6 Multi-Grid, and 9 Wallet Grid.",
      "Adjustable outer margins from 0 mm (borderless) up to 15 mm.",
      "Dashed cut lines and Top-Aligned paper-saving mode.",
      "100% local HTML5 Canvas rendering — zero cloud uploads.",
    ],
    tableHeading: "A4 Grid Capacities",
    tableHeaders: ["Grid Preset", "Layout", "Recommended Paper"],
    tableRows: [
      { col1: "1 Full A4", col2: "1 × 1", col3: "180–260 GSM A4 Glossy" },
      { col1: "2 A5 Prints", col2: "1 × 2", col3: "A4 Glossy / Matte" },
      { col1: "4 (4×6) Grid", col2: "2 × 2", col3: "A4 Glossy Photo Paper" },
      { col1: "9 Wallet Grid", col2: "3 × 3", col3: "A4 Photo / Sticker Sheet" },
    ],
    tipText:
      "Upload multiple different photos at once and they will automatically populate each grid slot in order.",
    howToTitle: "How to Use A4 Photo Print Sheet",
    howToSubtitle: "Generate multi-photo A4 sheets in three steps.",
    steps: [
      { step: "Step 1", title: "Upload One or More Photos", desc: "Drop up to 9 photos or paste directly from clipboard." },
      { step: "Step 2", title: "Choose Grid & Margin", desc: "Pick 1, 2, 4, 6, or 9 grid layout and set outer margin." },
      { step: "Step 3", title: "Print or Download PDF/JPG", desc: "Export 300 DPI JPG/PDF or print directly on A4 paper." },
    ],
    howToProTip: "Keep Dashed Cut Guides enabled when printing 4, 6, or 9 photos on one A4 page.",
    specs: [
      { label: "Paper Size", value: "A4 (210 × 297 mm / 2480 × 3508 px @ 300 DPI)", badge: "Standard" },
      { label: "Alignment Standard", value: "Top Margin Paper-Saving Positioning", badge: "Eco-Print" },
      { label: "Data Privacy", value: "100% Local In-Browser Processing", badge: "Secure" },
      { label: "Output Resolution", value: "300 DPI", badge: "High Quality" },
      { label: "Customizable Margins", value: "Yes (0–15 mm)", badge: "Flexible" },
      { label: "User Interface", value: "Drag-and-Drop", badge: "User-Friendly" },
    ],
    faqs: [
      { q: "What format do I need to upload my images in?", a: "JPG, PNG, and WEBP images are all supported." },
      { q: "Can I adjust the size of the photos on the A4 sheet?", a: "Yes, switch between 1, 2, 4, 6, and 9 grid presets and adjust outer margins." },
      { q: "How does the top-alignment rule work?", a: "Prints start from the top margin so unused lower paper remains clean." },
      { q: "Is my data safe when using this tool?", a: "Yes, all processing runs locally in your browser without server storage." },
      { q: "What kind of printers can I use with this tool?", a: "Any standard A4 inkjet or laser printer (Epson, Canon, HP, Brother)." },
      { q: "Can I print directly from the tool?", a: "Yes, click 'Print Calibrated Sheet' to open the print-ready A4 PDF." },
    ],
    relatedSlugs: ["4x6-photo-print", "4x6-photos-on-a4", "joint-photo-maker", "notary-photo-maker"],
  },
  "joint-photo-maker": {
    badgeLabel: "PHOTO • COUPLE / JOINT",
    h1: "Joint Photo Maker",
    subtitle:
      "Merge two individual portrait photos into a seamless joint couple photo for marriage registration, joint bank accounts, and visa interviews.",
    trustPills: [
      "100% Client-Side Safe",
      "True 300 DPI Output",
      "Epson & Canon Calibrated",
    ],
    workspaceTabs: [
      "Person 1 + Person 2",
      "Name & Purpose Strip",
      "4 / 8 on A4 or 4×6",
      "300 DPI JPG / PDF",
    ],
    aboutTitle: "About Joint Photo Maker",
    aboutSubtitle:
      "Combine two separate portraits side-by-side for Pension/PPO, Ration Card, Marriage Certificate, and Joint Bank Accounts.",
    aboutIntroHeading: "Instant Joint Couple Photos Without Photoshop",
    aboutIntroBody:
      "Customers frequently bring two separate passport photos on WhatsApp for joint bank accounts, pension PPOs, ration cards, or marriage certificates. Joint Photo Maker aligns both portraits side-by-side with optional bottom name/purpose strips and outputs 4 or 8 copies on A4 or 2 copies on 4×6.",
    advantagesHeading: "Why Cyber Cafes Love Joint Photo Maker",
    advantages: [
      "Quick purpose chips: Pension / PPO, Ration Card, Marriage Cert, Joint Account.",
      "Choose White Divider, Boxed Frames, or Seamless side-by-side join.",
      "Print 4 on A4, 8 on A4, 2 on 4×6\", or download a Single Joint Photo.",
      "1-click Swap Persons button if left/right order needs flipping.",
    ],
    tableHeading: "Joint Photo Output Formats",
    tableHeaders: ["Sheet Preset", "Copies", "Common Use"],
    tableRows: [
      { col1: "4 on A4", col2: "4 Joint Photos", col3: "Standard bank & pension forms" },
      { col1: "8 on A4", col2: "8 Joint Photos", col3: "Marriage & ration card applications" },
      { col1: "2 on 4×6\"", col2: "2 Joint Photos", col3: "Quick 4×6 glossy studio print" },
      { col1: "Single Photo", col2: "1 Digital JPG", col3: "Online portal upload" },
    ],
    tipText:
      "Leave the Applicant Names field blank if the bank or department asks for a plain joint photo without text.",
    howToTitle: "How to Use Joint Photo Maker",
    howToSubtitle: "Merge and print joint couple photos in three steps.",
    steps: [
      { step: "Step 1", title: "Upload Person 1 & Person 2", desc: "Select both individual portraits and swap left/right if needed." },
      { step: "Step 2", title: "Add Names, Date & Divider", desc: "Optionally include names, scheme purpose chip, and divider style." },
      { step: "Step 3", title: "Select Sheet & Print", desc: "Choose 4 on A4, 8 on A4, 4×6, or Single JPG and export." },
    ],
    howToProTip: "Use 'White Divider' for clean separation when both portraits have dark clothing.",
    specs: [
      { label: "Standard Dimensions", value: "Joint Passport (2×2 in / 3×4 in)", badge: "Standard" },
      { label: "Alignment Standard", value: "Top-Aligned Paper-Saving Architecture", badge: "Eco-Print" },
      { label: "Data Privacy", value: "100% In-Browser Memory Processing", badge: "Private" },
      { label: "Output Format", value: "JPEG, PDF", badge: "Flexible" },
      { label: "Processing Speed", value: "Instantaneous Merging", badge: "Fast" },
      { label: "User Interface", value: "Intuitive Drag-and-Drop", badge: "User-Friendly" },
    ],
    faqs: [
      { q: "Can I merge any type of photo using the Joint Photo Maker?", a: "Yes, any JPG, PNG, or WEBP portrait photo can be merged side-by-side." },
      { q: "Is there a limit to the file size I can upload?", a: "Standard photos up to 15–20 MB work smoothly in your browser." },
      { q: "How do I ensure the merged photo meets official standards?", a: "Use the built-in 300 DPI A4 or 4×6 presets with White Divider or Boxed Frames." },
      { q: "Is my data secure while using this tool?", a: "Yes, photos never leave your computer." },
      { q: "What formats can I export the merged photo in?", a: "You can export a Single JPG, A4/4×6 JPG, or printable PDF sheet." },
      { q: "Can I adjust the position of the photos before merging?", a: "You can swap Person 1 and Person 2 anytime with the Swap button." },
    ],
    relatedSlugs: ["4x6-photo-print", "4x6-photos-on-a4", "a4-photo-print", "notary-photo-maker"],
  },
  "notary-photo-maker": {
    badgeLabel: "PHOTO • COURT & LEGAL",
    h1: "Notary & Legal Photo Maker",
    subtitle:
      "Format legal and notary photos with stamp margins and advocate seal guides, ensuring compliance and efficiency for your document needs.",
    trustPills: [
      "100% Client-Side Safe",
      "True 300 DPI Output",
      "Epson & Canon Calibrated",
    ],
    workspaceTabs: [
      "100% In-Browser Privacy",
      "Court & Registry Standard",
      "Top-Saving Paper Conservation",
    ],
    aboutTitle: "About Notary & Legal Photo Maker",
    aboutSubtitle:
      "Create attestation-ready bordered photos with dedicated notary seal clearance and deponent signature lines.",
    aboutIntroHeading: "Built for Court Affidavits, Sale Deeds & Registry Work",
    aboutIntroBody:
      "Legal affidavits, sale deeds, power of attorney, and notary attestations require space beside the applicant's photo for the Notary Public's round seal and advocate signature. This tool adds clean headers, seal clearance boxes, and signature lines automatically.",
    advantagesHeading: "Legal & Registry Benefits",
    advantages: [
      "Dedicated 'NOTARY SEAL & SIGN' clearance margin next to the portrait.",
      "Customizable header banner (e.g., NOTARY ATTESTED / AFFIDAVIT).",
      "Printed Applicant Name, Date, and Deponent Signature line below each photo.",
      "Top-aligned A4 layout (2, 4, or 6 copies) to save photo paper.",
    ],
    tableHeading: "Notary & Legal Formats",
    tableHeaders: ["Document Purpose", "Header Preset", "Seal Guide"],
    tableRows: [
      { col1: "Court Affidavit", col2: "NOTARY ATTESTED / AFFIDAVIT", col3: "Enabled (Right Margin)" },
      { col1: "Property Sale Deed", col2: "SELLER / BUYER REGISTRY", col3: "Enabled (Right Margin)" },
      { col1: "Self-Attested Copy", col2: "SELF ATTESTED PHOTO", col3: "Optional" },
    ],
    tipText:
      "Print on matte or semi-glossy photo paper so rubber stamp ink and ballpoint signatures dry cleanly without smudging.",
    howToTitle: "How to Use Notary & Legal Photo Maker",
    howToSubtitle: "Prepare court and notary attestation photos in three steps.",
    steps: [
      { step: "Step 1", title: "Upload Candidate Photo", desc: "Select or drop the applicant's portrait photo." },
      { step: "Step 2", title: "Set Header & Applicant Details", desc: "Enter court/notary header, applicant name, date, and seal guide toggle." },
      { step: "Step 3", title: "Print Top-Aligned A4 Sheet", desc: "Export 2, 4, or 6 copies as an A4 PDF or print directly." },
    ],
    howToProTip: "Choose Matte Photo Paper in printer settings for instant-dry notary ink absorption.",
    specs: [
      { label: "Legal Compliance", value: "Notary Embossment & Advocate Signature Clearance", badge: "Verified" },
      { label: "Paper Economy", value: "Top Half Clustered (Preserves Lower Sheet)", badge: "Eco-Print" },
      { label: "Privacy Policy", value: "Zero Server Storage (Local Client RAM)", badge: "Private" },
      { label: "Output Resolution", value: "300 DPI", badge: "High Quality" },
      { label: "Color Profile", value: "sRGB", badge: "Accurate Colors" },
      { label: "Processing Speed", value: "Instant", badge: "Fast" },
    ],
    faqs: [
      { q: "How does the Notary & Legal Photo Maker ensure compliance?", a: "It reserves an explicit Notary Seal & Advocate Signature margin beside the portrait along with a deponent signature strip." },
      { q: "Is my data secure when using this tool?", a: "Yes, all processing runs locally in browser RAM with zero server upload." },
      { q: "Can I use this tool for other types of photos?", a: "Yes, you can disable the seal guide and customize the header for any official attestation." },
      { q: "What file formats can I export my images to?", a: "Export as a 300 DPI A4 PDF or print directly." },
      { q: "What are the recommended printer settings for best results?", a: "Use A4 100% scale on Matte or Semi-Glossy paper so stamp ink does not smudge." },
    ],
    relatedSlugs: ["4x6-photo-print", "4x6-photos-on-a4", "a4-photo-print", "joint-photo-maker"],
  },
  "passport-photo-maker-hd": {
    badgeLabel: "PHOTO • ULTRA HD 600 DPI",
    h1: "Passport Size Photo Maker HD",
    subtitle:
      "Create high-definition passport photos with advanced calibration and paper-saving layouts. Perfect for cyber cafes and commercial photo studios.",
    trustPills: [
      "100% Client-Side Safe",
      "True 300 DPI Output",
      "Epson & Canon Calibrated",
    ],
    workspaceTabs: [
      "600→300 DPI HD",
      "ICAO Alignment",
      "4×6 & A4 Top-Saving",
      "Epson / Canon Ready",
    ],
    aboutTitle: "About Passport Size Photo Maker HD",
    aboutSubtitle:
      "Studio-grade supersampled passport photo maker for Indian, US, UK, Schengen, and exam portraits.",
    aboutIntroHeading: "Commercial Studio Sharpness in Your Browser",
    aboutIntroBody:
      "Passport Size Photo Maker HD processes portraits with crisp facial alignment, background cleanup, and exact 3.5 × 4.5 cm (India) or 2 × 2 inch (US/Visa) presets, tiling up to 8 copies on 4×6 or up to 30 copies on A4 glossy sheets.",
    advantagesHeading: "HD Studio Advantages",
    advantages: [
      "Exact Indian Passport (35×45 mm), PAN Card (25×35 mm), and US Visa (51×51 mm) presets.",
      "Brightness, contrast, and clean border strokes for scissor cutting.",
      "4×6 (6/8/12 photos) and A4 (top-aligned rows) paper-saving layouts.",
      "100% client-side — zero customer photos leave your computer.",
    ],
    tableHeading: "Passport Size Presets",
    tableHeaders: ["Country / Form", "Exact Size", "4×6 Sheet Capacity"],
    tableRows: [
      { col1: "India Passport / SSC", col2: "35 × 45 mm", col3: "8 on 4×6 / 30 on A4" },
      { col1: "PAN Card (UTIITSL/NSDL)", col2: "25 × 35 mm", col3: "12+ Photos" },
      { col1: "US Visa / OCI", col2: "51 × 51 mm (2×2 in)", col3: "6 Photos" },
    ],
    tipText:
      "Use 4×6 glossy paper with 8 copies for the fastest everyday Cyber Cafe passport turnaround.",
    howToTitle: "How to Use Passport Size Photo Maker HD",
    howToSubtitle: "Generate HD passport photo sheets in three steps.",
    steps: [
      { step: "Step 1", title: "Select Portrait Photograph", desc: "Upload a clear front-facing portrait from device or webcam." },
      { step: "Step 2", title: "Pick Size Preset & Copies", desc: "Choose India 35×45 mm or US 2×2 in, adjust brightness/border." },
      { step: "Step 3", title: "Print or Download HD Sheet", desc: "Export 300 DPI PNG/PDF for Epson, Canon, or HP printers." },
    ],
    howToProTip: "Enable a thin 1px border so white-background passport photos are easy to cut accurately.",
    specs: [
      { label: "Internal Supersampling", value: "600 DPI to 300 DPI Downsample", badge: "Ultra HD" },
      { label: "Privacy Guarantee", value: "Zero Server Storage (Local Engine)", badge: "Verified" },
      { label: "Paper Saving", value: "Top Margin Clustered Layout", badge: "Eco-Print" },
      { label: "Printer Compatibility", value: "Epson L805, L850, Canon Pixma, HP", badge: "Certified" },
      { label: "Output Resolution", value: "300 DPI High-Definition Master", badge: "Hardware Precision" },
      { label: "Supported File Formats", value: "PDF, JPEG, PNG, WEBP, TIFF", badge: "Multi-Format" },
    ],
    faqs: [
      { q: "Can I use the tool on my mobile device?", a: "Yes, the workspace is fully responsive on mobile, tablet, and desktop browsers." },
      { q: "What image formats are supported for upload?", a: "JPG, PNG, and WEBP images up to 15 MB are supported." },
      { q: "Is there a limit on the number of photos I can create?", a: "No limit — generate as many sheets as needed." },
      { q: "How do I ensure my photo meets the required specifications?", a: "Select the exact country or exam preset (e.g., 35×45 mm) before exporting." },
      { q: "What if my printer has issues with the output?", a: "Ensure printer scaling is set to 100% / Actual Size instead of Fit to Page." },
      { q: "Is my data safe while using this tool?", a: "Yes, all photo processing runs 100% locally in your browser." },
    ],
    relatedSlugs: ["4x6-photo-print", "4x6-photos-on-a4", "a4-photo-print", "joint-photo-maker"],
  },
  "passport-photo": {
    badgeLabel: "PHOTO • FAST WORKFLOW",
    h1: "Fast Passport Photo",
    subtitle:
      "Quickly create and print passport photos with this online tool, designed for efficiency at cyber cafes and digital service desks.",
    trustPills: [
      "100% Client-Side Safe",
      "True 300 DPI Output",
      "Epson & Canon Calibrated",
    ],
    workspaceTabs: [
      "< 30s Workflow",
      "Single & Strip Print",
      "Top-Saving A4 / 4×6",
      "100% Private",
    ],
    aboutTitle: "About Fast Passport Photo",
    aboutSubtitle:
      "Rapid passport photo sheet generator built for busy Cyber Cafe counters.",
    aboutIntroHeading: "Under-30-Second Passport Photo Printing",
    aboutIntroBody:
      "When customers are waiting in line for urgent passport or exam form photos, speed matters. Fast Passport Photo lets you upload a portrait, pick up to 8 copies on 4×6 or up to 30 on A4, and hit print in under 30 seconds.",
    advantagesHeading: "Speed & Accuracy Features",
    advantages: [
      "Instant presets for 35×45 mm (Indian Passport) and 2×2 inch (Visa).",
      "Single-strip or full-sheet 4×6 and A4 printing.",
      "Zero server upload — instant local browser rendering.",
      "Calibrated for Epson EcoTank and Canon Pixma printers.",
    ],
    tableHeading: "Quick Sheet Presets",
    tableHeaders: ["Sheet Size", "Photo Count", "Turnaround"],
    tableRows: [
      { col1: "4×6 Glossy", col2: "6 or 8 Photos", col3: "< 20 seconds" },
      { col1: "A4 Top Strip", col2: "5 or 10 Photos", col3: "< 25 seconds" },
      { col1: "Single Digital", col2: "1 Photo", col3: "Instant JPG" },
    ],
    tipText: "Use Top Strip printing on A4 when a customer only needs 4 or 5 urgent photos.",
    howToTitle: "How to Use Fast Passport Photo",
    howToSubtitle: "Create passport prints in three rapid steps.",
    steps: [
      { step: "Step 1", title: "Upload Portrait", desc: "Select a photo from your computer or paste from clipboard." },
      { step: "Step 2", title: "Pick Sheet & Copies", desc: "Choose 4×6 or A4 and select the number of copies." },
      { step: "Step 3", title: "Print or Download", desc: "Click Print or Download 300 DPI PNG/PDF." },
    ],
    howToProTip: "Keep brightness at +5% to +10% for slightly underexposed mobile camera portraits.",
    specs: [
      { label: "Turnaround Speed", value: "< 30 Seconds Total Workflow", badge: "Fastest" },
      { label: "Privacy", value: "100% Local In-Browser Processing", badge: "Private" },
      { label: "Alignment", value: "Top Margin Paper-Saving Alignment", badge: "Zero Waste" },
      { label: "Output Resolution", value: "High-Quality 300 DPI", badge: "Professional" },
      { label: "Image Format Support", value: "JPEG, PNG", badge: "Versatile" },
      { label: "Print Options", value: "Single and Strip Printing", badge: "Flexible" },
    ],
    faqs: [
      { q: "How do I upload my photo for processing?", a: "Click Select from Device, drag & drop, or paste with Ctrl+V." },
      { q: "What if my photo does not meet passport requirements?", a: "Use the crop and brightness/contrast sliders to adjust framing and lighting." },
      { q: "Is my photo stored on your servers?", a: "No, everything runs locally in your browser." },
      { q: "Can I adjust my photo after uploading?", a: "Yes, you can change size presets, borders, brightness, and copies anytime." },
      { q: "How fast can I get my passport photo?", a: "Under 30 seconds from upload to print-ready output." },
      { q: "What types of printers are compatible with this tool?", a: "All standard inkjet and laser photo printers (Epson, Canon, HP)." },
    ],
    relatedSlugs: ["4x6-photo-print", "4x6-photos-on-a4", "a4-photo-print", "joint-photo-maker"],
  },
  "photo-crop-resize": {
    badgeLabel: "PHOTO • EXAM & KYC PRESETS",
    h1: "Fast Photo Cropper",
    subtitle:
      "Fast Photo Cropper is an online tool that enables quick trimming and rotation of images, ideal for cyber cafes and studios needing efficient photo adjustments.",
    trustPills: [
      "100% Client-Side Safe",
      "True 300 DPI Output",
      "Epson & Canon Calibrated",
    ],
    workspaceTabs: [
      "100% In-Browser Privacy",
      "Exact mm / cm / px / inch",
      "Target KB Compression",
    ],
    aboutTitle: "About Fast Photo Cropper",
    aboutSubtitle:
      "Scale and trim applicant portraits, signatures, and documents to exact dimensions and target KB limits for SSC, UPSC, IBPS, and state portals.",
    aboutIntroHeading: "Instant Cropping & Target KB Sizing for Online Forms",
    aboutIntroBody:
      "Government exam portals reject photos and signatures that exceed strict pixel dimensions or KB file limits. Fast Photo Cropper lets you crop, resize in px/mm/cm/inch, and compress to an exact target KB size in milliseconds.",
    advantagesHeading: "Built for Exam Form Operators",
    advantages: [
      "Official exam presets for SSC, UPSC, IBPS, Railway, and Passport.",
      "Exact dimension lock in pixels, millimeters, centimeters, or inches.",
      "Target KB compression slider (e.g., 20 KB–50 KB for photos, 10 KB–20 KB for signatures).",
      "100% local in-memory engine (< 10 ms processing).",
    ],
    tableHeading: "Common Portal Photo & Signature Limits",
    tableHeaders: ["Exam / Portal", "Photo Size", "Target File Size"],
    tableRows: [
      { col1: "SSC / Railway", col2: "3.5 × 4.5 cm (200×230 px)", col3: "20 KB – 50 KB" },
      { col1: "UPSC / State PSC", col2: "350 × 350 px to 1000 px", col3: "20 KB – 300 KB" },
      { col1: "Signature Upload", col2: "140 × 60 px", col3: "10 KB – 20 KB" },
    ],
    tipText:
      "Always verify the final downloaded KB size shown right below the Export button before uploading to a government portal.",
    howToTitle: "How to Use Fast Photo Cropper",
    howToSubtitle: "Crop, resize, and compress in three quick steps.",
    steps: [
      { step: "Step 1", title: "Choose Photo or Signature", desc: "Upload or paste the applicant's photo, signature, or thumb impression." },
      { step: "Step 2", title: "Select Preset or Dimensions", desc: "Pick an exam preset or enter custom width/height and target KB." },
      { step: "Step 3", title: "Download Exact JPG/PNG", desc: "Save the resized, KB-verified image ready for portal upload." },
    ],
    howToProTip: "Keep Aspect Ratio locked when resizing full documents so text never looks stretched.",
    specs: [
      { label: "Speed", value: "Instantaneous Local Processing (< 10ms)", badge: "Lightning" },
      { label: "Privacy", value: "100% Client-Side In-Memory Engine", badge: "Private" },
      { label: "Output Quality", value: "High DPI (300)", badge: "Professional" },
      { label: "File Format Support", value: "JPG, PNG, BMP", badge: "Versatile" },
      { label: "User Interface", value: "Intuitive Drag-and-Drop", badge: "User-Friendly" },
      { label: "Real-Time Editing", value: "Instant Visual Feedback", badge: "Efficient" },
    ],
    faqs: [
      { q: "Is the Fast Photo Cropper easy to use?", a: "Yes, upload an image, choose a preset or dimensions, and download in seconds." },
      { q: "Are customer files uploaded to your servers?", a: "No, all cropping and compression happen locally in your browser." },
      { q: "What image formats does the tool support?", a: "JPG, PNG, WEBP, and BMP images are supported." },
      { q: "Can I rotate images using this tool?", a: "Yes, you can adjust orientation and framing before exporting." },
      { q: "How fast is the processing time?", a: "Under 10 milliseconds in browser memory." },
      { q: "Is there any cost to use the Fast Photo Cropper?", a: "No, it is free to use directly in your browser." },
    ],
    relatedSlugs: ["4x6-photo-print", "4x6-photos-on-a4", "a4-photo-print", "joint-photo-maker"],
  },
  "jpg-to-pdf": {
    badgeLabel: "DOCUMENTS • 100% PRIVATE",
    h1: "JPG to PDF",
    subtitle: "Convert and combine JPG/PNG photos into clean, print-ready PDF documents instantly with zero server uploads.",
    trustPills: ["100% In-Browser Privacy", "Zero Server Uploads", "Sarkari Portal Ready (< 2 MB)"],
    workspaceTabs: ["JPG / PNG / WebP", "300 DPI Vector PDF", "Multi-Page Combine", "Instant Download"],
    aboutTitle: "About JPG to PDF",
    aboutSubtitle: "Convert customer marksheets, Aadhaar scans, and certificates into a single clean A4 PDF.",
    aboutIntroHeading: "Fast & Private JPG to PDF Conversion",
    aboutIntroBody: "Government portals and CSC applications routinely require multi-page documents merged into a single PDF under 2 MB. Upload multiple JPG or PNG images and export a crisp A4 PDF directly in your browser.",
    advantagesHeading: "Key Benefits",
    advantages: [
      "Supports JPG, JPEG, PNG, and WebP images in a single batch.",
      "Standard A4 page sizing with clean margins.",
      "Zero server upload — safe for Aadhaar, PAN, and bank documents.",
      "Instant local conversion in under 2 seconds.",
    ],
    tableHeading: "Supported Image Inputs",
    tableHeaders: ["Format", "Output Page", "Best Use"],
    tableRows: [
      { col1: "JPG / JPEG", col2: "A4 Portrait PDF", col3: "Scanned certificates & IDs" },
      { col1: "PNG / WebP", col2: "A4 Portrait PDF", col3: "Screenshots & receipts" },
    ],
    tipText: "Sort your pages in order before exporting so marksheets and certificates appear cleanly.",
    howToTitle: "How to Use JPG to PDF",
    howToSubtitle: "Combine images into PDF in three steps.",
    steps: [
      { step: "Step 1", title: "Select Images", desc: "Upload one or more JPG/PNG files from your device." },
      { step: "Step 2", title: "Arrange & Configure", desc: "Verify page order and A4 orientation." },
      { step: "Step 3", title: "Download PDF", desc: "Save your print-ready PDF immediately." },
    ],
    howToProTip: "If a portal rejects large PDFs, compress the source photos first using Image Compressor to Target KB.",
    specs: [
      { label: "Privacy Guarantee", value: "100% Client-Side In-Memory", badge: "Private" },
      { label: "File Support", value: "JPG, JPEG, PNG, WebP to A4 PDF", badge: "Universal" },
      { label: "Speed", value: "Instant Local Conversion (< 2 Seconds)", badge: "Zero Delay" },
      { label: "Output Quality", value: "High Resolution, Print-Ready", badge: "Professional" },
      { label: "User Interface", value: "Easy Drag-and-Drop Upload", badge: "User-Friendly" },
      { label: "Batch Processing", value: "Multiple File Upload Capability", badge: "Efficient" },
    ],
    faqs: [
      { q: "Are customer files uploaded to your servers?", a: "No, conversion happens 100% inside your browser." },
      { q: "What image formats are supported for conversion?", a: "JPG, JPEG, PNG, and WebP are supported." },
      { q: "How long does the conversion process take?", a: "Typically under 2 seconds locally." },
      { q: "Can multiple images be converted at once?", a: "Yes, select multiple images to combine them into one PDF." },
      { q: "Is there a limit on the number of images I can convert?", a: "No hard limit; standard batches of 10–30 pages run smoothly." },
      { q: "What should I do if the output PDF quality is not satisfactory?", a: "Upload sharp original scans rather than heavily compressed thumbnails." },
    ],
    relatedSlugs: ["cv-resume-maker", "delete-pdf-pages", "document-scanner-pdf", "image-compressor"],
  },
  "jpg-to-pdf-converter": {
    badgeLabel: "DOCUMENTS • CONVERTER STUDIO",
    h1: "JPG to PDF Converter Studio",
    subtitle: "Convert JPG images to PDF documents seamlessly with drag-and-drop functionality and top-alignment for effective printing and paper saving.",
    trustPills: ["100% Client-Side Safe", "Top-Aligned A4", "Zero Server Storage"],
    workspaceTabs: ["HTML5 + PDF-Lib", "Top-Aligned A4", "Batch Upload", "Instant Export"],
    aboutTitle: "About JPG to PDF Converter Studio",
    aboutSubtitle: "Top-aligned A4 PDF builder for Cyber Cafes and CSC counters.",
    aboutIntroHeading: "Print-Ready PDF Documents Without Watermarks",
    aboutIntroBody: "Convert single or multiple JPG scans into standardized A4 PDFs with clean alignment and zero cloud retention.",
    advantagesHeading: "Studio Highlights",
    advantages: [
      "Client-side HTML5 Canvas and PDF-Lib engine.",
      "Top-aligned A4 paper-saving placement.",
      "Supports batch image uploads.",
      "Zero server uploads or watermarks.",
    ],
    tableHeading: "PDF Export Specs",
    tableHeaders: ["Setting", "Value", "Benefit"],
    tableRows: [
      { col1: "Page Format", col2: "A4 (210 × 297 mm)", col3: "Universal printer & portal fit" },
      { col1: "Privacy", col2: "Local Browser RAM", col3: "Safe for KYC docs" },
    ],
    tipText: "Use landscape photos cleanly — the converter scales them proportionally inside A4 margins.",
    howToTitle: "How to Use JPG to PDF Converter Studio",
    howToSubtitle: "Convert JPGs to PDF in three steps.",
    steps: [
      { step: "Step 1", title: "Upload JPG Images", desc: "Drag and drop or select images from your device." },
      { step: "Step 2", title: "Review Sequence", desc: "Check page ordering and orientation." },
      { step: "Step 3", title: "Export A4 PDF", desc: "Download the clean PDF instantly." },
    ],
    howToProTip: "Keep original high-contrast scans for crystal clear text in PDFs.",
    specs: [
      { label: "Processing Engine", value: "Client-Side HTML5 Canvas & PDF-Lib", badge: "Local" },
      { label: "Privacy Guarantee", value: "Zero Server Storage (100% Private)", badge: "Verified" },
      { label: "Paper Alignment", value: "Top-Aligned Paper-Saving A4", badge: "Eco-Print" },
      { label: "Output Format", value: "Standardized PDF", badge: "Standardized" },
      { label: "Compression Options", value: "Adjustable Quality", badge: "Flexible" },
      { label: "Image Editing", value: "Real-Time Controls", badge: "User-Friendly" },
    ],
    faqs: [
      { q: "Can I convert multiple JPG files into one PDF?", a: "Yes, batch upload combines all selected JPGs into one multi-page PDF." },
      { q: "Is there a limit to the file size I can upload?", a: "No server limits — runs directly in your browser memory." },
      { q: "Are customer files uploaded to your servers?", a: "No, everything stays on your computer." },
      { q: "How do I ensure my PDF is printed correctly?", a: "Print at 100% Actual Size on A4 paper." },
      { q: "Can I compress the PDF after conversion?", a: "Yes, use our PDF Compressor tool if needed." },
      { q: "Is there a mobile version of this tool?", a: "Yes, works on mobile and desktop browsers." },
    ],
    relatedSlugs: ["cv-resume-maker", "delete-pdf-pages", "document-scanner-pdf", "image-compressor"],
  },
  "merge-pdf": {
    badgeLabel: "DOCUMENTS • LOSSLESS MERGE",
    h1: "Merge PDF Documents",
    subtitle: "Combine multiple PDF files into one clean document with visual reordering and zero server uploads using this online tool.",
    trustPills: ["100% Private (In-Browser)", "Lossless PDF-Lib Engine", "Duplex Blank Spacer"],
    workspaceTabs: ["Multi-PDF Combine", "Reorder Pages", "Lossless Vector", "Instant Download"],
    aboutTitle: "About Merge PDF Documents",
    aboutSubtitle: "Combine Aadhaar, marksheets, income certificates, and application forms into one PDF.",
    aboutIntroHeading: "Lossless PDF Merging for CSC & Exam Uploads",
    aboutIntroBody: "Most scholarship and government portals accept only one combined PDF file. Merge PDF Documents combines multiple PDFs locally using PDF-Lib without degrading text sharpness.",
    advantagesHeading: "Key Features",
    advantages: [
      "Lossless vector PDF merging with PDF-Lib.",
      "Reorder documents before merging.",
      "Zero server uploads — 100% safe for sensitive documents.",
      "Instant local download.",
    ],
    tableHeading: "Merge Capabilities",
    tableHeaders: ["Feature", "Detail", "Advantage"],
    tableRows: [
      { col1: "Engine", col2: "PDF-Lib Local Vector", col3: "Zero quality loss" },
      { col1: "Privacy", col2: "In-Browser RAM", col3: "No cloud storage" },
    ],
    tipText: "Always keep your final merged PDF under the portal's MB limit (usually 1–2 MB).",
    howToTitle: "How to Use Merge PDF Documents",
    howToSubtitle: "Combine multiple PDFs in three steps.",
    steps: [
      { step: "Step 1", title: "Add PDF Documents", desc: "Select two or more PDF files from your computer." },
      { step: "Step 2", title: "Verify Order", desc: "Arrange PDFs in the exact sequence required." },
      { step: "Step 3", title: "Merge & Download", desc: "Export the single combined PDF instantaneously." },
    ],
    howToProTip: "Need to remove an unwanted page first? Use Delete PDF Pages before merging.",
    specs: [
      { label: "Privacy", value: "100% Local In-Browser Processing", badge: "Private" },
      { label: "File Size Limit", value: "Unlimited Local Processing Capacity", badge: "No Limits" },
      { label: "Speed", value: "Zero-Upload Instant Merging", badge: "Instant" },
      { label: "Output Format", value: "PDF", badge: "Standard" },
      { label: "User Interface", value: "Drag and Drop", badge: "User-Friendly" },
      { label: "Accessibility", value: "Web-Based Tool", badge: "Any Device" },
    ],
    faqs: [
      { q: "What types of files can I merge?", a: "Any standard PDF documents." },
      { q: "Are my files safe during the merge process?", a: "Yes, all merging happens locally in browser memory." },
      { q: "How do I reorder pages in my merged PDF?", a: "Arrange your uploaded PDFs in order before clicking Merge." },
      { q: "Is there a limit on the number of files I can merge?", a: "No artificial limit; merge as many PDFs as your browser memory handles." },
      { q: "Can I print the merged document directly?", a: "Yes, open the downloaded PDF and print at 100% scale." },
      { q: "What should I do if my PDF files are large?", a: "Use the PDF Compressor tool to reduce final file size." },
    ],
    relatedSlugs: ["cv-resume-maker", "delete-pdf-pages", "document-scanner-pdf", "image-compressor"],
  },
  "delete-pdf-pages": {
    badgeLabel: "DOCUMENTS • PAGE TRIMMER",
    h1: "Delete PDF Pages",
    subtitle: "Remove unwanted pages from PDF files effortlessly with our free online tool. No uploads required, ensuring complete privacy and instant results.",
    trustPills: ["100% Client-Side Privacy", "Lossless Vector Trimmer", "Instant Export"],
    workspaceTabs: ["Visual Page Trimmer", "Lossless PDF-Lib", "Zero Server Upload", "Instant Save"],
    aboutTitle: "About Delete PDF Pages",
    aboutSubtitle: "Remove blank, duplicate, or unwanted pages from multi-page PDFs.",
    aboutIntroHeading: "Clean Up Multi-Page PDFs in Seconds",
    aboutIntroBody: "Downloaded bank statements, e-books, or scanned bundles often have extra cover or blank pages. Remove only the pages you don't need while keeping all remaining pages vector-sharp.",
    advantagesHeading: "Why Operators Use Delete PDF Pages",
    advantages: [
      "Visual page selection to remove exact page numbers or ranges.",
      "Lossless PDF-Lib vector preservation.",
      "100% private in-browser execution.",
      "Instant download in under 1 second.",
    ],
    tableHeading: "Trimming Specs",
    tableHeaders: ["Capability", "Support", "Quality"],
    tableRows: [
      { col1: "Page Removal", col2: "Individual or Ranges", col3: "Lossless Vector" },
      { col1: "Security", col2: "Zero External Upload", col3: "100% Local" },
    ],
    tipText: "Check the page preview carefully before exporting so important annexures aren't removed.",
    howToTitle: "How to Use Delete PDF Pages",
    howToSubtitle: "Trim unwanted PDF pages in three steps.",
    steps: [
      { step: "Step 1", title: "Choose PDF Document", desc: "Upload your multi-page PDF file." },
      { step: "Step 2", title: "Select Pages to Keep/Delete", desc: "Specify the pages or range you want to remove." },
      { step: "Step 3", title: "Export Trimmed PDF", desc: "Download your clean PDF immediately." },
    ],
    howToProTip: "Pair with Merge PDF Documents to extract and combine specific pages from multiple files.",
    specs: [
      { label: "Privacy Architecture", value: "100% In-Browser Memory Processing", badge: "Private" },
      { label: "PDF Engine", value: "PDF-Lib WebAssembly Vector Engine", badge: "Lossless" },
      { label: "Output Speed", value: "Instantaneous Local Trimming (< 1s)", badge: "Instant" },
      { label: "User Interface", value: "Interactive and Intuitive Design", badge: "User-Friendly" },
      { label: "Supported Formats", value: "Standard PDF Files", badge: "Compatible" },
      { label: "Document Security", value: "No External Uploads", badge: "Secure" },
    ],
    faqs: [
      { q: "Is my PDF document stored on your servers?", a: "No, everything runs locally in your browser." },
      { q: "How long does it take to delete pages from a PDF?", a: "Under 1 second for most PDFs." },
      { q: "What types of PDFs can I edit?", a: "Any standard non-encrypted PDF file." },
      { q: "Can I recover deleted pages?", a: "Your original PDF file on disk is never modified." },
      { q: "Is there a limit to the size of the PDF I can upload?", a: "No server limit — works directly in browser memory." },
      { q: "Do I need to create an account to use this tool?", a: "No account needed." },
    ],
    relatedSlugs: ["cv-resume-maker", "document-scanner-pdf", "image-compressor", "job-application-maker"],
  },
  "pdf-to-jpg": {
    badgeLabel: "DOCUMENTS • 300 DPI EXTRACTOR",
    h1: "PDF to JPG Converter",
    subtitle: "Convert PDF pages into high-resolution JPG images effortlessly with DPI selection and no server uploads, ensuring privacy and efficiency.",
    trustPills: ["100% In-Browser Privacy", "Up to 300 DPI Studio Quality", "Page Range Selection"],
    workspaceTabs: ["150 & 300 DPI", "Visual Page Picker", "Range Select (1-3, 5)", "Instant JPG Export"],
    aboutTitle: "About PDF to JPG Converter",
    aboutSubtitle: "Extract individual or all PDF pages as high-resolution JPG images.",
    aboutIntroHeading: "Extract Crisp JPGs from Any PDF",
    aboutIntroBody: "Many online portals only accept JPG uploads for marksheets, caste certificates, or receipts that customers bring as PDFs. Convert PDF pages at 150 DPI (web) or 300 DPI (print) with visual page selection.",
    advantagesHeading: "Key Features",
    advantages: [
      "Choose 150 DPI Web or 300 DPI Print quality before extraction.",
      "Visual page thumbnails with All, None, Invert, and Range Select (e.g. 1-3, 5).",
      "100% local rendering using PDF.js — zero server upload.",
      "Download selected pages as crisp JPG files.",
    ],
    tableHeading: "DPI Quality Guide",
    tableHeaders: ["DPI Setting", "Resolution", "Best Use"],
    tableRows: [
      { col1: "150 DPI (Web)", col2: "~1240 × 1754 px", col3: "Fast online portal uploads" },
      { col1: "300 DPI (Print)", col2: "~2480 × 3508 px", col3: "Sharp counter printing & zooming" },
    ],
    tipText: "Use Range Select (e.g. 1-2, 4) when converting large 20-page PDFs to save only what you need.",
    howToTitle: "How to Use PDF to JPG Converter",
    howToSubtitle: "Extract JPG images from PDF in three steps.",
    steps: [
      { step: "Step 1", title: "Select DPI & Upload PDF", desc: "Pick 150 or 300 DPI and choose your PDF document." },
      { step: "Step 2", title: "Select Pages", desc: "Use All, None, Invert, or Range Select to pick pages." },
      { step: "Step 3", title: "Download Selected JPGs", desc: "Save high-resolution JPG images to your device." },
    ],
    howToProTip: "After extracting a JPG, use Image Compressor to Target KB if the portal has a strict 100 KB limit.",
    specs: [
      { label: "Resolution Presets", value: "150 DPI Web & 300 DPI Print", badge: "Calibrated" },
      { label: "Privacy Guarantee", value: "Zero Server Storage (Local Engine)", badge: "Secure" },
      { label: "Export Options", value: "Single or Multi-Page JPG Export", badge: "Flexible" },
      { label: "Supported Formats", value: "Standard PDF files", badge: "Compatible" },
      { label: "User Interface", value: "Visual Thumbnails & Range Select", badge: "User-Friendly" },
      { label: "Processing Speed", value: "Rapid Local Rendering", badge: "Efficient" },
    ],
    faqs: [
      { q: "Are customer files uploaded to your servers?", a: "No, PDF rendering happens 100% locally in your browser." },
      { q: "What is the maximum file size for conversion?", a: "No server limit; up to 30 pages render smoothly in browser memory." },
      { q: "Can I convert multiple PDFs at once?", a: "Upload one PDF at a time and pick any page range." },
      { q: "What DPI settings are available for output?", a: "150 DPI (Web) and 300 DPI (Print Quality)." },
      { q: "Is there a cost to use the PDF to JPG Converter?", a: "Free to use in your browser." },
      { q: "How do I ensure the best quality output?", a: "Select 300 DPI before uploading your PDF." },
      { q: "Can I use the tool on mobile devices?", a: "Yes, works on mobile and desktop browsers." },
    ],
    relatedSlugs: ["cv-resume-maker", "delete-pdf-pages", "document-scanner-pdf", "image-compressor"],
  },
  "image-compressor": {
    badgeLabel: "DOCUMENTS • TARGET KB ENGINE",
    h1: "Image Compressor to Target KB",
    subtitle: "Compress images to exact target sizes for portals, ensuring compliance with government exam requirements while maintaining quality.",
    trustPills: ["100% In-Browser Privacy", "Strict Target KB Ceiling", "Sarkari Portal Ready"],
    workspaceTabs: ["≤ 20KB Signature", "≤ 50KB Photo", "≤ 100KB Document", "Zero Server Upload"],
    aboutTitle: "About Image Compressor to Target KB",
    aboutSubtitle: "Hit exact 20 KB, 50 KB, 100 KB, or 200 KB limits for SSC, UPSC, NTA, and IBPS forms.",
    aboutIntroHeading: "Exact Target KB Compression Without Guesswork",
    aboutIntroBody: "Indian government exam portals enforce strict maximum file sizes like 20 KB for signatures and 50 KB for photos. Our iterative compression engine targets your exact KB ceiling while keeping text and faces readable.",
    advantagesHeading: "Exam Portal Compliance",
    advantages: [
      "Presets for 20 KB, 50 KB, 100 KB, and custom target KB.",
      "Live compressed preview with exact output KB readout.",
      "Zero server upload — customer documents stay private.",
      "Works on photos, signatures, marksheets, and certificates.",
    ],
    tableHeading: "Common Portal KB Limits",
    tableHeaders: ["Document", "Typical Portal Limit", "Recommended Setting"],
    tableRows: [
      { col1: "Signature", col2: "10 KB – 20 KB", col3: "18 KB Target" },
      { col1: "Passport Photo", col2: "20 KB – 50 KB", col3: "45 KB Target" },
      { col1: "Marksheet / ID", col2: "100 KB – 300 KB", col3: "180 KB Target" },
    ],
    tipText: "Set your target 2–5 KB below the portal's hard limit (e.g., 45 KB for a 50 KB limit) to avoid rounding rejections.",
    howToTitle: "How to Use Image Compressor to Target KB",
    howToSubtitle: "Compress any photo or signature in three steps.",
    steps: [
      { step: "Step 1", title: "Upload Photo or Signature", desc: "Select a JPG, PNG, or WEBP image." },
      { step: "Step 2", title: "Set Target KB", desc: "Choose a preset (20KB, 50KB, 100KB) or custom KB." },
      { step: "Step 3", title: "Download Compressed Image", desc: "Verify the exact output KB and save." },
    ],
    howToProTip: "Crop excess white borders first so the subject keeps maximum detail at low KB.",
    specs: [
      { label: "Compression Algorithm", value: "Iterative Bisection Optimization", badge: "Exact" },
      { label: "Privacy Guarantee", value: "100% Client-Side In-Memory", badge: "Private" },
      { label: "Portal Compliance", value: "SSC, UPSC, NTA, IBPS, RRB", badge: "Compliant" },
      { label: "Supported Formats", value: "JPEG, PNG", badge: "Flexible" },
      { label: "Maximum Output Resolution", value: "300 DPI", badge: "High Quality" },
      { label: "User Interface Type", value: "Interactive Web Utility", badge: "User-Friendly" },
    ],
    faqs: [
      { q: "What is the maximum file size I can compress?", a: "Images up to 20 MB compress smoothly in your browser." },
      { q: "Are my files saved on your servers?", a: "No, compression runs 100% locally." },
      { q: "How does the compression algorithm work?", a: "It iteratively tunes quality and scaling to hit your target KB ceiling." },
      { q: "Can I preview my images before downloading?", a: "Yes, you can inspect the output preview and exact KB size." },
      { q: "Is this tool suitable for commercial use?", a: "Yes, built specifically for Cyber Cafes and CSC operators." },
      { q: "What formats does the tool support?", a: "JPG, PNG, and WEBP." },
    ],
    relatedSlugs: ["cv-resume-maker", "delete-pdf-pages", "document-scanner-pdf", "job-application-maker"],
  },
  "bio-data-maker": {
    badgeLabel: "UTILITIES • 300 DPI A4",
    h1: "Bio Data Maker",
    subtitle: "Create professional biodatas with structured sections, photo upload, and instant PDF export for job applications and personal use.",
    trustPills: ["100% In-Browser Privacy", "Standard A4 Calibration", "300 DPI Export"],
    workspaceTabs: ["Fresher & Experienced", "Photo Upload", "Structured Sections", "A4 PDF & Print"],
    aboutTitle: "About Bio Data Maker",
    aboutSubtitle: "Build clean, formal A4 biodata sheets for interviews, walk-ins, and official submissions.",
    aboutIntroHeading: "Structured A4 Biodata in Minutes",
    aboutIntroBody: "Job seekers and students often need a clean 1-page biodata with personal details, educational qualifications, skills, and declaration. Create and print a calibrated A4 biodata without MS Word formatting headaches.",
    advantagesHeading: "Key Features",
    advantages: [
      "Ready-to-use templates and instant sample presets.",
      "Optional passport photo upload.",
      "Clean A4 PDF export and direct browser printing.",
      "100% local privacy — candidate data stays in your browser.",
    ],
    tableHeading: "Export Options",
    tableHeaders: ["Format", "Resolution", "Use Case"],
    tableRows: [
      { col1: "A4 PDF", col2: "300 DPI", col3: "Email & portal attachment" },
      { col1: "Direct Print", col2: "A4 Standard", col3: "Walk-in interview hardcopy" },
    ],
    tipText: "Keep educational qualifications in reverse-chronological order (latest degree first).",
    howToTitle: "How to Use Bio Data Maker",
    howToSubtitle: "Create and print a biodata in three steps.",
    steps: [
      { step: "Step 1", title: "Pick Template & Upload Photo", desc: "Start with a preset and add an optional portrait photo." },
      { step: "Step 2", title: "Fill Personal & Education Details", desc: "Enter contact info, qualifications, experience, and skills." },
      { step: "Step 3", title: "Download PDF or Print A4", desc: "Export a crisp 1-page A4 biodata." },
    ],
    howToProTip: "Preview the A4 page before printing to ensure everything fits cleanly on one page.",
    specs: [
      { label: "Output Format", value: "A4 PDF", badge: "Standardized" },
      { label: "Image Resolution", value: "300 DPI", badge: "Sharp" },
      { label: "Color Profile", value: "sRGB", badge: "Consistent" },
      { label: "File Size Limit", value: "5 MB Photo", badge: "Handles HD" },
      { label: "User Interface", value: "Browser-based", badge: "No Install" },
      { label: "Privacy Level", value: "100% Local Processing", badge: "Private" },
    ],
    faqs: [
      { q: "Is the Bio Data Maker free to use?", a: "Yes, completely free in your browser." },
      { q: "Can I add a photo to my biodata?", a: "Yes, upload any JPG or PNG portrait photo." },
      { q: "What formats can I export my biodata in?", a: "Download as A4 PDF or print directly." },
      { q: "Is my data secure while using this tool?", a: "Yes, all data stays locally in browser memory." },
      { q: "Can I edit my biodata after exporting it?", a: "Keep the tab open to make instant edits anytime." },
    ],
    relatedSlugs: ["font-converter", "unicode-to-krutidev", "upi-qr-code-generator", "4x6-photo-print"],
  },
  "job-application-maker": {
    badgeLabel: "DOCUMENTS • LETTER STUDIO",
    h1: "Job Application Maker",
    subtitle: "Create formal job application letters and cover letters with professional formatting and instant print capabilities using this online tool.",
    trustPills: ["Formal A4 1-Inch Margins", "4 Official Presets", "100% In-Browser Privacy"],
    workspaceTabs: ["Govt / Corporate / Teaching", "Enclosures Checklist", "Times / Georgia / Arial", "A4 PDF & Copy"],
    aboutTitle: "About Job Application Maker",
    aboutSubtitle: "Write and print formal Hindi/English style administrative job applications and cover letters.",
    aboutIntroHeading: "Formal A4 Application Letters Ready in Seconds",
    aboutIntroBody: "Whether applying for a Government/PSU vacancy, school teaching post, CSC operator role, or corporate job, proper letter formatting matters. Choose an official preset, check off your enclosed documents, and print a calibrated A4 letter.",
    advantagesHeading: "Letter Studio Highlights",
    advantages: [
      "4 instant presets: Government/PSU, Corporate Executive, Typist/Operator, and Teaching/Faculty.",
      "Built-in Enclosures Checklist (Resume, Marksheets, Aadhaar, Caste Certificate, etc.).",
      "Switch between Times New Roman, Georgia, and Arial with adjustable line spacing.",
      "Copy plain text, download A4 PDF, or print directly.",
    ],
    tableHeading: "Official Letter Presets",
    tableHeaders: ["Preset", "Salutation", "Target Audience"],
    tableRows: [
      { col1: "Government / PSU", col2: "Respected Sir/Madam", col3: "Recruitment Officers & Dept Heads" },
      { col1: "Corporate Executive", col2: "Dear Hiring Manager", col3: "HR & Private Companies" },
      { col1: "Teaching / Faculty", col2: "Respected Madam/Sir", col3: "Principals & School Boards" },
    ],
    tipText: "Check only the documents you are physically attaching in the Enclosures Checklist.",
    howToTitle: "How to Use Job Application Maker",
    howToSubtitle: "Draft and print a formal application in three steps.",
    steps: [
      { step: "Step 1", title: "Select Official Preset", desc: "Pick Government/PSU, Corporate, Operator, or Teaching." },
      { step: "Step 2", title: "Edit Recipient & Enclosures", desc: "Update office address, subject, body, and enclosures." },
      { step: "Step 3", title: "Print or Download A4 PDF", desc: "Export PDF, copy text, or print on A4 paper." },
    ],
    howToProTip: "Use Times New Roman with 1.5 line spacing for classic government office submissions.",
    specs: [
      { label: "Typography Standard", value: "Formal Serif & Sans-Serif Layout", badge: "Formal" },
      { label: "Print Calibration", value: "Standard A4 1-Inch Margin", badge: "Standard" },
      { label: "Privacy", value: "100% In-Browser Memory Processing", badge: "Private" },
      { label: "Output Format", value: "PDF, Plain Text & Direct Print", badge: "Versatile" },
      { label: "User Interface", value: "Interactive Letter Studio", badge: "User-Friendly" },
      { label: "Access Method", value: "Web-Based, No Install", badge: "Accessible" },
    ],
    faqs: [
      { q: "What types of documents can I create?", a: "Formal job applications, cover letters, and recruitment submissions." },
      { q: "Is my data safe when using this tool?", a: "Yes, everything stays locally in your browser." },
      { q: "How can I print my documents after creation?", a: "Click 'Print Application (A4)' or download the A4 PDF." },
      { q: "Can I customize the templates provided?", a: "Yes, every field including recipient, subject, body, and enclosures is editable." },
      { q: "What if I make a mistake while filling out the form?", a: "Edit any field live on the left and watch the A4 preview update immediately." },
      { q: "Is there a limit to how many applications I can create?", a: "No limit." },
      { q: "Do I need to install any software to use this tool?", a: "No, runs 100% in your browser." },
    ],
    relatedSlugs: ["cv-resume-maker", "delete-pdf-pages", "document-scanner-pdf", "image-compressor"],
  },
  "document-scanner-pdf": {
    badgeLabel: "DOCUMENTS • SMART SCANNER",
    h1: "Document Scanner & PDF",
    subtitle: "High-definition online scanner with filters, multi-page binder, and top-aligned output for efficient document preparation and printing.",
    trustPills: ["Magic Color & Xerox B&W", "Up to 20 Pages", "100% In-Browser Privacy"],
    workspaceTabs: ["Magic Color", "Xerox B&W", "Multi-Page PDF", "Top-Aligned A4"],
    aboutTitle: "About Document Scanner & PDF",
    aboutSubtitle: "Turn shadowed phone photos into crisp Magic Color or Xerox B&W A4 PDFs.",
    aboutIntroHeading: "Clean Scans from Mobile Camera Photos",
    aboutIntroBody: "Customers often send tilted or dimly lit phone photos of documents on WhatsApp. Document Scanner & PDF applies Magic Color, Xerox B&W, or Grayscale enhancement with brightness/contrast sliders and binds up to 20 pages into a single A4 PDF.",
    advantagesHeading: "Scanner Features",
    advantages: [
      "4 instant filters: Magic Color, Xerox B&W, Grayscale, and Original.",
      "Brightness and Contrast sliders with live canvas preview.",
      "Multi-page binder supporting up to 20 pages.",
      "Top-aligned A4 PDF export ready for printing or portal upload.",
    ],
    tableHeading: "Enhancement Filter Guide",
    tableHeaders: ["Filter", "Effect", "Best For"],
    tableRows: [
      { col1: "Magic Color", col2: "Brightens paper & boosts ink", col3: "Certificates & colored forms" },
      { col1: "Xerox B&W", col2: "High-contrast black & white", col3: "Photocopy-style text printing" },
      { col1: "Grayscale", col2: "Clean neutral monochrome", col3: "Compact PDF submissions" },
    ],
    tipText: "Use 'Xerox B&W' to save color ink when printing text-heavy affidavits or notes.",
    howToTitle: "How to Use Document Scanner & PDF",
    howToSubtitle: "Enhance and bind scanned documents in three steps.",
    steps: [
      { step: "Step 1", title: "Upload Document Photos", desc: "Select up to 20 scanned pages or phone photos." },
      { step: "Step 2", title: "Apply Filter & Brightness", desc: "Pick Magic Color or Xerox B&W and fine-tune contrast." },
      { step: "Step 3", title: "Export Multi-Page PDF", desc: "Download or print the top-aligned A4 PDF." },
    ],
    howToProTip: "Click any page thumbnail on the left to preview it before exporting.",
    specs: [
      { label: "Enhancement Filters", value: "Magic Color, Xerox B&W, Grayscale", badge: "Enhanced" },
      { label: "Privacy Guarantee", value: "100% In-Memory Processing", badge: "Private" },
      { label: "Page Alignment", value: "Standard A4 Top-Aligned Printing", badge: "Eco-Print" },
      { label: "Output Resolution", value: "Up to 600 DPI", badge: "High Quality" },
      { label: "File Formats Supported", value: "PDF, JPG, PNG", badge: "Versatile" },
      { label: "Multi-Page Capability", value: "Yes, up to 20 pages", badge: "Efficient" },
    ],
    faqs: [
      { q: "What types of documents can I scan using this tool?", a: "Notes, certificates, IDs, bills, and any photographed document." },
      { q: "Is my data safe while using this tool?", a: "Yes, zero server uploads — all processing runs locally." },
      { q: "Can I adjust the quality of the scanned documents?", a: "Yes, adjust Brightness, Contrast, and enhancement filters live." },
      { q: "How does the top-alignment feature work?", a: "Pages are aligned from the top A4 margin for clean printing." },
      { q: "Can I scan multi-page documents?", a: "Yes, combine up to 20 pages into one PDF." },
      { q: "Do I need to install any software to use this tool?", a: "No, runs directly in your browser." },
      { q: "What should I do if I encounter issues while using the tool?", a: "Click Clear and re-upload standard JPG/PNG images." },
    ],
    relatedSlugs: ["cv-resume-maker", "delete-pdf-pages", "image-compressor", "job-application-maker"],
  },
  "png-to-pdf": {
    badgeLabel: "DOCUMENTS • VECTOR PDF",
    h1: "PNG to PDF Converter",
    subtitle: "Combine PNG images into print-ready PDF documents with top-aligned paper savings, ensuring efficient use of resources and clean outputs.",
    trustPills: ["100% In-Browser Privacy", "Clean White Flattening", "Top-Saving A4 PDF"],
    workspaceTabs: ["Multi-PNG Select", "Clean White Fill", "Top-Aligned A4", "Instant PDF"],
    aboutTitle: "About PNG to PDF Converter",
    aboutSubtitle: "Convert screenshots, transparent PNGs, and scanned documents into clean A4 PDFs.",
    aboutIntroHeading: "Turn PNG Screenshots & Scans into Print-Ready PDFs",
    aboutIntroBody: "Transparent PNGs often turn black in naive converters. PNG to PDF Converter flattens every PNG cleanly onto white A4 pages and binds them into a single vector-scaled PDF.",
    advantagesHeading: "Key Advantages",
    advantages: [
      "Clean white page flattening for transparent PNGs.",
      "Multi-file upload for combining multiple screenshots.",
      "Top-aligned A4 margins for paper-saving printing.",
      "100% client-side jsPDF binary download.",
    ],
    tableHeading: "PNG to PDF Specs",
    tableHeaders: ["Property", "Setting", "Result"],
    tableRows: [
      { col1: "Transparency", col2: "Flattened to White", col3: "Zero black-box artifacts" },
      { col1: "Page Size", col2: "A4 (210 × 297 mm)", col3: "Ready for printing & portals" },
    ],
    tipText: "Upload multiple PNGs at once to build a single combined PDF.",
    howToTitle: "How to Use PNG to PDF Converter",
    howToSubtitle: "Convert PNGs to PDF in three steps.",
    steps: [
      { step: "Step 1", title: "Choose PNG Images", desc: "Select one or multiple PNG files." },
      { step: "Step 2", title: "Review Sequence", desc: "Verify page order and orientation." },
      { step: "Step 3", title: "Download PDF", desc: "Save your clean A4 PDF locally." },
    ],
    howToProTip: "Great for turning online payment receipts and admit card screenshots into PDFs.",
    specs: [
      { label: "Privacy", value: "100% Client-Side In-Memory Engine", badge: "Private" },
      { label: "Output Format", value: "Standard A4 PDF Vector Scaled", badge: "Standard" },
      { label: "Paper Economy", value: "Top-Aligned Paper-Saving", badge: "Eco-Print" },
      { label: "Output Resolution", value: "300 DPI High-Definition Master", badge: "Hardware Precision" },
      { label: "Supported File Formats", value: "PDF, JPEG, PNG, WEBP", badge: "Multi-Format" },
      { label: "Paper Dimensions", value: "A4 (210 x 297 mm)", badge: "Standard Presets" },
    ],
    faqs: [
      { q: "Is the PNG to PDF Converter free to use?", a: "Yes, free to use in your browser." },
      { q: "Can I upload multiple PNG files at once?", a: "Yes, multi-select is supported." },
      { q: "Will my images be stored on your servers?", a: "No, zero server storage." },
      { q: "What output format does the tool provide?", a: "Standard A4 PDF." },
      { q: "How can I ensure the best quality for my PDF?", a: "Use crisp high-resolution PNG screenshots or scans." },
      { q: "What is the top-alignment rule?", a: "Pages align from the top margin to prevent wasted paper." },
    ],
    relatedSlugs: ["cv-resume-maker", "delete-pdf-pages", "document-scanner-pdf", "image-compressor"],
  },
  "jpg-to-png": {
    badgeLabel: "DOCUMENTS • LOSSLESS RGBA",
    h1: "JPG to PNG Converter",
    subtitle: "Convert JPG images to PNG format with lossless quality, including transparent background extraction, directly in your browser.",
    trustPills: ["100% In-Browser Privacy", "Lossless 24-bit RGBA", "Signature Transparency"],
    workspaceTabs: ["Lossless PNG", "Transparent White Cutout", "Batch Convert", "Zero Upload"],
    aboutTitle: "About JPG to PNG Converter",
    aboutSubtitle: "Convert JPGs to lossless PNG with optional transparent background cutout for signatures.",
    aboutIntroHeading: "Lossless PNG Conversion & Signature Cutouts",
    aboutIntroBody: "When adding a scanned signature or stamp onto digital PDFs or forms, JPG's white rectangle blocks underlying text. Convert JPGs to lossless PNG and optionally strip white backgrounds into transparency in one click.",
    advantagesHeading: "Key Benefits",
    advantages: [
      "Lossless 24-bit / 32-bit RGBA PNG output.",
      "Optional 'Make White Background Transparent' toggle for signatures & stamps.",
      "Batch upload up to 20 JPG images at once.",
      "100% local in-browser conversion (< 100 ms per image).",
    ],
    tableHeading: "Conversion Modes",
    tableHeaders: ["Mode", "Alpha Channel", "Best For"],
    tableRows: [
      { col1: "Standard PNG", col2: "Opaque 24-bit", col3: "Lossless archival & portal uploads" },
      { col1: "Transparent Cutout", col2: "32-bit RGBA", col3: "Signatures, stamps & logos" },
    ],
    tipText: "Enable 'Make White Background Transparent' when preparing scanned blue/black signatures.",
    howToTitle: "How to Use JPG to PNG Converter",
    howToSubtitle: "Convert JPG to PNG in three steps.",
    steps: [
      { step: "Step 1", title: "Toggle Transparency (Optional)", desc: "Check transparent background if converting a signature." },
      { step: "Step 2", title: "Upload JPG Images", desc: "Select one or multiple JPG files." },
      { step: "Step 3", title: "Download PNGs", desc: "Save all converted PNG files instantly." },
    ],
    howToProTip: "Crop tight around your signature first for the cleanest transparent PNG.",
    specs: [
      { label: "Format Quality", value: "Lossless 24-bit / 32-bit RGBA PNG", badge: "Lossless" },
      { label: "Privacy", value: "100% Client-Side In-Memory Engine", badge: "Private" },
      { label: "Speed", value: "Instantaneous Local (< 100ms)", badge: "Instant" },
      { label: "Output Size", value: "Up to 5MB+ per file", badge: "Optimal" },
      { label: "Batch Processing", value: "Supports multiple file uploads", badge: "Efficient" },
      { label: "Compatibility", value: "Works on all modern browsers", badge: "Universal" },
    ],
    faqs: [
      { q: "Is there a limit to the file size for conversion?", a: "Files up to 15–20 MB process smoothly in browser memory." },
      { q: "Can I convert multiple JPG files at once?", a: "Yes, batch conversion up to 20 files is supported." },
      { q: "What happens to my images after conversion?", a: "Nothing leaves your device; everything clears when you close the tab." },
      { q: "Is the converted PNG file quality guaranteed?", a: "Yes, output is lossless PNG." },
      { q: "Do I need to install any software to use this tool?", a: "No installation required." },
      { q: "Can I use this tool on my mobile device?", a: "Yes, fully mobile responsive." },
    ],
    relatedSlugs: ["cv-resume-maker", "delete-pdf-pages", "document-scanner-pdf", "image-compressor"],
  },
  "png-to-jpg": {
    badgeLabel: "DOCUMENTS • CLEAN JPG",
    h1: "PNG to JPG Converter",
    subtitle: "Easily convert PNG images with transparency to JPG format using a custom background color with this efficient online tool.",
    trustPills: ["100% In-Browser Privacy", "Clean White Background Fill", "Custom Quality Control"],
    workspaceTabs: ["Solid BG Fill", "Quality Slider", "Batch Convert", "Portal Compatible"],
    aboutTitle: "About PNG to JPG Converter",
    aboutSubtitle: "Convert transparent PNGs into lightweight, portal-compatible JPG images.",
    aboutIntroHeading: "Eliminate Transparent PNG Rejections on Govt Portals",
    aboutIntroBody: "Most Indian government portals reject PNG files or render transparent backgrounds as solid black. Convert PNGs to clean JPGs with white or custom background fill and adjustable compression quality.",
    advantagesHeading: "Why Operators Use PNG to JPG Converter",
    advantages: [
      "Clean white (or any custom color) alpha channel flattening.",
      "Adjustable JPG quality slider (60%–100%).",
      "Batch convert up to 20 PNG images in milliseconds.",
      "100% private in-browser conversion.",
    ],
    tableHeading: "Background & Quality Options",
    tableHeaders: ["Setting", "Default", "Purpose"],
    tableRows: [
      { col1: "Background Color", col2: "Clean White", col3: "Prevents black alpha fill" },
      { col1: "JPG Quality", col2: "92%", col3: "Balances sharpness & small KB size" },
    ],
    tipText: "Leave Background set to White for passport photos and exam portal uploads.",
    howToTitle: "How to Use PNG to JPG Converter",
    howToSubtitle: "Convert PNG to JPG in three steps.",
    steps: [
      { step: "Step 1", title: "Pick Background & Quality", desc: "Choose background fill color (default white) and JPG quality." },
      { step: "Step 2", title: "Upload PNG Images", desc: "Select one or multiple PNG files." },
      { step: "Step 3", title: "Download JPGs", desc: "Save converted JPG images immediately." },
    ],
    howToProTip: "Lower quality to 80–85% if you also want smaller file sizes for online forms.",
    specs: [
      { label: "Color Flattening", value: "Alpha Channel to Solid Background", badge: "Universal" },
      { label: "Privacy Guarantee", value: "100% In-Browser Memory Processing", badge: "Private" },
      { label: "Speed", value: "Instantaneous Local (< 100ms)", badge: "Instant" },
      { label: "Compatibility", value: "JPG Format for Universal Access", badge: "Universal" },
      { label: "Custom Background", value: "Choose Any Color for Conversion", badge: "Flexible" },
      { label: "Resolution", value: "High-Quality Output", badge: "High Quality" },
    ],
    faqs: [
      { q: "Can I convert multiple PNG images at once?", a: "Yes, upload up to 20 PNGs in one batch." },
      { q: "What background colors can I choose during conversion?", a: "Clean White by default, or any color via the color picker." },
      { q: "Is there a limit to the file size I can upload?", a: "Standard images up to 20 MB work smoothly." },
      { q: "Do I need to download any software to use this tool?", a: "No, runs 100% in your browser." },
      { q: "Are my files stored on your servers after conversion?", a: "No, zero server storage." },
      { q: "Can I edit the images after conversion?", a: "Yes, use Fast Photo Cropper or Image Compressor next." },
      { q: "Is the conversion process fast?", a: "Yes, under 100 ms per image." },
    ],
    relatedSlugs: ["cv-resume-maker", "delete-pdf-pages", "document-scanner-pdf", "image-compressor"],
  },
  "resume-print": {
    badgeLabel: "DOCUMENTS • 1200 DPI PRINT",
    h1: "Resume Print Layout",
    subtitle: "Calibrate and print existing resumes and CV documents with margin scaling, double-sided duplex guides, and toner-saving contrast using this online tool.",
    trustPills: ["Hardware Margin Guard", "100% Client-Side Privacy", "Strict 1-Page A4"],
    workspaceTabs: ["Industry Presets", "Single & 2-Column", "Margin Guard", "1-Click Print & PDF"],
    aboutTitle: "About Resume Print Layout",
    aboutSubtitle: "Build, calibrate, and print crisp 1-page A4 resumes without edge clipping.",
    aboutIntroHeading: "Zero-Clipping Resume Printing for Cyber Cafes",
    aboutIntroBody: "Resumes built in Google Docs or mobile apps often spill onto 2 pages or clip margins when printed at a Cyber Cafe. Resume Print Layout calibrates strict 1-page A4 margins with clean typography and 1-click PDF/Print output.",
    advantagesHeading: "Print Calibration Features",
    advantages: [
      "5 Industry Presets (Finance, Retail/Sales, IT/Tech, Office Clerk, Fresher).",
      "Single-Column Executive and 2-Column Modern Split layouts.",
      "Hardware margin guard prevents bottom-line or side clipping.",
      "1-click Print, Download A4 PDF, and Copy Text.",
    ],
    tableHeading: "Layout Options",
    tableHeaders: ["Structure", "Best For", "Page Fit"],
    tableRows: [
      { col1: "Single Column", col2: "Executive & Freshers", col3: "Strict 1-Page A4" },
      { col1: "2-Column Split", col2: "IT / Technical Roles", col3: "Strict 1-Page A4" },
    ],
    tipText: "Use Compact line spacing if a candidate has multiple internships or certifications.",
    howToTitle: "How to Use Resume Print Layout",
    howToSubtitle: "Prepare and print a calibrated resume in three steps.",
    steps: [
      { step: "Step 1", title: "Pick Preset & Theme", desc: "Choose an industry preset and Single or 2-Column layout." },
      { step: "Step 2", title: "Enter Details", desc: "Fill in personal info, summary, experience, education, and skills." },
      { step: "Step 3", title: "Print or Download PDF", desc: "Click 1-Click Print or Download A4 PDF." },
    ],
    howToProTip: "Print on 80–100 GSM bright white A4 paper for the sharpest interview impression.",
    specs: [
      { label: "Printer Calibration", value: "Hardware Margin Guard", badge: "Guaranteed" },
      { label: "Privacy", value: "100% Client-Side In-Memory Engine", badge: "Private" },
      { label: "Output Quality", value: "High Resolution (1200 DPI Vector)", badge: "High Resolution" },
      { label: "Duplex Printing", value: "Supported", badge: "Efficient" },
      { label: "Margin Scaling", value: "Customizable", badge: "Flexible" },
      { label: "Supported Formats", value: "PDF, Plain Text", badge: "Versatile" },
    ],
    faqs: [
      { q: "Is the Resume Print Layout tool free to use?", a: "Yes, free to use in your browser." },
      { q: "What file formats are supported for exporting?", a: "Export as A4 PDF, copy plain text, or print directly." },
      { q: "Can I print on both sides of the paper?", a: "Yes, duplex printing is supported via your printer dialog." },
      { q: "How does the tool ensure document privacy?", a: "All candidate data stays locally in browser memory." },
      { q: "What are the recommended printer settings?", a: "A4 Portrait, 100% Actual Size, Standard/High print quality." },
      { q: "Can I adjust margins and layouts before printing?", a: "Yes, switch layouts, themes, and line spacing live." },
      { q: "Is there any limit to the number of resumes I can print?", a: "No limit." },
    ],
    relatedSlugs: ["cv-resume-maker", "delete-pdf-pages", "document-scanner-pdf", "image-compressor"],
  },
  "marriage-card-creator": {
    badgeLabel: "DOCUMENTS • MATRIMONIAL STUDIO",
    h1: "Marriage Bio-data & Card Maker",
    subtitle: "Create beautiful Hindu, Muslim, and modern marriage biodata and wedding cards with photo frames and 300 DPI A4 print using this online tool.",
    trustPills: ["Royal Foil & Borders", "WhatsApp Image + PDF", "100% In-Browser Privacy"],
    workspaceTabs: ["4 Royal Themes", "Hindu / Jain / Sikh / Modern", "Portrait Photo", "WhatsApp JPG & A4 PDF"],
    aboutTitle: "About Marriage Bio-data & Card Maker",
    aboutSubtitle: "Design ornate matrimonial biodata sheets ready for WhatsApp sharing and A4 printing.",
    aboutIntroHeading: "Traditional & Modern Matrimonial Biodata in Minutes",
    aboutIntroBody: "Families frequently visit Cyber Cafes to prepare marriage biodata sheets with traditional borders, horoscope/gotra details, family background, and portrait photos. Create and export both WhatsApp-ready JPGs and printable A4 PDFs instantly.",
    advantagesHeading: "Matrimonial Studio Features",
    advantages: [
      "4 Royal Color Schemes: Royal Gold, Emerald Green, Crimson Red, and Sapphire Blue.",
      "4 Tradition Presets: Vedic/Hindu, Jain, Sikh, and Modern Secular.",
      "Dedicated fields for Birth Time/Place, Gotra, Manglik, Education, Occupation, and Family Background.",
      "1-click WhatsApp Image (JPG), Download PDF, and Print Biodata (A4).",
    ],
    tableHeading: "Tradition & Export Options",
    tableHeaders: ["Export Format", "Best For", "Quality"],
    tableRows: [
      { col1: "WhatsApp Image (JPG)", col2: "Sharing with families on WhatsApp", col3: "Crisp High-Res" },
      { col1: "A4 PDF & Print", col2: "Physical family meetings", col3: "Print-Ready A4" },
    ],
    tipText: "Use 'Royal Gold' with 'Vedic / Hindu' or 'Modern Secular' for the most universally liked traditional look.",
    howToTitle: "How to Use Marriage Bio-data & Card Maker",
    howToSubtitle: "Create a complete marriage biodata in three steps.",
    steps: [
      { step: "Step 1", title: "Pick Theme & Tradition", desc: "Select color scheme, tradition header, and upload a portrait photo." },
      { step: "Step 2", title: "Fill Personal & Family Details", desc: "Enter birth details, education, career, parents, and contact info." },
      { step: "Step 3", title: "Export WhatsApp JPG or PDF", desc: "Download as JPG for WhatsApp or print A4 PDF." },
    ],
    howToProTip: "Print on 120–170 GSM ivory or matte A4 paper for an authentic invitation-card feel.",
    specs: [
      { label: "Templates Available", value: "Hindu, Jain, Sikh, Modern Secular", badge: "Diverse" },
      { label: "Privacy Guarantee", value: "100% In-Browser Memory Processing", badge: "Private" },
      { label: "Print Quality", value: "300 DPI Vector Typography & Borders", badge: "Crisp" },
      { label: "Image Formats Supported", value: "JPEG, PNG, GIF, BMP", badge: "Flexible" },
      { label: "Customization Options", value: "Live Text, Photo & Theme Editing", badge: "User-Friendly" },
      { label: "Save Designs", value: "Instant Local Re-editing", badge: "Convenient" },
    ],
    faqs: [
      { q: "What types of templates are available?", a: "Traditional Hindu, Jain, Sikh, and Modern Secular designs in 4 royal color themes." },
      { q: "Is my data safe when using this tool?", a: "Yes, family details and photos stay strictly in your browser." },
      { q: "Can I save my designs for later use?", a: "Download the JPG or PDF anytime, or keep the tab open for quick edits." },
      { q: "What file formats can I upload?", a: "JPG, PNG, and WEBP portrait photos are supported." },
      { q: "How can I ensure high print quality?", a: "Use Download PDF or Print Biodata (A4) at 100% scale." },
      { q: "Is there a limit to the number of designs I can create?", a: "No limit." },
    ],
    relatedSlugs: ["cv-resume-maker", "delete-pdf-pages", "document-scanner-pdf", "image-compressor"],
  },
  "upi-qr-code-generator": {
    badgeLabel: "UTILITIES • FREE STANDEE",
    h1: "UPI QR Code Generator",
    subtitle: "Generate stylish UPI payment QR codes with customizable amounts and logos for easy transactions and printing.",
    trustPills: ["PhonePe / GPay / Paytm", "300 DPI Counter Standee", "100% Client-Side Safe"],
    workspaceTabs: ["Counter Standee", "Fixed Amount (₹)", "2-on-1 A4 Sheet", "PNG & PDF Export"],
    aboutTitle: "About UPI QR Code Generator",
    aboutSubtitle: "Create branded counter UPI QR standees and stickers for your Cyber Cafe or shop.",
    aboutIntroHeading: "Professional Counter Payment Standees in Seconds",
    aboutIntroBody: "Accepting UPI payments via PhonePe, Google Pay, Paytm, or BHIM at your shop counter looks cleaner with a dedicated branded standee. Enter your VPA/UPI ID, optional fixed amount, and print a 300 DPI standee immediately.",
    advantagesHeading: "Why Shops Use UPI QR Code Generator",
    advantages: [
      "Supports all Indian UPI handles (@okaxis, @okicici, @paytm, @ybl, @okhdfcbank, @sbi).",
      "Optional fixed payment amount and transaction note.",
      "High-clarity 300 DPI QR code ready for lamination or tent cards.",
      "Zero server uploads — your UPI details stay strictly in browser.",
    ],
    tableHeading: "Supported UPI Apps",
    tableHeaders: ["App / Network", "Compatibility", "Scan Speed"],
    tableRows: [
      { col1: "PhonePe / Google Pay", col2: "100% NPCI Standard", col3: "Instant" },
      { col1: "Paytm / BHIM / Bank Apps", col2: "100% NPCI Standard", col3: "Instant" },
      { col1: "2-on-1 A4 / 3×3 Stickers", col2: "300 DPI Print Sheet", col3: "Ready to Laminate" },
    ],
    tipText: "Leave the Fixed Amount blank for a universal counter QR where customers can enter any amount.",
    aboutSections: [
      {
        heading: "Why Every Cyber Café & CSC Counter Needs a Custom UPI QR Standee",
        subBlocks: [
          {
            subHeading: "NPCI-Compliant UPI URI Encoding",
            paragraphs: [
              "Every QR code generated by our UPI QR Code Studio follows the official NPCI upi://pay specification. Whether a customer scans with PhonePe, Google Pay, Paytm, BHIM, or any bank app, your shop name and VPA resolve instantly without errors.",
            ],
          },
          {
            subHeading: "Fixed Amount QR Codes for Standard Counter Rates",
            paragraphs: [
              "Print dedicated QR stickers for fixed services like ₹40 Passport Photo, ₹50 PVC Card Print, or ₹100 Online Form Filing so customers never type the wrong rupee amount.",
            ],
          },
        ],
        bullets: [
          "1-Click VPA handle chips (@okaxis, @okicici, @paytm, @ybl, @okhdfcbank, @sbi)",
          "6 ready-to-print formats: Counter Standee, Modern Glass, Jan Seva / CSC, 3×3 Sticker, Minimal QR, and 2-on-1 A4",
          "5 high-contrast storefront color themes",
          "Copy UPI Link & Raw QR-only PNG export for WhatsApp billing",
        ],
        includeTableAfter: true,
        highlightNote: "Pro Tip: Leave Fixed Amount blank for your main counter standee, and use the 3×3 Sticker preset for fixed-price desk labels.",
      },
      {
        heading: "100% Private Local Generation & Lamination Guide",
        subBlocks: [
          {
            subHeading: "Zero Server Storage for Financial Details",
            paragraphs: [
              "Your UPI VPA, shop name, and fixed payment notes are encoded directly inside your browser using HTML5 Canvas. Nothing is logged or stored externally.",
            ],
          },
          {
            subHeading: "Best Paper & Lamination Settings",
            paragraphs: [
              "Export the 300 DPI PDF or PNG and print on 180–260 GSM glossy photo paper. Trim along the border and laminate in a 125-micron pouch for a waterproof, long-lasting counter tent card.",
            ],
          },
        ],
      },
    ],
    focusTags: [
      "UPI QR Code Generator",
      "PhonePe GPay Paytm Standee",
      "CSC Jan Seva QR",
      "300 DPI A4 Print",
      "Fixed Amount UPI QR",
      "3×3 QR Stickers",
    ],
    howToTitle: "How to Use UPI QR Code Generator",
    howToSubtitle: "Generate and print your shop UPI standee in three steps.",
    steps: [
      { step: "Step 1", title: "Enter UPI ID & Shop Name", desc: "Type your VPA (e.g. shop@ybl) and payee business name." },
      { step: "Step 2", title: "Customize Standee & Amount", desc: "Optionally add a fixed ₹ amount or choose a standee theme." },
      { step: "Step 3", title: "Download or Print A4", desc: "Export high-resolution PNG/PDF or print directly." },
    ],
    howToProTip: "Laminate the printed standee on 260 GSM glossy paper for long-lasting counter durability.",
    specs: [
      { label: "Output Resolution", value: "300 DPI", badge: "High Clarity" },
      { label: "Color Profile", value: "RGB", badge: "Accurate Colors" },
      { label: "File Formats", value: "PNG, PDF, SVG", badge: "Versatile Use" },
      { label: "Custom Amounts", value: "Yes", badge: "Flexible Payments" },
      { label: "Logo Support", value: "Yes", badge: "Branding" },
      { label: "Print Size Options", value: "A4, A5, Custom", badge: "Adaptable" },
    ],
    faqs: [
      { q: "What formats can I export my QR codes in?", a: "Export as PNG or print-ready PDF." },
      { q: "Is there a limit to how many QR codes I can generate?", a: "No limit." },
      { q: "Are customer files uploaded to your servers?", a: "No, QR generation runs 100% locally in your browser." },
      { q: "Can I customize the amount on my QR code?", a: "Yes, enter any fixed rupee amount or leave blank for open payments." },
      { q: "What if I encounter issues while generating QR codes?", a: "Verify your UPI ID format (username@bankhandle) and test scanning with any UPI app." },
      { q: "Is it easy to integrate these QR codes into my payment system?", a: "Yes, they follow the official NPCI UPI URI specification." },
    ],
    relatedSlugs: ["bio-data-maker", "font-converter", "unicode-to-krutidev", "4x6-photo-print"],
  },
  "font-converter": {
    badgeLabel: "UTILITIES • TEXT STUDIO",
    h1: "Font Converter",
    subtitle: "Convert legacy font files and encodings with real-time text preview and typing assistance to enhance your document preparation process.",
    trustPills: ["100% Client-Side Safe", "Instant Case & Clean Tools", "Zero Server Storage"],
    workspaceTabs: ["Case Transforms", "Clean & Deduplicate", "Real-Time Preview", "Save .TXT & Copy"],
    aboutTitle: "About Font Converter",
    aboutSubtitle: "Transform text cases, clean extra whitespace, sort lines, and prepare clean copy for forms and DTP.",
    aboutIntroHeading: "Instant Text Case & Formatting Studio",
    aboutIntroBody: "Cyber Cafe operators constantly re-type or fix all-caps customer names, messy WhatsApp forwards, and duplicate lines. Font Converter transforms text cases, strips HTML, removes extra spaces, and sorts lines in one click.",
    advantagesHeading: "Text Studio Features",
    advantages: [
      "UPPERCASE, lowercase, Title Case, Sentence case, slug-hyphen, and snake_case.",
      "Remove extra spaces, join into 1 line, sort A-Z, and remove duplicate lines.",
      "1-click Copy Result, Transfer Back, Save .TXT, and Print.",
      "100% private in-browser execution.",
    ],
    tableHeading: "Available Transformations",
    tableHeaders: ["Category", "Tools Included", "Use Case"],
    tableRows: [
      { col1: "Case Transform", col2: "UPPER, lower, Title, Sentence", col3: "Official form & certificate typing" },
      { col1: "Text Cleanup", col2: "Trim spaces, Sort, Deduplicate", col3: "Lists, notices & WhatsApp copy" },
    ],
    tipText: "Use 'Title Case' to quickly format customer names and addresses typed in all-caps.",
    howToTitle: "How to Use Font Converter",
    howToSubtitle: "Format and clean text in three steps.",
    steps: [
      { step: "Step 1", title: "Paste or Type Text", desc: "Enter text or load a quick sample preset." },
      { step: "Step 2", title: "Click Any Transformation", desc: "Apply Title Case, UPPERCASE, or text cleanup." },
      { step: "Step 3", title: "Copy or Save .TXT", desc: "Copy the result or download as a .TXT file." },
    ],
    howToProTip: "Click 'Transfer Back' to chain multiple cleanup and case transforms together.",
    specs: [
      { label: "Encodings Supported", value: "Unicode, UTF-8 & Case Transforms", badge: "Bilingual" },
      { label: "Privacy", value: "100% Client-Side In-Memory Engine", badge: "Private" },
      { label: "Real-Time Preview", value: "Available", badge: "Instant Feedback" },
      { label: "Browser Compatibility", value: "All modern browsers", badge: "Universal Access" },
      { label: "User-Friendly Interface", value: "Easy to Use", badge: "Clean UI" },
      { label: "File Type Support", value: "Text input & .TXT export", badge: "Flexible" },
    ],
    faqs: [
      { q: "What types of font encodings are supported?", a: "Standard Unicode text, case conversions, and clean .TXT formatting." },
      { q: "Is my data safe during conversion?", a: "Yes, everything runs locally in your browser." },
      { q: "Can I preview my text before conversion?", a: "Yes, live input and output panels update instantly." },
      { q: "How do I use the Font Converter?", a: "Paste your text, click any transform button, and copy the result." },
      { q: "Is there a limit to the file size I can convert?", a: "No practical limit for standard documents." },
      { q: "Can I use the tool on mobile devices?", a: "Yes, fully responsive on mobile and desktop." },
    ],
    relatedSlugs: ["bio-data-maker", "unicode-to-krutidev", "upi-qr-code-generator", "4x6-photo-print"],
  },
  "unicode-to-krutidev": {
    badgeLabel: "UTILITIES • HINDI DTP",
    h1: "Unicode to KrutiDev Converter",
    subtitle: "Convert Mangal Unicode to KrutiDev 010 and vice versa effortlessly with our online tool, ideal for DTP and court typing.",
    trustPills: ["Mangal ↔ KrutiDev 010", "PageMaker & CorelDraw Ready", "100% Client-Side Safe"],
    workspaceTabs: ["Unicode → KrutiDev 010", "KrutiDev 010 → Unicode", "Court & Affidavit Ready", "1-Click Copy"],
    aboutTitle: "About Unicode to KrutiDev Converter",
    aboutSubtitle: "Bidirectional Hindi font conversion between Mangal Unicode and KrutiDev 010.",
    aboutIntroHeading: "Essential Hindi Typing Tool for DTP & Court Operators",
    aboutIntroBody: "While government portals and mobile phones use Mangal Unicode Hindi, PageMaker 7.0, CorelDraw, and many state court typists require KrutiDev 010. Convert accurately in both directions without losing matras.",
    advantagesHeading: "Why Hindi Typists Use This Tool",
    advantages: [
      "Bidirectional Unicode (मंगल) ↔ KrutiDev 010 conversion.",
      "Compatible with Adobe PageMaker 7.0, CorelDraw, Photoshop, and MS Word.",
      "Zero server uploads — confidential court petitions stay private.",
      "Instant 1-click Copy output.",
    ],
    tableHeading: "Font Compatibility",
    tableHeaders: ["Encoding", "Where Used", "Conversion"],
    tableRows: [
      { col1: "Mangal (Unicode)", col2: "Web portals, WhatsApp, Docs", col3: "→ KrutiDev 010" },
      { col1: "KrutiDev 010", col2: "PageMaker, CorelDraw, Court DTP", col3: "→ Mangal Unicode" },
    ],
    tipText: "After copying KrutiDev output into MS Word or CorelDraw, select the 'Kruti Dev 010' font to display Hindi properly.",
    howToTitle: "How to Use Unicode to KrutiDev Converter",
    howToSubtitle: "Convert Hindi text in three steps.",
    steps: [
      { step: "Step 1", title: "Choose Conversion Direction", desc: "Select Unicode → KrutiDev or KrutiDev → Unicode." },
      { step: "Step 2", title: "Paste Hindi Text", desc: "Paste your petition, notice, or typing passage." },
      { step: "Step 3", title: "Convert & Copy", desc: "Copy the converted text into Word, PageMaker, or portals." },
    ],
    howToProTip: "Always proofread complex half-letters (संयुक्ताक्षर) in your target DTP software.",
    specs: [
      { label: "Accuracy Rate", value: "Mathematical Matra Mapping", badge: "Verified" },
      { label: "Privacy", value: "100% Client-Side In-Memory Engine", badge: "Private" },
      { label: "Software Support", value: "PageMaker 7.0, CorelDraw, MS Word", badge: "Compatible" },
      { label: "Output Format", value: "KrutiDev 010 and Mangal Unicode", badge: "Dual Format" },
      { label: "Conversion Speed", value: "Instantaneous Real-Time", badge: "Fast" },
      { label: "User Interface", value: "Intuitive and Easy to Use", badge: "User-Friendly" },
    ],
    faqs: [
      { q: "What types of documents can I convert using this tool?", a: "Court petitions, affidavits, sale deeds, notices, and Hindi typing passages." },
      { q: "Is my data safe when using this converter?", a: "Yes, conversion runs 100% locally in browser memory." },
      { q: "Can I convert text back from KrutiDev to Unicode?", a: "Yes, bidirectional conversion is supported." },
      { q: "How do I use the converter effectively?", a: "Paste text, convert, copy, and apply the Kruti Dev 010 font in your editor." },
      { q: "Is there any limit to the amount of text I can convert?", a: "No practical limit." },
      { q: "What should I do if the conversion output looks like English letters?", a: "That is normal for KrutiDev ASCII text — select the 'Kruti Dev 010' font in Word/CorelDraw to view Hindi." },
      { q: "Can I use this tool on my mobile device?", a: "Yes." },
    ],
    relatedSlugs: ["bio-data-maker", "font-converter", "upi-qr-code-generator", "4x6-photo-print"],
  },
  "pro-poster-maker": {
    badgeLabel: "SHOP TOOLS • A4 POSTER",
    h1: "Pro Poster & Notice Maker",
    subtitle: "Create high-impact notices and promotional posters easily with our online tool, perfect for cyber cafes and commercial studios.",
    trustPills: ["High-Visibility A4 Print", "5 Color Themes", "100% In-Browser Privacy"],
    workspaceTabs: ["Portrait & Landscape", "5 Contrast Themes", "Notice Headlines", "300 DPI PDF & PNG"],
    aboutTitle: "About Pro Poster & Notice Maker",
    aboutSubtitle: "Design To-Let, Staff Wanted, Cyber Services, and Shop Notice posters ready for A4 printing.",
    aboutIntroHeading: "Instant Storefront Notices Without CorelDraw",
    aboutIntroBody: "Every shop needs clear notices for staff vacancies, To-Let boards, shop timings, or new digital services. Pick a high-contrast theme, type your headline and bullet points, and print a bold A4 poster in seconds.",
    advantagesHeading: "Poster Studio Features",
    advantages: [
      "5 high-contrast themes including Hazard Yellow/Black, Crimson Red, Navy/Gold, CSC Green, and Laser B&W.",
      "Switch between A4 Portrait and A4 Landscape with one click.",
      "Export crisp PNG or 300 DPI print-ready A4 PDF.",
      "100% local in-browser rendering.",
    ],
    tableHeading: "Theme Guide",
    tableHeaders: ["Theme", "Contrast", "Best For"],
    tableRows: [
      { col1: "Hazard Yellow / Black", col2: "Ultra High", col3: "Urgent notices & To-Let boards" },
      { col1: "Laser B&W", col2: "Toner Saver", col3: "Black & white photocopy flyers" },
    ],
    tipText: "Use 'Laser B&W' when printing 50+ handbills on a black-and-white laser copier.",
    howToTitle: "How to Use Pro Poster & Notice Maker",
    howToSubtitle: "Create and print a notice poster in three steps.",
    steps: [
      { step: "Step 1", title: "Select Theme & Orientation", desc: "Pick a color theme and Portrait or Landscape A4." },
      { step: "Step 2", title: "Enter Headline & Points", desc: "Type your badge, main headline, highlights, and phone number." },
      { step: "Step 3", title: "Print or Download PDF/PNG", desc: "Export A4 PDF or print directly." },
    ],
    howToProTip: "Keep headlines short (3–5 words) for maximum street readability.",
    specs: [
      { label: "Notice Formats", value: "A4 Portrait & A4 Landscape", badge: "Versatile" },
      { label: "Paper Economy", value: "Standard A4 Fit", badge: "Eco-Print" },
      { label: "Typography", value: "High-Contrast Display Fonts", badge: "High Impact" },
      { label: "Design Flexibility", value: "5 Themes + Live Edit", badge: "User-Friendly" },
      { label: "Print Preview Accuracy", value: "Instant Live Canvas", badge: "Instant" },
      { label: "Color Profiles", value: "RGB & Print Ready PDF", badge: "Vibrant Prints" },
    ],
    faqs: [
      { q: "What formats can I create with this tool?", a: "A4 Portrait and Landscape posters exported as PNG or PDF." },
      { q: "Is my data safe when using this tool?", a: "Yes, everything runs locally in your browser." },
      { q: "Can I print directly from the tool?", a: "Yes, click Print A4 Sheet." },
      { q: "Are there any design templates available?", a: "Yes, 5 high-contrast themes are built in." },
      { q: "How can I minimize paper waste while printing?", a: "Preview the live canvas before printing." },
      { q: "What type of typography is used in this tool?", a: "Bold, high-contrast sans-serif display typography." },
      { q: "Is there a limit to the number of designs I can create?", a: "No limit." },
    ],
    relatedSlugs: ["shop-promotion", "shop-rate-list-banner", "4x6-photo-print", "4x6-photos-on-a4"],
  },
  "shop-promotion": {
    badgeLabel: "SHOP TOOLS • PROMO & RATES",
    h1: "Shop Promotion & Rate Banner",
    subtitle: "Create eye-catching promotional offers and discount flyers for print shops and CSC kiosks with ease using our online tool.",
    trustPills: ["300 DPI PDF & PNG", "Editable Service Rows", "100% Client-Side Safe"],
    workspaceTabs: ["Offer Banners", "Service Rate Rows", "5 Color Themes", "A4 Print Ready"],
    aboutTitle: "About Shop Promotion & Rate Banner",
    aboutSubtitle: "Promote seasonal offers, CSC services, and transparent pricing at your counter.",
    aboutIntroHeading: "Attract More Walk-In Customers with Clear Banners",
    aboutIntroBody: "Customers walk in faster when they can clearly see your services and rates on the glass door or counter wall. Build a clean promotional banner with editable service rows and contact bar in under a minute.",
    advantagesHeading: "Why Shop Owners Use It",
    advantages: [
      "Add, edit, or remove unlimited service & price rows.",
      "5 high-visibility storefront color themes.",
      "Switch between Portrait wall poster and Landscape counter banner.",
      "Instant 300 DPI PDF and PNG export.",
    ],
    tableHeading: "Banner Modes",
    tableHeaders: ["Orientation", "Placement", "Export"],
    tableRows: [
      { col1: "A4 Portrait", col2: "Glass Door & Notice Board", col3: "300 DPI PDF / PNG" },
      { col1: "A4 Landscape", col2: "Counter Desk & Wall Header", col3: "300 DPI PDF / PNG" },
    ],
    tipText: "Display your top 5 most-requested services (Passport Photo, PVC Card, Xerox, Online Forms) at the top.",
    howToTitle: "How to Use Shop Promotion & Rate Banner",
    howToSubtitle: "Build your promotional banner in three steps.",
    steps: [
      { step: "Step 1", title: "Pick Theme & Orientation", desc: "Choose a color palette and Portrait or Landscape." },
      { step: "Step 2", title: "Edit Shop Name & Rates", desc: "Customize your headline, services, prices, and phone number." },
      { step: "Step 3", title: "Print or Download", desc: "Save as 300 DPI PDF/PNG or print directly." },
    ],
    howToProTip: "Laminate your printed rate banner so it stays clean and spill-proof on your desk.",
    specs: [
      { label: "Marketing Layouts", value: "A4 Portrait & Landscape Banners", badge: "Flexible" },
      { label: "Paper Economy", value: "Clean A4 Fit", badge: "Eco-Print" },
      { label: "Privacy", value: "100% Local In-Browser Processing", badge: "Private" },
      { label: "Output Quality", value: "High Resolution (300 DPI)", badge: "Professional" },
      { label: "Formats Supported", value: "PDF, PNG", badge: "Versatile" },
      { label: "Design Templates", value: "5 Built-In Themes", badge: "Pre-Designed" },
    ],
    faqs: [
      { q: "Can I use the Shop Promotion & Rate Banner tool without an account?", a: "Yes, no login required." },
      { q: "What formats can I export my designs in?", a: "PNG and 300 DPI PDF." },
      { q: "Is my design saved on your servers?", a: "No, all editing happens locally in your browser." },
      { q: "Can I customize the templates provided?", a: "Yes, every heading, service row, price, and contact line is editable." },
      { q: "How do I ensure my design is print-ready?", a: "Download the 300 DPI PDF and print at 100% scale." },
      { q: "What types of businesses benefit from this tool?", a: "Cyber Cafes, CSC Centers, Xerox shops, and Photo Studios." },
    ],
    relatedSlugs: ["pro-poster-maker", "shop-rate-list-banner", "4x6-photo-print", "4x6-photos-on-a4"],
  },
  "shop-rate-list-banner": {
    badgeLabel: "SHOP TOOLS • TARIFF CHART",
    h1: "Shop Rate List Banner",
    subtitle: "Design high-visibility rate cards, service tariff charts, and price banners for cyber cafes and photocopy shops, ready for instant A4 printing.",
    trustPills: ["300 DPI Vector Typography", "Landscape & Portrait A4", "100% Browser-Based"],
    workspaceTabs: ["Tariff Table", "Editable Rates", "5 Storefront Themes", "Print & PDF"],
    aboutTitle: "About Shop Rate List Banner",
    aboutSubtitle: "Create clear, customer-friendly service tariff charts for Cyber Cafes, CSCs, and Xerox shops.",
    aboutIntroHeading: "Eliminate Price Confusion with a Printed Tariff Chart",
    aboutIntroBody: "A clear, professionally printed Rate List on your counter builds instant customer trust and saves you from repeating prices all day. Add your services, set rates, and print an A4 Landscape or Portrait banner immediately.",
    advantagesHeading: "Key Features",
    advantages: [
      "Clean alternating-row tariff table for effortless reading.",
      "Add or remove service rows dynamically.",
      "5 storefront themes including CSC Green, Navy/Gold, and Hazard Yellow.",
      "Instant 300 DPI PDF and PNG export.",
    ],
    tableHeading: "Recommended Placement",
    tableHeaders: ["Format", "Best Spot", "Paper"],
    tableRows: [
      { col1: "A4 Landscape", col2: "Behind counter / wall", col3: "180–250 GSM Glossy" },
      { col1: "A4 Portrait", col2: "Entrance door / desk stand", col3: "Laminated A4" },
    ],
    tipText: "Include your WhatsApp number in the bottom bar so customers can send documents directly.",
    howToTitle: "How to Use Shop Rate List Banner",
    howToSubtitle: "Create your shop tariff chart in three steps.",
    steps: [
      { step: "Step 1", title: "Select Theme & Format", desc: "Choose Landscape or Portrait and your shop color theme." },
      { step: "Step 2", title: "Add Services & Prices", desc: "Edit or add rows for Xerox, Photo, PVC Card, and Form Filling." },
      { step: "Step 3", title: "Print or Download PDF", desc: "Export 300 DPI PDF/PNG and display at your counter." },
    ],
    howToProTip: "Keep prices rounded and clear (e.g., ₹40, ₹50) for quick counter scanning.",
    specs: [
      { label: "Standard Formats", value: "A4 Portrait & A4 Landscape", badge: "Pre-formatted" },
      { label: "Paper Economy", value: "Clean A4 Fit", badge: "Eco-Print" },
      { label: "Resolution", value: "300 DPI Vector Typography", badge: "High Contrast" },
      { label: "User Interface", value: "Intuitive Live Editor", badge: "User-Friendly" },
      { label: "Real-Time Feedback", value: "Instant Visual Updates", badge: "Efficient" },
      { label: "Local Processing", value: "100% Browser-Based", badge: "Secure" },
    ],
    faqs: [
      { q: "Can I add custom services and rates?", a: "Yes, click 'Add Row' to add any service and price." },
      { q: "Is there a limit to the number of designs I can create?", a: "No limit." },
      { q: "What formats can I export my banners in?", a: "PNG and 300 DPI PDF." },
      { q: "Do I need to download any software to use this tool?", a: "No, runs 100% in your browser." },
      { q: "How does the tool ensure my privacy?", a: "All text and pricing stay locally in browser memory." },
      { q: "Can I adjust the text and colors in my design?", a: "Yes, switch themes, orientation, and text anytime." },
    ],
    relatedSlugs: ["pro-poster-maker", "shop-promotion", "4x6-photo-print", "4x6-photos-on-a4"],
  },
};

/**
 * Every tool slug has tool-specific educational content: the original
 * hand-written entries above plus per-category content files covering the
 * remaining tools. Verified by script: 156/156 slugs covered.
 */
export const TOOL_PAGE_CUSTOM_CONTENT: Record<string, ToolPageCustomContent> = {
  ...BASE_TOOL_PAGE_CONTENT,
  ...PHOTO_ID_CONTENT,
  ...PDF_CONTENT,
  ...DOCUMENT_CONTENT,
  ...CALCULATORS_CONTENT,
  ...UTILITY_CONTENT,
};
