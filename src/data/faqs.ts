export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "straighten-tilted",
    question:
      "How do I straighten a tilted document photo online? (टेढ़े-मेढ़े डाक्यूमेंट को ठीक कैसे करें?)",
    answer:
      "Open PVC Auto Crop or Photo Crop & Resize, upload the photo and choose ID Card or A4 Document. Check the 4 detected corner points, drag them to the document corners if needed, then click Apply. WhatsApp photos of tilted papers become flat, crisp, and ready to print in 2 seconds.",
  },
  {
    id: "passport-4x6",
    question: "Can I make 6, 8, or 12 passport photos on 4×6 photo paper?",
    answer:
      'Yes! Click on "4×6 Photo Print". Upload a single passport photo, and choose how many copies you want (6 copies, 8 copies, or customized 12 copies). The tool automatically arranges them with standard cutting guidelines so you can send straight to Epson, Canon, or HP photo printers.',
  },
  {
    id: "privacy-safe",
    question: "How does Cyber Cafe Tools process uploaded customer files? Is it 100% safe?",
    answer:
      "All files are processed entirely client-side in ephemeral browser memory. We never retain customer photos, government identity cards, or private documents on remote servers.",
  },
  {
    id: "no-install",
    question: "Do I need to install any software or printer drivers on my PC?",
    answer:
      "No desktop software installation is required. Cyber Cafe Tools runs directly inside modern web browsers on your computer, tablet, or phone, and prints cleanly through your regular printer setup.",
  },
  {
    id: "ssc-upsc-specs",
    question: "Which photo size and specs are required for SSC, UPSC, and Police exam forms?",
    answer:
      "Most Indian government recruitment boards require a 3.5 × 4.5 cm color photo between 20 KB and 50 KB in JPG format with a plain white or light background. Use our Photo Crop & BG Change or Image Compressor to KB tool to automatically scale and compress photos to exact notification specifications in seconds.",
  },
  {
    id: "printer-settings",
    question: "What printer settings should I use for glossy 4×6 photo paper?",
    answer:
      "For counter inkjet printers like Epson EcoTank (L805, L3250), Canon PIXMA, or HP Smart Tank: set Paper Size to 4×6 in (10×15 cm), Paper Type to Epson Premium Glossy, Quality to High, and Border to Borderless or Normal. Our sheets include thin cutting markers so you can trim photos cleanly.",
  },
  {
    id: "aadhaar-front-back",
    question: "How do I print both front and back of Aadhaar / Voter ID on a single page?",
    answer:
      "Upload both the front side and back side images into our Smart ID Card Scanner or ID Card Print Layout (PVC) tool. The tool aligns both sides side-by-side on a standard A4 page with 100% true-to-life card dimensions (8.56 × 5.4 cm) ready to print.",
  },
];
