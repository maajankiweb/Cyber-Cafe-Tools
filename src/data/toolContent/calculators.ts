import type { ToolPageCustomContent } from "../toolPageContent";

/**
 * Tool-specific page content for calculator, typing and QR/barcode tools.
 * Every formula, option and limit below is taken from the actual workspace
 * components (CalculatorsWorkspace, TypingToolsWorkspace, QrBarcodeWorkspace).
 */
export const CALCULATORS_CONTENT: Record<string, ToolPageCustomContent> = {
  "date-difference-calculator": {
    badgeLabel: "Calculators",
    h1: "Date Difference Calculator — Days, Weeks & Working Days Between Two Dates",
    subtitle:
      "Pick a start date and an end date to instantly see total days, weeks, working days (Mon–Fri) and approximate months. Useful for form deadlines, notice periods, leave counts and exam-date planning.",
    trustPills: ["Free, No Sign-Up", "Instant Result", "Dates Stay in Your Browser"],
    workspaceTabs: ["Total Days", "Weeks", "Working Days (Mon–Fri)", "Approx Months"],
    aboutTitle: "About the Date Difference Calculator",
    aboutSubtitle: "Kitne din bache hain? Answer it in one glance instead of counting on a calendar.",
    aboutIntroHeading: "Count Days Between Two Dates Without a Calendar",
    aboutIntroBody:
      "Cyber cafe and CSC operators are asked this daily: how many days are left for a form's last date, how long a notice period runs, or how many working days fall between two dates. Enter both dates and the tool shows total days, weeks (days ÷ 7), working days counting Monday to Friday only, and approximate months (days ÷ 30.44, the average month length). For example, 1 January 2026 to 15 December 2026 is 348 days — about 49.7 weeks, 249 working days and roughly 11.4 months. The order of dates does not matter; the gap is always shown as a positive number.",
    advantagesHeading: "What This Calculator Shows You",
    advantages: [
      "Total days between any two dates, whichever order you enter them",
      "Working days counted separately, skipping Saturdays and Sundays",
      "Weeks and approximate months shown alongside, no manual division",
      "Result updates the moment you change either date",
      "Handy for deadlines, leave, notice period and age-gap checks at the counter",
    ],
    tableHeading: "How Each Number Is Calculated",
    tableHeaders: ["Output", "Formula Used", "Example (1 Jan → 15 Dec 2026)"],
    tableRows: [
      { col1: "Total Days", col2: "End date − start date, in days", col3: "348 days" },
      { col1: "Weeks", col2: "Total days ÷ 7", col3: "49.7 weeks" },
      { col1: "Working Days", col2: "Mon–Fri days in the range, both end dates included", col3: "249 working days" },
      { col1: "Approx Months", col2: "Total days ÷ 30.44 (average month)", col3: "About 11.4 months" },
    ],
    tipText:
      "Working days here exclude only Saturday and Sunday — government holidays are not subtracted, so check the holiday list separately for official deadlines.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Form Deadlines and Exam Dates",
            paragraphs: [
              "A student asks how many days are left before the last date of a scholarship or exam form. Put today's date as the start and the last date as the end, and you can tell them exactly how much time they have — and how many of those are working days if a document has to be collected from an office first.",
            ],
          },
          {
            subHeading: "Leave, Notice Period and Service Counting",
            paragraphs: [
              "Shop staff leave, a notice period, or the gap between joining and leaving dates can be counted in seconds. Working days help when salary or attendance is counted only on office days.",
            ],
          },
        ],
      },
      {
        heading: "Formula, Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "How the Counting Works",
            paragraphs: [
              "Total days is the plain difference between the two dates, so the same date in both boxes gives 0 days. Working days are counted by walking through every date from start to end (both included) and keeping only Monday to Friday. Months are approximate because real months have 28 to 31 days; the tool divides by 30.44.",
            ],
          },
          {
            subHeading: "Common Problems & Solutions",
            paragraphs: [
              "If the result looks one day short for a leave application, remember total days does not count both end dates — for inclusive leave counting, add 1 day yourself. If a deadline falls on a Sunday or a public holiday, this tool will not warn you; confirm the official last date on the portal notice.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Accuracy",
        subBlocks: [
          {
            subHeading: "Nothing Leaves Your Browser",
            paragraphs: [
              "Both dates are processed only in your browser. Nothing you type is uploaded, stored on a server, or shared — safe to use on a shared cafe computer.",
            ],
          },
          {
            subHeading: "Accuracy Note",
            paragraphs: [
              "Day and working-day counts are exact for the dates entered. The months figure is an average-based estimate, so for legal or service records always count calendar months and years from the actual dates.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Date Difference", "Days Between Dates", "Working Days Calculator", "Deadline Counter", "Kitne Din Bache"],
    howToTitle: "How to Use the Date Difference Calculator",
    howToSubtitle: "Two dates in, four answers out — no button to press.",
    steps: [
      { step: "Step 1", title: "Pick the start date", desc: "Use the date picker for the first date, for example today or a joining date." },
      { step: "Step 2", title: "Pick the end date", desc: "Choose the deadline, leaving date or any second date." },
      { step: "Step 3", title: "Read the four boxes", desc: "Total days, weeks, working days and approx months update instantly." },
      { step: "Step 4", title: "Adjust if needed", desc: "Change either date to test another deadline; the result recalculates immediately." },
    ],
    howToProTip:
      "Pro tip: to count leave days including both the first and last day, take Total Days and add 1 — or use Working Days when weekends should not be counted as leave.",
    specs: [
      { label: "INPUTS", value: "Start date + end date", badge: "2 Dates" },
      { label: "OUTPUTS", value: "Days, weeks, working days, months", badge: "4 Results" },
      { label: "WORKING DAYS", value: "Monday–Friday only", badge: "Weekends Excluded" },
      { label: "MONTH LENGTH USED", value: "30.44 days (average)", badge: "Approximate" },
      { label: "PRIVACY", value: "100% in-browser calculation", badge: "Private" },
    ],
    faqs: [
      { q: "Does the order of dates matter?", a: "No. If the end date is earlier than the start date, the tool still shows the positive gap between them." },
      { q: "Are government holidays removed from working days?", a: "No. Working days only skip Saturdays and Sundays. Public holidays depend on the state and department, so check those separately." },
      { q: "Dono date same daal di to kya hoga?", a: "Total days 0 dikhega, kyunki dono dates ke beech koi gap nahi hai. Working days me woh ek din count hoga agar woh Monday–Friday hai." },
      { q: "Why is the months result not a round number?", a: "Because it is days divided by 30.44, the average month length. It is an estimate, not a calendar month count." },
      { q: "Can I count days left for an exam form's last date?", a: "Yes — put today as the start date and the form's last date as the end date. Total days is the time left; working days tells you how many office days remain." },
      { q: "Is my data saved anywhere?", a: "No. The calculation runs fully in your browser and nothing is uploaded or stored." },
    ],
    relatedSlugs: ["age-dob-calculator", "time-hours-calculator", "holiday-calendar", "printable-calendar-maker"],
  },

  "percentage-calculator": {
    badgeLabel: "Calculators",
    h1: "Percentage Calculator — Exam Marks % and X% of Y",
    subtitle:
      "Two calculators in one: find what X% of any amount is, and convert exam marks into percentage. Built for students, parents and cafe operators filling forms where percentage is asked.",
    trustPills: ["Free, No Sign-Up", "Marks % in Seconds", "Runs Fully in Browser"],
    workspaceTabs: ["X% of Y", "Exam Marks Percentage", "Instant Result"],
    aboutTitle: "About the Percentage & Marks Calculator",
    aboutSubtitle: "Result aaya hai, percentage kitna bana — calculate it correctly, every time.",
    aboutIntroHeading: "Marks Percentage and Percent-of-Amount, Side by Side",
    aboutIntroBody:
      "Almost every admission, scholarship and job form asks for percentage, yet students often divide wrongly under pressure. This tool keeps two simple calculators together. The first answers 'what is X% of Y' — for example, 18% of 500 is 90. The second converts marks to percentage with the standard formula (marks obtained ÷ total marks) × 100 — so 412 marks out of 500 gives 82.40%. Results show two decimal places, which is how most portals expect the value to be entered.",
    advantagesHeading: "Why Operators and Students Use It",
    advantages: [
      "Marks-to-percentage with the standard obtained ÷ total × 100 formula",
      "Separate X% of Y box for discounts, commission and share calculations",
      "Two-decimal results ready to copy into online forms",
      "Both calculators update live as you type — no calculate button",
      "Works for any total: 100, 500, 600, 1000 or semester totals",
    ],
    tableHeading: "Formulas and Worked Examples",
    tableHeaders: ["Calculator", "Formula", "Example"],
    tableRows: [
      { col1: "X% of Y", col2: "(X ÷ 100) × Y", col3: "18% of 500 = 90.00" },
      { col1: "Marks Percentage", col2: "(Obtained ÷ Total) × 100", col3: "412 ÷ 500 × 100 = 82.40%" },
      { col1: "Full Marks Case", col2: "(500 ÷ 500) × 100", col3: "100.00%" },
    ],
    tipText:
      "If a form asks for percentage of best five subjects or only main subjects, add only those subjects' marks in both boxes — the tool calculates whatever totals you give it.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Result Day and Form Filling",
            paragraphs: [
              "On board result day, parents queue at the cafe to know the percentage and to fill admission or scholarship forms. Entering obtained and total marks gives the exact percentage to write in the form, avoiding the common mistake of dividing by the wrong total.",
            ],
          },
          {
            subHeading: "Discounts, Commission and Shares",
            paragraphs: [
              "The X% of Y box handles everyday shop maths: 10% commission on a recharge amount, a partner's share of profit, or how much a 25% discount saves on a bill.",
            ],
          },
        ],
      },
      {
        heading: "Formula, Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "The Two Formulas",
            paragraphs: [
              "Marks percentage is (obtained ÷ total) × 100. Percent of an amount is (X ÷ 100) × Y. Both are shown to two decimal places. There are no settings to change — just type the numbers.",
            ],
          },
          {
            subHeading: "Common Problems & Solutions",
            paragraphs: [
              "If percentage comes above 100, the obtained marks are higher than the total — recheck both numbers. If a university uses CGPA instead of marks, use the CGPA calculator rather than forcing marks here. For grace marks or best-of rules, adjust the obtained total as per your board's rule before calculating.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Accuracy",
        subBlocks: [
          {
            subHeading: "Nothing Leaves Your Browser",
            paragraphs: [
              "Marks and amounts are calculated only on your device. Nothing is uploaded, so a student's result details stay private on a shared computer.",
            ],
          },
          {
            subHeading: "Accuracy Note",
            paragraphs: [
              "The maths is exact; rounding is to two decimals. Always match the percentage with your marksheet or board rule if the board itself prints a percentage or division.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Percentage Calculator", "Marks Percentage", "Exam Result %", "X% of Y", "Student Calculator"],
    howToTitle: "How to Use the Percentage Calculator",
    howToSubtitle: "Choose the box that matches your question and type the numbers.",
    steps: [
      { step: "Step 1", title: "For marks, use the right box", desc: "Enter marks obtained and total marks, for example 412 out of 500." },
      { step: "Step 2", title: "Read the percentage", desc: "The result shows instantly, like 82.40%, ready for the form." },
      { step: "Step 3", title: "For percent of amount, use the left box", desc: "Type the percent and the amount, for example 18% of 500." },
      { step: "Step 4", title: "Change numbers freely", desc: "Results update as you type, so you can test different totals quickly." },
    ],
    howToProTip:
      "Pro tip: keep the marksheet in front of you and add subject marks carefully — most percentage errors come from a wrong total, not from the division.",
    specs: [
      { label: "CALCULATORS", value: "X% of Y + marks percentage", badge: "2 in 1" },
      { label: "MARKS FORMULA", value: "(Obtained ÷ Total) × 100", badge: "Standard" },
      { label: "RESULT FORMAT", value: "Two decimal places", badge: "Form-Ready" },
      { label: "PRIVACY", value: "100% in-browser calculation", badge: "Private" },
    ],
    faqs: [
      { q: "412 marks out of 500 ka percentage kitna hoga?", a: "82.40% hoga — formula hai (412 ÷ 500) × 100. Right wale box me 412 aur 500 daalte hi result dikh jayega." },
      { q: "What is 18% of 500?", a: "90. The left calculator multiplies (18 ÷ 100) × 500 and shows 90.00." },
      { q: "My total marks are 600, not 500. Will it work?", a: "Yes. Type your own total — 450 out of 600 gives 75.00%. Any total works." },
      { q: "Why does the result show two decimals like 82.40%?", a: "Most admission and scholarship portals accept or expect two decimals, so the tool keeps that format instead of rounding to a whole number." },
      { q: "Can this convert CGPA to percentage?", a: "No, CGPA uses a multiplier like × 9.5. Use the CGPA / GPA calculator on this site for that conversion." },
      { q: "Is it free and private?", a: "Yes, it is free, needs no sign-up, and all calculation happens in your browser without uploading anything." },
    ],
    relatedSlugs: ["cgpa-gpa-calculator", "discount-profit-loss-calculator", "average-ratio-fraction-calculator", "gst-calculator"],
  },

  "gst-calculator": {
    badgeLabel: "Calculators",
    h1: "GST Calculator — Add or Remove GST with CGST & SGST Split",
    subtitle:
      "Calculate GST on any bill at the current slabs — 0%, 3% (gold/silver/jewellery), 5%, 18% or 40%. Add GST to a base price (exclusive) or remove GST from a tax-inclusive MRP, with the CGST and SGST halves shown separately for your invoice.",
    trustPills: ["Free, No Sign-Up", "CGST + SGST Split", "Bill Amounts Stay Private"],
    workspaceTabs: ["Add GST (Exclusive)", "Remove GST (Inclusive)", "0 / 3 / 5 / 18 / 40% Slabs", "CGST & SGST Split"],
    aboutTitle: "About the GST Calculator",
    aboutSubtitle: "Bill me GST kitna laga — split it correctly before you print the invoice.",
    aboutIntroHeading: "GST Inclusive and Exclusive, Both Handled",
    aboutIntroBody:
      "Shopkeepers and cafe operators deal with two kinds of prices: a base price where GST is added on top, and an MRP where GST is already included. This calculator handles both. In Add GST (Exclusive) mode, a ₹1,000 service at 18% GST gives ₹180 tax — ₹90 CGST plus ₹90 SGST — and a total bill of ₹1,180. In Remove GST (Inclusive) mode, a ₹1,000 MRP at 18% is split back into a net amount of ₹847.46 and GST of ₹152.54. Choose the slab (0, 3, 5, 18 or 40 percent — the structure effective 22 September 2025, when the old 12% and 28% slabs were removed) and the mode, and all four figures update instantly.",
    advantagesHeading: "What Makes Billing Easier",
    advantages: [
      "Both modes: add GST on base price, or extract GST from an inclusive MRP",
      "CGST and SGST halves shown separately, ready for invoice columns",
      "Current slabs 0%, 3% (gold/silver/jewellery), 5%, 18% and 40% in one dropdown",
      "Net amount, tax and total shown together — no back-calculation by hand",
      "Two-decimal rupee figures that match invoice rounding",
    ],
    tableHeading: "Worked Examples at 18% GST",
    tableHeaders: ["Mode", "You Enter", "Result"],
    tableRows: [
      { col1: "Add GST (Exclusive)", col2: "₹1,000 base price", col3: "GST ₹180 (CGST ₹90 + SGST ₹90), Total ₹1,180" },
      { col1: "Remove GST (Inclusive)", col2: "₹1,000 MRP including GST", col3: "Net ₹847.46, GST ₹152.54 (₹76.27 + ₹76.27)" },
      { col1: "Add GST at 5%", col2: "₹1,000 base price", col3: "GST ₹50, Total ₹1,050" },
      { col1: "Add GST at 40% (de-merit)", col2: "₹1,000 base price", col3: "GST ₹400, Total ₹1,400" },
    ],
    tipText:
      "CGST + SGST is the intra-state (within one state) split. For an inter-state sale, IGST applies instead — the total tax amount stays the same, only the head changes on the invoice.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Making Invoices at the Counter",
            paragraphs: [
              "When a customer asks for a GST bill for printing, lamination or computer work, enter the base amount, pick the slab, and copy the net, CGST, SGST and total into your invoice. The split saves the common error of writing the full 18% under one head.",
            ],
          },
          {
            subHeading: "Checking Supplier Bills and MRP",
            paragraphs: [
              "If a product MRP already includes GST, use Remove GST mode to see the actual base price and tax inside it. This helps compare supplier quotations where one quotes inclusive and another exclusive.",
            ],
          },
        ],
      },
      {
        heading: "Formula, Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "The Two Formulas",
            paragraphs: [
              "Exclusive mode: GST = amount × rate ÷ 100, total = amount + GST. Inclusive mode: net amount = MRP ÷ (1 + rate ÷ 100), and GST = MRP − net amount. In both modes CGST and SGST are half the GST each. Note that inclusive GST on ₹1,000 at 18% is ₹152.54, not ₹180 — a very common billing mistake this tool prevents.",
            ],
          },
          {
            subHeading: "Common Problems & Solutions",
            paragraphs: [
              "The slab list covers the current 0, 3, 5, 18 and 40 percent rates; the old 12% and 28% slabs applied only before 22 September 2025, so use them only when checking old invoices. If your item has a special or composition rate outside that list, calculate it separately. If the total differs by a paisa from accounting software, it is rounding — both round to two decimals but at different stages.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Accuracy",
        subBlocks: [
          {
            subHeading: "Nothing Leaves Your Browser",
            paragraphs: [
              "Bill amounts are calculated only on your device. No amount, customer name or business figure is uploaded or stored.",
            ],
          },
          {
            subHeading: "Accuracy Disclaimer",
            paragraphs: [
              "This is a calculation aid, not tax advice. GST rates and rules change by notification, and the correct slab depends on the goods or service (HSN/SAC). Verify the rate from the official GST portal or your CA before filing returns.",
            ],
          },
        ],
      },
    ],
    focusTags: ["GST Calculator", "CGST SGST", "GST Inclusive Exclusive", "Invoice GST", "Bill Calculator"],
    howToTitle: "How to Use the GST Calculator",
    howToSubtitle: "Amount, slab and mode — three choices, instant split.",
    steps: [
      { step: "Step 1", title: "Enter the amount", desc: "Type the base price or the MRP, for example ₹1,000." },
      { step: "Step 2", title: "Choose the GST slab", desc: "Pick 0%, 3%, 5%, 18% or 40% as applicable to your item or service." },
      { step: "Step 3", title: "Select the mode", desc: "Add GST if tax goes on top; Remove GST if the price already includes tax." },
      { step: "Step 4", title: "Copy the four figures", desc: "Net amount, CGST, SGST and total are ready for your invoice." },
    ],
    howToProTip:
      "Pro tip: always confirm whether a supplier's quoted price is inclusive or exclusive before comparing — on ₹1,000 at 18%, the difference is ₹152.54 versus ₹180 of tax.",
    specs: [
      { label: "SLABS", value: "0%, 3%, 5%, 18%, 40%", badge: "From 22 Sep 2025" },
      { label: "MODES", value: "Exclusive (add) + Inclusive (remove)", badge: "2 Modes" },
      { label: "SPLIT SHOWN", value: "CGST half + SGST half", badge: "Invoice-Ready" },
      { label: "ROUNDING", value: "Two decimal places (paise)", badge: "Exact" },
      { label: "PRIVACY", value: "100% in-browser calculation", badge: "Private" },
    ],
    faqs: [
      { q: "₹1,000 ke bill par 18% GST kitna lagega?", a: "Agar ₹1,000 base price hai to GST ₹180 lagega (CGST ₹90 + SGST ₹90) aur total ₹1,180 hoga. Agar ₹1,000 MRP me GST already included hai, to uske andar GST sirf ₹152.54 hai." },
      { q: "What is the difference between GST inclusive and exclusive?", a: "Exclusive means GST is added on top of the price. Inclusive means the price already contains GST, and the tool extracts the net amount and tax from it." },
      { q: "Why are CGST and SGST shown separately?", a: "For sales within the same state, GST is split equally between the Centre (CGST) and the State (SGST), and invoices must show both halves." },
      { q: "Can I calculate IGST for inter-state sales?", a: "The total tax amount is the same as CGST + SGST combined, so use the sum as IGST on an inter-state invoice." },
      { q: "Which GST slab should I choose?", a: "It depends on your goods or service classification (HSN/SAC). Since 22 September 2025 the structure is 5% merit, 18% standard and 40% de-merit (plus 0% exempt and 3% for gold/silver/jewellery); the old 12% and 28% slabs no longer apply to new bills. This tool offers 0, 3, 5, 18 and 40 percent; confirm your slab from the official GST rate list or your CA." },
      { q: "Are my bill amounts uploaded anywhere?", a: "No. Everything is calculated in your browser; nothing is sent to a server." },
    ],
    relatedSlugs: ["invoice-generator", "percentage-calculator", "discount-profit-loss-calculator", "cash-receipt-generator"],
  },

  "emi-loan-calculator": {
    badgeLabel: "Calculators",
    h1: "EMI Loan Calculator — Monthly EMI, Total Interest & Total Payment",
    subtitle:
      "Enter loan amount, yearly interest rate and tenure in months to see your monthly EMI using the standard reducing-balance formula banks use. Compare offers before you sign any loan paper.",
    trustPills: ["Free, No Sign-Up", "Bank Reducing-Balance Formula", "Loan Figures Stay Private"],
    workspaceTabs: ["Monthly EMI", "Total Interest", "Total Payment"],
    aboutTitle: "About the EMI Loan Calculator",
    aboutSubtitle: "Loan lene se pehle EMI aur kul byaj dono jaan lo — phir decision lo.",
    aboutIntroHeading: "See the Real Cost of a Loan Before Borrowing",
    aboutIntroBody:
      "Banks quote EMI, but the total interest over the full tenure is what decides whether a loan is cheap or costly. This calculator uses the standard reducing-balance EMI formula: EMI = P × r × (1+r)^n ÷ ((1+r)^n − 1), where r is the monthly rate. For example, a ₹1,00,000 loan at 10% per year for 12 months gives an EMI of about ₹8,792, total interest of about ₹5,499 and total payment of about ₹1,05,499. A bigger example: ₹5,00,000 at 9.5% for 60 months gives EMI of about ₹10,501 and total interest of about ₹1,30,056 — more than a quarter of the loan amount again.",
    advantagesHeading: "Why Check EMI Here First",
    advantages: [
      "Standard reducing-balance formula, the same method banks use for EMI",
      "Total interest and total payment shown, not just the monthly EMI",
      "Change amount, rate or months and compare offers instantly",
      "Indian number formatting (₹10,501 style) for easy reading",
      "Zero-interest case handled: EMI is simply amount ÷ months",
    ],
    tableHeading: "Worked EMI Examples",
    tableHeaders: ["Loan", "EMI", "Total Interest Paid"],
    tableRows: [
      { col1: "₹1,00,000 at 10% for 12 months", col2: "₹8,792 / month", col3: "About ₹5,499" },
      { col1: "₹1,00,000 at 12% for 36 months", col2: "₹3,321 / month", col3: "About ₹19,572" },
      { col1: "₹5,00,000 at 9.5% for 60 months", col2: "₹10,501 / month", col3: "About ₹1,30,056" },
    ],
    tipText:
      "A longer tenure lowers the EMI but raises total interest sharply — compare the Total Interest box, not only the EMI, when two offers look similar.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Bike, Phone and Personal Loans",
            paragraphs: [
              "Customers at the cafe often ask whether a finance offer is good. Enter the loan amount, the yearly rate from the offer, and the months — then show them the total interest. A small EMI over many months can quietly cost far more than the product's cash price.",
            ],
          },
          {
            subHeading: "Home and Business Loan Planning",
            paragraphs: [
              "For a shop expansion or home loan, test how EMI changes if the rate drops by half a percent or the tenure shortens by a year. This helps decide how much loan the monthly income can safely carry.",
            ],
          },
        ],
      },
      {
        heading: "Formula, Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Reducing-Balance Formula",
            paragraphs: [
              "Monthly rate r = yearly rate ÷ 12 ÷ 100, and n = tenure in months. EMI = P × r × (1+r)^n ÷ ((1+r)^n − 1). Interest is charged each month only on the remaining balance, which is why early EMIs carry more interest and later ones more principal. Figures are rounded to the nearest rupee for display.",
            ],
          },
          {
            subHeading: "Common Problems & Solutions",
            paragraphs: [
              "If your bank EMI differs slightly, the bank may add processing fees, insurance or a different day-count, or the rate may be floating. This tool does not include fees, prepayment charges or part-payment effects — add those from the sanction letter for the full picture. Make sure you enter tenure in months, not years (5 years = 60).",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Accuracy",
        subBlocks: [
          {
            subHeading: "Nothing Leaves Your Browser",
            paragraphs: [
              "Loan amount and rate are calculated only on your device. No financial detail is uploaded or stored, which matters on a shared cafe computer.",
            ],
          },
          {
            subHeading: "Accuracy Disclaimer",
            paragraphs: [
              "This is an estimate for comparison, not a loan offer. The lender's sanction letter and amortisation schedule are final; verify rate type (fixed or floating), fees and charges with the bank or NBFC before signing.",
            ],
          },
        ],
      },
    ],
    focusTags: ["EMI Calculator", "Loan EMI", "Monthly Instalment", "Total Interest", "Bike Loan EMI"],
    howToTitle: "How to Use the EMI Calculator",
    howToSubtitle: "Three inputs, and the full cost of the loan is visible.",
    steps: [
      { step: "Step 1", title: "Enter loan amount", desc: "Type the amount you plan to borrow, for example ₹1,00,000." },
      { step: "Step 2", title: "Enter yearly interest rate", desc: "Use the annual rate from the offer, for example 10% per year." },
      { step: "Step 3", title: "Enter tenure in months", desc: "12 for one year, 36 for three years, 60 for five years." },
      { step: "Step 4", title: "Compare EMI and total interest", desc: "Change rate or months to see which offer truly costs less." },
    ],
    howToProTip:
      "Pro tip: try the same loan with 12 fewer months. If the EMI is still affordable, the interest saved is usually surprisingly large.",
    specs: [
      { label: "FORMULA", value: "Reducing-balance EMI formula", badge: "Bank Method" },
      { label: "INPUTS", value: "Amount, % per year, months", badge: "3 Inputs" },
      { label: "OUTPUTS", value: "EMI, total interest, total payment", badge: "3 Results" },
      { label: "FEES INCLUDED", value: "No — principal and interest only", badge: "Estimate" },
      { label: "PRIVACY", value: "100% in-browser calculation", badge: "Private" },
    ],
    faqs: [
      { q: "₹1 lakh loan par 10% rate, 12 mahine me EMI kitni hogi?", a: "Lagbhag ₹8,792 per month. Kul byaj kareeb ₹5,499 hoga aur total payment kareeb ₹1,05,499." },
      { q: "What formula does this EMI calculator use?", a: "The standard reducing-balance formula: EMI = P × r × (1+r)^n ÷ ((1+r)^n − 1), where r is the monthly interest rate and n is the number of months." },
      { q: "Why is my bank's EMI slightly different?", a: "Banks may add processing fees or insurance, use floating rates, or count days differently. This tool covers principal and interest only." },
      { q: "Should I choose a longer tenure for a smaller EMI?", a: "Only if cash flow needs it. Longer tenure always increases total interest — compare the Total Interest figure before deciding." },
      { q: "Does it work for home loans?", a: "Yes. Enter the amount, yearly rate and tenure in months (for example 240 for 20 years) to estimate EMI and total interest." },
      { q: "Is my loan information private?", a: "Yes. All calculation happens in your browser; nothing is uploaded or saved." },
    ],
    relatedSlugs: ["interest-calculator", "salary-income-tax-calculator", "percentage-calculator", "cafe-income-expense-tracker"],
  },

  "interest-calculator": {
    badgeLabel: "Calculators",
    h1: "Interest Calculator — Simple Interest vs Compound Interest (FD/RD)",
    subtitle:
      "Compare simple interest and compound interest on the same principal, rate and time. Choose yearly, quarterly or monthly compounding to estimate FD maturity and loan interest side by side.",
    trustPills: ["Free, No Sign-Up", "SI vs CI Side by Side", "Amounts Stay in Browser"],
    workspaceTabs: ["Simple Interest", "Compound Interest", "Yearly / Quarterly / Monthly"],
    aboutTitle: "About the Simple & Compound Interest Calculator",
    aboutSubtitle: "FD me kitna milega, aur udhaar par byaj kitna lagega — dono ek saath dekho.",
    aboutIntroHeading: "Why Compounding Frequency Changes Your Return",
    aboutIntroBody:
      "Simple interest is calculated only on the original principal: SI = P × R × T ÷ 100. Compound interest earns interest on interest too, so it always grows faster. On ₹1,00,000 at 8% for 3 years, simple interest is ₹24,000 (total ₹1,24,000), while compound interest with yearly compounding is about ₹25,971 (total about ₹1,25,971). Switch compounding to quarterly and it rises to about ₹26,824. This tool shows both together so depositors can judge an FD offer and borrowers can see why compound-interest loans cost more.",
    advantagesHeading: "What This Calculator Helps You Decide",
    advantages: [
      "Simple and compound interest shown together for the same inputs",
      "Yearly, quarterly and monthly compounding options like real FDs",
      "Total maturity amount shown under each interest figure",
      "Time can be in half-years too (for example 2.5 years)",
      "Instant recalculation while you adjust rate or time",
    ],
    tableHeading: "₹1,00,000 at 8% for 3 Years — Comparison",
    tableHeaders: ["Method", "Interest Earned", "Total Amount"],
    tableRows: [
      { col1: "Simple Interest", col2: "₹24,000.00", col3: "₹1,24,000.00" },
      { col1: "Compound, Yearly", col2: "About ₹25,971.20", col3: "About ₹1,25,971.20" },
      { col1: "Compound, Quarterly", col2: "About ₹26,824.18", col3: "About ₹1,26,824.18" },
    ],
    tipText:
      "When comparing two FD offers, compare the maturity amount at the same tenure — a slightly lower rate with quarterly compounding can beat a higher rate compounded yearly.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "FD and Savings Estimates",
            paragraphs: [
              "Before booking a fixed deposit, enter the amount, the bank's yearly rate and the years, then select the compounding the bank offers (usually quarterly for Indian FDs). The compound total is your estimated maturity value before TDS.",
            ],
          },
          {
            subHeading: "Checking Informal Loans and Lending",
            paragraphs: [
              "For money lent or borrowed locally, simple interest is the common method. The tool shows exactly how much interest accumulates so both sides agree on the figure in writing.",
            ],
          },
        ],
      },
      {
        heading: "Formula, Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "The Two Formulas",
            paragraphs: [
              "Simple interest: SI = (P × R × T) ÷ 100. Compound amount: A = P × (1 + R ÷ (100 × f))^(f × T), where f is compounding per year — 1 for yearly, 4 for quarterly, 12 for monthly. Compound interest is A − P.",
            ],
          },
          {
            subHeading: "Common Problems & Solutions",
            paragraphs: [
              "If the bank's maturity differs, check whether they compound quarterly (most Indian FDs do) and whether TDS is deducted. For loans repaid in EMIs, interest works on reducing balance — use the EMI calculator instead of this one.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Accuracy",
        subBlocks: [
          {
            subHeading: "Nothing Leaves Your Browser",
            paragraphs: [
              "Principal, rate and time are processed only on your device. No deposit or loan detail is uploaded or stored.",
            ],
          },
          {
            subHeading: "Accuracy Disclaimer",
            paragraphs: [
              "Results are estimates. Actual FD maturity depends on the bank's exact day count, compounding policy and tax deduction. Confirm the maturity value from the bank's FD receipt or official calculator.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Interest Calculator", "Simple Interest", "Compound Interest", "FD Maturity", "Byaj Calculator"],
    howToTitle: "How to Use the Interest Calculator",
    howToSubtitle: "One set of inputs, both interest methods compared.",
    steps: [
      { step: "Step 1", title: "Enter principal", desc: "Type the deposit or loan amount, for example ₹1,00,000." },
      { step: "Step 2", title: "Enter rate and time", desc: "Yearly rate in percent and time in years (half years allowed)." },
      { step: "Step 3", title: "Choose compounding", desc: "Yearly, quarterly or monthly, as per your FD or loan terms." },
      { step: "Step 4", title: "Compare SI and CI boxes", desc: "See interest and total amount for both methods instantly." },
    ],
    howToProTip:
      "Pro tip: for a typical Indian bank FD, select Quarterly compounding — that matches how most banks credit FD interest.",
    specs: [
      { label: "METHODS", value: "Simple + compound interest", badge: "Both Shown" },
      { label: "COMPOUNDING", value: "Yearly, quarterly, monthly", badge: "3 Options" },
      { label: "TIME INPUT", value: "Years, half-year steps allowed", badge: "Flexible" },
      { label: "OUTPUT", value: "Interest + total amount, 2 decimals", badge: "Exact" },
      { label: "PRIVACY", value: "100% in-browser calculation", badge: "Private" },
    ],
    faqs: [
      { q: "₹1 lakh par 8% se 3 saal me kitna byaj milega?", a: "Simple interest se ₹24,000. Compound interest (yearly) se lagbhag ₹25,971 aur quarterly compounding se lagbhag ₹26,824 milega." },
      { q: "What is the difference between simple and compound interest?", a: "Simple interest is charged only on the original principal. Compound interest is charged on principal plus past interest, so it grows faster." },
      { q: "Which compounding do Indian bank FDs use?", a: "Most banks compound FD interest quarterly. Select Quarterly in this tool for a close maturity estimate." },
      { q: "Can I enter 18 months as time?", a: "Yes, enter 1.5 years. The time field accepts half-year steps." },
      { q: "Is TDS included in the result?", a: "No. The result is gross interest before any tax deduction. Your bank may deduct TDS as per rules." },
      { q: "Are my amounts private?", a: "Yes, everything is calculated in your browser and nothing is uploaded." },
    ],
    relatedSlugs: ["emi-loan-calculator", "percentage-calculator", "salary-income-tax-calculator", "discount-profit-loss-calculator"],
  },

  "discount-profit-loss-calculator": {
    badgeLabel: "Calculators",
    h1: "Discount & Profit-Loss Calculator — Final Price, Savings, Profit %",
    subtitle:
      "Find the final price after discount on any MRP, and check profit or loss amount and percentage from cost price and selling price. Made for shopkeepers, sellers and smart buyers.",
    trustPills: ["Free, No Sign-Up", "Discount + Profit/Loss Together", "Prices Stay Private"],
    workspaceTabs: ["Discount Calculator", "You Save Amount", "Profit & Loss %"],
    aboutTitle: "About the Discount and Profit-Loss Calculator",
    aboutSubtitle: "Sale ka final price aur munafa-ghata — counter par turant hisaab.",
    aboutIntroHeading: "Two Everyday Shop Calculations in One Place",
    aboutIntroBody:
      "During a sale, customers ask the final price and shopkeepers quietly check their margin. This tool answers both. In the discount box, enter MRP and discount percent: an MRP of ₹1,200 at 15% off gives a final price of ₹1,020 and savings of ₹180. In the profit-loss box, enter cost price and selling price: buying at ₹800 and selling at ₹1,000 is a profit of ₹200, which is 25% on cost. If selling price is below cost, the tool shows the loss in red with its percentage.",
    advantagesHeading: "Built for Counter Speed",
    advantages: [
      "Final price and exact savings shown together for any discount percent",
      "Profit or loss amount with percentage calculated on cost price",
      "Loss shown in red so a below-cost deal is spotted immediately",
      "Both calculators live on one screen for quick back-and-forth",
      "Results update as you type — no button, no waiting",
    ],
    tableHeading: "Worked Examples",
    tableHeaders: ["Calculation", "You Enter", "Result"],
    tableRows: [
      { col1: "Discount", col2: "MRP ₹1,200, 15% off", col3: "Final ₹1,020, You Save ₹180" },
      { col1: "Profit", col2: "Cost ₹800, Sell ₹1,000", col3: "Profit ₹200 (25.0%)" },
      { col1: "Loss", col2: "Cost ₹1,000, Sell ₹800", col3: "Loss ₹200 (20.0%)" },
    ],
    tipText:
      "Profit percentage here is calculated on cost price, the standard shop method — a ₹200 profit on ₹800 cost is 25%, even though it is 20% of the selling price.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Sale Offers and Price Tags",
            paragraphs: [
              "Before printing a sale banner or rate list, test discount percentages on your MRPs to see the final price customers will pay and whether the margin still works. Buyers can also verify a shop's claimed discount on the spot.",
            ],
          },
          {
            subHeading: "Checking Margin on Each Item",
            paragraphs: [
              "Enter purchase cost (including transport if you count it) and selling price to see profit percent per item. This helps decide which products to push and where a price increase is needed.",
            ],
          },
        ],
      },
      {
        heading: "Formula, Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "The Formulas Used",
            paragraphs: [
              "Final price = MRP × (1 − discount% ÷ 100); savings = MRP × discount% ÷ 100. Profit or loss = selling price − cost price, and percentage = |difference| ÷ cost price × 100, shown to one decimal place.",
            ],
          },
          {
            subHeading: "Common Problems & Solutions",
            paragraphs: [
              "Two successive discounts (for example 20% then extra 10%) are not the same as 30% off. Apply the tool twice: first on the MRP, then on the reduced price. Also remember GST, if charged extra, is not included in the discount result — use the GST calculator for the tax part.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Accuracy",
        subBlocks: [
          {
            subHeading: "Nothing Leaves Your Browser",
            paragraphs: [
              "Your cost prices and margins are business secrets. They are calculated only on your device and never uploaded or stored.",
            ],
          },
          {
            subHeading: "Accuracy Note",
            paragraphs: [
              "The arithmetic is exact to two decimals. Whether transport, packaging or GST should be part of cost price is your business decision — include them in the cost figure if you want true margin.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Discount Calculator", "Profit Loss Calculator", "MRP Discount", "Margin Calculator", "Munafa Calculator"],
    howToTitle: "How to Use the Discount & Profit-Loss Calculator",
    howToSubtitle: "Pick the box for your question — discount or margin.",
    steps: [
      { step: "Step 1", title: "For discount, enter MRP", desc: "Type the printed MRP, for example ₹1,200." },
      { step: "Step 2", title: "Enter discount percent", desc: "Final price and savings appear instantly." },
      { step: "Step 3", title: "For margin, enter cost and selling price", desc: "Profit or loss with percentage shows below." },
      { step: "Step 4", title: "Test other prices", desc: "Change any number to compare offers quickly." },
    ],
    howToProTip:
      "Pro tip: for '20% + extra 10% off' offers, run the calculator twice — the real discount is 28%, not 30%.",
    specs: [
      { label: "CALCULATORS", value: "Discount + profit/loss", badge: "2 in 1" },
      { label: "PROFIT % BASE", value: "Calculated on cost price", badge: "Standard" },
      { label: "LOSS INDICATION", value: "Shown in red with %", badge: "Clear" },
      { label: "ROUNDING", value: "Rupees to 2 decimals, % to 1 decimal", badge: "Exact" },
      { label: "PRIVACY", value: "100% in-browser calculation", badge: "Private" },
    ],
    faqs: [
      { q: "₹1,200 MRP par 15% discount ke baad price kitna hoga?", a: "Final price ₹1,020 hoga aur aapki bachat ₹180 hogi." },
      { q: "How is profit percentage calculated here?", a: "On cost price. Buying at ₹800 and selling at ₹1,000 gives ₹200 profit, which is 25% of the ₹800 cost." },
      { q: "What if I sell below cost price?", a: "The tool shows the loss amount and percentage in red, for example cost ₹1,000 and sell ₹800 shows Loss ₹200 (20.0%)." },
      { q: "Can it handle double discount like 20% + 10%?", a: "Apply it in two steps: first 20% on the MRP, then 10% on the reduced price. The combined effect is 28% off, not 30%." },
      { q: "Is GST included in the final price?", a: "No. This tool works on the price you enter. If GST is extra, calculate it separately with the GST calculator." },
      { q: "Are my cost prices private?", a: "Yes. Nothing is uploaded; all calculation stays in your browser." },
    ],
    relatedSlugs: ["percentage-calculator", "gst-calculator", "invoice-generator", "printing-cost-calculator"],
  },

  "cgpa-gpa-calculator": {
    badgeLabel: "Calculators",
    h1: "CGPA to Percentage Calculator — ×9.5 and ×10 Formula, Plus 4.0 GPA",
    subtitle:
      "Convert your CGPA into percentage using the CBSE/standard ×9.5 formula or the direct ×10 formula, and see the equivalent 4.0-scale GPA at the same time. For admission and job forms that ask for percentage.",
    trustPills: ["Free, No Sign-Up", "Both ×9.5 and ×10 Formulas", "Runs Fully in Browser"],
    workspaceTabs: ["CGPA × 9.5 (CBSE/Standard)", "CGPA × 10 (Direct)", "4.0 GPA Equivalent"],
    aboutTitle: "About the CGPA to Percentage Calculator",
    aboutSubtitle: "Form me percentage manga hai, marksheet me CGPA hai — sahi formula se convert karo.",
    aboutIntroHeading: "Which Multiplier? This Tool Shows Both",
    aboutIntroBody:
      "Many boards and universities report CGPA, but admission and job portals still ask for percentage. The conversion depends on the institution's rule. The most common is the CBSE-style formula, percentage = CGPA × 9.5, so a CGPA of 8.4 becomes 79.80%. Some institutions use the direct 10-point method, CGPA × 10, making the same 8.4 equal to 84.00%. This calculator lets you switch between the two and also shows the 4.0-scale GPA equivalent — 8.4 on a 10-point scale is 3.36 out of 4.0 — which helps for applications that ask for GPA.",
    advantagesHeading: "Why Students Keep This Handy",
    advantages: [
      "Both common formulas: CGPA × 9.5 and CGPA × 10, switchable in one click",
      "4.0 GPA equivalent shown alongside for applications that ask for GPA",
      "Accepts CGPA with two decimals, like 8.42, for exact conversion",
      "Instant result for filling percentage columns in online forms",
      "No sign-up, and your result details never leave the browser",
    ],
    tableHeading: "Conversion Examples",
    tableHeaders: ["Your CGPA", "× 9.5 (CBSE/Standard)", "× 10 (Direct) and 4.0 GPA"],
    tableRows: [
      { col1: "8.4", col2: "79.80%", col3: "84.00% • GPA 3.36 / 4.0" },
      { col1: "9.0", col2: "85.50%", col3: "90.00% • GPA 3.60 / 4.0" },
      { col1: "7.5", col2: "71.25%", col3: "75.00% • GPA 3.00 / 4.0" },
      { col1: "10.0", col2: "95.00%", col3: "100.00% • GPA 4.00 / 4.0" },
    ],
    tipText:
      "A perfect 10 CGPA becomes 95% under the ×9.5 formula — that is correct, not an error. Use whichever formula your board or university officially prescribes.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Admission and Scholarship Forms",
            paragraphs: [
              "When a portal has only a percentage field but your marksheet shows CGPA, convert with the formula your institution follows and enter that value. Keep a note of which formula you used in case document verification asks.",
            ],
          },
          {
            subHeading: "Job Applications and Eligibility Checks",
            paragraphs: [
              "Many job notices set a minimum percentage, such as 60%. Converting your CGPA first tells you whether you are eligible before you spend time and fees on the application.",
            ],
          },
        ],
      },
      {
        heading: "Formula, Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "The Three Conversions",
            paragraphs: [
              "Percentage (standard) = CGPA × 9.5. Percentage (direct) = CGPA × 10. GPA on 4.0 scale = (CGPA ÷ 10) × 4. The dropdown switches the percentage formula; the GPA equivalent always updates with your CGPA.",
            ],
          },
          {
            subHeading: "Common Problems & Solutions",
            paragraphs: [
              "If the receiving institution rejects your percentage, it may follow its own conversion table — check its prospectus. Some universities convert semester SGPA separately or use (CGPA − 0.75) × 10 type formulas; this tool covers only ×9.5 and ×10, so follow your university's rule where it differs.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Accuracy",
        subBlocks: [
          {
            subHeading: "Nothing Leaves Your Browser",
            paragraphs: [
              "Your CGPA is converted only on your device. Nothing is uploaded or stored.",
            ],
          },
          {
            subHeading: "Accuracy Disclaimer",
            paragraphs: [
              "This conversion is an estimate based on the two common formulas. The official conversion is whatever your board or university prescribes — verify from its rules or marksheet instructions before submitting a form.",
            ],
          },
        ],
      },
    ],
    focusTags: ["CGPA to Percentage", "CGPA × 9.5", "GPA Calculator", "Student Marks", "Percentage Conversion"],
    howToTitle: "How to Use the CGPA Calculator",
    howToSubtitle: "Enter CGPA, pick your institution's formula, copy the percentage.",
    steps: [
      { step: "Step 1", title: "Enter your CGPA", desc: "Type it with decimals if needed, for example 8.4." },
      { step: "Step 2", title: "Choose the formula", desc: "CBSE/Standard ×9.5 or Direct ×10, as your institution follows." },
      { step: "Step 3", title: "Read percentage and GPA", desc: "Both values show instantly, like 79.80% and 3.36 / 4.0." },
      { step: "Step 4", title: "Enter it in your form", desc: "Use the percentage in the portal's percentage field." },
    ],
    howToProTip:
      "Pro tip: if you are unsure which formula applies, check the back of your marksheet or your university website — many print the conversion rule there.",
    specs: [
      { label: "FORMULAS", value: "CGPA × 9.5 and CGPA × 10", badge: "2 Options" },
      { label: "GPA SCALE", value: "(CGPA ÷ 10) × 4", badge: "4.0 Scale" },
      { label: "INPUT RANGE", value: "CGPA 0 to 10, two decimals", badge: "Precise" },
      { label: "RESULT", value: "Percentage to two decimals", badge: "Form-Ready" },
      { label: "PRIVACY", value: "100% in-browser calculation", badge: "Private" },
    ],
    faqs: [
      { q: "8.4 CGPA ka percentage kitna hoga?", a: "CBSE/standard formula (×9.5) se 79.80% aur direct formula (×10) se 84.00%. Aapke board ya university ka jo rule hai, wahi use karein." },
      { q: "Why does 10 CGPA become 95% and not 100%?", a: "Because the ×9.5 formula is designed that way by CBSE — 10 × 9.5 = 95. Under the direct ×10 formula it is 100%." },
      { q: "What is my GPA on a 4.0 scale?", a: "It is (CGPA ÷ 10) × 4. A CGPA of 8.4 equals 3.36 out of 4.0, shown automatically in the tool." },
      { q: "My university uses a different formula. What should I do?", a: "Follow your university's official rule. This tool covers the two most common formulas, ×9.5 and ×10, only." },
      { q: "Can I convert SGPA of one semester?", a: "Yes, the same multiplication applies to a semester SGPA if your institution converts it the same way." },
      { q: "Is it free and private?", a: "Yes, free with no sign-up, and the calculation happens entirely in your browser." },
    ],
    relatedSlugs: ["percentage-calculator", "average-ratio-fraction-calculator", "exam-form-preset-converter", "typing-speed-test"],
  },

  "average-ratio-fraction-calculator": {
    badgeLabel: "Calculators",
    h1: "Average, Ratio & Fraction Calculator — Mean, Simplified Ratio, Fraction Addition",
    subtitle:
      "Three maths helpers in one: average of any list of numbers, ratio simplification like 16:24 to 2:3, and adding two fractions with the answer in lowest terms. For students, teachers and shop accounts.",
    trustPills: ["Free, No Sign-Up", "3 Calculators in One", "Runs Fully in Browser"],
    workspaceTabs: ["Average of a List", "Simplify Ratio", "Add Fractions"],
    aboutTitle: "About the Average, Ratio and Fraction Calculator",
    aboutSubtitle: "Ausat, anupaat aur bhinn — school aur dukaan dono ka hisaab ek jagah.",
    aboutIntroHeading: "Mean, Ratio Simplification and Fraction Addition Together",
    aboutIntroBody:
      "Homework, test-score averages and partnership ratios all need the same small calculations. Paste a comma-separated list like 10, 20, 30, 40, 50 and the tool shows count 5, sum 150 and average 30.00. Enter a ratio such as 16:24 and it simplifies to 2:3 by dividing both sides by their greatest common divisor. Add fractions like 1/2 + 1/3 and you get 5/6 in lowest terms, with the decimal value 0.833 beside it. All three update as you type.",
    advantagesHeading: "What Each Helper Does",
    advantages: [
      "Average from a pasted list, with count and sum shown for checking",
      "Numbers can be separated by commas or spaces",
      "Ratio simplified to lowest terms using greatest common divisor",
      "Fraction addition with answer reduced and decimal value shown",
      "Instant results for homework checking and counter calculations",
    ],
    tableHeading: "Worked Examples",
    tableHeaders: ["Helper", "You Enter", "Result"],
    tableRows: [
      { col1: "Average", col2: "10, 20, 30, 40, 50", col3: "Count 5, Sum 150, Average 30.00" },
      { col1: "Simplify Ratio", col2: "16 : 24", col3: "2 : 3" },
      { col1: "Add Fractions", col2: "1/2 + 1/3", col3: "5/6 (0.833)" },
    ],
    tipText:
      "For subject-mark averages, paste all subject marks separated by commas — the count tells you immediately if you missed a subject.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Marks and Daily Sales Average",
            paragraphs: [
              "Students average test scores across subjects, and shopkeepers average daily sales across the week to spot slow days. Pasting the list is faster and safer than adding on a phone calculator one by one.",
            ],
          },
          {
            subHeading: "Partnership and Mixture Ratios",
            paragraphs: [
              "If two partners invest ₹16,000 and ₹24,000, their profit-sharing ratio simplifies to 2:3. The same simplification helps with mixture proportions and map scales in school work.",
            ],
          },
        ],
      },
      {
        heading: "Formula, Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "The Formulas Used",
            paragraphs: [
              "Average = sum of numbers ÷ count. Ratio simplification divides both numbers by their greatest common divisor (GCD). Fraction addition uses (a/b + c/d) = (a×d + c×b) ÷ (b×d), then reduces the result by its GCD and also shows the decimal to three places.",
            ],
          },
          {
            subHeading: "Common Problems & Solutions",
            paragraphs: [
              "If the average looks wrong, check the count — a missing comma can merge two numbers into one. Fraction denominators should not be zero. This tool adds fractions; for subtraction, multiplication or division of fractions, work the sign or operation manually.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Accuracy",
        subBlocks: [
          {
            subHeading: "Nothing Leaves Your Browser",
            paragraphs: [
              "Your numbers are calculated only on your device. Nothing is uploaded or stored.",
            ],
          },
          {
            subHeading: "Accuracy Note",
            paragraphs: [
              "Average is shown to two decimals and fraction decimal to three. Ratio and fraction answers are exact in lowest terms.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Average Calculator", "Ratio Simplifier", "Fraction Addition", "Maths Helper", "Ausat Calculator"],
    howToTitle: "How to Use the Average, Ratio & Fraction Calculator",
    howToSubtitle: "Three small boxes — use whichever matches your problem.",
    steps: [
      { step: "Step 1", title: "For average, paste the list", desc: "Type numbers separated by commas, like 10, 20, 30, 40, 50." },
      { step: "Step 2", title: "Check count, sum and average", desc: "All three appear instantly under the list." },
      { step: "Step 3", title: "For ratio, enter both numbers", desc: "16 and 24 simplify to 2 : 3 automatically." },
      { step: "Step 4", title: "For fractions, fill four boxes", desc: "Numerators and denominators of both fractions; the reduced sum appears." },
    ],
    howToProTip:
      "Pro tip: always glance at the Count after pasting marks — it catches a missed subject before the average misleads you.",
    specs: [
      { label: "HELPERS", value: "Average, ratio, fraction addition", badge: "3 in 1" },
      { label: "LIST FORMAT", value: "Comma or space separated", badge: "Paste-Friendly" },
      { label: "RATIO METHOD", value: "Divide by greatest common divisor", badge: "Lowest Terms" },
      { label: "FRACTION RESULT", value: "Reduced fraction + decimal", badge: "Both Shown" },
      { label: "PRIVACY", value: "100% in-browser calculation", badge: "Private" },
    ],
    faqs: [
      { q: "10, 20, 30, 40, 50 ka average kitna hai?", a: "Average 30.00 hai — sum 150 ko count 5 se divide kiya gaya hai. Tool count aur sum bhi dikhata hai taaki aap check kar saken." },
      { q: "How does ratio simplification work?", a: "Both numbers are divided by their greatest common divisor. 16:24 divided by 8 gives 2:3." },
      { q: "What is 1/2 + 1/3?", a: "5/6, which is about 0.833. The tool shows the reduced fraction and decimal together." },
      { q: "Can I paste marks separated by spaces instead of commas?", a: "Yes, commas and spaces both work as separators in the average list." },
      { q: "Can it subtract or multiply fractions?", a: "This tool only adds two fractions. For other operations, adjust the numbers manually or use the result as a starting point." },
      { q: "Is it free and private?", a: "Yes, free with no sign-up, calculated entirely in your browser." },
    ],
    relatedSlugs: ["percentage-calculator", "cgpa-gpa-calculator", "number-converter", "unit-converter"],
  },

  "time-hours-calculator": {
    badgeLabel: "Calculators",
    h1: "Time & Hours Calculator — Working Hours and Hourly Pay",
    subtitle:
      "Enter start time, end time and hourly rate to get total hours and estimated pay. Night shifts that cross midnight are handled automatically. For staff attendance, overtime and cafe computer-time billing.",
    trustPills: ["Free, No Sign-Up", "Night Shift Friendly", "Runs Fully in Browser"],
    workspaceTabs: ["Hours + Minutes", "Decimal Hours", "Estimated Pay"],
    aboutTitle: "About the Time and Hours Calculator",
    aboutSubtitle: "Duty kitne ghante hui aur payment kitna bana — dono ek saath.",
    aboutIntroHeading: "Working Hours and Pay From Two Clock Times",
    aboutIntroBody:
      "Counting hours between two clock times is easy to get wrong, especially across noon or midnight. Enter start and end time and this tool gives the duration in hours and minutes, in decimal hours, and the pay at your hourly rate. For example, a shift from 9:30 AM to 6:15 PM is 8 hours 45 minutes, which is 8.75 hours; at ₹150 per hour the estimated pay is ₹1,312.50. If the end time is earlier than the start — a night shift like 10 PM to 6 AM — the tool treats it as next-day and still gives the correct 8 hours.",
    advantagesHeading: "Why It Beats Mental Counting",
    advantages: [
      "Duration shown as hours + minutes and as decimal hours together",
      "Estimated pay calculated from your hourly rate in the same view",
      "Night shifts crossing midnight handled automatically",
      "Useful for overtime, part-time wages and computer-time charges",
      "Instant update when any time or rate changes",
    ],
    tableHeading: "Worked Examples",
    tableHeaders: ["Start → End", "Duration", "Pay Example"],
    tableRows: [
      { col1: "09:30 → 18:15", col2: "8h 45m (8.75 hrs)", col3: "₹1,312.50 at ₹150/hr" },
      { col1: "22:00 → 06:00 (night shift)", col2: "8h 0m (8.00 hrs)", col3: "₹1,200 at ₹150/hr" },
      { col1: "10:00 → 13:30", col2: "3h 30m (3.50 hrs)", col3: "₹525 at ₹150/hr" },
    ],
    tipText:
      "Decimal hours make payroll easy: 8.75 hours × hourly rate is the pay, with no minute conversion needed on paper.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Staff Wages and Overtime",
            paragraphs: [
              "For daily-wage or part-time staff paid by the hour, enter the shift times and rate to get the day's pay. Overtime beyond normal hours can be calculated as a separate entry at the overtime rate.",
            ],
          },
          {
            subHeading: "Cafe Computer-Time Billing",
            paragraphs: [
              "When a customer uses a computer or a service by the hour, start and end times give the exact duration and charge, avoiding arguments over rounding to full hours.",
            ],
          },
        ],
      },
      {
        heading: "Formula, Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "How Duration and Pay Are Calculated",
            paragraphs: [
              "Both times are converted to minutes; duration = end − start, and if that is negative, 24 hours (1440 minutes) are added so overnight shifts work. Decimal hours = minutes ÷ 60, and estimated pay = decimal hours × hourly rate.",
            ],
          },
          {
            subHeading: "Common Problems & Solutions",
            paragraphs: [
              "Breaks are not deducted automatically — if lunch is unpaid, subtract it by calculating the two halves separately. Shifts longer than 24 hours cannot be entered as clock times; split them day by day. Check AM/PM carefully when using the time picker.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Accuracy",
        subBlocks: [
          {
            subHeading: "Nothing Leaves Your Browser",
            paragraphs: [
              "Times and pay rates stay on your device. No wage information is uploaded or stored.",
            ],
          },
          {
            subHeading: "Accuracy Note",
            paragraphs: [
              "Duration is exact to the minute and pay to two decimals. Final wages may also depend on your rounding policy, PF/ESI or other deductions, which this tool does not apply.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Hours Calculator", "Working Hours", "Hourly Pay", "Night Shift Hours", "Overtime Calculator"],
    howToTitle: "How to Use the Time & Hours Calculator",
    howToSubtitle: "Start, end and rate — duration and pay appear instantly.",
    steps: [
      { step: "Step 1", title: "Enter start time", desc: "Pick the shift or usage start, for example 09:30." },
      { step: "Step 2", title: "Enter end time", desc: "Pick the end time; night shifts past midnight are fine." },
      { step: "Step 3", title: "Enter hourly rate", desc: "Type the rate in rupees per hour, for example ₹150." },
      { step: "Step 4", title: "Read duration and pay", desc: "Hours, decimal hours and estimated pay show together." },
    ],
    howToProTip:
      "Pro tip: for a shift with an unpaid lunch break, calculate morning and afternoon separately and add the two pays.",
    specs: [
      { label: "INPUTS", value: "Start time, end time, ₹/hour", badge: "3 Inputs" },
      { label: "OUTPUTS", value: "h/m, decimal hours, pay", badge: "3 Results" },
      { label: "OVERNIGHT", value: "End before start = next day", badge: "Night Shift OK" },
      { label: "BREAK DEDUCTION", value: "Not automatic — split manually", badge: "Note" },
      { label: "PRIVACY", value: "100% in-browser calculation", badge: "Private" },
    ],
    faqs: [
      { q: "9:30 se 6:15 tak kitne ghante hue?", a: "8 ghante 45 minute, yani 8.75 hours. ₹150 per hour par payment ₹1,312.50 banega." },
      { q: "Does it work for night shifts?", a: "Yes. If end time is earlier than start time, like 22:00 to 06:00, it is treated as next day and gives 8 hours." },
      { q: "How is pay calculated?", a: "Decimal hours multiplied by your hourly rate. 8.75 hours at ₹150 per hour equals ₹1,312.50." },
      { q: "Is lunch break deducted?", a: "No. Calculate the periods before and after the break separately and add them." },
      { q: "Can I use it for computer-time billing in my cafe?", a: "Yes — enter the customer's start and end time with your per-hour charge to get the exact amount." },
      { q: "Is my wage data private?", a: "Yes, everything is calculated in your browser and nothing is uploaded." },
    ],
    relatedSlugs: ["computer-usage-timer", "date-difference-calculator", "stopwatch-countdown-timer", "cafe-income-expense-tracker"],
  },

  "salary-income-tax-calculator": {
    badgeLabel: "Calculators",
    h1: "Salary & Income Tax Calculator — FY 2025-26 New Regime Tax and Monthly In-Hand",
    subtitle:
      "Enter annual gross salary to estimate income tax under the FY 2025-26 new regime slabs built into this tool, plus monthly gross and monthly in-hand salary. A quick estimate for job offers and salary planning — not a filing tool.",
    trustPills: ["Free, No Sign-Up", "FY 2025-26 New Regime", "Salary Stays in Browser"],
    workspaceTabs: ["Monthly Gross", "Est. Annual Tax (FY 2025-26)", "Monthly In-Hand"],
    aboutTitle: "About the Salary and Income Tax Calculator",
    aboutSubtitle: "CTC kitna hai, haath me kitna aayega — tax ke baad ka estimate dekho.",
    aboutIntroHeading: "From Annual Salary to Monthly In-Hand, With Tax Estimate",
    aboutIntroBody:
      "Job offers quote annual CTC, but monthly in-hand after tax is what matters for rent and expenses. Enter annual gross salary and this tool estimates tax under the FY 2025-26 (AY 2026-27) new regime: it first subtracts the ₹75,000 standard deduction, then applies slabs — nil up to ₹4 lakh taxable, 5% from ₹4–8 lakh, 10% from ₹8–12 lakh, 15% from ₹12–16 lakh, 20% from ₹16–20 lakh, 25% from ₹20–24 lakh and 30% above ₹24 lakh — plus 4% health and education cess. Taxable income up to ₹12 lakh is treated as zero tax in this tool, so a gross salary of ₹9,50,000 shows estimated tax ₹0 and monthly in-hand of about ₹79,167. At ₹15,00,000 gross, estimated tax is about ₹97,500 and in-hand about ₹1,16,875 per month.",
    advantagesHeading: "What This Estimate Gives You",
    advantages: [
      "Monthly gross, estimated annual tax and monthly in-hand in one view",
      "₹75,000 standard deduction applied before slab calculation",
      "FY 2025-26 new-regime slab rates with 4% cess, Section 87A rebate and marginal relief included",
      "Zero tax shown when taxable income is up to ₹12 lakh",
      "Indian number formatting for quick comparison of job offers",
    ],
    tableHeading: "Slabs Built Into This Tool (After ₹75,000 Standard Deduction)",
    tableHeaders: ["Taxable Income Slab", "Rate", "Example"],
    tableRows: [
      { col1: "Up to ₹4,00,000", col2: "Nil", col3: "Gross ₹9,50,000 → tax ₹0 (taxable ₹8,75,000, within ₹12 lakh zero-tax limit)" },
      { col1: "₹4–8 lakh / ₹8–12 lakh", col2: "5% / 10%", col3: "Counted only when taxable income crosses ₹12 lakh in this tool" },
      { col1: "₹12–16 lakh / ₹16–20 lakh", col2: "15% / 20%", col3: "Gross ₹15,00,000 → tax about ₹97,500 with cess" },
      { col1: "₹20–24 lakh / above ₹24 lakh", col2: "25% / 30%", col3: "Gross ₹30,00,000 → tax about ₹4,75,800 with cess" },
    ],
    tipText:
      "Just above ₹12 lakh taxable income, marginal relief caps the tax at the income above ₹12 lakh, so there is no sudden tax cliff — the estimate rises gradually from zero.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Comparing Job Offers",
            paragraphs: [
              "Two offers with different CTCs can be compared on monthly in-hand instead of headline numbers. Enter each annual gross and note the in-hand figure — remember CTC may include PF and gratuity that never reach the bank monthly.",
            ],
          },
          {
            subHeading: "Planning Monthly Budget and TDS",
            paragraphs: [
              "Salaried users can sanity-check whether the TDS their employer deducts roughly matches this estimate, and plan rent, EMI and savings around the in-hand amount.",
            ],
          },
        ],
      },
      {
        heading: "Formula, Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "How the Estimate Is Calculated",
            paragraphs: [
              "Taxable income = annual gross − ₹75,000 standard deduction. If taxable income is ₹12,00,000 or less, the Section 87A rebate makes tax zero. Just above that, marginal relief caps tax at the amount by which taxable income exceeds ₹12 lakh, so there is no cliff. Otherwise slab tax is calculated band by band (5%, 10%, 15%, 20%, 25%, 30%) and 4% cess is added. Monthly in-hand = (annual gross − total tax) ÷ 12.",
            ],
          },
          {
            subHeading: "Common Problems & Solutions",
            paragraphs: [
              "Marginal relief just above ₹12 lakh taxable is applied, but the tool does not apply surcharge on very high incomes, old-regime deductions (80C, HRA), capital-gains rates, or PF/ESI deductions — so real in-hand will differ. If your salary includes allowances or other income, the actual tax computation is more detailed than one input box.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Accuracy",
        subBlocks: [
          {
            subHeading: "Nothing Leaves Your Browser",
            paragraphs: [
              "Your salary figure is processed only on your device. Nothing is uploaded or stored — important when checking salary on a shared computer.",
            ],
          },
          {
            subHeading: "Accuracy Disclaimer",
            paragraphs: [
              "This is an estimate only, based on the FY 2025-26 new-regime slabs coded into the tool, and is not tax or filing advice. Tax law changes with each Budget; verify your liability on the official Income Tax portal or with a Chartered Accountant before filing or making decisions.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Income Tax Calculator", "Salary Calculator", "New Regime Tax", "In-Hand Salary", "CTC to In-Hand"],
    howToTitle: "How to Use the Salary & Income Tax Calculator",
    howToSubtitle: "One input — annual gross — and three figures come out.",
    steps: [
      { step: "Step 1", title: "Enter annual gross salary", desc: "Type the yearly gross amount, for example ₹9,50,000." },
      { step: "Step 2", title: "See monthly gross", desc: "Annual amount divided by 12, shown instantly." },
      { step: "Step 3", title: "Check estimated annual tax", desc: "FY 2025-26 new-regime estimate after ₹75,000 standard deduction, rebate/marginal relief and cess." },
      { step: "Step 4", title: "Note monthly in-hand", desc: "Use it to compare offers and plan your budget." },
    ],
    howToProTip:
      "Pro tip: if your taxable income is just above ₹12 lakh, marginal relief is already included here, so tax stays capped at the income above ₹12 lakh — still confirm with a proper computation before filing.",
    specs: [
      { label: "REGIME", value: "FY 2025-26 new regime (AY 2026-27)", badge: "Estimate" },
      { label: "STANDARD DEDUCTION", value: "₹75,000 subtracted first", badge: "Applied" },
      { label: "ZERO TAX UP TO", value: "₹12,00,000 taxable income", badge: "In This Tool" },
      { label: "CESS", value: "4% added on slab tax", badge: "Included" },
      { label: "NOT INCLUDED", value: "Surcharge, 80C/HRA, PF (marginal relief included)", badge: "Limitations" },
      { label: "PRIVACY", value: "100% in-browser calculation", badge: "Private" },
    ],
    faqs: [
      { q: "₹9.5 lakh salary par tax kitna lagega?", a: "Is tool ke estimate me tax ₹0 hai, kyunki ₹75,000 standard deduction ke baad taxable income ₹8,75,000 hai, jo ₹12 lakh ki zero-tax limit ke andar hai. Monthly in-hand lagbhag ₹79,167 dikhega." },
      { q: "Which tax regime does this calculator use?", a: "The FY 2025-26 new regime slabs coded into the tool: nil up to ₹4 lakh, then 5%, 10%, 15%, 20%, 25% and 30% bands, plus 4% cess, after ₹75,000 standard deduction." },
      { q: "Why is tax zero up to ₹12 lakh taxable income?", a: "The Section 87A rebate makes tax zero up to ₹12,00,000 taxable income. Just above that, marginal relief caps tax at the income above ₹12 lakh, so there is no sudden jump." },
      { q: "My salary is just above the limit. Is the estimate reliable?", a: "Marginal relief is applied, so tax just above ₹12 lakh taxable is capped at the excess over ₹12 lakh rather than jumping to full slab tax. Still confirm with an official computation before filing." },
      { q: "Does in-hand include PF deduction?", a: "No. In-hand here is gross minus estimated tax only. PF, ESI, professional tax and other deductions will reduce actual bank credit." },
      { q: "Can I file my return using this?", a: "No. This is only an estimate for planning. File on the official Income Tax portal or through a CA." },
    ],
    relatedSlugs: ["emi-loan-calculator", "interest-calculator", "gst-calculator", "cafe-income-expense-tracker"],
  },

  "electricity-fuel-calculator": {
    badgeLabel: "Calculators",
    h1: "Electricity Bill & Fuel Cost Calculator — Units, Bijli Bill and Petrol Kharcha",
    subtitle:
      "Estimate monthly electricity units and bill from appliance watts, hours of use and per-unit rate — and calculate petrol/diesel cost for any trip from distance, mileage and fuel price.",
    trustPills: ["Free, No Sign-Up", "Bijli + Petrol Both", "Runs Fully in Browser"],
    workspaceTabs: ["Monthly Units (kWh)", "Electricity Bill ₹", "Fuel Needed (Litres)", "Trip Cost ₹"],
    aboutTitle: "About the Electricity and Fuel Calculator",
    aboutSubtitle: "AC chalane se bill kitna badhega, aur trip me petrol kitna lagega — pehle hisaab, phir kharcha.",
    aboutIntroHeading: "Appliance Bijli Bill and Trip Petrol Cost in One Place",
    aboutIntroBody:
      "Two running costs surprise every household and shop: the electricity bill and fuel. For electricity, enter appliance watts, hours used per day and your per-unit rate. A 1500-watt AC running 4 hours daily uses (1500 × 4 ÷ 1000) × 30 = 180 units a month; at ₹7.50 per unit that is about ₹1,350 extra on the bill. For fuel, enter trip distance, vehicle mileage and petrol price: a 120 km trip on a bike giving 45 km per litre needs 2.67 litres, costing about ₹280 at ₹105 per litre. Both estimates update as you type.",
    advantagesHeading: "What You Can Estimate",
    advantages: [
      "Monthly units (kWh) for any appliance from watts and daily hours",
      "Bill amount using your own per-unit rate from your last bill",
      "Fuel litres needed and total trip cost from mileage and fuel price",
      "Compare AC, cooler, geyser or shop equipment running costs",
      "Plan trip budget before leaving, for bike, car or delivery runs",
    ],
    tableHeading: "Worked Examples",
    tableHeaders: ["Estimate", "You Enter", "Result"],
    tableRows: [
      { col1: "AC Electricity", col2: "1500 W, 4 hrs/day, ₹7.50/unit", col3: "180.0 units/month, bill about ₹1,350" },
      { col1: "Ceiling Fan", col2: "75 W, 12 hrs/day, ₹7.50/unit", col3: "27.0 units/month, bill about ₹202.50" },
      { col1: "Bike Trip Fuel", col2: "120 km, 45 km/L, ₹105/L", col3: "2.67 L needed, cost about ₹280" },
    ],
    tipText:
      "Your real per-unit rate rises with slab and fixed charges — divide your last total bill by units consumed to get an effective rate, then use that here.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Controlling the Bijli Bill",
            paragraphs: [
              "Before buying an AC, geyser or extra shop equipment, estimate its monthly units and cost. Cafe owners can check what each computer, printer or AC adds to the monthly bill and price services accordingly.",
            ],
          },
          {
            subHeading: "Trip and Delivery Fuel Budget",
            paragraphs: [
              "For a family trip, office commute or delivery route, distance and mileage give the litres needed and the fuel budget. It also helps verify whether a vehicle's real mileage matches what was promised.",
            ],
          },
        ],
      },
      {
        heading: "Formula, Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "The Formulas Used",
            paragraphs: [
              "Monthly units = (watts × hours per day ÷ 1000) × 30 days, because 1 unit is 1 kilowatt-hour. Bill = units × rate per unit. Fuel needed = distance ÷ mileage, and fuel cost = litres × price per litre.",
            ],
          },
          {
            subHeading: "Common Problems & Solutions",
            paragraphs: [
              "Actual bills include fixed charges, slab-wise rates, fuel surcharge and taxes, so treat the result as the appliance's share, not the full bill. AC and fridge compressors cycle on and off, so real consumption is usually lower than rated watts running non-stop. Mileage also drops in city traffic — use your real average, not the brochure figure.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Accuracy",
        subBlocks: [
          {
            subHeading: "Nothing Leaves Your Browser",
            paragraphs: [
              "Watts, rates and trip details are calculated only on your device. Nothing is uploaded or stored.",
            ],
          },
          {
            subHeading: "Accuracy Note",
            paragraphs: [
              "These are planning estimates. Your electricity board's bill and your vehicle's actual mileage are the final figures.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Electricity Bill Calculator", "Bijli Bill", "Fuel Cost Calculator", "Petrol Kharcha", "Units Calculator"],
    howToTitle: "How to Use the Electricity & Fuel Calculator",
    howToSubtitle: "Left box for bijli, right box for petrol — fill whichever you need.",
    steps: [
      { step: "Step 1", title: "Enter appliance watts", desc: "Check the rating label, for example 1500 W for an AC." },
      { step: "Step 2", title: "Add hours per day and unit rate", desc: "Monthly units and bill amount appear instantly." },
      { step: "Step 3", title: "For fuel, enter distance and mileage", desc: "Trip kilometres and your vehicle's km per litre." },
      { step: "Step 4", title: "Add fuel price", desc: "Litres needed and total trip cost are shown." },
    ],
    howToProTip:
      "Pro tip: calculate each big appliance separately and add the units — you will see exactly which item is eating your bill.",
    specs: [
      { label: "ELECTRICITY INPUTS", value: "Watts, hrs/day, ₹ per unit", badge: "3 Inputs" },
      { label: "MONTH LENGTH", value: "30 days used in estimate", badge: "Standard" },
      { label: "FUEL INPUTS", value: "Distance km, mileage km/L, ₹/L", badge: "3 Inputs" },
      { label: "OUTPUTS", value: "Units, bill, litres, trip cost", badge: "4 Results" },
      { label: "PRIVACY", value: "100% in-browser calculation", badge: "Private" },
    ],
    faqs: [
      { q: "1500 watt AC 4 ghante roz chalane se bill kitna aayega?", a: "Mahine me lagbhag 180 units banenge. ₹7.50 per unit par kareeb ₹1,350 extra bill aayega. Asli bill slab aur fixed charge ke hisaab se thoda alag ho sakta hai." },
      { q: "How many units does an appliance use?", a: "Units = (watts × hours ÷ 1000) × 30 for a month. A 1000-watt appliance running 1 hour uses 1 unit." },
      { q: "120 km trip me bike ka petrol kitna lagega?", a: "45 km/litre mileage par 2.67 litre petrol lagega. ₹105 per litre par kharcha lagbhag ₹280 hoga." },
      { q: "Why is my actual bill higher than the estimate?", a: "Bills add fixed charges, slab rates, surcharge and taxes. This tool estimates only the energy charge for the appliance you entered." },
      { q: "Where do I find my per-unit rate?", a: "On your last electricity bill. For a realistic rate, divide the total bill amount by total units consumed." },
      { q: "Is it free and private?", a: "Yes, free with no sign-up, and all calculation stays in your browser." },
    ],
    relatedSlugs: ["unit-converter", "printing-cost-calculator", "cafe-income-expense-tracker", "percentage-calculator"],
  },

  "unit-converter": {
    badgeLabel: "Calculators",
    h1: "Unit Converter — Length, Weight, Temperature, Area & Volume",
    subtitle:
      "Convert metres to feet, kg to pounds, Celsius to Fahrenheit, acres to square feet, litres to gallons and more. Five categories with instant results for study, shop, land and travel use.",
    trustPills: ["Free, No Sign-Up", "5 Categories", "Runs Fully in Browser"],
    workspaceTabs: ["Length", "Weight", "Temperature", "Area & Volume"],
    aboutTitle: "About the Unit Converter",
    aboutSubtitle: "Feet-metre, acre-square feet, Celsius-Fahrenheit — conversion bina galti ke.",
    aboutIntroHeading: "Everyday Conversions for Land, Study and Shop",
    aboutIntroBody:
      "India mixes metric and imperial units daily: land in acres and square feet, height in feet, weight in kg and pounds, temperature in Celsius and Fahrenheit. This converter covers five categories — length (m, km, cm, mm, ft, in, mi), weight (kg, g, mg, lb, oz, ton), temperature (C, F, K), area (sqm, sqft, acre, hectare, sqkm) and volume (litre, ml, gallon, cubic metre). For example, 10 metres is 32.8084 feet, 1 acre is about 43,560 square feet, and 37°C is 98.6°F. Pick a category, type the value, choose from and to units, and the result shows to four decimal places.",
    advantagesHeading: "Why This Converter Is Handy",
    advantages: [
      "Five categories: length, weight, temperature, area and volume",
      "Land-friendly area units: acre, hectare, square feet, square metre",
      "Temperature conversion done correctly with the offset formula, not just multiplication",
      "Four-decimal results for precise form and measurement work",
      "Category buttons reset units sensibly so you never mix kg with feet",
    ],
    tableHeading: "Common Conversions (As Calculated Here)",
    tableHeaders: ["Conversion", "Factor Used", "Example"],
    tableRows: [
      { col1: "Metre → Feet", col2: "1 ft = 0.3048 m", col3: "10 m = 32.8084 ft" },
      { col1: "Acre → Square Feet", col2: "1 acre = 4046.86 sqm, 1 sqft = 0.092903 sqm", col3: "1 acre ≈ 43,560 sqft" },
      { col1: "Celsius → Fahrenheit", col2: "°F = °C × 9/5 + 32", col3: "37°C = 98.6°F" },
      { col1: "Kilometre → Miles", col2: "1 mi = 1609.344 m", col3: "5 km = 3.1069 mi" },
    ],
    tipText:
      "For land deals, convert both ways once to cross-check — acre to square feet and back — before agreeing on a rate per square foot.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Land and Plot Measurement",
            paragraphs: [
              "Plot buyers and sellers constantly convert acre, hectare, square metre and square feet while comparing rates. This tool gives the exact figure to write in agreements and rate calculations.",
            ],
          },
          {
            subHeading: "Study, Travel and Health",
            paragraphs: [
              "Students convert units in physics and maths homework, travellers read miles and Fahrenheit abroad, and a 37°C fever reading becomes 98.6°F for those used to the Fahrenheit scale.",
            ],
          },
        ],
      },
      {
        heading: "Formula, Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "How Conversion Works Here",
            paragraphs: [
              "Each unit has a factor to its base unit (metre, kilogram, square metre, litre); the value is converted to base and then to the target unit. Temperature is special: values pass through Celsius using °F = °C × 9/5 + 32 and K = °C + 273.15.",
            ],
          },
          {
            subHeading: "Common Problems & Solutions",
            paragraphs: [
              "If the result looks absurd, check that the category is right — converting 10 kg in the length tab is impossible here because units reset per category. Note the gallon here is the US gallon (3.78541 litres). Local land units like bigha and katha vary by state and are not included; convert those to square feet first using your area's standard.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Accuracy",
        subBlocks: [
          {
            subHeading: "Nothing Leaves Your Browser",
            paragraphs: [
              "Values are converted only on your device. Nothing is uploaded or stored.",
            ],
          },
          {
            subHeading: "Accuracy Note",
            paragraphs: [
              "Factors are standard international values and results show four decimals. For legal land documents, the surveyed measurement and revenue records remain final.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Unit Converter", "Acre to Square Feet", "Metre to Feet", "Celsius to Fahrenheit", "Kg to Pounds"],
    howToTitle: "How to Use the Unit Converter",
    howToSubtitle: "Category, value, from-unit, to-unit — result is instant.",
    steps: [
      { step: "Step 1", title: "Choose a category", desc: "Length, weight, temperature, area or volume." },
      { step: "Step 2", title: "Type the value", desc: "Enter the number you want to convert, for example 10." },
      { step: "Step 3", title: "Pick from and to units", desc: "For example metres to feet, or acre to square feet." },
      { step: "Step 4", title: "Read the result", desc: "Converted value shows to four decimal places." },
    ],
    howToProTip:
      "Pro tip: for plot rates, convert the total area to square feet first, then multiply by the per-square-foot rate — it avoids lakh-level mistakes.",
    specs: [
      { label: "CATEGORIES", value: "Length, weight, temp, area, volume", badge: "5 Categories" },
      { label: "LENGTH UNITS", value: "m, km, cm, mm, ft, in, mi", badge: "7 Units" },
      { label: "AREA UNITS", value: "sqm, sqft, acre, hectare, sqkm", badge: "Land Ready" },
      { label: "RESULT FORMAT", value: "Four decimal places", badge: "Precise" },
      { label: "PRIVACY", value: "100% in-browser calculation", badge: "Private" },
    ],
    faqs: [
      { q: "1 acre me kitne square feet hote hain?", a: "Lagbhag 43,560 square feet. Area category me 1 acre ko sqft me convert karke aap khud dekh sakte hain." },
      { q: "How many feet is 10 metres?", a: "32.8084 feet, using 1 foot = 0.3048 metre." },
      { q: "37 degree Celsius Fahrenheit me kitna hoga?", a: "98.6°F hoga — formula hai °F = °C × 9/5 + 32. Normal body temperature yahi hota hai." },
      { q: "Can it convert bigha or katha?", a: "No, because bigha and katha sizes differ by state and district. Convert using your local standard to square feet first, then use this tool." },
      { q: "Which gallon is used in volume?", a: "The US gallon of 3.78541 litres." },
      { q: "Is it free and private?", a: "Yes, free with no sign-up, calculated entirely in your browser." },
    ],
    relatedSlugs: ["file-size-converter", "paper-size-margin-calculator", "number-converter", "electricity-fuel-calculator"],
  },

  "hindi-typing-tool": {
    badgeLabel: "Typing Tools",
    h1: "Hindi Typing Tool — Type in English Letters, Get Hindi (Unicode) Text",
    subtitle:
      "A syllable-aware phonetic Hindi typing helper: type Hindi words in English letters and get Devanagari Unicode text you can edit with on-screen matra keys, then copy or download as a .txt file. Best for short names, headings and form words.",
    trustPills: ["Free, No Sign-Up", "Unicode Hindi Output", "Text Stays in Browser"],
    workspaceTabs: ["Phonetic English Input", "Editable Hindi Output", "Matra & Letter Keys", "Copy / Download .TXT"],
    aboutTitle: "About the Hindi Typing Tool",
    aboutSubtitle: "English keyboard se Hindi likho — chhote shabdon aur naamon ke liye asaan tareeka.",
    aboutIntroHeading: "Phonetic Hindi Typing — Type as You Speak, Then Check the Output",
    aboutIntroBody:
      "Many cafe customers need a name, village or heading in Hindi but only know the English keyboard. This tool transliterates phonetically, syllable by syllable: a consonant plus vowel becomes consonant plus matra (ki → कि), a consonant before another consonant gets a halant, and joint letters like ksh (क्ष), gy (ज्ञ), tr (त्र) and shr (श्र) are recognised — typing 'namaste bharat' gives नमस्ते भरत and 'raam' gives राम (double vowels aa, ee, oo for long sounds). It is still a phonetic approximation, not a dictionary — 'hindi' may come out as हिन्दी instead of हिंदी — so check the output before use. The Hindi output box is fully editable, with a row of letter and matra keys (ा ि ी ु ू े ै ो ौ ं ्) below it to correct any word, then copy the text or download it as hindi-text.txt.",
    advantagesHeading: "What This Tool Does Well",
    advantages: [
      "Phonetic mapping for common sounds: kh, gh, ch, jh, th, dh, ph, bh, sh",
      "Joint letters ksh, gy, tr, shr converted to क्ष, ज्ञ, त्र, श्र",
      "Syllable-aware matras and halants (namaste → नमस्ते); output editable with on-screen keys",
      "One-click copy of the Hindi text for pasting into forms or documents",
      "Download the result as a UTF-8 .txt file",
    ],
    tableHeading: "How the Phonetic Transliteration Behaves",
    tableHeaders: ["You Type", "Tool Gives", "Note"],
    tableRows: [
      { col1: "namaste bharat", col2: "नमस्ते भरत", col3: "Halant and matras applied syllable by syllable" },
      { col1: "kh, sh, bh", col2: "ख, श, भ", col3: "Aspirated sounds mapped correctly" },
      { col1: "raam", col2: "राम", col3: "Double vowel aa gives the long ा matra" },
      { col1: "aa, ee, oo, ai, au", col2: "ा, ी, ू, ै, ौ (after a consonant)", col3: "Long-vowel matras; independent letters at word start" },
    ],
    tipText:
      "Type as you speak and use double vowels for long sounds (aa, ee, oo) — for example 'meraa naam raam hai' → मेरा नाम राम है. Always read the Hindi output once before using it.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Names, Villages and Headings",
            paragraphs: [
              "For a certificate heading, a shop board line, or a name in Hindi on a form, type the word phonetically, check the matras (fixing any with the on-screen keys), and copy the Unicode text wherever it is needed. Unicode Hindi pastes correctly into most portals and documents.",
            ],
          },
          {
            subHeading: "When to Use a Different Tool",
            paragraphs: [
              "For long Hindi documents, a proper Hindi keyboard or the KrutiDev/Unicode converter tools on this site will be faster and more accurate. This helper is meant for short text where installing a keyboard is not worth it.",
            ],
          },
        ],
      },
      {
        heading: "Settings, Limitations and Common Problems",
        subBlocks: [
          {
            subHeading: "How Conversion Works",
            paragraphs: [
              "The transliterator is syllable-aware: it reads consonant groups (joint letters first, then kh, sh and the like), attaches the following vowel as a matra, adds a halant when a consonant is followed by another consonant (namaste → नमस्ते), and leaves a word-final consonant without halant (bharat → भरत). Because it follows sound, not a dictionary, spellings can differ from the standard form — check and edit the output before use.",
            ],
          },
          {
            subHeading: "Common Problems & Solutions",
            paragraphs: [
              "Capital letters are treated the same as lowercase, and q, z, f, x, c are mapped too (क़, ज़, फ़, क्स, च). If a word comes out with a different spelling than expected, adjust the phonetic spelling (for example double the vowel) or edit the output directly. If pasted Hindi looks broken in old software, that software may need KrutiDev font text instead of Unicode; use the Unicode-to-KrutiDev converter.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Accuracy",
        subBlocks: [
          {
            subHeading: "Nothing Leaves Your Browser",
            paragraphs: [
              "Everything you type is converted only on your device. Names and text are never uploaded or stored.",
            ],
          },
          {
            subHeading: "Accuracy Note",
            paragraphs: [
              "This is phonetic typing, not a dictionary-based Hindi IME, so always read the final Hindi word and check the output before using it on a certificate or official form.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Hindi Typing", "English to Hindi Typing", "Unicode Hindi", "Devanagari Keyboard", "Hindi Name Typing"],
    howToTitle: "How to Use the Hindi Typing Tool",
    howToSubtitle: "Type phonetically, fix matras, copy — three small steps.",
    steps: [
      { step: "Step 1", title: "Type in English letters", desc: "Use phonetic spelling as you speak, for example 'namaste' or 'raam', doubling long vowels." },
      { step: "Step 2", title: "Check the Hindi output", desc: "Read it once; edit the right box or tap matra keys like ा ि ी if a spelling needs correcting." },
      { step: "Step 3", title: "Copy the Hindi text", desc: "Use Copy Hindi Text and paste into your form or document." },
      { step: "Step 4", title: "Or download .TXT", desc: "Save the text as hindi-text.txt for later use." },
    ],
    howToProTip:
      "Pro tip: after typing, read the Hindi word aloud once — matra mistakes are easy to catch by sound before you paste it into an official form.",
    specs: [
      { label: "INPUT", value: "Phonetic English (type as you speak)", badge: "Syllable-Aware" },
      { label: "OUTPUT", value: "Devanagari Unicode, editable", badge: "Unicode" },
      { label: "JOINT LETTERS", value: "ksh, gy, tr, shr", badge: "क्ष ज्ञ त्र श्र" },
      { label: "EXPORT", value: "Copy or download .txt (UTF-8)", badge: "2 Options" },
      { label: "PRIVACY", value: "100% in-browser conversion", badge: "Private" },
    ],
    faqs: [
      { q: "Kya ye tool poori Hindi typing kar dega?", a: "Ye syllable-aware phonetic typing hai — jaise bolte hain waise type karein, matra aur halant apne aap lagte hain (namaste → नमस्ते). Phir bhi output ek baar check kar lein, kyunki ye dictionary nahi hai. Lambe document ke liye Hindi keyboard ya KrutiDev converter behtar rahega." },
      { q: "How do I get राम and नमस्ते?", a: "Type 'raam' for राम (double aa for the long ा sound) and 'namaste' for नमस्ते — matras and the halant are applied automatically. Check the output before use, as spellings follow sound." },
      { q: "Which joint letters are supported?", a: "ksh → क्ष, gy → ज्ञ, tr → त्र and shr → श्र, along with kh, gh, chh, ch, jh, th, dh, ph, bh and sh." },
      { q: "Is the output Unicode or KrutiDev?", a: "Unicode Devanagari, which works in browsers, portals and modern documents. For old KrutiDev-font software, convert it with the Unicode-to-KrutiDev tool." },
      { q: "Why did some English letters stay unchanged?", a: "Digits, spaces and punctuation pass through as they are. Letters including capitals and q, x, z, f, c are converted phonetically; if a spelling looks off, adjust the phonetic spelling or edit the output." },
      { q: "Is my text private?", a: "Yes. Conversion happens entirely in your browser; nothing is uploaded." },
    ],
    relatedSlugs: ["hindi-english-translator", "unicode-to-krutidev", "hindi-krutidev-unicode", "font-converter"],
  },

  "hindi-english-translator": {
    badgeLabel: "Typing Tools",
    h1: "Hindi-English Form Words Helper — Common Certificate & Application Terms",
    subtitle:
      "A ready dictionary of 16 common government-form terms in English and Hindi — Applicant Name, Caste Certificate, Income Certificate and more — with search and one-click copy of the Hindi text. It is a form-phrase helper, not a full sentence translator.",
    trustPills: ["Free, No Sign-Up", "16 Ready Form Terms", "Copy Hindi in One Click"],
    workspaceTabs: ["Search English or Hindi", "16 Form Terms", "Copy Hindi Text"],
    aboutTitle: "About the Hindi-English Form Words Helper",
    aboutSubtitle: "Form ke aam shabd Hindi me — sahi spelling ke saath, copy karke chipkao.",
    aboutIntroHeading: "The Exact Hindi Wording for Common Form Terms",
    aboutIntroBody:
      "While filling or designing application forms, certificates and biodata, operators repeatedly need the correct Hindi for terms like Applicant Name (आवेदक का नाम), Father's Name (पिता का नाम), Date of Birth (जन्म तिथि), Caste Certificate (जाति प्रमाण पत्र), Income Certificate (आय प्रमाण पत्र) and Residence Certificate (निवास प्रमाण पत्र). This tool keeps 16 such ready terms in a searchable list. Type 'caste' or 'जाति' to filter, then copy the Hindi text with one click and paste it into your document. Please note honestly: this is a fixed phrase dictionary for form work — it does not translate free sentences or paragraphs.",
    advantagesHeading: "Why a Fixed Dictionary Helps",
    advantages: [
      "16 most-used form and certificate terms with correct Hindi spelling",
      "Search works in both English and Hindi text",
      "One-click copy of the Hindi phrase, ready to paste",
      "Covers certificates, identity, signature, bank and status terms",
      "No typing errors in official wording — copy, don't retype",
    ],
    tableHeading: "Sample Terms in the Dictionary",
    tableHeaders: ["English Term", "Hindi", "Used In"],
    tableRows: [
      { col1: "Applicant Name", col2: "आवेदक का नाम", col3: "Application forms" },
      { col1: "Caste Certificate", col2: "जाति प्रमाण पत्र", col3: "Certificate applications" },
      { col1: "Income Certificate", col2: "आय प्रमाण पत्र", col3: "Scholarship and scheme forms" },
      { col1: "Residence Certificate", col2: "निवास प्रमाण पत्र", col3: "Domicile-related work" },
      { col1: "Signature of Applicant", col2: "आवेदक के हस्ताक्षर", col3: "Form footer" },
    ],
    tipText:
      "Leave the search box empty to see all 16 terms at once — useful when designing a full bilingual form.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Designing Bilingual Forms and Certificates",
            paragraphs: [
              "When a customer wants a Hindi-English application format, biodata or certificate heading, copy each label from here instead of guessing spellings. Consistent official wording makes the document look professional and avoids rejection for wrong terms.",
            ],
          },
          {
            subHeading: "Explaining Form Fields to Customers",
            paragraphs: [
              "Customers often ask what a field means. Showing the Hindi equivalent of terms like Permanent Address (स्थायी पता) or Verification Pending (सत्यापन लंबित) helps them fill the form correctly the first time.",
            ],
          },
        ],
      },
      {
        heading: "How It Works and Common Problems",
        subBlocks: [
          {
            subHeading: "Search and Copy",
            paragraphs: [
              "The search filters the 16 built-in terms as you type, matching either the English or the Hindi text. Each card has a Copy button that copies only the Hindi phrase to your clipboard.",
            ],
          },
          {
            subHeading: "Common Problems & Solutions",
            paragraphs: [
              "If your word is not found, it is simply not among the 16 built-in terms — this tool cannot translate new sentences. For typing other Hindi words, use the Hindi Typing Tool on this site; for full paragraph translation, use a dedicated translation service and verify official terms manually.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Accuracy",
        subBlocks: [
          {
            subHeading: "Nothing Leaves Your Browser",
            paragraphs: [
              "Search and copy happen only on your device. Nothing you type is uploaded or stored.",
            ],
          },
          {
            subHeading: "Accuracy Note",
            paragraphs: [
              "The 16 phrases use standard official Hindi wording. Regional departments sometimes prefer slightly different terms, so match the wording of the specific form you are filling.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Hindi Form Words", "Caste Certificate Hindi", "Application Form Hindi", "English Hindi Dictionary", "Form Terms"],
    howToTitle: "How to Use the Form Words Helper",
    howToSubtitle: "Search the term, copy the Hindi, paste it in your document.",
    steps: [
      { step: "Step 1", title: "Search the term", desc: "Type in English like 'father' or in Hindi like 'पिता'." },
      { step: "Step 2", title: "Find the matching card", desc: "English term with its Hindi equivalent is shown." },
      { step: "Step 3", title: "Click Copy", desc: "The Hindi phrase is copied to your clipboard." },
      { step: "Step 4", title: "Paste in your document", desc: "Use Ctrl+V in your form, biodata or certificate file." },
    ],
    howToProTip:
      "Pro tip: while making a bilingual form, keep this page open in a second tab and copy each label one by one — spellings stay uniform across the whole form.",
    specs: [
      { label: "DICTIONARY SIZE", value: "16 form and certificate terms", badge: "Fixed List" },
      { label: "SEARCH", value: "English or Hindi text", badge: "Both Ways" },
      { label: "COPY", value: "Hindi phrase, one click", badge: "Clipboard" },
      { label: "FULL TRANSLATION", value: "No — phrase helper only", badge: "Honest Limit" },
      { label: "PRIVACY", value: "100% in-browser", badge: "Private" },
    ],
    faqs: [
      { q: "Kya ye tool poora paragraph Hindi me translate karega?", a: "Nahi. Ye sirf 16 aam form shabdon ki ready dictionary hai — jaise Applicant Name = आवेदक का नाम. Lambe sentence ya paragraph ke liye ye tool nahi hai." },
      { q: "Caste Certificate ko Hindi me kya kehte hain?", a: "जाति प्रमाण पत्र. Search box me 'caste' likhkar Copy button se Hindi text copy kar sakte hain." },
      { q: "Which terms are included?", a: "Applicant/father/mother name, date of birth, permanent address, caste, income, residence and character certificates, application form, identity card, signature, bank passbook, mobile number, verification pending and approved — 16 terms in total." },
      { q: "Can I search in Hindi?", a: "Yes. Typing Hindi text like 'आय' filters the list just like English search." },
      { q: "What if my term is not in the list?", a: "It cannot be translated here. Use the Hindi Typing Tool to type the word phonetically, or check the official form's own wording." },
      { q: "Is it free and private?", a: "Yes, free with no sign-up, and everything runs in your browser." },
    ],
    relatedSlugs: ["hindi-typing-tool", "job-application-maker", "bio-data-maker", "hindi-krutidev-unicode"],
  },

  "case-converter": {
    badgeLabel: "Typing Tools",
    h1: "Case Converter — UPPERCASE, lowercase, Title, Sentence, snake_case, kebab-case, camelCase",
    subtitle:
      "Paste any text and convert it to UPPERCASE, lowercase, Title Case, Sentence case, snake_case, kebab-case or camelCase in one click, then copy the result. Perfect for form names, headings, lists and file naming.",
    trustPills: ["Free, No Sign-Up", "7 Case Styles", "Text Stays in Browser"],
    workspaceTabs: ["UPPERCASE", "lowercase", "Title Case", "Sentence / snake / kebab / camel"],
    aboutTitle: "About the Case Converter",
    aboutSubtitle: "Naam capital me chahiye ya Title Case me — ek click me badlo.",
    aboutIntroHeading: "Fix Text Case Without Retyping",
    aboutIntroBody:
      "Government forms often demand names in CAPITAL letters, headings look better in Title Case, and file or variable names need snake_case. Retyping invites spelling mistakes. Paste the text here and click the style you need: 'welcome to cyber cafe tools' becomes 'WELCOME TO CYBER CAFE TOOLS' in UPPERCASE, 'Welcome To Cyber Cafe Tools' in Title Case, 'welcome_to_cyber_cafe_tools' in snake_case, 'welcome-to-cyber-cafe-tools' in kebab-case, or 'welcomeToCyberCafeTools' in camelCase. Sentence case capitalises the first letter after each full stop, question mark or exclamation mark. Conversion happens in place in the same box, and a Copy button puts the result on your clipboard.",
    advantagesHeading: "Seven Styles, One Click Each",
    advantages: [
      "UPPERCASE for form names and official entries",
      "lowercase for emails, usernames and uniform lists",
      "Title Case capitalises the first letter of every word for headings",
      "Sentence case fixes paragraphs typed in all caps or all small",
      "snake_case and kebab-case join words with underscores or hyphens for file names and URLs",
      "camelCase joins words for programming variables",
    ],
    tableHeading: "The Seven Conversions",
    tableHeaders: ["Style", "What It Does", "Example"],
    tableRows: [
      { col1: "UPPERCASE", col2: "Every letter capital", col3: "CYBER CAFE TOOLS" },
      { col1: "lowercase", col2: "Every letter small", col3: "cyber cafe tools" },
      { col1: "Title Case", col2: "First letter of each word capital", col3: "Cyber Cafe Tools" },
      { col1: "Sentence case", col2: "Capital after . ! ? and at start", col3: "Welcome here. Please sit." },
      { col1: "snake_case", col2: "Small letters, non-alphanumerics become _", col3: "cyber_cafe_tools" },
      { col1: "kebab-case", col2: "Small letters, non-alphanumerics become -", col3: "cyber-cafe-tools" },
      { col1: "camelCase", col2: "First word small, later words capitalised, separators removed", col3: "cyberCafeTools" },
    ],
    tipText:
      "Conversion replaces the text in the box and there is no undo button — if the original matters, copy it somewhere safe before clicking a style.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Forms, Certificates and Lists",
            paragraphs: [
              "Names copied from documents can be made UPPERCASE for portals that require it, while headings on certificates and notices look right in Title Case. Student lists become uniform when every name follows one case style.",
            ],
          },
          {
            subHeading: "File Names and Computer Work",
            paragraphs: [
              "snake_case, kebab-case and camelCase are the naming styles used in programming, URLs and safe file names without spaces. Students and developers can convert a phrase instantly instead of typing underscores by hand.",
            ],
          },
        ],
      },
      {
        heading: "How It Works and Common Problems",
        subBlocks: [
          {
            subHeading: "Conversion Rules",
            paragraphs: [
              "Title Case first lowercases everything, then capitalises the first letter of each word. Sentence case lowercases everything, then capitalises the first letter of the text and letters after . ! or ?. snake_case and kebab-case trim the ends, lowercase, and replace every run of non-letter/non-number characters (spaces and punctuation alike) with a single underscore or hyphen, stripping leading/trailing separators. camelCase lowercases first, then removes separators and capitalises the following letter; these three keep English letters and numbers only.",
            ],
          },
          {
            subHeading: "Common Problems & Solutions",
            paragraphs: [
              "Proper nouns can be flattened: 'McDonald' in Title Case becomes 'Mcdonald', and 'SSC' in Sentence case becomes 'Ssc'. Fix such words manually after conversion. There is no PascalCase option in this tool, though camelCase is included.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Accuracy",
        subBlocks: [
          {
            subHeading: "Nothing Leaves Your Browser",
            paragraphs: [
              "Your text is converted only on your device. Names and documents are never uploaded or stored.",
            ],
          },
          {
            subHeading: "Accuracy Note",
            paragraphs: [
              "Case conversion is mechanical and exact, but it does not check spelling or grammar — read the result once before submitting a form.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Case Converter", "Uppercase Converter", "Title Case", "Sentence Case", "snake_case"],
    howToTitle: "How to Use the Case Converter",
    howToSubtitle: "Paste, click a style, copy — done in seconds.",
    steps: [
      { step: "Step 1", title: "Paste or type your text", desc: "Replace the sample text with your own words or paragraph." },
      { step: "Step 2", title: "Click a case style", desc: "UPPERCASE, lowercase, Title Case, Sentence case, snake_case, kebab-case or camelCase." },
      { step: "Step 3", title: "Check the result", desc: "Fix any proper noun the mechanical conversion flattened." },
      { step: "Step 4", title: "Copy the text", desc: "Use the Copy button and paste where needed." },
    ],
    howToProTip:
      "Pro tip: for portal forms that reject small letters in names, convert the full name to UPPERCASE here and paste — spelling stays exactly as in the document.",
    specs: [
      { label: "STYLES", value: "Upper, lower, Title, Sentence, snake, kebab, camel", badge: "7 Styles" },
      { label: "CONVERSION", value: "In place, in the same box", badge: "Instant" },
      { label: "UNDO", value: "No undo — copy original first", badge: "Careful" },
      { label: "EXPORT", value: "Copy to clipboard", badge: "One Click" },
      { label: "PRIVACY", value: "100% in-browser conversion", badge: "Private" },
    ],
    faqs: [
      { q: "Naam ko CAPITAL letters me kaise karun?", a: "Naam box me paste karke UPPERCASE button dabayein, phir Copy karke form me paste kar dein. Spelling waisi hi rahegi, sirf letters bade ho jayenge." },
      { q: "What is Title Case?", a: "The first letter of every word is capital and the rest small, like 'Cyber Cafe Tools'. It suits headings and names on certificates." },
      { q: "What does snake_case do?", a: "It lowercases the text and replaces spaces and punctuation with underscores, like cyber_cafe_tools — used for file names and programming variables. kebab-case does the same with hyphens." },
      { q: "Can I undo a conversion?", a: "There is no undo button. Copy your original text somewhere safe first, or retype it if needed." },
      { q: "Does it have camelCase and kebab-case?", a: "Yes. Alongside UPPERCASE, lowercase, Title Case and Sentence case, it offers snake_case, kebab-case and camelCase." },
      { q: "Is my text private?", a: "Yes. Conversion happens in your browser; nothing is uploaded." },
    ],
    relatedSlugs: ["text-cleaner-sorter", "word-character-counter", "lorem-slug-meta-generator", "online-text-editor"],
  },

  "text-cleaner-sorter": {
    badgeLabel: "Typing Tools",
    h1: "Text Cleaner & Sorter — Remove Extra Spaces, Duplicate Lines, Sort A–Z",
    subtitle:
      "Clean messy pasted text in one click: remove extra spaces, delete duplicate lines, sort lines A to Z or Z to A, reverse text, and find & replace all occurrences. Ideal for name lists, mobile numbers and copied data.",
    trustPills: ["Free, No Sign-Up", "6 Cleaning Actions", "Text Stays in Browser"],
    workspaceTabs: ["Remove Extra Spaces", "Remove Duplicate Lines", "Sort A → Z / Z → A", "Find & Replace All"],
    aboutTitle: "About the Text Cleaner and Sorter",
    aboutSubtitle: "Copy-paste ki gayi list saaf karo — extra space, duplicate line, ulta order, sab theek.",
    aboutIntroHeading: "Tidy Lists and Copied Text Without Manual Editing",
    aboutIntroBody:
      "Text copied from PDFs, WhatsApp messages and websites arrives with double spaces, blank-line gaps and repeated lines. This tool fixes it with single clicks. Remove Extra Spaces collapses repeated spaces and tabs into one and trims the ends. Remove Duplicate Lines keeps each line only once — perfect for a mobile-number or name list collected from many sources. Sort A → Z and Z → A arrange lines alphabetically, Reverse Text flips the whole text, and Find & Replace All swaps every occurrence of a word or symbol, for example changing '-' to '/' throughout a list.",
    advantagesHeading: "Six One-Click Cleanups",
    advantages: [
      "Extra spaces and tabs collapsed, excess blank lines reduced",
      "Duplicate lines removed while keeping the first occurrence",
      "Alphabetical sorting both ways for name and item lists",
      "Find & Replace All for fixing a repeated word or symbol everywhere",
      "Reverse Text for quick checks and fun transformations",
    ],
    tableHeading: "What Each Button Does",
    tableHeaders: ["Action", "Rule Applied", "Example Effect"],
    tableRows: [
      { col1: "Remove Extra Spaces", col2: "Multiple spaces/tabs → one space; 3+ blank lines → one blank line; ends trimmed", col3: "'Ram   Kumar' → 'Ram Kumar'" },
      { col1: "Remove Duplicate Lines", col2: "Exact duplicate lines deleted", col3: "Same mobile number twice → kept once" },
      { col1: "Sort A → Z / Z → A", col2: "Lines sorted alphabetically", col3: "Name list in dictionary order" },
      { col1: "Find & Replace All", col2: "Every exact match replaced", col3: "All '-' become '/' in the list" },
    ],
    tipText:
      "Actions change the text in place with no undo — for important lists, keep the original in a separate file before cleaning.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Name, Number and Customer Lists",
            paragraphs: [
              "A list of students, customers or mobile numbers gathered over days usually contains repeats and random order. Remove duplicates, then sort A → Z, and the list is ready to print or paste into Excel.",
            ],
          },
          {
            subHeading: "Cleaning Copied Document Text",
            paragraphs: [
              "Text copied from a PDF or website often has double spaces and broken blank lines. One click on Remove Extra Spaces makes it presentable for a letter, notice or application.",
            ],
          },
        ],
      },
      {
        heading: "How It Works and Common Problems",
        subBlocks: [
          {
            subHeading: "Exact Rules",
            paragraphs: [
              "Duplicate removal and find-replace are exact and case-sensitive: 'Ram' and 'ram' count as different lines, and replacing 'ram' will not touch 'Ram'. Sorting uses standard alphabetical (locale) order. Reverse Text reverses every character, not just word order.",
            ],
          },
          {
            subHeading: "Common Problems & Solutions",
            paragraphs: [
              "If duplicates remain, they differ invisibly — often a trailing space. Run Remove Extra Spaces first, then Remove Duplicate Lines. If sorting looks odd with numbers, remember it is alphabetical: '10' comes before '2'. Pad numbers with leading zeros if numeric order matters.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Accuracy",
        subBlocks: [
          {
            subHeading: "Nothing Leaves Your Browser",
            paragraphs: [
              "Customer lists and mobile numbers are sensitive. All cleaning happens only on your device; nothing is uploaded or stored.",
            ],
          },
          {
            subHeading: "Accuracy Note",
            paragraphs: [
              "The tool applies mechanical rules exactly as described. It does not correct spelling, so proofread names before printing a list.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Text Cleaner", "Remove Duplicate Lines", "Sort Lines A-Z", "Remove Extra Spaces", "Find and Replace"],
    howToTitle: "How to Use the Text Cleaner & Sorter",
    howToSubtitle: "Paste the messy text, click the cleanup you need.",
    steps: [
      { step: "Step 1", title: "Paste your text", desc: "Replace the sample with your list or paragraph." },
      { step: "Step 2", title: "Remove extra spaces first", desc: "This makes duplicate detection reliable." },
      { step: "Step 3", title: "Remove duplicates or sort", desc: "Click Remove Duplicate Lines, Sort A → Z or Z → A." },
      { step: "Step 4", title: "Find & replace if needed", desc: "Type the find and replace text, then click Replace All and copy the result." },
    ],
    howToProTip:
      "Pro tip: always run Remove Extra Spaces before Remove Duplicate Lines — hidden trailing spaces are the usual reason duplicates survive.",
    specs: [
      { label: "ACTIONS", value: "Spaces, duplicates, sort ×2, reverse, replace", badge: "6 Actions" },
      { label: "DUPLICATE RULE", value: "Exact line match, case-sensitive", badge: "Precise" },
      { label: "SORT ORDER", value: "Alphabetical (locale) order", badge: "A–Z / Z–A" },
      { label: "UNDO", value: "No undo — keep original safe", badge: "Careful" },
      { label: "PRIVACY", value: "100% in-browser processing", badge: "Private" },
    ],
    faqs: [
      { q: "Duplicate mobile number list se kaise hatayein?", a: "List paste karke pehle Remove Extra Spaces, phir Remove Duplicate Lines dabayein. Har number ek hi baar bachega." },
      { q: "Why are some duplicate lines not removed?", a: "They are not exact duplicates — usually a trailing space or different capitalisation. Clean spaces first, and remember matching is case-sensitive." },
      { q: "Does sorting work for Hindi names?", a: "Sorting uses standard alphabetical order, which also orders Devanagari text, though the order follows Unicode rules rather than dictionary conventions." },
      { q: "Is Find & Replace case-sensitive?", a: "Yes. Replacing 'ram' will not change 'Ram'. Run it again with the other case if needed." },
      { q: "Can I undo a cleanup?", a: "There is no undo button. Keep a copy of the original text before applying actions." },
      { q: "Is my list private?", a: "Yes. Everything runs in your browser; names and numbers are never uploaded." },
    ],
    relatedSlugs: ["case-converter", "text-compare-diff", "word-character-counter", "online-notepad"],
  },

  "typing-speed-test": {
    badgeLabel: "Typing Tools",
    h1: "Typing Speed Test — WPM and Accuracy for SSC, CPCT & Clerk Exam Practice",
    subtitle:
      "Practice English typing with 1, 3 or 5 minute tests. Live WPM and accuracy are shown as you type the passage — built for SSC CHSL, CGL, CPCT and state clerk exam preparation at home or in the cafe.",
    trustPills: ["Free, No Sign-Up", "Live Net + Gross WPM", "Runs Fully in Browser"],
    workspaceTabs: ["1 / 3 / 5 Minute Tests", "Live Net & Gross WPM", "Live Accuracy %", "Paste Disabled"],
    aboutTitle: "About the Typing Speed Test",
    aboutSubtitle: "Exam me typing speed chahiye — roz practice karo, WPM aur accuracy dono dekho.",
    aboutIntroHeading: "Measure Speed and Accuracy the Way Exams Care About",
    aboutIntroBody:
      "SSC, CPCT and clerk recruitments test typing speed with accuracy, and the only way to improve is timed daily practice. Choose a 1, 3 or 5 minute test, read the passage, and start typing — the timer begins automatically with your first keystroke. Net and gross WPM (words per minute, using the standard 5 characters = 1 word) and accuracy percentage update live, so you can see whether rushing is costing you errors. There are two practice passages about cyber cafes and typing practice; Reset / Next Passage switches between them and restarts the clock. The test finishes when time runs out or when you complete the passage, and the typing box locks so your final score stays visible. Pasting into the box is disabled.",
    advantagesHeading: "Made for Exam Practice",
    advantages: [
      "1, 3 and 5 minute durations matching common exam patterns",
      "Timer starts on your first keystroke — no wasted seconds",
      "Live net WPM (correct characters) and gross WPM (all characters), plus accuracy",
      "Passages written around cyber cafe and exam-preparation themes",
      "Reset instantly switches passage for the next attempt",
    ],
    tableHeading: "How Your Score Is Calculated",
    tableHeaders: ["Metric", "Formula Used Here", "Example"],
    tableRows: [
      { col1: "Gross WPM", col2: "Typed characters ÷ 5 ÷ elapsed minutes", col3: "150 characters in 1 minute = 30 gross WPM" },
      { col1: "Net WPM", col2: "Correct characters ÷ 5 ÷ elapsed minutes", col3: "140 correct of 150 in 1 minute = 28 net WPM" },
      { col1: "Accuracy", col2: "Correct characters ÷ typed characters × 100", col3: "95 correct of 100 typed = 95%" },
      { col1: "Timer", col2: "Starts on first keystroke, counts down", col3: "Box locks at 0 seconds or on passage completion" },
    ],
    tipText:
      "Aim for accuracy above 95% first, then push speed — in most exams, errors cost more than a slightly lower WPM.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Competitive Exam Preparation",
            paragraphs: [
              "Students preparing for SSC CHSL/CGL typing, CPCT or state clerk tests can do a 5-minute test daily and track whether WPM and accuracy are rising week by week. Cafe owners can offer this as a free practice facility that brings students back regularly.",
            ],
          },
          {
            subHeading: "Job and Data-Entry Readiness",
            paragraphs: [
              "Data-entry and computer-operator jobs expect a minimum typing speed. A quick 1-minute test before an interview tells you honestly where you stand.",
            ],
          },
        ],
      },
      {
        heading: "Scoring Method and Common Problems",
        subBlocks: [
          {
            subHeading: "How WPM and Accuracy Work Here",
            paragraphs: [
              "WPM uses the standard typing-test definition of 1 word = 5 characters. Gross WPM counts all typed characters; net WPM counts only correctly typed characters, both divided by elapsed minutes. Accuracy compares each typed character with the passage character at the same position. Pasting is disabled, and the test finishes on timeout or when the passage is fully typed. Official exam systems may apply their own error penalties, so treat the score as a practice measure, not an official result.",
            ],
          },
          {
            subHeading: "Common Problems & Solutions",
            paragraphs: [
              "If accuracy drops suddenly, one missed or extra character shifts every following character out of position — slow down and correct early mistakes. If the passage feels memorised after repeats, that is expected with two passages; focus on finger movement rather than reading ahead. Use a physical keyboard for realistic exam practice.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Accuracy",
        subBlocks: [
          {
            subHeading: "Nothing Leaves Your Browser",
            paragraphs: [
              "Your typing and scores stay on your device. Nothing is uploaded, stored or compared with other users.",
            ],
          },
          {
            subHeading: "Accuracy Note",
            paragraphs: [
              "Scores are calculated exactly as described above, but official exam software may score differently. Always check the exam notice for its speed and error rules.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Typing Speed Test", "WPM Test", "SSC Typing Practice", "CPCT Typing", "Typing Accuracy"],
    howToTitle: "How to Use the Typing Speed Test",
    howToSubtitle: "Pick a duration, type the passage, watch your score live.",
    steps: [
      { step: "Step 1", title: "Choose test duration", desc: "1, 3 or 5 minutes, depending on your practice plan." },
      { step: "Step 2", title: "Read the passage", desc: "Glance through the text so unfamiliar words do not surprise you." },
      { step: "Step 3", title: "Start typing", desc: "The timer starts with your first keystroke; WPM and accuracy update live." },
      { step: "Step 4", title: "Finish and reset", desc: "When time ends or you finish the passage, note your net/gross WPM and accuracy, then Reset / Next Passage." },
    ],
    howToProTip:
      "Pro tip: practise 10 minutes daily rather than one long session weekly — finger memory builds with regularity, and accuracy improves first.",
    specs: [
      { label: "DURATIONS", value: "1, 3 and 5 minutes", badge: "3 Options" },
      { label: "PASSAGES", value: "2 English practice passages", badge: "Exam Themes" },
      { label: "WPM METHOD", value: "Standard: 5 chars = 1 word; net (correct) + gross (all)", badge: "Live" },
      { label: "ACCURACY METHOD", value: "Correct chars ÷ typed chars", badge: "Live" },
      { label: "PRIVACY", value: "100% in-browser test", badge: "Private" },
    ],
    faqs: [
      { q: "SSC typing ke liye kitni speed chahiye?", a: "Requirement post aur exam notice par depend karti hai, isliye official notice zaroor dekhein. Practice ke liye yahan 5 minute test me apni WPM aur accuracy dono track karein — accuracy 95% se upar rakhna achha target hai." },
      { q: "How is WPM calculated in this test?", a: "By the standard definition, 1 word = 5 characters. Gross WPM uses all typed characters and net WPM only correct ones, each divided by elapsed minutes — 150 characters in a minute is 30 gross WPM." },
      { q: "Why did my accuracy fall after one mistake?", a: "Accuracy compares characters position by position. A missed or extra character shifts the rest, so correct mistakes as soon as you notice them." },
      { q: "When does the timer start?", a: "Automatically with your first keystroke, so reading time before you begin is not counted." },
      { q: "How many passages are there?", a: "Two English passages. Reset / Next Passage alternates between them." },
      { q: "Is my score saved or shared?", a: "No. The test runs entirely in your browser and scores are not stored." },
    ],
    relatedSlugs: ["hindi-typing-tool", "case-converter", "word-character-counter", "stopwatch-countdown-timer"],
  },

  "text-compare-diff": {
    badgeLabel: "Typing Tools",
    h1: "Text Compare (Diff) — Find Changed Lines Between Two Texts",
    subtitle:
      "Paste the old and new versions of any text side by side and changed lines are highlighted instantly. Useful for checking edited notices, rate lists, letters and copied content line by line.",
    trustPills: ["Free, No Sign-Up", "Changed Lines Highlighted", "Text Stays in Browser"],
    workspaceTabs: ["Side-by-Side Texts", "Line-by-Line Compare", "Added / Removed Counts"],
    aboutTitle: "About the Text Compare Tool",
    aboutSubtitle: "Purana aur naya text me kya badla — line by line turant pata karo.",
    aboutIntroHeading: "Spot What Changed Between Two Versions",
    aboutIntroBody:
      "When a rate list, notice or letter is revised, the important question is exactly which lines changed. Paste the original text in the left box and the revised text in the right box; below them, an LCS-based line diff aligns matching lines and shows removed/changed lines in red and added lines in green, with a summary count of lines added and removed. For example, if 'Line 2: Passport Photo' becomes 'Line 2: Passport Photo HD' and a new 'Line 4: QR Generator' is added, those changes are flagged while unchanged lines stay white — and inserting a line does not mark everything below it as changed. The comparison updates as you type or paste.",
    advantagesHeading: "Why Line-by-Line Compare Helps",
    advantages: [
      "Removed/changed lines in red, added lines in green, unchanged lines white",
      "Side-by-side columns keep old and new wording aligned",
      "Summary counts of added and removed/changed lines at the top",
      "Updates instantly while you edit either version",
      "Works for notices, price lists, letters and any plain text",
    ],
    tableHeading: "How the Comparison Behaves",
    tableHeaders: ["Situation", "What You See", "Example"],
    tableRows: [
      { col1: "Line unchanged", col2: "White row, same text both sides", col3: "'Line 1: Cyber Cafe Tools' on both sides" },
      { col1: "Line edited", col2: "Old line red, new line green", col3: "'Passport Photo' → 'Passport Photo HD'" },
      { col1: "Line added", col2: "Green row with + marker", col3: "+'Line 4: QR Generator'" },
    ],
    tipText:
      "This is an LCS line diff, so inserting or deleting a line in the middle does not shift-flag everything below it. Each text is limited to 400 lines; split larger texts into parts.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Checking Revised Notices and Rate Lists",
            paragraphs: [
              "Before printing an updated shop rate list or notice, compare it with the previous version to confirm only the intended prices or lines changed and nothing was accidentally deleted.",
            ],
          },
          {
            subHeading: "Verifying Copied or Edited Letters",
            paragraphs: [
              "When a customer brings a corrected application letter, compare the two drafts to see exactly what they changed, instead of reading both fully word by word.",
            ],
          },
        ],
      },
      {
        heading: "How It Works and Common Problems",
        subBlocks: [
          {
            subHeading: "LCS Line Comparison",
            paragraphs: [
              "Both texts are split into lines and aligned with a longest-common-subsequence (LCS) diff: matching lines stay white in sequence, removed or changed lines show in red with a − marker, and added lines in green with a + marker, with added/removed counts summarised above. It does not highlight individual changed words inside a line, and each side is capped at 400 lines.",
            ],
          },
          {
            subHeading: "Common Problems & Solutions",
            paragraphs: [
              "If almost every row is flagged, the two texts genuinely differ on most lines, or line breaks were changed throughout — compare in smaller sections to localise it. If you see a 'too many lines' message, each text must be 400 lines or fewer. Extra trailing spaces also make lines 'different'; clean both texts with the Text Cleaner first if needed. For PDF documents, use the PDF Compare tool instead.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Accuracy",
        subBlocks: [
          {
            subHeading: "Nothing Leaves Your Browser",
            paragraphs: [
              "Both texts are compared only on your device. Letters and lists are never uploaded or stored.",
            ],
          },
          {
            subHeading: "Accuracy Note",
            paragraphs: [
              "Comparison is exact, character for character, per line. It tells you which lines differ, not whether the new wording is correct — that judgement remains yours.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Text Compare", "Diff Checker", "Compare Two Texts", "Changed Lines", "Text Difference"],
    howToTitle: "How to Use Text Compare",
    howToSubtitle: "Old text left, new text right, differences in red below.",
    steps: [
      { step: "Step 1", title: "Paste the original text", desc: "Put the old version in the left box." },
      { step: "Step 2", title: "Paste the revised text", desc: "Put the new version in the right box." },
      { step: "Step 3", title: "Scan the red rows", desc: "Red rows were removed/changed, green rows added; check the counts at the top." },
      { step: "Step 4", title: "Edit and re-check", desc: "Fix either text; the comparison updates instantly." },
    ],
    howToProTip:
      "Pro tip: run both texts through Remove Extra Spaces in the Text Cleaner first, so invisible spacing does not create false differences.",
    specs: [
      { label: "COMPARE TYPE", value: "LCS line diff, up to 400 lines each", badge: "Smart Align" },
      { label: "HIGHLIGHT", value: "Removed red, added green, with counts", badge: "Visual" },
      { label: "WORD-LEVEL DIFF", value: "No — whole line flagged", badge: "Honest Limit" },
      { label: "UPDATE", value: "Instant while typing", badge: "Live" },
      { label: "PRIVACY", value: "100% in-browser comparison", badge: "Private" },
    ],
    faqs: [
      { q: "Do text me kya change hua, kaise pata chalega?", a: "Purana text left box me aur naya text right box me paste karein. Neeche laal lines hatayi/badli hui aur hari (green) lines nayi jodi hui dikhengi, upar counts bhi milenge." },
      { q: "Does it highlight the exact changed word?", a: "No. It flags the whole line that differs; you read both versions in the row to see the word change." },
      { q: "Why is almost every line flagged?", a: "The LCS diff aligns matching lines, so a single inserted line will not flag the rest. If most rows are flagged, most lines really differ — check line breaks or compare smaller sections. Each text is limited to 400 lines." },
      { q: "Can I compare PDF files here?", a: "This tool is for plain text. For PDFs, use the PDF Compare tool on this site." },
      { q: "Are spaces and capital letters treated as differences?", a: "Yes, comparison is exact. 'Ram' and 'ram' or a trailing space will flag the line as changed." },
      { q: "Is my text private?", a: "Yes. Comparison happens in your browser and nothing is uploaded." },
    ],
    relatedSlugs: ["pdf-compare-tool", "text-cleaner-sorter", "case-converter", "online-text-editor"],
  },

  "qr-code-generator": {
    badgeLabel: "QR & Barcode",
    h1: "QR Code Generator — URL, WiFi, UPI, WhatsApp, vCard & More, Free PNG",
    subtitle:
      "Create QR codes for website links, WiFi login, UPI payment, WhatsApp chat, contact card, email, phone, location or plain text. Choose colours and download a ready-to-print PNG — generated fully in your browser.",
    trustPills: ["Free, No Sign-Up", "9 QR Types", "Data Never Uploaded"],
    workspaceTabs: ["URL / Text / Email / Phone", "WiFi & WhatsApp", "UPI Payment", "vCard & Location"],
    aboutTitle: "About the QR Code Generator",
    aboutSubtitle: "Dukaan ke liye UPI QR, WiFi QR ya WhatsApp QR — scan-ready PNG turant banao.",
    aboutIntroHeading: "One Generator for Every QR Your Shop Needs",
    aboutIntroBody:
      "Customers now expect to scan instead of type. This generator makes nine kinds of QR codes: URL, plain text, WiFi (network name, password and WPA/WEP/no-password security), vCard contact (name, phone, email), email, phone, WhatsApp (opens a chat with the number), UPI payment (UPI ID, payee name and optional fixed amount) and location (latitude and longitude). The QR updates live as you type, you can set foreground and background colours, and one click downloads a 360-pixel PNG ready to print and paste at the counter. Because generation happens in your browser, your WiFi password and UPI ID are never sent to any server.",
    advantagesHeading: "What You Can Create",
    advantages: [
      "UPI payment QR with optional fixed amount for shop counters",
      "WiFi QR so customers join your network without asking the password",
      "WhatsApp QR that opens a chat with your number directly",
      "vCard QR that saves your name, phone and email into a phone's contacts",
      "Custom foreground/background colours with instant PNG download",
    ],
    tableHeading: "QR Types and What Scanning Does",
    tableHeaders: ["QR Type", "You Enter", "On Scan"],
    tableRows: [
      { col1: "UPI", col2: "UPI ID, payee name, optional amount", col3: "Payment app opens with details filled" },
      { col1: "WiFi", col2: "Network name (SSID), password, security type", col3: "Phone offers to join the network" },
      { col1: "WhatsApp", col2: "Mobile number with country code", col3: "WhatsApp chat opens with that number" },
      { col1: "vCard", col2: "Name, phone, email", col3: "Contact can be saved in one tap" },
      { col1: "Location", col2: "Latitude and longitude", col3: "Map opens at those coordinates" },
    ],
    tipText:
      "Keep strong contrast between QR colour and background — dark code on white scans best. Always test-scan the printed QR with your own phone before pasting it for customers.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Shop Counter: UPI and WiFi",
            paragraphs: [
              "Print your UPI QR at the billing counter so customers pay without typing your ID, and a WiFi QR near the seating area so they connect without repeatedly asking for the password. A fixed-amount UPI QR also works for standard charges like a form-filling fee.",
            ],
          },
          {
            subHeading: "Cards, Posters and Notices",
            paragraphs: [
              "Add a WhatsApp QR to your visiting card or shop poster so enquiries come straight to chat, a vCard QR so customers save your number correctly, or a location QR on an invitation so guests open the venue in maps.",
            ],
          },
        ],
      },
      {
        heading: "Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "How Each QR Is Built",
            paragraphs: [
              "The tool assembles standard payloads: WiFi uses the WIFI:T: format with your security choice, UPI builds a upi://pay link with payee ID, name, optional amount and INR currency, WhatsApp builds a wa.me link from the digits of your number, and vCard uses the standard BEGIN:VCARD format. The image is rendered at 360 × 360 pixels with a small margin.",
            ],
          },
          {
            subHeading: "Common Problems & Solutions",
            paragraphs: [
              "If a UPI QR fails, recheck the UPI ID spelling — one wrong character sends payment attempts to the wrong address, so test with a ₹1 payment first. For WhatsApp, include the country code (91 for India). Very long text makes a dense QR that small cameras struggle with; shorten the text or print it bigger. Light colours on white often fail to scan — darken the foreground.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Accuracy",
        subBlocks: [
          {
            subHeading: "Nothing Leaves Your Browser",
            paragraphs: [
              "QR codes are generated only on your device. Your WiFi password, UPI ID, phone number and contact details are never uploaded or stored.",
            ],
          },
          {
            subHeading: "Accuracy and Safety Note",
            paragraphs: [
              "The QR contains exactly what you typed. Verify UPI ID and phone number carefully and test-scan before public use — anyone who scans a WiFi QR can see the password inside it, so share it only where that is acceptable.",
            ],
          },
        ],
      },
    ],
    focusTags: ["QR Code Generator", "UPI QR Code", "WiFi QR Code", "WhatsApp QR", "Free QR PNG"],
    howToTitle: "How to Use the QR Code Generator",
    howToSubtitle: "Pick a type, fill the details, download the PNG.",
    steps: [
      { step: "Step 1", title: "Choose QR type", desc: "URL, WiFi, text, vCard, email, phone, WhatsApp, UPI or location." },
      { step: "Step 2", title: "Fill the details", desc: "For UPI: ID, payee name and optional amount. For WiFi: name, password, security." },
      { step: "Step 3", title: "Pick colours if you like", desc: "Keep dark-on-light contrast so phones scan it easily." },
      { step: "Step 4", title: "Download PNG and test", desc: "Save the image, print it, and test-scan with your phone first." },
    ],
    howToProTip:
      "Pro tip: after printing a UPI QR, make a ₹1 test payment yourself to confirm the money reaches your account before customers use it.",
    specs: [
      { label: "QR TYPES", value: "URL, WiFi, text, vCard, email, phone, WhatsApp, UPI, location", badge: "9 Types" },
      { label: "OUTPUT", value: "360 × 360 px PNG download", badge: "Print Ready" },
      { label: "COLOURS", value: "Custom foreground and background", badge: "Adjustable" },
      { label: "WIFI SECURITY", value: "WPA/WPA2, WEP, no password", badge: "3 Options" },
      { label: "PRIVACY", value: "Generated 100% in browser", badge: "Private" },
    ],
    faqs: [
      { q: "Dukaan ke liye UPI QR code kaise banayein?", a: "UPI type chunein, apni UPI ID aur naam daalein, chahein to fixed amount bhi daalein, phir PNG download karke print kar lein. Lagane se pehle ₹1 ka test payment karke zaroor check karein." },
      { q: "Can customers join my WiFi by scanning?", a: "Yes. Create a WiFi QR with your network name, password and security type (usually WPA). Most phones offer to join the network on scan." },
      { q: "Is the QR code free and without watermark?", a: "Yes, completely free, no sign-up and no watermark on the downloaded PNG." },
      { q: "What number format does WhatsApp QR need?", a: "Include the country code, for example 91 followed by the 10-digit Indian mobile number. Non-digit characters are removed automatically." },
      { q: "Why is my QR not scanning?", a: "Usually low contrast colours, too-small print size, or very long text making the code dense. Use dark on white, print bigger, and shorten the content." },
      { q: "Is my WiFi password or UPI ID uploaded?", a: "No. The QR is generated entirely in your browser; nothing is sent to a server." },
    ],
    relatedSlugs: ["upi-qr-code-generator", "qr-code-scanner", "barcode-generator", "visiting-card-maker"],
  },

  "qr-code-scanner": {
    badgeLabel: "QR & Barcode",
    h1: "QR Code Scanner Online — Scan With Camera or Upload Image",
    subtitle:
      "Decode any QR code using your device camera or by uploading a screenshot/photo of the code. The decoded text or link appears instantly with a copy button — no app installation needed.",
    trustPills: ["Free, No App Needed", "Camera or Image Upload", "Decoding Stays in Browser"],
    workspaceTabs: ["Scan With Camera", "Upload QR Image", "Copy Decoded Result"],
    aboutTitle: "About the Online QR Code Scanner",
    aboutSubtitle: "QR scan karna hai, app nahi hai — browser se hi camera ya photo se scan karo.",
    aboutIntroHeading: "Scan QR Codes Without Installing an App",
    aboutIntroBody:
      "Not every phone or cafe computer has a QR scanner app, and screenshots of QR codes cannot be scanned by pointing the same phone's camera at itself. This tool solves both. Click Scan with Camera, allow camera permission, and hold the code in front of the rear camera — decoding happens automatically and the camera stops once the code is read. Or upload an image file containing a QR code, such as a screenshot or a photo of a poster, and the decoded content appears as text you can copy. On supported browsers, uploaded barcode images can also be decoded.",
    advantagesHeading: "Two Ways to Scan",
    advantages: [
      "Live camera scanning using the rear camera where available",
      "Image upload for screenshots and photos of QR codes",
      "Automatic detection — no button to press while scanning",
      "Decoded result shown as text with one-click copy",
      "Barcode images also decoded on browsers that support it",
    ],
    tableHeading: "Camera vs Image Upload",
    tableHeaders: ["Method", "Best For", "Requirement"],
    tableRows: [
      { col1: "Camera Scan", col2: "Printed QR on poster, card or another phone", col3: "Camera permission in the browser" },
      { col1: "Upload Image", col2: "Screenshot or photo saved on the device", col3: "Image file containing the QR code" },
      { col1: "Barcode Image", col2: "Product barcode photo", col3: "Browser with BarcodeDetector support" },
    ],
    tipText:
      "Before opening a decoded link or paying a decoded UPI ID, read it carefully — a pasted-over QR sticker on a poster can point to a fraudster's account.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Checking QR Codes at the Counter",
            paragraphs: [
              "Verify what a customer's or your own printed QR actually contains before relying on it — decode it here and confirm the UPI ID, link or WiFi name is correct. It is the fastest way to test a freshly printed QR.",
            ],
          },
          {
            subHeading: "Reading Screenshots and Shared Images",
            paragraphs: [
              "When someone sends a QR screenshot on WhatsApp, save the image and upload it here to get the link or text without needing a second phone.",
            ],
          },
        ],
      },
      {
        heading: "How It Works and Common Problems",
        subBlocks: [
          {
            subHeading: "Decoding in Your Browser",
            paragraphs: [
              "Camera frames or the uploaded image are analysed locally by a QR decoding library; when a code is found, its content is shown and camera scanning stops automatically. For uploaded images, if no QR is found, the browser's built-in barcode detector is tried where available.",
            ],
          },
          {
            subHeading: "Common Problems & Solutions",
            paragraphs: [
              "If the camera does not start, permission was denied or no camera is available — allow camera access in the browser prompt, or use image upload instead. Blurry, tilted, very small or low-contrast codes may not decode; use a sharper image, fill more of the frame, and improve lighting. Camera scanning reads QR codes; for barcodes, upload an image on a supporting browser.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Safety",
        subBlocks: [
          {
            subHeading: "Nothing Leaves Your Browser",
            paragraphs: [
              "Camera video and uploaded images are processed only on your device. Nothing is uploaded, recorded or stored, and the camera stops as soon as a code is decoded or you press Stop Camera.",
            ],
          },
          {
            subHeading: "Safety Note",
            paragraphs: [
              "Decoded content is shown as plain text and is not opened automatically. Check links and UPI IDs yourself before tapping or paying — this tool shows you what the code contains, it does not certify that the destination is genuine.",
            ],
          },
        ],
      },
    ],
    focusTags: ["QR Scanner Online", "Scan QR Code", "QR Decoder", "Camera QR Scan", "Upload QR Image"],
    howToTitle: "How to Use the QR Code Scanner",
    howToSubtitle: "Camera for printed codes, upload for screenshots.",
    steps: [
      { step: "Step 1", title: "Choose camera or upload", desc: "Scan with Camera for a physical code, or upload an image file." },
      { step: "Step 2", title: "Allow camera permission", desc: "If asked, allow access so the rear camera can see the code." },
      { step: "Step 3", title: "Hold the code steady", desc: "Keep the QR inside the frame with good light until it decodes." },
      { step: "Step 4", title: "Copy the result", desc: "Read the decoded text carefully, then copy it if needed." },
    ],
    howToProTip:
      "Pro tip: to verify your own shop's UPI QR, scan it here and check the UPI ID in the decoded text character by character.",
    specs: [
      { label: "METHODS", value: "Live camera + image upload", badge: "2 Ways" },
      { label: "CAMERA", value: "Rear camera preferred, permission needed", badge: "Browser Camera" },
      { label: "BARCODE IMAGES", value: "Decoded where browser supports it", badge: "Best Effort" },
      { label: "RESULT", value: "Decoded text with copy button", badge: "Not Auto-Opened" },
      { label: "PRIVACY", value: "Decoded 100% in browser", badge: "Private" },
    ],
    faqs: [
      { q: "Bina app ke QR code scan kaise karun?", a: "Is page par Scan with Camera dabayein, camera permission dein aur QR ko camera ke saamne rakhein. Screenshot hai to image upload karke bhi scan ho jayega." },
      { q: "Why is the camera not starting?", a: "Camera permission may have been denied, or the device has no available camera. Allow permission in the browser, or use the Upload option instead." },
      { q: "Can I scan a QR code from a screenshot?", a: "Yes — upload the screenshot image and the decoded link or text will appear with a copy button." },
      { q: "Does it scan barcodes too?", a: "Uploaded barcode images are decoded on browsers with built-in barcode detection support. Camera mode is for QR codes." },
      { q: "Is the decoded link opened automatically?", a: "No. The content is shown as text so you can verify it before opening or paying anything." },
      { q: "Is my camera video uploaded anywhere?", a: "No. Decoding happens in your browser, and the camera stops once a code is read or you press Stop Camera." },
    ],
    relatedSlugs: ["qr-code-generator", "barcode-generator", "upi-qr-code-generator", "smart-id-card-scanner"],
  },

  "barcode-generator": {
    badgeLabel: "QR & Barcode",
    h1: "Barcode Generator — Code 128, EAN-13 & Code 39, Free SVG Download",
    subtitle:
      "Create printable barcodes for products, inventory and labels in Code 128, EAN-13 (retail) or Code 39 format. Type the value, preview instantly and download a sharp SVG that scales to any label size.",
    trustPills: ["Free, No Sign-Up", "3 Barcode Formats", "Generated in Browser"],
    workspaceTabs: ["Code 128 (Alphanumeric)", "EAN-13 (Retail 12–13 Digits)", "Code 39", "Download SVG"],
    aboutTitle: "About the Barcode Generator",
    aboutSubtitle: "Product aur stock ke liye barcode label — print-ready SVG me download karo.",
    aboutIntroHeading: "Barcodes for Products, Stock and Labels",
    aboutIntroBody:
      "Small shops, godowns and print counters need barcodes for product labels, stock registers and asset tags. This generator supports three widely used formats. Code 128 accepts letters and numbers, like CYBERCAFE2026, and suits internal inventory. EAN-13 is the retail standard printed on packaged goods and needs 12 or 13 digits. Code 39 is an older alphanumeric format still used in some logistics and ID labels. The barcode preview updates as you type, the value is printed below the bars for human reading, and the download is an SVG file — a vector format that stays sharp at any label size.",
    advantagesHeading: "Why Shopkeepers Use It",
    advantages: [
      "Three standard formats: Code 128, EAN-13 and Code 39",
      "Live preview with the value printed under the bars",
      "SVG download scales cleanly from small stickers to A4 labels",
      "Clear error message when input does not fit the format",
      "No sign-up, and product codes never leave your browser",
    ],
    tableHeading: "Choosing the Right Format",
    tableHeaders: ["Format", "Input Allowed", "Typical Use"],
    tableRows: [
      { col1: "Code 128", col2: "Letters, numbers and symbols", col3: "Inventory, internal labels, courier-style tags" },
      { col1: "EAN-13", col2: "12 or 13 digits only", col3: "Retail product packaging" },
      { col1: "Code 39", col2: "Uppercase letters, digits, few symbols", col3: "Asset tags, older logistics systems" },
    ],
    tipText:
      "Print a test label and scan it with a barcode reader or phone app before printing a full batch — size and contrast decide scan success.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Product and Stock Labels",
            paragraphs: [
              "Assign each product or stock item a code, generate its barcode, and paste labels on shelves or packets. Code 128 lets you embed readable IDs like ITEM-1024 directly in the barcode.",
            ],
          },
          {
            subHeading: "Retail Packaging with EAN-13",
            paragraphs: [
              "If you pack and sell your own products, an EAN-13 barcode makes them scannable at billing counters. Enter your 12-digit number and the check digit handling follows the EAN-13 standard, or enter the full 13 digits if you already have them.",
            ],
          },
        ],
      },
      {
        heading: "Formats, Settings and Common Problems",
        subBlocks: [
          {
            subHeading: "Format Rules",
            paragraphs: [
              "EAN-13 accepts exactly 12 or 13 digits — letters or a wrong digit count produce an error message instead of a broken barcode. Code 39 supports uppercase letters, digits and a few symbols like hyphen and dot; lowercase text may fail. Code 128 is the most flexible for mixed text. Bars are drawn at a fixed height with the value displayed below.",
            ],
          },
          {
            subHeading: "Common Problems & Solutions",
            paragraphs: [
              "If you see an invalid-input error, match the input to the format: digits only for EAN-13, uppercase for Code 39. If a printed barcode does not scan, print it larger, keep black bars on white, and leave blank margin around it. Note that generating an EAN-13 image does not register the number — retail numbers are allotted through GS1; using a random number can clash with another product.",
            ],
          },
        ],
      },
      {
        heading: "Privacy and Accuracy",
        subBlocks: [
          {
            subHeading: "Nothing Leaves Your Browser",
            paragraphs: [
              "Barcodes are drawn only on your device. Product codes and inventory IDs are never uploaded or stored.",
            ],
          },
          {
            subHeading: "Accuracy Note",
            paragraphs: [
              "The barcode encodes exactly the value you type in the chosen format. Verify by test-scanning before bulk printing, and use officially allotted numbers for retail sale.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Barcode Generator", "EAN-13 Barcode", "Code 128", "Product Barcode", "Barcode Label"],
    howToTitle: "How to Use the Barcode Generator",
    howToSubtitle: "Format, value, download — label ready in seconds.",
    steps: [
      { step: "Step 1", title: "Choose the format", desc: "Code 128 for mixed text, EAN-13 for retail digits, Code 39 for legacy tags." },
      { step: "Step 2", title: "Type the value", desc: "For EAN-13 enter 12 or 13 digits; for Code 128 any product code." },
      { step: "Step 3", title: "Check the preview", desc: "Bars and the printed value below update instantly; fix any error message." },
      { step: "Step 4", title: "Download SVG", desc: "Save the vector file and place it on your label design at any size." },
    ],
    howToProTip:
      "Pro tip: keep a simple register of which code you assigned to which product — the barcode is only useful if your billing or stock list knows the same code.",
    specs: [
      { label: "FORMATS", value: "Code 128, EAN-13, Code 39", badge: "3 Formats" },
      { label: "EAN-13 INPUT", value: "12 or 13 digits only", badge: "Retail" },
      { label: "OUTPUT", value: "SVG vector download", badge: "Scales Cleanly" },
      { label: "VALUE TEXT", value: "Printed below the bars", badge: "Human Readable" },
      { label: "PRIVACY", value: "Generated 100% in browser", badge: "Private" },
    ],
    faqs: [
      { q: "EAN-13 barcode ke liye kitne digit chahiye?", a: "12 ya 13 digit. Letters ya galat digit count daalne par error dikhega. Retail me bechne ke liye number GS1 se allot karwana chahiye, random number kisi aur product se takra sakta hai." },
      { q: "Which format should I use for internal stock labels?", a: "Code 128 — it accepts letters and numbers, so codes like ITEM-1024 or CYBERCAFE2026 work directly." },
      { q: "Why did I get an invalid input error?", a: "The value does not fit the format: EAN-13 needs 12–13 digits only, and Code 39 needs uppercase letters and digits. Adjust the input or switch format." },
      { q: "What file do I get on download?", a: "An SVG vector file. It scales to any label size without blurring, and opens in browsers and design software." },
      { q: "Will any scanner read these barcodes?", a: "Code 128, EAN-13 and Code 39 are standard formats read by common barcode scanners and phone apps, provided the print is large and high-contrast enough." },
      { q: "Are my product codes private?", a: "Yes. Barcodes are generated in your browser and nothing is uploaded." },
    ],
    relatedSlugs: ["qr-code-generator", "qr-code-scanner", "invoice-generator", "shop-rate-list-banner"],
  },
};
