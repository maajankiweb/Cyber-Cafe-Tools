import type { ToolPageCustomContent } from "../toolPageContent";

export const UTILITY_CONTENT: Record<string, ToolPageCustomContent> = {
  "password-generator-checker": {
    badgeLabel: "Web & Dev Tools",
    h1: "Strong Password Generator & Strength Checker Online",
    subtitle:
      "Create a random password of 6 to 32 characters with uppercase, numbers and symbols, and check how strong any password looks — free, in your browser.",
    trustPills: ["Runs 100% in Your Browser", "Crypto-Grade Randomness", "Nothing Is Uploaded or Saved"],
    workspaceTabs: ["Length Slider (6–32)", "Uppercase / Numbers / Symbols", "Live Strength Meter", "One-Click Copy"],
    aboutTitle: "About Password Generator & Checker",
    aboutSubtitle: "For new email, portal and banking logins created at the counter.",
    aboutIntroHeading: "A fresh password for every customer account",
    aboutIntroBody:
      "Customers at a cyber cafe often ask the operator to create a Gmail, job-portal or exam-form account, and the password they suggest is usually their mobile number or date of birth. This tool generates a random password using your browser's secure random generator (crypto.getRandomValues), so every account gets a different, hard-to-guess password. You can also type any password into the box to see a simple Weak / Medium / Strong rating before using it. Hand the password to the customer on a slip or let them note it in their phone — do not keep a copy at the shop.",
    advantagesHeading: "What the controls actually do",
    advantages: [
      "Length slider from 6 to 32 characters — 14 is pre-set, which suits most portals",
      "Lowercase letters are always included; tick or untick Uppercase, Numbers and Symbols (!@#$%^&*()-_=+)",
      "A fresh password is generated automatically when the page opens (no pre-filled sample), and Generate makes another; each selected character type is guaranteed to appear at least once. The Generate button makes a brand-new random password every click; the box stays editable if a portal rejects a symbol",
      "Strength meter updates live as you type, based on length and character variety",
      "Copy button puts the password on the clipboard for pasting into the signup form",
      "No account, no server call — generation happens entirely on this device",
    ],
    tableHeading: "Length and strength at a glance",
    tableHeaders: ["Setting", "What you get", "Good for"],
    tableRows: [
      { col1: "6–8 characters", col2: "Short, easy to type", col3: "Only where a portal forces a short PIN-like password" },
      { col1: "12–16 characters, all ticks on", col2: "Mixed case + digits + symbols", col3: "Email, job portals, exam forms — the daily default" },
      { col1: "20–32 characters", col2: "Very long random string", col3: "Banking, DigiLocker, shop admin accounts" },
      { col1: "Symbols unticked", col2: "Letters and numbers only", col3: "Portals that reject special characters" },
    ],
    tipText:
      "The password shown on opening is freshly generated on this device, not a shared sample — but still click Generate for each new customer so every account gets its own unique password.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Counter situations where this helps",
            paragraphs: [
              "A student filling an SSC or railway form needs a new email ID and cannot think of a password the form accepts. Generate a 14-character password with all options on, paste it into both password fields, and write it on the customer's receipt. The same flow works for CSC operator logins, shop Wi-Fi admin panels, and a customer's first net-banking registration.",
            ],
          },
        ],
        bullets: [
          "New Gmail / job portal / exam form accounts for walk-in customers",
          "Resetting a forgotten password where the portal asks for a 'strong' new one",
          "Checking a password a customer brought from home before reusing it",
          "Shop accounts: printer admin page, router, billing software login",
        ],
      },
      {
        heading: "Settings + Common Problems & Solutions",
        subBlocks: [
          {
            subHeading: "How the strength meter scores, and its limits",
            paragraphs: [
              "The meter gives one point each for: 8+ characters, 12+ characters, an uppercase letter, a digit, and a symbol. Two points or fewer shows Weak, three shows Medium, four or five shows Strong. Treat this as guidance only — the meter cannot know if the password is a common word, the customer's name, or already used on another site. A long random password from Generate is safer than a clever-looking one typed by hand.",
            ],
          },
        ],
        bullets: [
          "Portal says 'special character not allowed': untick Symbols and Generate again",
          "Portal demands a symbol but rejects @ or #: edit the box manually and swap the symbol for one it accepts",
          "Customer cannot type the password later: prefer 12–14 characters and let them photograph the slip",
          "Strength shows Medium even at 14 characters: check that uppercase, numbers and symbols are all present",
        ],
      },
      {
        heading: "Privacy & Data",
        subBlocks: [
          {
            subHeading: "Generated here, stored nowhere",
            paragraphs: [
              "Passwords are created with the browser's built-in secure random function and are never sent to a server, saved in local storage, or written to any history by this tool. The only copy is what you paste or write down. On a shared shop PC, clear the clipboard after pasting (copy any harmless word) so the next customer cannot paste the previous customer's password, and close the tab when done.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Password Generator", "Strong Password", "Password Strength Checker", "Random Password", "Cyber Cafe", "Online Safety"],
    howToTitle: "How to Generate a Strong Password",
    howToSubtitle: "Four steps at the counter, under half a minute.",
    steps: [
      { step: "Step 1", title: "Set the length", desc: "Drag the slider — 14 characters works for most portals; go longer for banking." },
      { step: "Step 2", title: "Choose character types", desc: "Keep Uppercase, Numbers and Symbols ticked unless the portal rejects symbols." },
      { step: "Step 3", title: "Click Generate", desc: "A new random password appears and the strength meter should read Strong." },
      { step: "Step 4", title: "Copy and hand over", desc: "Copy it into the signup form, write it on the customer's slip, then clear the clipboard." },
    ],
    howToProTip:
      "Pro tip: ek hi password har jagah mat use karo. Generate a separate password for email and for banking — if one site leaks, the other account stays safe. Suggest the customer enable 2-step verification on their email the same day.",
    specs: [
      { label: "LENGTH RANGE", value: "6–32 characters (slider)", badge: "Adjustable" },
      { label: "CHARACTER SETS", value: "Lowercase always; uppercase, digits, symbols optional", badge: "4 Sets" },
      { label: "RANDOM SOURCE", value: "crypto.getRandomValues (browser CSPRNG)", badge: "Secure" },
      { label: "STRENGTH CHECK", value: "Weak / Medium / Strong, 5-point score", badge: "Guidance Only" },
      { label: "STORAGE", value: "None — not saved or uploaded", badge: "Private" },
    ],
    faqs: [
      { q: "Is the generated password really random?", a: "Yes. It uses crypto.getRandomValues, the same secure random source browsers use for cryptography, not ordinary Math.random. Every click produces an unrelated password." },
      { q: "Password Strong dikha raha hai, matlab hack nahi hoga?", a: "Strong ka matlab sirf itna hai ki length aur variety achhi hai. Meter ye nahi jaanta ki password koi common word hai ya dusri site par already use ho chuka hai. Generate kiya hua lamba password hi sabse safe option hai, saath me 2-step verification on karna best hai." },
      { q: "Can I check a password I already use?", a: "Yes — type or paste it into the box and read the meter. Nothing you type leaves this browser. But if the password is weak, change it on the actual website; this tool only rates it." },
      { q: "A portal rejected the password. What should I change?", a: "Most rejections are about symbols or maximum length. Untick Symbols, or shorten the slider to the portal's limit, and Generate again. Some portals also insist the password must not contain your name or mobile number." },
      { q: "Should the shop keep a register of customer passwords?", a: "No. Keeping customer passwords in a notebook or file is a serious risk for both the customer and the shop. Give the only copy to the customer and let them store it in their phone or diary." },
      { q: "Why does the page open with a password already filled?", a: "It is generated fresh in your browser when the page loads — there is no pre-filled sample password. Click Generate again for each new account so passwords are never reused." },
    ],
    relatedSlugs: ["random-uuid-generator", "file-inspector-hash", "base64-url-html-encoder", "online-notepad"],
  },

  "random-uuid-generator": {
    badgeLabel: "Web & Dev Tools",
    h1: "Random UUID v4 & Random Number Generator Online",
    subtitle:
      "Generate five UUID v4 values at once for databases and testing, or pick a fair random number between any minimum and maximum.",
    trustPills: ["Runs 100% in Your Browser", "Standard UUID v4 Format", "Free, No Sign-Up"],
    workspaceTabs: ["Generate 5 UUIDs at Once", "Random Number Picker", "Custom Min–Max Range", "Copy-Ready Text Box"],
    aboutTitle: "About Random UUID & Number Generator",
    aboutSubtitle: "Unique IDs for software work, fair numbers for draws and classroom picks.",
    aboutIntroHeading: "Two small tools that developers and teachers both need",
    aboutIntroBody:
      "A UUID is a 36-character unique ID (like 550e8400-e29b-41d4-a716-446655440000) used as a database key, order reference or test record ID so that two systems never clash. This page creates standard version-4 UUIDs with the browser's crypto.randomUUID function, five at a time. The second box picks a random whole number inside any range you set — handy for a lucky draw at the shop, picking a roll number in class, or generating sample data while testing a form.",
    advantagesHeading: "What the controls actually do",
    advantages: [
      "Generate 5 UUIDs button replaces the list with five fresh version-4 UUIDs",
      "UUIDs appear one per line in a text box, ready to select and copy into code or Excel",
      "Random number picker takes your own minimum and maximum (both included in the range)",
      "Result shows in large type, easy to read out during a draw or class activity",
      "Everything runs locally — no server generates or records your values",
    ],
    tableHeading: "Which generator for which job",
    tableHeaders: ["Need", "Use", "Notes"],
    tableRows: [
      { col1: "Database / API record ID", col2: "UUID v4", col3: "Collision chance is practically zero" },
      { col1: "Test users, dummy orders", col2: "UUID v4, five at a time", col3: "Paste straight into seed data" },
      { col1: "Lucky draw / token winner", col2: "Random number with min–max", col3: "Set range to total entries, e.g. 1–200" },
      { col1: "Classroom roll-number pick", col2: "Random number with min–max", col3: "Big display reads well on a projector" },
    ],
    tipText:
      "UUIDs are identifiers, not passwords. They are unique but not secret — never use a UUID as a login password or private key.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Where these values get used",
            paragraphs: [
              "A local developer building a billing app needs unique IDs for invoices before the database is ready; five UUIDs cover a day of testing. At the counter, a shop running a festival lucky draw can set the range to the number of coupons issued and pick the winner on screen in front of customers, which looks fairer than drawing a chit from a box. Students use the number picker for probability practice and random sampling in projects.",
            ],
          },
        ],
        bullets: [
          "Primary keys and reference IDs in apps, APIs and spreadsheets",
          "Dummy data for testing forms, imports and reports",
          "Lucky draws, giveaways and queue-token winners",
          "Random roll-number or question selection in class",
        ],
      },
      {
        heading: "Settings + Common Problems & Solutions",
        subBlocks: [
          {
            subHeading: "Range rules and randomness quality",
            paragraphs: [
              "The number picker includes both ends of the range: with minimum 1 and maximum 100, both 1 and 100 can appear. If you enter a maximum smaller than the minimum, results will look wrong, so check the two boxes before picking. UUIDs use the browser's cryptographic generator, while the number picker uses ordinary Math.random — fine for draws and classroom use, but not for anything where money or security depends on unpredictability.",
            ],
          },
        ],
        bullets: [
          "Need more than five UUIDs: click Generate again and copy each batch, or repeat as needed",
          "Same number came twice in a draw: the picker has no memory — note winners and re-pick if your rules need unique results",
          "UUID rejected by a system: check it expects the hyphenated 36-character form shown here",
          "Very old browser shows an error: crypto.randomUUID needs a modern Chrome, Edge or Firefox",
        ],
      },
      {
        heading: "Privacy & Data",
        subBlocks: [
          {
            subHeading: "Nothing leaves the device",
            paragraphs: [
              "Both generators run entirely in your browser. Generated UUIDs and numbers are not uploaded, logged or saved; refreshing the page clears them. Copy anything you need before closing the tab.",
            ],
          },
        ],
      },
    ],
    focusTags: ["UUID Generator", "UUID v4", "Random Number Generator", "Lucky Draw", "Developer Tools"],
    howToTitle: "How to Generate UUIDs and Random Numbers",
    howToSubtitle: "One click for IDs, one click for a fair pick.",
    steps: [
      { step: "Step 1", title: "For UUIDs, click Generate 5 UUIDs", desc: "Five fresh version-4 UUIDs appear, one per line." },
      { step: "Step 2", title: "Copy what you need", desc: "Select the lines and paste them into your code, sheet or document." },
      { step: "Step 3", title: "For a number, set min and max", desc: "Type the lowest and highest values allowed, for example 1 and 200." },
      { step: "Step 4", title: "Click Pick", desc: "A random number in the range appears in large type. Click again for another." },
    ],
    howToProTip:
      "Pro tip: lucky draw ke liye range pehle sabke saamne set karo aur screen dikha kar Pick dabao — customers ko process transparent lagta hai aur koi sawal nahi uthta.",
    specs: [
      { label: "UUID VERSION", value: "Version 4, hyphenated 36 characters", badge: "Standard" },
      { label: "UUID BATCH SIZE", value: "5 per click", badge: "Bulk Ready" },
      { label: "NUMBER RANGE", value: "Any min–max, both ends included", badge: "Flexible" },
      { label: "RANDOM SOURCE", value: "crypto.randomUUID / Math.random for numbers", badge: "In-Browser" },
      { label: "STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "What is a UUID used for?", a: "It is a practically-unique ID for records — database rows, orders, files, API requests — so different systems can create IDs independently without clashing." },
      { q: "Can two generated UUIDs ever be the same?", a: "In practice, no. A version-4 UUID has about 122 random bits; accidental duplication is so unlikely that systems worldwide rely on it." },
      { q: "Lucky draw ke liye number picker fair hai kya?", a: "Haan, har number ke aane ka chance barabar hota hai aur range ke dono ends (min aur max) bhi aa sakte hain. Bas dhyaan rahe ki picker ko pichle results yaad nahi rehte, isliye winner note karke rakho." },
      { q: "Can I generate 100 UUIDs at once?", a: "This tool makes five per click. Click Generate repeatedly and copy each batch, or use it for quick testing needs rather than bulk seeding." },
      { q: "Is the random number safe for passwords or OTPs?", a: "No. The number picker uses Math.random, which is not designed for security. Use the Password Generator tool for passwords." },
      { q: "Are my generated values stored anywhere?", a: "No. They exist only on this page until you refresh or close the tab." },
    ],
    relatedSlugs: ["password-generator-checker", "json-xml-formatter", "customer-token-queue-manager", "code-minifier"],
  },

  "base64-url-html-encoder": {
    badgeLabel: "Web & Dev Tools",
    h1: "Base64, URL & HTML Encoder / Decoder Online",
    subtitle:
      "Encode and decode Base64 and URL strings, and escape HTML special characters — with correct handling of Hindi and other Unicode text.",
    trustPills: ["Runs 100% in Your Browser", "Unicode / Hindi Safe", "Instant, No Upload"],
    workspaceTabs: ["Base64 Encode & Decode", "URL Encode & Decode", "HTML Encode & Decode", "Clear Error Messages"],
    aboutTitle: "About Base64, URL & HTML Encoder",
    aboutSubtitle: "For fixing broken links, API payloads and pasted code at the counter.",
    aboutIntroHeading: "Three encodings every web worker meets",
    aboutIntroBody:
      "Base64 turns text into a safe A–Z, a–z, 0–9 string used inside APIs, email headers and data URLs. URL encoding replaces spaces and special characters with % codes so links survive being shared on WhatsApp or pasted into a browser. HTML encoding escapes characters like < and & so code can be displayed as text instead of running as markup. This tool does all three in one box, and its Base64 mode handles Hindi and emoji correctly instead of producing the garbled output older tools give.",
    advantagesHeading: "What the buttons actually do",
    advantages: [
      "Base64 Encode / Decode with full UTF-8 support, so Hindi text survives the round trip",
      "URL Encode / Decode using the standard percent-encoding browsers use",
      "HTML Encode escapes &, <, >, \" and ' for safely showing code; HTML Decode turns entities back into characters",
      "Invalid Base64 or URL input shows a clear error instead of silent garbage",
      "Result appears in a separate read-only box, ready to copy",
      "Works offline once loaded — encoding is pure local computation",
    ],
    tableHeading: "Which encoding when",
    tableHeaders: ["Situation", "Use", "Example"],
    tableRows: [
      { col1: "API token or data looks like gibberish text", col2: "Base64 Decode", col3: "Reading what a payload actually contains" },
      { col1: "Link breaks because of spaces or &", col2: "URL Encode", col3: "Sharing a search link on WhatsApp" },
      { col1: "Received link full of %20 and %26", col2: "URL Decode", col3: "Seeing the readable address again" },
      { col1: "Showing HTML code inside a blog post", col2: "HTML Encode", col3: "<b> becomes &lt;b&gt; and displays as text" },
      { col1: "Received text full of &lt; &amp; entities", col2: "HTML Decode", col3: "&lt;b&gt; becomes <b> again" },
    ],
    tipText:
      "Base64 is encoding, not encryption. Anyone can decode it in seconds, so never treat a Base64 string as a way to hide a password or Aadhaar number.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Daily fixes this tool handles",
            paragraphs: [
              "A customer brings a payment or form link that broke when forwarded, full of % codes — URL Decode shows the real address so you can open the right page. A student building a website needs to display code samples without the browser executing them — HTML Encode prepares the text. Developers testing an API paste a Base64 payload to check what data is actually being sent before blaming the server.",
            ],
          },
        ],
        bullets: [
          "Repairing and reading percent-encoded links from SMS and WhatsApp",
          "Checking Base64 payloads in API and webhook testing",
          "Escaping code snippets for blogs, notes and documentation",
          "Preparing text for data URLs and email headers",
        ],
      },
      {
        heading: "Settings + Common Problems & Solutions",
        subBlocks: [
          {
            subHeading: "Errors you may see, and what they mean",
            paragraphs: [
              "Base64 Decode shows 'Invalid Base64' when the text contains characters outside the Base64 alphabet or is cut short — usually because part of the string was lost while copying. URL Decode shows 'Invalid URL string' for a stray % that is not followed by two hex digits. HTML Encode escapes &, <, >, double quotes (&quot;) and single quotes (&#39;), and HTML Decode converts entities back to the original characters.",
            ],
          },
        ],
        bullets: [
          "Decoded Hindi text looks garbled elsewhere: the other tool skipped UTF-8; this one does not",
          "Base64 output ends with = signs: that is normal padding, keep it when copying",
          "URL still breaks after encoding: encode only the query value, not the whole address with its ? and & separators",
          "Long input feels slow: encoding is instant for text; very large files belong in a file tool, not a text box",
        ],
      },
      {
        heading: "Privacy & Data",
        subBlocks: [
          {
            subHeading: "Text stays on this device",
            paragraphs: [
              "Everything you paste is processed in browser memory only. Nothing is uploaded, saved or logged, and refreshing the page clears both boxes. Still, avoid pasting live passwords or private keys into any web page on a shared shop computer, and clear the boxes before the next customer sits down.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Base64 Encode", "Base64 Decode", "URL Encoder", "HTML Escape", "Developer Tools"],
    howToTitle: "How to Encode or Decode Text",
    howToSubtitle: "Paste, pick the format, copy the result.",
    steps: [
      { step: "Step 1", title: "Paste your text", desc: "Put the link, payload or code into the top box." },
      { step: "Step 2", title: "Click the matching button", desc: "Base64 Encode/Decode, URL Encode/Decode, or HTML Encode/Decode." },
      { step: "Step 3", title: "Check for errors", desc: "A red message means the input was not valid for that format — re-copy the full string." },
      { step: "Step 4", title: "Copy the result", desc: "Select the output box text and paste it where it is needed." },
    ],
    howToProTip:
      "Pro tip: WhatsApp par link bhejne se pehle URL Encode karne se spaces aur & wale links toot-te nahi hain — customer ko seedha clickable link milta hai.",
    specs: [
      { label: "BASE64", value: "Encode + decode, UTF-8 safe", badge: "Unicode OK" },
      { label: "URL", value: "Percent-encode + decode", badge: "Standard" },
      { label: "HTML", value: "Encode (&, <, >, quotes) + decode entities", badge: "Code Safe" },
      { label: "ERROR HANDLING", value: "Clear message on invalid input", badge: "Guided" },
      { label: "STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "Is Base64 a safe way to hide sensitive data?", a: "No. Base64 is just a text format, not encryption. Anyone can decode it instantly with a tool like this one. Use proper encryption for secrets." },
      { q: "Why did my Hindi text decode correctly here but not on another site?", a: "This tool converts text to UTF-8 bytes before Base64, which preserves Hindi, emoji and other scripts. Older tools that skip that step produce garbled characters." },
      { q: "What does %20 in a link mean?", a: "It is the URL-encoded form of a space. URL Decode turns %20 and similar codes back into readable characters." },
      { q: "Can this decode HTML entities back to code?", a: "Yes — use HTML Decode to turn entities like &lt; &gt; &amp; &quot; back into the original characters. HTML Encode escapes &, <, > and both quote types." },
      { q: "Base64 decode error aa raha hai, kya karu?", a: "Pura string dobara copy karo — aksar copy karte time shuru ya aakhir ka hissa chhoot jata hai. Beech me line break ya space aa gaya ho to use hata do, phir decode karo." },
      { q: "Is there a size limit?", a: "It is built for text — links, payloads, code snippets. For encoding whole files, use a dedicated file tool; pasting megabytes into a text box will make the browser sluggish." },
    ],
    relatedSlugs: ["json-xml-formatter", "code-minifier", "lorem-slug-meta-generator", "password-generator-checker"],
  },

  "json-xml-formatter": {
    badgeLabel: "Web & Dev Tools",
    h1: "JSON & XML Formatter, Validator & Minifier Online",
    subtitle:
      "Paste messy JSON or XML to pretty-print it with 2-space indentation, check whether it is valid, or minify JSON into a single line.",
    trustPills: ["Runs 100% in Your Browser", "Instant Validation", "Data Never Uploaded"],
    workspaceTabs: ["Format & Validate JSON", "Format & Validate XML", "Minify JSON to One Line", "Exact Error Message"],
    aboutTitle: "About JSON & XML Formatter",
    aboutSubtitle: "Make API responses and config files readable in one click.",
    aboutIntroHeading: "From one unreadable line to a clear structure",
    aboutIntroBody:
      "JSON is the format most APIs, apps and config files use to exchange data, but it often arrives as a single compressed line that no human can check. This tool parses your JSON, confirms it is valid, and re-prints it with clean 2-space indentation so nested objects and arrays are easy to scan. XML is supported too: Format & Validate XML checks the markup and indents nested elements. The Minify button squeezes valid JSON into one line for sending or storing. If the input is broken, you get the exact parser error message instead of a silent failure.",
    advantagesHeading: "What the buttons actually do",
    advantages: [
      "Format & Validate JSON pretty-prints with 2-space indent and confirms validity",
      "Format & Validate XML indents nested elements and reports invalid markup",
      "Minify JSON removes all unnecessary whitespace into a single line",
      "Invalid JSON shows the parser's error message so you can find the mistake",
      "Handles nested objects, arrays, numbers, booleans and null correctly",
      "Output box is read-only, so you cannot accidentally edit the result",
      "Parsing is local — API keys or customer data in the JSON never leave the device",
    ],
    tableHeading: "Format vs minify",
    tableHeaders: ["Mode", "Result", "Use it when"],
    tableRows: [
      { col1: "Format & Validate", col2: "Indented, multi-line, readable", col3: "Debugging an API response or checking config" },
      { col1: "Minify", col2: "One line, smallest size", col3: "Sending payloads, storing config, pasting into code" },
      { col1: "Invalid input", col2: "Error message, no output", col3: "Finding a missing comma, quote or bracket" },
    ],
    tipText:
      "JSON and XML have separate buttons — paste your data, then click Format & Validate JSON or Format & Validate XML to match. Using the wrong button simply shows that parser's error.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Where formatted JSON saves time",
            paragraphs: [
              "A developer integrating a payment or SMS API gets a one-line response and needs to find the status field — formatting makes it visible in seconds. Students learning web development paste example JSON from tutorials to see how objects nest. Shop staff maintaining a website can validate a settings or menu JSON file before uploading it, catching a missing comma at the counter instead of breaking the live site.",
            ],
          },
        ],
        bullets: [
          "Reading API responses during integration and debugging",
          "Validating config, menu and settings JSON before upload",
          "Learning JSON structure from tutorial examples",
          "Minifying payloads before sending or storing them",
        ],
      },
      {
        heading: "Settings + Common Problems & Solutions",
        subBlocks: [
          {
            subHeading: "The mistakes the validator catches most",
            paragraphs: [
              "JSON is strict: keys must be in double quotes, strings cannot use single quotes, trailing commas after the last item are not allowed, and comments are not permitted. The error message usually points near the problem position. Fix one error at a time and re-run Format — a single missing bracket can hide everything after it. Very large JSON (several MB) may make the tab slow; format only the part you need.",
            ],
          },
        ],
        bullets: [
          "'Unexpected token' error: look for single quotes, trailing commas or unquoted keys near the position named",
          "XML showing a JSON error: you clicked the JSON button — use Format & Validate XML for XML input",
          "Numbers changed slightly after formatting: very long numbers lose precision in JavaScript — keep IDs as strings",
          "Output looks same as input: it was already formatted with 2-space indent",
        ],
      },
      {
        heading: "Privacy & Data",
        subBlocks: [
          {
            subHeading: "Your JSON stays in this tab",
            paragraphs: [
              "Parsing and formatting happen entirely in browser memory. Nothing is uploaded or saved, and a refresh clears both boxes. This makes the tool safe for JSON containing customer details or API responses, though on a shared PC you should still clear the boxes when finished.",
            ],
          },
        ],
      },
    ],
    focusTags: ["JSON Formatter", "JSON Validator", "JSON Minifier", "Pretty Print JSON", "Developer Tools"],
    howToTitle: "How to Format and Validate JSON",
    howToSubtitle: "Paste, format, read — or minify for sending.",
    steps: [
      { step: "Step 1", title: "Paste your JSON", desc: "Put the raw JSON or XML text into the top box." },
      { step: "Step 2", title: "Click Format & Validate JSON", desc: "Valid JSON or XML appears neatly indented below with a confirmation message." },
      { step: "Step 3", title: "Fix errors if shown", desc: "Read the error, correct quotes, commas or brackets, and format again." },
      { step: "Step 4", title: "Copy or minify", desc: "Copy the formatted result, or click Minify JSON for a one-line version." },
    ],
    howToProTip:
      "Pro tip: API response samajh na aaye to pehle format karo — nested data saaf dikhne lagta hai aur galat field turant pakad me aata hai.",
    specs: [
      { label: "FORMATS", value: "JSON (format/minify) + XML (format/validate)", badge: "Both Supported" },
      { label: "INDENTATION", value: "2 spaces", badge: "Readable" },
      { label: "VALIDATION", value: "Strict JSON.parse with error message", badge: "Instant" },
      { label: "MINIFY", value: "Single-line output", badge: "Compact" },
      { label: "STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "Does this tool format XML too?", a: "Yes. Paste the XML and click Format & Validate XML — nested elements are indented and invalid markup shows an error. JSON has its own Format and Minify buttons." },
      { q: "Why does my JSON show an error when it looks fine?", a: "Common causes are single quotes instead of double quotes, a trailing comma after the last item, unquoted keys, or comments. JSON allows none of these. The error message points near the problem." },
      { q: "What is the difference between format and minify?", a: "Formatting adds indentation and line breaks for humans to read. Minifying removes that whitespace for machines, making the data smaller to send or store. The data itself is identical." },
      { q: "Is it safe to paste JSON with API keys or customer data?", a: "Processing is fully local and nothing is uploaded or saved. On a shared shop computer, clear the boxes and close the tab afterwards as a habit." },
      { q: "JSON me Hindi text hai, format hoga kya?", a: "Haan, Hindi aur dusre Unicode text bilkul sahi format hote hain. Sirf ye dhyaan rakho ki text double quotes ke andar ho." },
      { q: "Can I edit the formatted output directly?", a: "The output box is read-only to prevent accidental changes. Copy it into your editor, or edit the input box and format again." },
    ],
    relatedSlugs: ["code-minifier", "base64-url-html-encoder", "random-uuid-generator", "lorem-slug-meta-generator"],
  },

  "code-minifier": {
    badgeLabel: "Web & Dev Tools",
    h1: "HTML, CSS & JS Minifier Online — Reduce Code Size",
    subtitle:
      "Safely trim indentation and blank lines from HTML, CSS or JavaScript and see exactly how many characters you saved.",
    trustPills: ["Runs 100% in Your Browser", "Shows Before → After Size", "Code Never Uploaded"],
    workspaceTabs: ["Trims Line Indentation", "Removes Blank Lines", "Character Count Result", "Works for HTML / CSS / JS"],
    aboutTitle: "About HTML / CSS / JS Minifier",
    aboutSubtitle: "A quick size trim for small website files and snippets.",
    aboutIntroHeading: "Smaller files load faster on slow connections",
    aboutIntroBody:
      "Minifying removes unnecessary whitespace from code so pages download faster — useful when a shop website is hosted on basic shared hosting and customers open it on mobile data. This is a safe, basic line-trim minifier: it trims indentation from each line and drops blank lines, without joining lines or stripping comments, then reports the character count before and after. Because lines stay separate, JavaScript line comments, strings and automatic semicolon insertion cannot be broken. It does not rename variables or rewrite your code, so the output stays recognisable — still, test it before deploying.",
    advantagesHeading: "What the button actually does",
    advantages: [
      "Trims leading/trailing indentation from every line",
      "Removes blank lines; keeps lines separate and comments untouched",
      "Shows a status line with exact character counts, e.g. 1200 → 840 chars",
      "Accepts HTML, CSS or JS pasted into the same box",
      "Output is read-only and ready to copy into your file",
      "Fully local — proprietary or client code is never uploaded",
    ],
    tableHeading: "What gets removed, what stays",
    tableHeaders: ["Element", "This tool", "Note"],
    tableRows: [
      { col1: "Line indentation", col2: "Trimmed", col3: "Leading spaces/tabs removed from each line" },
      { col1: "Blank lines", col2: "Removed", col3: "Empty lines dropped entirely" },
      { col1: "/* */ and // comments", col2: "Kept as-is", col3: "Comments are not stripped — remove them yourself if wanted" },
      { col1: "Variable names and logic", col2: "Untouched", col3: "No renaming — output stays readable" },
    ],
    tipText:
      "This is a basic, safe trim, not a full minifier — always keep the original backup and test the output before deploying. Indentation inside <pre> blocks or template text will also be trimmed, so check those spots.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "When a light minify is enough",
            paragraphs: [
              "A one-page shop website with a hand-written style block loads faster after trimming indentation and blank lines, and the owner can still recognise the code later. Students submitting web projects shrink CSS to meet size guidelines. Anyone pasting a snippet into a CMS custom-code box gets a compact single block that is less likely to be mangled by the editor.",
            ],
          },
        ],
        bullets: [
          "Trimming CSS/JS for small business and portfolio websites",
          "Tidying snippets for CMS custom HTML/CSS boxes",
          "Reducing file size before emailing or uploading code",
          "Quick check of how much of a file is indentation and blank lines",
        ],
      },
      {
        heading: "Settings + Common Problems & Solutions",
        subBlocks: [
          {
            subHeading: "Limits to know before you paste",
            paragraphs: [
              "This is a basic line-trim minifier, not a full minifier like Terser or cssnano. It does not strip /* */ or // comments, shorten colour codes, join lines, or rename variables — which also means it cannot break JavaScript line comments or automatic semicolon insertion. Indentation inside strings or <pre> elements is trimmed too, so check intentional spacing there. Test the result on a copy of the page before deploying.",
            ],
          },
        ],
        bullets: [
          "Saving looks small: comments and in-line spacing are kept by design — this is a safe basic trim",
          "Text spacing changed on the page: restore indentation inside <pre> content manually",
          "Need comments removed too: delete them in your editor first — this trim keeps them",
          "Need serious compression for a big app: use your build tool's production minifier instead",
        ],
      },
      {
        heading: "Privacy & Data",
        subBlocks: [
          {
            subHeading: "Code stays on this device",
            paragraphs: [
              "Minification runs in browser memory only. Client code, API keys inside snippets and unpublished work are never uploaded or saved, and refreshing clears both boxes.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Code Minifier", "CSS Minifier", "JS Minifier", "HTML Minifier", "Reduce File Size"],
    howToTitle: "How to Minify Your Code",
    howToSubtitle: "Paste, minify, check the saving, then test.",
    steps: [
      { step: "Step 1", title: "Back up the original", desc: "Save an untouched copy of your file before minifying." },
      { step: "Step 2", title: "Paste the code", desc: "Put HTML, CSS or JS into the top box." },
      { step: "Step 3", title: "Click Minify", desc: "Indentation and blank lines are trimmed; the size change is shown." },
      { step: "Step 4", title: "Copy and test", desc: "Paste the result into a test copy of the page and confirm everything still works." },
    ],
    howToProTip:
      "Pro tip: minify karne ke baad page ko mobile par zaroor test karo — layout ya script me koi farq aaya ho to turant pata chal jayega, live site bigadne se pehle.",
    specs: [
      { label: "INPUT TYPES", value: "HTML, CSS, JavaScript text", badge: "3 Formats" },
      { label: "REMOVES", value: "Line indentation + blank lines", badge: "Safe Basic Trim" },
      { label: "KEEPS", value: "Comments, line breaks, names, logic unchanged", badge: "Readable" },
      { label: "REPORT", value: "Characters before → after", badge: "Measured" },
      { label: "STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "Will minifying break my website?", a: "It is a basic, safe trim — lines are not joined and comments are kept, so JS line comments and semicolons stay intact. Still keep a backup and test the output before deploying, especially around <pre> blocks." },
      { q: "How much size will I save?", a: "It depends on how much of the file is indentation and blank lines — modest for already-compact code. The tool shows exact before and after character counts so you can judge." },
      { q: "Does it rename variables like professional minifiers?", a: "No. It only trims line indentation and blank lines, keeping comments and line breaks. For large production apps, use your framework's build minifier." },
      { q: "CSS minify karne se design badal jayega kya?", a: "Aam taur par nahi, kyunki sirf indentation aur khaali lines hat-ti hain, rules aur comments wahi rehte hain. Phir bhi deploy karne se pehle ek baar page khol kar design check kar lo." },
      { q: "Can I minify a whole file by uploading it?", a: "This tool works on pasted text. Open the file, copy its contents, minify, and paste the result back — keeping the original as backup." },
      { q: "Is my code uploaded anywhere?", a: "No. Everything runs locally in your browser and is cleared on refresh." },
    ],
    relatedSlugs: ["json-xml-formatter", "base64-url-html-encoder", "lorem-slug-meta-generator", "color-converter"],
  },

  "color-converter": {
    badgeLabel: "Web & Dev Tools",
    h1: "Color Picker & HEX, RGB, HSL Converter Online",
    subtitle:
      "Pick any colour visually or type a HEX code, and instantly get its HEX, RGB and HSL values for websites, posters, visiting cards and print design.",
    trustPills: ["Runs 100% in Your Browser", "Instant HEX + RGB + HSL", "Free, No Sign-Up"],
    workspaceTabs: ["Visual Colour Picker", "Type HEX Code", "RGB + HSL Values", "Copy HEX / RGB"],
    aboutTitle: "About Color Picker & HEX ↔ RGB/HSL Converter",
    aboutSubtitle: "Match a colour once, use the exact code everywhere.",
    aboutIntroHeading: "The same green on the board, the card and the website",
    aboutIntroBody:
      "Every digital colour has a HEX code like #059669 and matching RGB values like rgb(5, 150, 105). Designers, printers and website builders all ask for these codes, and guessing from memory gives a different shade every time. This tool opens your device's colour picker: choose a colour visually or type a 6-digit HEX code into the text box, and the HEX, RGB and HSL values update instantly. Copy the HEX (or RGB) into a website, Canva design, visiting-card file or flex-banner layout so the shop's colour stays identical across print and screen.",
    advantagesHeading: "What the controls actually do",
    advantages: [
      "Large colour swatch opens the browser's built-in picker with sliders and palette",
      "HEX code shown in an editable text box — type a code like #059669 to preview it",
      "RGB and HSL values calculated automatically from the same colour",
      "Copy HEX and Copy RGB buttons place the code on the clipboard in one click",
      "Starts on a deep green (#059669) so you can compare shades against it",
      "No upload or account — picking happens entirely on this device",
    ],
    tableHeading: "HEX vs RGB — where each is used",
    tableHeaders: ["Format", "Looks like", "Typically used in"],
    tableRows: [
      { col1: "HEX", col2: "#059669", col3: "CSS, Canva, Figma, most design tools" },
      { col1: "RGB", col2: "rgb(5, 150, 105)", col3: "CSS, office software, screen design" },
      { col1: "HSL", col2: "hsl(160, 94%, 30%)", col3: "CSS, adjusting lightness/hue in design tools" },
      { col1: "Same colour, two writings", col2: "Both describe identical red/green/blue amounts", col3: "Give whichever format the designer or printer asks for" },
    ],
    tipText:
      "Screen colours (RGB/HEX) can look slightly different when printed, because printers mix ink (CMYK) instead of light. For flex boards and cards, ask the printer for a small proof before the full run.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Counter design jobs this speeds up",
            paragraphs: [
              "A customer wants their shop board colour matched on a visiting card: pick the closest shade, note the HEX, and use it in both files. Students building a first website grab HEX codes for headings and buttons without memorising colour tables. Anyone ordering a banner or pamphlet can send the exact code to the designer on WhatsApp instead of describing 'halka hara' and hoping for the best.",
            ],
          },
        ],
        bullets: [
          "Matching brand colour across board, card, pamphlet and website",
          "Picking heading, button and background colours for a website",
          "Sending exact colour codes to a designer or printer",
          "Checking the RGB values a software dialog is asking for",
        ],
      },
      {
        heading: "Settings + Common Problems & Solutions",
        subBlocks: [
          {
            subHeading: "Picker behaviour and limits",
            paragraphs: [
              "The picker itself is provided by your browser and operating system, so its exact look differs between Windows, Android and Mac — but the HEX, RGB and HSL results are standard everywhere. You can also type a 6-digit HEX code directly into the text box to see its RGB/HSL values and preview. CMYK is not produced; if a printer asks for CMYK, give them the HEX and let their software convert, then check the proof.",
            ],
          },
        ],
        bullets: [
          "Colour looks different on another phone: screens vary; the HEX code is still the correct reference",
          "Printer wants CMYK: share the HEX, ask for a proof print before bulk printing",
          "Need a lighter/darker shade: move the picker's brightness slider and copy the new code",
          "Copy button seems to do nothing: paste somewhere to confirm — some browsers need the page focused",
        ],
      },
      {
        heading: "Privacy & Data",
        subBlocks: [
          {
            subHeading: "Nothing to upload, nothing saved",
            paragraphs: [
              "Colour picking and conversion happen locally. No data leaves the device and nothing is stored; the page simply resets to its starting green on refresh.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Color Picker", "HEX to RGB", "RGB Converter", "Colour Code", "Design Tools"],
    howToTitle: "How to Pick a Colour and Get Its Code",
    howToSubtitle: "Pick visually, copy the exact code.",
    steps: [
      { step: "Step 1", title: "Click the colour swatch", desc: "Your device's colour picker opens." },
      { step: "Step 2", title: "Choose the shade", desc: "Use the palette and sliders until the colour matches what you need." },
      { step: "Step 3", title: "Read HEX and RGB", desc: "HEX, RGB and HSL update instantly next to the swatch — or type a HEX code instead of picking." },
      { step: "Step 4", title: "Copy HEX", desc: "Click Copy HEX or Copy RGB and paste it into your design, website or message to the printer." },
    ],
    howToProTip:
      "Pro tip: apni dukaan ka brand colour ek baar fix karke HEX code diary ya phone notes me likh lo — board, card, pamphlet sab jagah wahi code use hoga aur colour kabhi mismatch nahi hoga.",
    specs: [
      { label: "INPUT", value: "Visual picker or typed 6-digit HEX code", badge: "Pick or Type" },
      { label: "OUTPUTS", value: "HEX code + RGB + HSL values", badge: "3 Formats" },
      { label: "COPY", value: "One-click Copy HEX and Copy RGB", badge: "Clipboard" },
      { label: "NOT INCLUDED", value: "CMYK conversion (HEX/RGB/HSL included)", badge: "Honest Scope" },
      { label: "STORAGE", value: "None — resets on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "What is the difference between HEX and RGB?", a: "They describe the same colour in two writings. HEX (#059669) is compact and common in web/design tools; RGB (rgb(5, 150, 105)) lists red, green and blue amounts separately. Use whichever the software asks for." },
      { q: "Can I type a HEX code to see the colour?", a: "Yes — type a 6-digit HEX code like #059669 into the HEX text box and the swatch, RGB and HSL values update instantly. An invalid code shows a hint instead." },
      { q: "Print me colour screen se alag kyun dikhta hai?", a: "Screen roshni (RGB) se colour banati hai, printer syahi (CMYK) se. Isliye halka farq aana normal hai. Bada print order dene se pehle chhota proof zaroor mangwao." },
      { q: "Does it give CMYK for printing?", a: "No — HEX, RGB and HSL are shown, but not CMYK. Share the HEX with your printer; their software converts to CMYK, and a proof print confirms the result." },
      { q: "Why does the picker look different on my phone and PC?", a: "The picker is supplied by your browser and operating system, so its design varies. The HEX and RGB values it produces are standard and identical everywhere." },
      { q: "Is the tool free and private?", a: "Yes — free, no sign-up, and everything runs locally in your browser." },
    ],
    relatedSlugs: ["image-color-picker", "lorem-slug-meta-generator", "code-minifier", "poster-banner-maker"],
  },

  "number-converter": {
    badgeLabel: "Web & Dev Tools",
    h1: "Number Converter — Binary, Octal, Hexadecimal, Roman & Amount in Words",
    subtitle:
      "Type any number to see it in binary, octal, hexadecimal and Roman numerals, plus the amount in Indian words (lakh, crore) for cheques and forms.",
    trustPills: ["Runs 100% in Your Browser", "Indian Lakh–Crore Words", "Instant Conversion"],
    workspaceTabs: ["Binary + Octal Output", "Hexadecimal Output", "Roman Numerals (1–3999)", "Amount in Words (Indian)"],
    aboutTitle: "About Number Converter",
    aboutSubtitle: "One number, five writings — for studies, cheques and forms.",
    aboutIntroHeading: "From digits to words the Indian way",
    aboutIntroBody:
      "Cheques, demand drafts, affidavits and many government forms ask for the amount in words, and a spelling mistake there can get the document rejected. This tool converts a number into Indian-system words — thousand, lakh, crore — exactly as Indian banks expect. At the same time it shows the binary, octal and hexadecimal forms computer students need, and the Roman numeral used in class names, book chapters and certificates. Type the number once; all five results update together.",
    advantagesHeading: "What the tool actually shows",
    advantages: [
      "Binary and octal forms for computer-science homework and digital electronics",
      "Hexadecimal form in uppercase, as used in programming and colour codes",
      "Roman numeral for numbers from 1 to 3999",
      "Amount in words using the Indian system: hundred, thousand, lakh, crore",
      "All five results update live as you type — no button to press",
      "Runs locally, so cheque amounts and form figures stay private",
    ],
    tableHeading: "Examples of each conversion",
    tableHeaders: ["Number", "Converted form", "Where it is used"],
    tableRows: [
      { col1: "2026", col2: "Binary 11111101010 · Octal 3752 · Hex 7EA · Roman MMXXVI", col3: "Classwork, certificates, year writing" },
      { col1: "150000", col2: "One Lakh Fifty Thousand", col3: "Cheque and DD amount in words" },
      { col1: "255", col2: "Binary 11111111 · Hex FF", col3: "Programming, networking basics" },
      { col1: "5000000", col2: "Fifty Lakh", col3: "Loan, property and tender documents" },
    ],
    tipText:
      "For cheques, write the words exactly as shown and add 'Only' at the end, then draw a line after it so nothing can be added later.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Counter and classroom situations",
            paragraphs: [
              "A customer filling a cheque for ₹1,50,000 hesitates over the spelling of 'lakh' — type the amount and read the words aloud for them to copy. Students verify binary, octal and hexadecimal conversions for homework instead of doing long division by hand. Operators preparing affidavits, rent agreements or tender forms get the amount in words right the first time, avoiding a rejected document and a second visit.",
            ],
          },
        ],
        bullets: [
          "Cheque, DD and bank form amount in words",
          "Affidavits, agreements and tender documents",
          "Binary/octal/hexadecimal homework and exam revision",
          "Roman numerals for classes, chapters and certificates",
        ],
      },
      {
        heading: "Settings + Common Problems & Solutions",
        subBlocks: [
          {
            subHeading: "Ranges and rounding to know",
            paragraphs: [
              "Roman numerals work from 1 to 3999; outside that range the tool says so instead of guessing. Amount in words expects a non-negative whole number — decimal paise are dropped (the number is floored), so write paise separately if a form demands them. Very large amounts beyond the crore range may not read naturally; for such figures, cross-check with the bank's own wording. Negative numbers are not supported for words.",
            ],
          },
        ],
        bullets: [
          "Roman shows '1–3999 only': the number is outside the classical Roman range",
          "Paise missing in words: decimals are ignored — add 'and Paise …' manually if required",
          "Words box asks for a non-negative integer: remove the minus sign or decimal point",
          "Hex letters look odd: A–F are normal hexadecimal digits, shown in uppercase",
        ],
      },
      {
        heading: "Privacy & Data",
        subBlocks: [
          {
            subHeading: "Figures never leave the device",
            paragraphs: [
              "Conversion is pure local calculation. Amounts you type are not uploaded or saved, and refreshing resets the box. Still, clear the number after helping a customer with a cheque amount on a shared PC.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Number to Words", "Amount in Words", "Binary Converter", "Hexadecimal", "Roman Numerals", "Lakh Crore"],
    howToTitle: "How to Convert a Number",
    howToSubtitle: "Type once, read all five forms.",
    steps: [
      { step: "Step 1", title: "Type the number", desc: "Enter digits only, for example 150000 for one lakh fifty thousand." },
      { step: "Step 2", title: "Read the four results", desc: "Binary, octal, hexadecimal, Roman and Indian words appear instantly." },
      { step: "Step 3", title: "Copy or dictate", desc: "Select the words to copy, or read them aloud for the customer to write." },
      { step: "Step 4", title: "Double-check digits", desc: "Match the words back against the figure before submitting any bank document." },
    ],
    howToProTip:
      "Pro tip: cheque par amount in words likhne ke baad aakhir me 'Only' likh kar line kheench do — baad me koi extra shabd jod nahi payega aur cheque safe rahega.",
    specs: [
      { label: "OUTPUTS", value: "Binary, octal, hexadecimal, Roman, Indian words", badge: "5 Forms" },
      { label: "WORDS SYSTEM", value: "Hundred, thousand, lakh, crore", badge: "Indian" },
      { label: "ROMAN RANGE", value: "1–3999", badge: "Classical" },
      { label: "DECIMALS", value: "Ignored (whole number used)", badge: "Note" },
      { label: "STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "Does it write amounts in the Indian lakh–crore system?", a: "Yes. 150000 becomes 'One Lakh Fifty Thousand' and 5000000 becomes 'Fifty Lakh', matching how Indian banks and forms expect amounts in words." },
      { q: "Cheque par words ke baad 'Only' kyun likhte hain?", a: "'Only' likhne aur uske baad line kheenchne se koi baad me extra amount jod nahi sakta. Ye chhoti si aadat cheque ko surakshit rakhti hai." },
      { q: "Why does Roman numeral stop at 3999?", a: "Classical Roman numerals have no standard symbol beyond MMMCMXCIX (3999) without special overline notation, so the tool states the limit instead of inventing a form." },
      { q: "What happens if I type a decimal like 1500.50?", a: "The decimal part is dropped and conversions use 1500. For paise in words, add them manually if the document requires it." },
      { q: "Can I convert words back to numbers?", a: "This tool goes one way — number to words/forms. For the reverse, read the words in lakh–crore groups and add them up, or use a calculator." },
      { q: "Are the amounts I type stored anywhere?", a: "No. Everything is calculated locally and cleared on refresh." },
    ],
    relatedSlugs: ["gst-calculator", "emi-loan-calculator", "percentage-calculator", "cash-receipt-generator"],
  },

  "lorem-slug-meta-generator": {
    badgeLabel: "Web & Dev Tools",
    h1: "URL Slug, SEO Meta Tag & Lorem Ipsum Generator",
    subtitle:
      "Turn any title into a clean URL slug, build title and description meta tags, and generate Lorem Ipsum placeholder paragraphs — three tools on one page.",
    trustPills: ["Runs 100% in Your Browser", "Live Slug Preview", "Copy-Ready Meta Tags"],
    workspaceTabs: ["URL Slug Generator", "SEO Meta Tag Builder", "Lorem Ipsum Paragraphs (1–10)", "Instant Live Output"],
    aboutTitle: "About Slug, Meta Tag & Lorem Generator",
    aboutSubtitle: "Small website jobs that come up every week at the counter.",
    aboutIntroHeading: "Clean links, search-ready tags, filler text",
    aboutIntroBody:
      "When a shop or blogger publishes a page, three fiddly things are needed: a URL slug (the readable part of the link), meta title and description tags that Google shows in search results, and placeholder text while the design is being checked. This page does all three live as you type. The slug lowercases your title, replaces spaces and punctuation with hyphens, and trims stray hyphens from the ends. The meta builder wraps your title and description into ready-to-paste HTML tags. The Lorem generator repeats the classic placeholder sentence for as many paragraphs as you choose.",
    advantagesHeading: "What the three sections actually do",
    advantages: [
      "Slug updates live: lowercase, hyphens between words, punctuation removed",
      "Meta builder outputs a <title> tag and meta description tag from your text",
      "Lorem Ipsum count from 1 to 10, generated instantly",
      "Sensible sample text is pre-filled so you can see the format immediately",
      "Everything is local and instant — no account, no upload",
    ],
    tableHeading: "Slug rules this tool follows",
    tableHeaders: ["You type", "Slug becomes", "Why"],
    tableRows: [
      { col1: "Passport Size Photo Maker Online Free!", col2: "passport-size-photo-maker-online-free", col3: "Lowercase, hyphens, punctuation dropped" },
      { col1: "Best  Xerox   Shop -- Near Me", col2: "best-xerox-shop-near-me", col3: "Repeated separators collapse to one hyphen" },
      { col1: "  Aadhaar Card Print  ", col2: "aadhaar-card-print", col3: "Leading/trailing spaces and hyphens trimmed" },
    ],
    tipText:
      "Keep slugs short and keyword-rich: 3–6 words usually beat a full sentence. Once a page is published and shared, avoid changing its slug or old links will break.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Website work at the counter",
            paragraphs: [
              "A customer starting a blog or shop website needs page URLs that look trustworthy when shared on WhatsApp — slugs like /passport-photo-price instead of /page?id=482. The meta builder gives them title and description tags to hand to whoever maintains the site, improving how the page appears on Google. Designers use the Lorem text to check layout, spacing and font sizes before real content is ready.",
            ],
          },
        ],
        bullets: [
          "Blog post and service page URL slugs",
          "Title + description meta tags for new web pages",
          "Placeholder text for design mockups and print layouts",
          "Cleaning up titles copied from documents into link form",
        ],
      },
      {
        heading: "Settings + Common Problems & Solutions",
        subBlocks: [
          {
            subHeading: "What the generator does and does not do",
            paragraphs: [
              "The slug keeps only a–z and 0–9; Hindi (Devanagari) characters and symbols are removed, so type the slug title in English/Hinglish for a readable result. The meta builder creates the two basic tags only — it does not add Open Graph or Twitter tags, and it does not warn if your title or description is too long for Google, so keep titles near 50–60 characters and descriptions near 150–160. Lorem output repeats the same classic sentence; it is filler for layout, not varied sample content.",
            ],
          },
        ],
        bullets: [
          "Slug came out empty: the title had no English letters or digits — retype it in Hinglish",
          "Meta tags rejected by CMS: paste them in the head/custom-meta area, not the page body",
          "Description cut off on Google: shorten it toward 150–160 characters",
          "Need social-share tags too: add Open Graph tags separately in your CMS/SEO plugin",
        ],
      },
      {
        heading: "Privacy & Data",
        subBlocks: [
          {
            subHeading: "Text stays in this tab",
            paragraphs: [
              "Slug, meta and Lorem generation are local string operations. Titles and descriptions you type are never uploaded or saved, and a refresh restores the sample text.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Slug Generator", "Meta Tag Generator", "Lorem Ipsum", "SEO Tools", "URL Slug"],
    howToTitle: "How to Use the Slug, Meta & Lorem Tools",
    howToSubtitle: "Type in any section; output updates instantly.",
    steps: [
      { step: "Step 1", title: "Type your page title", desc: "The slug appears below it in green, ready to copy." },
      { step: "Step 2", title: "Fill meta title and description", desc: "Keep the title near 55 characters and description near 155." },
      { step: "Step 3", title: "Copy the meta tags", desc: "Select the generated HTML and paste it into your page head or SEO plugin." },
      { step: "Step 4", title: "Set Lorem count if needed", desc: "Choose 1–10 and copy the placeholder text into your design." },
    ],
    howToProTip:
      "Pro tip: slug me wohi shabd rakho jo customer Google par search karega — jaise 'passport-photo-price' — link dekh kar hi samajh aa jata hai ki page kis baare me hai.",
    specs: [
      { label: "SLUG RULES", value: "Lowercase a–z, 0–9, single hyphens", badge: "Clean URLs" },
      { label: "META OUTPUT", value: "<title> + meta description tags", badge: "Basic SEO" },
      { label: "LOREM RANGE", value: "1–10 paragraphs of classic filler", badge: "Placeholder" },
      { label: "UPDATE MODE", value: "Live as you type", badge: "Instant" },
      { label: "STORAGE", value: "None — cleared on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "What makes a good URL slug?", a: "Short, lowercase, hyphen-separated words that describe the page, ideally the words customers search for. Avoid dates, IDs and unnecessary words like 'the' and 'and'." },
      { q: "Hindi title ka slug banega kya?", a: "Slug me sirf English akshar (a–z) aur ank rehte hain, Devanagari hat jati hai. Isliye title ko Hinglish me type karo, jaise 'aadhaar-card-print-price'." },
      { q: "Does the meta generator include Open Graph tags?", a: "No — it builds the title tag and meta description only. Most CMS SEO plugins add Open Graph tags automatically from the same title and description." },
      { q: "How long should meta title and description be?", a: "Aim for about 50–60 characters for the title and 150–160 for the description, so Google usually shows them without cutting off." },
      { q: "Is Lorem Ipsum text meaningful?", a: "No, it is traditional placeholder filler used to judge layout and typography before real content exists. Replace it before publishing." },
      { q: "Is my text uploaded anywhere?", a: "No. All three generators run locally and clear on refresh." },
    ],
    relatedSlugs: ["word-character-counter", "case-converter", "code-minifier", "base64-url-html-encoder"],
  },

  "printing-cost-calculator": {
    badgeLabel: "Printing & Cafe Ops",
    h1: "Printing & Xerox Cost Calculator — B/W, Colour, Lamination, Spiral",
    subtitle:
      "Add black-and-white pages, colour pages, lamination and spiral binding at your own rates to quote the customer one clear total.",
    trustPills: ["Runs 100% in Your Browser", "Your Own Shop Rates", "Instant Total Estimate"],
    workspaceTabs: ["B/W Pages × Rate", "Colour Pages × Rate", "Lamination Qty × Rate", "Spiral Binding Qty × Rate"],
    aboutTitle: "About Printing & Xerox Cost Calculator",
    aboutSubtitle: "Rate hisaab without mental maths or arguments at the counter.",
    aboutIntroHeading: "One total for a mixed print job",
    aboutIntroBody:
      "Most counter jobs are mixed: 20 pages xerox, 5 colour prints, one lamination, maybe spiral binding for a project file. Adding that up mentally while a queue waits leads to mistakes and 'bhaiya, rate zyada laga diya' arguments. This calculator takes the page counts and your shop's per-page rates for black-and-white and colour, adds lamination and spiral binding, and shows a single total estimate you can read out or show on screen. All rates are editable — B/W, colour, lamination and spiral — so set them to your market's going rate; ₹3 B/W, ₹10 colour, ₹30 lamination and ₹40 spiral are only starting defaults.",
    advantagesHeading: "What the fields actually do",
    advantages: [
      "B/W pages and B/W rate (₹) — defaults 20 pages at ₹3",
      "Colour pages and colour rate (₹) — defaults 5 pages at ₹10",
      "Lamination quantity and rate — defaults 1 piece at ₹30, rate editable",
      "Spiral binding quantity and rate — default ₹40 per book, rate editable",
      "Total estimate updates instantly as any number changes",
      "Works offline in the browser — no login, no saving of customer jobs",
    ],
    tableHeading: "Example job breakup",
    tableHeaders: ["Item", "Calculation", "Amount"],
    tableRows: [
      { col1: "B/W xerox", col2: "20 pages × ₹3", col3: "₹60" },
      { col1: "Colour print", col2: "5 pages × ₹10", col3: "₹50" },
      { col1: "Lamination", col2: "1 × ₹30 (default rate)", col3: "₹30" },
      { col1: "Spiral binding", col2: "1 × ₹40 (default rate)", col3: "₹40 — total ₹180" },
    ],
    tipText:
      "Every rate here is editable, including lamination (default ₹30) and spiral binding (default ₹40) — set all four to your shop's rates once and quote from the breakup.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Quotes customers ask for daily",
            paragraphs: [
              "A student with a 60-page project wants colour title pages, B/W inner pages and spiral binding — one total, quoted before printing starts, avoids the end-of-job shock. A customer printing exam admit cards plus lamination sees the breakup on screen and pays without bargaining. For bulk xerox (notes, question banks), set a lower per-page rate to show the discount clearly.",
            ],
          },
        ],
        bullets: [
          "Project files: colour + B/W + spiral binding quotes",
          "Admit card / ID print with lamination",
          "Bulk xerox discount calculation for notes and books",
          "Showing the breakup on screen to end rate arguments",
        ],
      },
      {
        heading: "Settings + Common Problems & Solutions",
        subBlocks: [
          {
            subHeading: "Editable rates and what is not included",
            paragraphs: [
              "All four rates can be changed: B/W and colour per page, lamination per piece (default ₹30) and spiral binding per book (default ₹40). The total covers exactly these four items — photo prints, PVC cards, paper upgrades (glossy, legal size), scanning and form-filling charges are not included, so add those separately. Double-sided printing: count sheets or pages according to how your shop charges, and be consistent.",
            ],
          },
        ],
        bullets: [
          "My lamination rate is ₹50, not ₹30: change the lamination rate field to ₹50",
          "Customer wants only binding: set page counts to 0 and enter spiral quantity",
          "Bulk discount: lower the per-page rate and show the new total as the offer",
          "Total looks wrong: check for an extra zero in page count or rate fields",
        ],
      },
      {
        heading: "Privacy & Data",
        subBlocks: [
          {
            subHeading: "Nothing is saved",
            paragraphs: [
              "The calculation happens locally and no job details are stored or uploaded. Refreshing the page restores the default numbers, ready for the next customer.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Printing Cost Calculator", "Xerox Rate", "Print Quote", "Lamination Price", "Spiral Binding", "Cyber Cafe"],
    howToTitle: "How to Quote a Print Job",
    howToSubtitle: "Counts in, total out — before you press print.",
    steps: [
      { step: "Step 1", title: "Enter B/W pages and rate", desc: "Set your shop's per-page xerox rate if it differs from ₹3." },
      { step: "Step 2", title: "Enter colour pages and rate", desc: "Colour defaults to ₹10 per page; change it to your rate." },
      { step: "Step 3", title: "Add lamination and spiral", desc: "Enter quantities and set lamination/spiral rates if yours differ from ₹30/₹40." },
      { step: "Step 4", title: "Read out the total", desc: "Show the estimate on screen and confirm before printing." },
    ],
    howToProTip:
      "Pro tip: bheed ke time par pehle total bata kar customer se haan karwa lo, phir print karo — kaam ke baad rate par behes aur time dono bachte hain.",
    specs: [
      { label: "B/W RATE", value: "Editable, default ₹3/page", badge: "Your Rate" },
      { label: "COLOUR RATE", value: "Editable, default ₹10/page", badge: "Your Rate" },
      { label: "LAMINATION", value: "Editable, default ₹30 per piece", badge: "Your Rate" },
      { label: "SPIRAL BINDING", value: "Editable, default ₹40 per book", badge: "Your Rate" },
      { label: "STORAGE", value: "None — resets on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "Can I change the lamination and spiral rates?", a: "Yes — lamination (default ₹30) and spiral binding (default ₹40) rates are editable, just like the B/W and colour page rates. Set all four to your shop rates." },
      { q: "Xerox ka rate kitna rakhu, ₹3 sahi hai kya?", a: "Rate aapke area aur competition par depend karta hai. Tool me ₹3 sirf default hai — apni dukaan ka rate daal do, total usi hisaab se banega." },
      { q: "Does the total include photo prints or PVC cards?", a: "No. It covers B/W pages, colour pages, lamination and spiral binding only. Add photo, PVC, scanning or form charges separately." },
      { q: "How do I calculate double-sided printing?", a: "Enter the count the way your shop charges — per printed side or per sheet — and keep the same method for every quote so customers see consistency." },
      { q: "Can I save a quote for later?", a: "Quotes are not saved. Note the total in your job register or take a screenshot if the customer will return later." },
      { q: "Is the calculator free and offline-friendly?", a: "Yes. It runs in the browser with no login, and once the page is loaded the calculation needs no internet." },
    ],
    relatedSlugs: ["print-page-counter", "printing-job-order-register", "cafe-income-expense-tracker", "paper-size-margin-calculator"],
  },

  "paper-size-margin-calculator": {
    badgeLabel: "Printing & Cafe Ops",
    h1: "Paper Size, Margin & DPI Calculator — A4, A3, A5, Letter in mm, Inches & Pixels",
    subtitle:
      "See exact dimensions of A3, A4, A5, Letter, Legal and photo papers in millimetres, inches and pixels at 72–600 DPI, plus the printable area after your margin.",
    trustPills: ["Runs 100% in Your Browser", "Standard ISO Sizes", "Print DPI Pixel Sizes"],
    workspaceTabs: ["7 Paper Sizes", "mm + Inches Together", "Pixels at 72/150/300/600 DPI", "Margin → Printable Area"],
    aboutTitle: "About Paper Size & DPI Converter",
    aboutSubtitle: "Right canvas size before designing, fewer wasted prints.",
    aboutIntroHeading: "Know the pixels before you design the poster",
    aboutIntroBody:
      "Designing a poster, certificate or photo layout at the wrong size means blurry prints or cropped edges. This converter lists standard paper sizes — A3, A4, A5, Letter, Legal, 4×6 and 5×7 photo — and shows each size in millimetres, inches, and pixels at your chosen DPI. Enter a margin in mm and it also shows the printable area left inside that margin, in mm and pixels. For print work, 300 DPI is the safe standard: an A4 page at 300 DPI is 2480 × 3508 pixels, which is the canvas size to set in Photoshop, Canva or any design tool before starting.",
    advantagesHeading: "What the controls actually do",
    advantages: [
      "Paper dropdown: A3, A4, A5, Letter, Legal, 4x6 Photo, 5x7 Photo",
      "DPI dropdown: 72 (screen), 150 (draft), 300 (print), 600 (high quality)",
      "Millimetre size shown exactly, e.g. A4 = 210 × 297 mm",
      "Inch size calculated to two decimals for software that asks in inches",
      "Pixel size computed from inches × DPI, ready to type into design tools",
      "Margin input (mm) with printable-area size shown in mm and pixels",
      "Instant local calculation — no upload, no account",
    ],
    tableHeading: "Common sizes at 300 DPI",
    tableHeaders: ["Paper", "Size (mm)", "Pixels @ 300 DPI"],
    tableRows: [
      { col1: "A4", col2: "210 × 297 mm", col3: "2480 × 3508 px" },
      { col1: "A5", col2: "148 × 210 mm", col3: "1748 × 2480 px" },
      { col1: "A3", col2: "297 × 420 mm", col3: "3508 × 4961 px" },
      { col1: "4x6 Photo", col2: "101.6 × 152.4 mm", col3: "1200 × 1800 px" },
    ],
    tipText:
      "Enter your margin (default 10 mm) to see the printable area inside it. Most printers cannot print to the very edge, so keep important content within that printable area when designing.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Design jobs that start with a size question",
            paragraphs: [
              "A customer wants an A5 pamphlet designed in Canva — set the canvas to 1748 × 2480 px at 300 DPI and the print comes out sharp. Certificate and invitation layouts need exact A4 or 5×7 sizes. Students preparing project covers check A4 pixel size for their Word or Photoshop file. Photo printing at 4×6 or 5×7 starts from the right crop ratio, so heads and borders are not cut.",
            ],
          },
        ],
        bullets: [
          "Poster, pamphlet and certificate canvas sizes",
          "Photo print sizes: 4×6 and 5×7 at print DPI",
          "Checking whether an image is big enough for A3 printing",
          "Converting mm sizes to inches for software dialogs",
        ],
      },
      {
        heading: "Settings + Common Problems & Solutions",
        subBlocks: [
          {
            subHeading: "Choosing DPI and avoiding blurry prints",
            paragraphs: [
              "72 DPI is for screens only; printing a 72 DPI design looks blurry. Use 150 DPI for rough drafts and banners viewed from far, 300 DPI for normal print, and 600 DPI only when the printer and paper justify the huge file. If a customer's image is far smaller than the pixel size shown here, printing it full-page will look soft — suggest a smaller paper size instead of stretching.",
            ],
          },
        ],
        bullets: [
          "Print came out blurry: the design was probably made at 72 DPI — redo at 300 DPI",
          "Edges got cut: keep important content at least 5 mm inside the paper edge",
          "Software asks inches: use the inch value shown, e.g. A4 = 8.27 × 11.69 in",
          "Landscape design: swap width and height values when setting the canvas",
        ],
      },
      {
        heading: "Privacy & Data",
        subBlocks: [
          {
            subHeading: "Pure calculation, nothing stored",
            paragraphs: [
              "Sizes are computed locally from standard dimensions. Nothing is uploaded or saved, and the page resets to A4 at 300 DPI on refresh.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Paper Size", "A4 Size in Pixels", "DPI Converter", "Print Design", "Photo Size"],
    howToTitle: "How to Get Print-Ready Dimensions",
    howToSubtitle: "Pick paper, pick DPI, copy the pixel size into your design tool.",
    steps: [
      { step: "Step 1", title: "Select the paper size", desc: "Choose A4, A5, photo size or whichever paper you will print on." },
      { step: "Step 2", title: "Select DPI", desc: "300 DPI for normal print quality; 150 for drafts and large banners." },
      { step: "Step 3", title: "Read mm, inches and pixels", desc: "All three values for that combination appear instantly." },
      { step: "Step 4", title: "Set your canvas", desc: "Create the design file at the pixel size shown, keeping content inside the printable area for your margin." },
    ],
    howToProTip:
      "Pro tip: design shuru karne se pehle canvas 300 DPI par set kar lo — baad me size badhane se photo phat-ti hai (pixelate hoti hai), pehle se sahi size rakhne se print hamesha saaf aata hai.",
    specs: [
      { label: "PAPER SIZES", value: "A3, A4, A5, Letter, Legal, 4x6, 5x7", badge: "7 Sizes" },
      { label: "DPI OPTIONS", value: "72, 150, 300, 600", badge: "Print Ready" },
      { label: "OUTPUT UNITS", value: "Millimetres, inches, pixels", badge: "3 Units" },
      { label: "MARGIN CALC", value: "Margin input (mm) → printable area in mm + px", badge: "Included" },
      { label: "STORAGE", value: "None — resets on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "What is A4 size in pixels?", a: "At 300 DPI, A4 (210 × 297 mm) is 2480 × 3508 pixels. At 150 DPI it is 1240 × 1754 px. Select A4 and your DPI above to see the exact values." },
      { q: "Print ke liye kitna DPI rakhu?", a: "Normal print (pamphlet, certificate, photo) ke liye 300 DPI best hai. Bade banner jo door se dikhte hain, unke liye 150 DPI bhi chal jata hai. 72 DPI sirf screen ke liye hai." },
      { q: "Does this calculate margins too?", a: "Yes — enter a margin in mm and the tool shows the printable area inside it (paper size minus twice the margin) in both mm and pixels at your DPI. If the margin is too large for the paper, it warns you." },
      { q: "My image is smaller than the pixel size shown. Can I still print?", a: "You can, but it may look soft or pixelated at full page. Print on smaller paper, or accept lower sharpness for banners viewed from a distance." },
      { q: "What is the difference between Letter and A4?", a: "Letter (215.9 × 279.4 mm) is the US standard — slightly wider and shorter than A4 (210 × 297 mm). In India, A4 is the normal choice." },
      { q: "Is the tool free?", a: "Yes, free with no sign-up, and it runs entirely in your browser." },
    ],
    relatedSlugs: ["photo-dpi-calculator", "printing-cost-calculator", "a4-photo-print", "image-resizer"],
  },

  "print-page-counter": {
    badgeLabel: "Printing & Cafe Ops",
    h1: "PDF Page Counter & Print Cost Estimator Online",
    subtitle:
      "Upload a PDF to count its pages instantly and see estimated black-and-white and colour print costs at your own editable rates (defaults ₹3 and ₹10 per page).",
    trustPills: ["PDF Stays on Your Device", "Instant Page Count", "B/W + Colour Estimates"],
    workspaceTabs: ["Upload PDF", "Total Page Count", "Editable B/W Rate", "Editable Colour Rate"],
    aboutTitle: "About PDF Print Page Counter",
    aboutSubtitle: "Count pages before quoting — no scrolling through the file.",
    aboutIntroHeading: "Kitne page hain? Answer in two seconds",
    aboutIntroBody:
      "Customers bring project PDFs, notes and e-books on pen drive or WhatsApp and ask one question: total kitna lagega? Opening the file and scrolling to find the page count wastes counter time, and guessing leads to under-quoting. Upload the PDF here and the tool reads its page count directly in your browser, then shows the estimated cost at your B/W and colour rates (defaults ₹3 and ₹10 per page, both editable). The file never leaves the device, which matters when the PDF is a customer's personal document.",
    advantagesHeading: "What the tool actually does",
    advantages: [
      "Reads the PDF page count in-browser using a PDF library — no upload",
      "Shows total pages in large type for quick quoting",
      "B/W estimate at your rate (default ₹3 per page, editable)",
      "Colour estimate at your rate (default ₹10 per page, editable)",
      "Handles password-protected PDFs' page count where the file structure allows",
      "Shows the file name so you know which document was counted",
    ],
    tableHeading: "Estimate examples",
    tableHeaders: ["PDF size", "B/W @ ₹3/page", "Colour @ ₹10/page"],
    tableRows: [
      { col1: "10 pages (admit cards, forms)", col2: "₹30", col3: "₹100" },
      { col1: "50 pages (project report)", col2: "₹150", col3: "₹500" },
      { col1: "200 pages (notes / e-book)", col2: "₹600", col3: "₹2,000" },
    ],
    tipText:
      "Set the B/W and colour rate fields to your shop rates (defaults ₹3 and ₹10) and the estimates update for the counted pages. For mixed jobs with lamination or binding, use the Printing Cost Calculator.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Quotes that start with a PDF",
            paragraphs: [
              "A student wants a 120-page notes PDF printed before an exam; the count and B/W estimate settle the price before printing begins. Spiral-binding jobs start with page count to decide binding thickness. For mixed jobs — some pages colour, rest B/W — count total pages here, then split the quote in the cost calculator. Checking page count also confirms a WhatsApp-forwarded PDF arrived complete.",
            ],
          },
        ],
        bullets: [
          "Project, notes and e-book print quotes",
          "Confirming a received PDF is complete before printing",
          "Estimating paper needed for a bulk job",
          "Deciding spiral binding size from page count",
        ],
      },
      {
        heading: "Settings + Common Problems & Solutions",
        subBlocks: [
          {
            subHeading: "Rates, file types and failures",
            paragraphs: [
              "Only PDF files are counted; Word, Excel or image files must be converted to PDF first. Cost estimates use the B/W and colour rates you enter (defaults ₹3 and ₹10 per page) — change them to your shop rate and the totals recalculate. A corrupted or heavily protected PDF may fail to open; ask the customer for a fresh copy. Very large PDFs take a few seconds to read on slow PCs.",
            ],
          },
        ],
        bullets: [
          "Word file not counting: convert DOC/DOCX to PDF first, then upload",
          "My rate is ₹2 or ₹5 per page: type it into the B/W rate field and the estimate updates",
          "PDF fails to load: the file may be corrupted — request it again from the customer",
          "Blank pages inside PDF: they still count as pages; remove them before printing if the customer agrees",
        ],
      },
      {
        heading: "Privacy & Data",
        subBlocks: [
          {
            subHeading: "The PDF never leaves this computer",
            paragraphs: [
              "Page counting reads the file locally in browser memory. The PDF is not uploaded, stored or shared, and refreshing the page forgets it completely. This is safe for bank statements, admit cards and other personal PDFs customers bring to the counter.",
            ],
          },
        ],
      },
    ],
    focusTags: ["PDF Page Counter", "Print Cost Estimate", "Count PDF Pages", "Xerox Quote", "Cyber Cafe"],
    howToTitle: "How to Count PDF Pages and Estimate Cost",
    howToSubtitle: "Upload, read the count, quote the price.",
    steps: [
      { step: "Step 1", title: "Click the upload box", desc: "Choose the customer's PDF from pen drive, downloads or WhatsApp folder." },
      { step: "Step 2", title: "Read total pages", desc: "The page count appears instantly with the file name." },
      { step: "Step 3", title: "Check cost estimates", desc: "B/W and colour estimates at your entered rates are shown side by side." },
      { step: "Step 4", title: "Quote and print", desc: "Adjust to your shop rate if needed, confirm with the customer, then print." },
    ],
    howToProTip:
      "Pro tip: bada PDF print karne se pehle page count aur total rate customer ko screen par dikha do — baad me 'itna zyada kyun' wali behes nahi hoti.",
    specs: [
      { label: "FILE TYPE", value: "PDF only", badge: "PDF" },
      { label: "B/W ESTIMATE", value: "Editable rate, default ₹3 per page", badge: "Your Rate" },
      { label: "COLOUR ESTIMATE", value: "Editable rate, default ₹10 per page", badge: "Your Rate" },
      { label: "PROCESSING", value: "In-browser, no upload", badge: "Private" },
      { label: "STORAGE", value: "None — forgotten on refresh", badge: "Safe" },
    ],
    faqs: [
      { q: "Is my PDF uploaded to a server?", a: "No. The page count is read locally in your browser. The file is never uploaded or stored, so personal documents are safe to count." },
      { q: "Meri dukaan ka rate ₹3 nahi hai, kya karu?", a: "Yahin B/W aur colour rate wale box me apni dukaan ka rate daal do — estimate usi rate se banega. ₹3 aur ₹10 sirf default hain." },
      { q: "Can it count pages in a Word file?", a: "No, PDF only. Convert the Word document to PDF first — most Word versions have Save As PDF — then count it here." },
      { q: "Does it work with password-protected PDFs?", a: "It tries to read the page count even for encrypted PDFs, and often succeeds. If it fails, open the PDF with the password, save an unlocked copy, and count that." },
      { q: "Are blank pages counted?", a: "Yes, every page in the file counts, including blanks. Delete blank pages before printing if the customer does not want to pay for them." },
      { q: "How large a PDF can it handle?", a: "Normal counter PDFs of hundreds of pages work fine. Extremely large files may take a few seconds on a slow computer." },
    ],
    relatedSlugs: ["printing-cost-calculator", "pdf-page-extractor", "delete-pdf-pages", "merge-pdf"],
  },

  "cafe-income-expense-tracker": {
    badgeLabel: "Printing & Cafe Ops",
    h1: "Daily Income & Expense Tracker for Cyber Cafe / Print Shop",
    subtitle:
      "Note the day's kamai and kharcha — print income, paper, toner, recharge — and see income, expense and net profit at a glance.",
    trustPills: ["Saved in This Browser Only", "Income − Expense = Net Profit", "Free Daily Register"],
    workspaceTabs: ["Income / Expense Entry", "Live Net Profit", "Export CSV Backup", "Auto-Saved Ledger"],
    aboutTitle: "About Daily Income & Expense Tracker",
    aboutSubtitle: "A simple digital register for the shop's daily hisaab.",
    aboutIntroHeading: "Din bhar ki kamai, ek nazar me",
    aboutIntroBody:
      "Many small shops run on memory and a paper diary: passport photo income here, a paper ream purchase there, and at month-end nobody knows the real profit. This tracker is a simple ledger — add each income and expense with a short description and amount (today's date is recorded automatically), and the totals for income, expense and net profit update instantly. The register starts empty — no sample entries — and you can export a CSV backup or clear all entries. Entries are saved in this browser's local storage, so closing and reopening the page on the same computer keeps your register intact. It suits a single-counter cyber cafe, CSC point or print shop that wants daily clarity without accounting software.",
    advantagesHeading: "What the controls actually do",
    advantages: [
      "Add entries as Income (+) or Expense (−) with description and amount",
      "Three live totals: total income, total expense, net profit",
      "Newest entry appears on top; delete any row with the trash icon",
      "Ledger auto-saves in this browser's local storage on the same device",
      "Starts empty; each entry is dated automatically, with CSV export and clear-all",
      "No login, no server — shop figures stay on the shop computer",
    ],
    tableHeading: "An example day at the counter",
    tableHeaders: ["Entry", "Type", "Amount"],
    tableRows: [
      { col1: "Passport photos & printouts", col2: "Income", col3: "₹450" },
      { col1: "Online form filling (6 forms)", col2: "Income", col3: "₹600" },
      { col1: "A4 paper ream", col2: "Expense", col3: "₹260" },
      { col1: "Net profit shown by tracker", col2: "Income − Expense", col3: "₹790" },
    ],
    tipText:
      "This register lives only in this browser. Clearing browser history/site data, or switching computer or browser, will erase it — export the CSV backup regularly (and note the day's net profit in a diary) so the record survives.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Daily hisaab without a CA",
            paragraphs: [
              "At closing time the owner adds the day's collections and purchases and sees whether the day actually made money after paper, toner and electricity costs. Over weeks, the habit shows which services earn most — form filling, photos or printouts — and where money leaks. A helper at the counter can maintain entries during the day so the owner reviews one clear total in the evening.",
            ],
          },
        ],
        bullets: [
          "Daily income, expense and net profit at closing time",
          "Tracking paper, toner, lamination pouch purchases",
          "Seeing which services bring the most income",
          "Helper-maintained register the owner can verify",
        ],
      },
      {
        heading: "Settings + Common Problems & Solutions",
        subBlocks: [
          {
            subHeading: "How the ledger behaves",
            paragraphs: [
              "Each entry is stamped with today's date automatically; there are no categories or monthly reports — it is one running list with three totals. Entries need a description and an amount above zero. The register starts empty with no sample entries. Use Export CSV Backup to save the ledger (date, type, description, amount) for Excel or records, and Clear All (with confirmation) to start a fresh register.",
            ],
          },
        ],
        bullets: [
          "Totals look wrong: check for a duplicate or wrong-type entry and delete that row",
          "Wrong amount entered: delete the row and add it again correctly",
          "Need month-wise records: export the CSV regularly and keep it in a spreadsheet",
          "Register empty after browser cleanup: local storage was cleared — restore from your diary backup",
        ],
      },
      {
        heading: "Privacy & Data",
        subBlocks: [
          {
            subHeading: "Saved in this browser's local storage only",
            paragraphs: [
              "Your ledger is stored in this browser's local storage on this computer only. It is not uploaded or synced anywhere; the CSV export is your backup. Clearing browser data deletes it permanently, and another browser or computer will show an empty register. Treat the diary/phone note of daily net profit as your real backup, and use the tracker as the day's working register.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Income Expense Tracker", "Daily Register", "Shop Hisaab", "Net Profit", "Cyber Cafe", "CSC"],
    howToTitle: "How to Maintain the Daily Register",
    howToSubtitle: "Add entries through the day; read net profit at closing.",
    steps: [
      { step: "Step 1", title: "Start from an empty register", desc: "The ledger starts empty — just add your first real entry." },
      { step: "Step 2", title: "Add each income", desc: "Choose Income (+), write a short description and amount, click Add." },
      { step: "Step 3", title: "Add each expense", desc: "Choose Expense (−) for paper, toner, recharge and other kharcha." },
      { step: "Step 4", title: "Note net profit at closing", desc: "Read the net profit total and export the CSV backup (or note it in your diary)." },
    ],
    howToProTip:
      "Pro tip: raat ko dukaan band karne se pehle net profit diary ya phone me note kar lo — browser data clear ho jaye to bhi mahine ka hisaab surakshit rahega.",
    specs: [
      { label: "ENTRY TYPES", value: "Income (+) and Expense (−)", badge: "Simple Ledger" },
      { label: "TOTALS", value: "Income, expense, net profit — live", badge: "Instant" },
      { label: "STORAGE", value: "This browser's local storage only", badge: "On-Device" },
      { label: "EXPORT / BACKUP", value: "Export CSV Backup + Clear All", badge: "CSV" },
      { label: "DATES / REPORTS", value: "Date auto-recorded per entry; no monthly reports", badge: "Dated" },
    ],
    faqs: [
      { q: "Where is my register data saved?", a: "In this browser's local storage on this computer only. It is not uploaded or synced. The same browser on the same PC will show your entries when you return." },
      { q: "Browser history clear karne se data ud jayega kya?", a: "Haan, agar browser ka site data / local storage clear ho gaya to register khali ho jayega aur wapas nahi aayega. Isliye roz raat ko net profit diary ya phone me note karna zaroori hai." },
      { q: "Can I see last month's profit?", a: "Each entry carries its date and can be exported to CSV, but there are no built-in monthly reports. Export the CSV into a spreadsheet to build monthly records." },
      { q: "Does the register start with sample entries?", a: "No — it starts completely empty. Any entries you see are ones saved earlier in this browser; use Clear All to wipe them and start fresh." },
      { q: "Can my helper and I use it on two computers?", a: "No — each browser keeps its own separate register with no syncing. Use one designated counter computer for the ledger." },
      { q: "Is there an export to Excel?", a: "Yes — Export CSV Backup downloads cafe-ledger.csv with date, type, description and amount, which opens directly in Excel or Google Sheets." },
    ],
    relatedSlugs: ["printing-job-order-register", "cash-receipt-generator", "invoice-generator", "discount-profit-loss-calculator"],
  },

  "customer-token-queue-manager": {
    badgeLabel: "Printing & Cafe Ops",
    h1: "Customer Token & Queue Manager for Cyber Cafe Counter",
    subtitle:
      "Issue numbered tokens with customer name and service, then mark each done as their turn finishes — bheed me bhi line fair rahegi.",
    trustPills: ["Runs 100% in Your Browser", "Auto Token Numbers", "Free Counter Tool"],
    workspaceTabs: ["Issue Token Button", "Name + Service Note", "Mark Done / Reopen", "Waiting List View"],
    aboutTitle: "About Customer Token & Queue Manager",
    aboutSubtitle: "A fair line system for rush hours at the counter.",
    aboutIntroHeading: "Token system for bheed wale din",
    aboutIntroBody:
      "On form-filling deadlines, scholarship dates and result days, twenty customers crowd the counter and everyone claims they came first. A token system ends the argument: each customer gets the next number with their name and service noted, and work happens strictly in order. This tool issues tokens starting from the next number automatically, shows the waiting list on screen, and lets you mark each customer done (or reopen if they return with a missing document). Tell the customer their token number verbally or write it on a slip.",
    advantagesHeading: "What the controls actually do",
    advantages: [
      "Issue Token button shows the next number and assigns it in one click",
      "Customer name field (blank becomes 'Customer') and service field, e.g. Online Form",
      "Waiting tokens shown highlighted; done tokens fade so the queue is clear",
      "Mark Done / Reopen toggle for each token",
      "Token numbers keep increasing — no repeats, even after a refresh",
      "Starts empty with numbering from #1; queue is saved in this browser (localStorage)",
    ],
    tableHeading: "How a rush hour flows",
    tableHeaders: ["Step", "Operator action", "Customer sees"],
    tableRows: [
      { col1: "Customer arrives", col2: "Name + service, Issue Token", col3: "Their number, e.g. #5" },
      { col1: "Waiting", col2: "Work in number order", col3: "Queue moving fairly on screen" },
      { col1: "Work finished", col2: "Mark Done", col3: "Next number called" },
      { col1: "Document missing", col2: "Reopen when they return", col3: "Token active again" },
    ],
    tipText:
      "The queue and numbering are saved in this browser (localStorage), so a refresh or tab close does not lose them. Clearing browser data or using another computer/browser starts fresh — paper slips are still a good backup during rush.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Days when the counter is surrounded",
            paragraphs: [
              "Scholarship and exam-form last dates, Aadhaar correction camps, and result-day print rushes all create the same scene: a crowd, one operator, and disputes about order. Issuing tokens calms the shop — customers can sit or step out and return near their number. The service note (Aadhaar Print, Online Form, Photo) also lets you batch similar jobs and prepare documents in advance.",
            ],
          },
        ],
        bullets: [
          "Form-filling and scholarship deadline rush",
          "Aadhaar / PAN service queues at CSC points",
          "Result-day and admit-card print crowds",
          "Any day with more customers than counter seats",
        ],
      },
      {
        heading: "Settings + Common Problems & Solutions",
        subBlocks: [
          {
            subHeading: "Saved queue and limits",
            paragraphs: [
              "The queue starts empty, numbering begins at #1, and both are persisted in this browser's local storage — refresh, crash or tab close keeps the list and the next number. Use Clear Completed to remove done tokens, or Reset Queue & Numbering (with confirmation) to start again from #1. There is no print-slip button or sound alert; mark unwanted tokens Done to clear them from the active queue.",
            ],
          },
        ],
        bullets: [
          "Queue empty on a different PC/browser: the saved queue lives only in the original browser",
          "Wrong name typed: the token still works by number; correct it verbally with the customer",
          "Customer left without service: Mark Done so the queue moves on",
          "Want numbering back to 1: use Reset Queue & Numbering at the start of the day",
        ],
      },
      {
        heading: "Privacy & Data",
        subBlocks: [
          {
            subHeading: "Names stay in this browser",
            paragraphs: [
              "Customer names and services are saved only in this browser's local storage on this computer — nothing is uploaded or synced. Clear completed tokens or reset the queue at day end so names do not linger on a shared PC.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Token System", "Queue Manager", "Customer Token", "Cyber Cafe", "CSC Counter", "Bheed Management"],
    howToTitle: "How to Run a Token Queue",
    howToSubtitle: "Issue, call in order, mark done.",
    steps: [
      { step: "Step 1", title: "Enter name and service", desc: "Type the customer's name and work, e.g. Online Form." },
      { step: "Step 2", title: "Click Issue Token", desc: "The next number is assigned; tell it to the customer or write a slip." },
      { step: "Step 3", title: "Call numbers in order", desc: "Work through the highlighted waiting list from the top." },
      { step: "Step 4", title: "Mark Done", desc: "Tap Mark Done as each job finishes; Reopen if the customer returns." },
    ],
    howToProTip:
      "Pro tip: token number bolne ke saath kagaz ki chhoti slip par likh kar de do — queue browser me save rehti hai, aur slip customer ke paas saboot bhi rehta hai.",
    specs: [
      { label: "NUMBERING", value: "Auto-increasing from #1, resettable", badge: "Sequential" },
      { label: "TOKEN FIELDS", value: "Customer name + service", badge: "Noted" },
      { label: "STATES", value: "Waiting / Done, with Reopen", badge: "Toggle" },
      { label: "STORAGE", value: "Saved in this browser (localStorage)", badge: "Survives Refresh" },
      { label: "PRINT SLIP", value: "Not included — write numbers manually", badge: "Manual" },
    ],
    faqs: [
      { q: "What happens if I refresh the page?", a: "Nothing is lost — the queue and next token number are saved in this browser's local storage and restored on refresh. Clearing browser data or switching computer/browser starts fresh." },
      { q: "Token number 1 se shuru kyun nahi hota?", a: "Numbering #1 se shuru hoti hai aur har customer ko agla number milta hai, repeat nahi hota. Din ki shuruaat me Reset Queue & Numbering se dobara #1 par la sakte ho." },
      { q: "Can I print token slips?", a: "There is no print button. Write the number on a small paper slip or tell the customer verbally; the screen list is your master queue." },
      { q: "How do I remove a token issued by mistake?", a: "Mark it Done — it fades out of the active queue. There is no delete option, which also prevents accidental loss of real tokens." },
      { q: "Is customer data saved anywhere?", a: "Only in this browser's local storage on this computer, so the queue survives refresh. Nothing is uploaded; reset the queue at day end to clear names." },
      { q: "Can two counters share one queue?", a: "No, each browser tab has its own queue. Run one master queue on the main counter computer." },
    ],
    relatedSlugs: ["printing-job-order-register", "computer-usage-timer", "cafe-income-expense-tracker", "random-uuid-generator"],
  },

  "printing-job-order-register": {
    badgeLabel: "Printing & Cafe Ops",
    h1: "Print & Job Order Register — Track Orders, Paid / Pending",
    subtitle:
      "Note every print and form job with customer name and fee, and flip each between PENDING and PAID so no udhaar is forgotten.",
    trustPills: ["Runs 100% in Your Browser", "Paid / Pending Toggle", "Free Order Register"],
    workspaceTabs: ["Add Job Entry", "Customer + Task + Fee", "PAID / PENDING Toggle", "Newest Job on Top"],
    aboutTitle: "About Print & Job Order Register",
    aboutSubtitle: "Kaam aur payment, dono ka record ek jagah.",
    aboutIntroHeading: "No more 'bhaiya, paisa de diya tha' confusion",
    aboutIntroBody:
      "Counter work runs on trust: a customer leaves a project for spiral binding, another promises to pay after collecting prints, and by evening nobody remembers who paid. This register records each job — customer name, the work, and the fee — with a clear PENDING or PAID status you flip when money is received. New jobs appear on top, so the day's pending list is always visible. It suits print shops, cyber cafes and CSC points handling walk-in jobs through the day.",
    advantagesHeading: "What the controls actually do",
    advantages: [
      "Add Job with customer name (blank becomes 'Walk-in'), task and fee in ₹",
      "Every job starts as PENDING in red; click to flip to PAID in green",
      "Click again to flip back if marked paid by mistake",
      "Newest job on top, so recent orders are easy to find",
      "Starts empty; jobs are saved in this browser (localStorage) across refreshes",
      "Pending-amount and collected totals shown; wrong entries can be deleted",
    ],
    tableHeading: "A day in the register",
    tableHeaders: ["Customer", "Job", "Status"],
    tableRows: [
      { col1: "Suresh", col2: "20 colour prints + spiral — ₹230", col3: "PENDING" },
      { col1: "Priya", col2: "Passport photos 8 copies — ₹100", col3: "PAID" },
      { col1: "Walk-in", col2: "Aadhaar PVC print — ₹80", col3: "PENDING" },
      { col1: "Rahul", col2: "Exam form filling — ₹150", col3: "PAID" },
    ],
    tipText:
      "Jobs are saved in this browser (localStorage), so refreshing or closing the tab does not erase them. Clearing browser data or using another computer/browser starts empty — still note big pending amounts in your diary as backup.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Jobs that leave the counter unpaid",
            paragraphs: [
              "Project binding, bulk printing and form-filling often finish after the customer steps out; the register holds the job and fee until they return and pay. At day end, scanning the red PENDING rows tells you exactly how much udhaar is outstanding and from whom. When a helper runs the counter, the owner can verify collections against PAID entries instead of relying on memory.",
            ],
          },
        ],
        bullets: [
          "Print and binding orders collected later",
          "Form-filling fees pending till submission",
          "Day-end udhaar (pending payment) review",
          "Helper collections verified by the owner",
        ],
      },
      {
        heading: "Settings + Common Problems & Solutions",
        subBlocks: [
          {
            subHeading: "Saved register and limits",
            paragraphs: [
              "The register starts empty and jobs are persisted in this browser's local storage, so refresh or tab close keeps them. Pending-amount and collected totals are shown above the list, and a wrong entry can be deleted with the trash icon (there is no edit — delete and re-add). A task description is required to add a job; customer name defaults to Walk-in and fee defaults to ₹50 if unchanged.",
            ],
          },
        ],
        bullets: [
          "Register empty on another PC/browser: saved jobs live only in the original browser",
          "Wrong fee typed: delete the entry with the trash icon and add it again correctly",
          "Pending total: shown automatically above the list, with collected amount",
          "Customer name unknown: leave blank; it records as Walk-in with the task noted",
        ],
      },
      {
        heading: "Privacy & Data",
        subBlocks: [
          {
            subHeading: "Customer jobs stay in this browser",
            paragraphs: [
              "Names, tasks and fees are saved only in this browser's local storage on this computer — nothing is uploaded or synced. Delete finished jobs periodically so customer details do not linger on a shared PC, and keep a diary note of large pending amounts.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Job Register", "Order Register", "Paid Pending", "Udhaar Record", "Print Shop", "Cyber Cafe"],
    howToTitle: "How to Use the Job Order Register",
    howToSubtitle: "Add the job when it arrives; flip to PAID when money comes.",
    steps: [
      { step: "Step 1", title: "Enter customer and job", desc: "Name, task (e.g. 20 colour prints + spiral) and fee." },
      { step: "Step 2", title: "Click Add Job", desc: "The job appears on top marked PENDING." },
      { step: "Step 3", title: "Flip to PAID on payment", desc: "Click the PENDING button when the customer pays; it turns green PAID." },
      { step: "Step 4", title: "Review pending at closing", desc: "Check the pending-amount total and red PENDING jobs before shutting the shop." },
    ],
    howToProTip:
      "Pro tip: jo kaam udhaar par jaye, use turant register me daal do — shaam ko laal PENDING wali list dekh kar hi pata chal jata hai kis-kis se paisa lena hai.",
    specs: [
      { label: "JOB FIELDS", value: "Customer, task, fee (₹)", badge: "Noted" },
      { label: "STATUS", value: "PENDING / PAID toggle", badge: "One Click" },
      { label: "ORDER", value: "Newest job on top", badge: "Recent First" },
      { label: "STORAGE", value: "Saved in this browser (localStorage)", badge: "Survives Refresh" },
      { label: "TOTALS", value: "Pending amount + collected shown live", badge: "Automatic" },
    ],
    faqs: [
      { q: "Are my job entries saved after closing the tab?", a: "Yes — jobs are saved in this browser's local storage on this computer and restored when you return. Clearing browser data or using another browser/computer starts empty." },
      { q: "Udhaar ka total kaise pata chalega?", a: "List ke upar pending amount aur collected amount dono automatic dikhte hain — laal PENDING jobs ka total alag se jodne ki zaroorat nahi." },
      { q: "Can I edit or delete a wrong entry?", a: "Delete it with the trash icon and add it again correctly. There is no in-place edit." },
      { q: "Does the register start with a sample job?", a: "No — it starts empty. Any jobs shown are ones saved earlier in this browser; delete them if you want a clean start." },
      { q: "Does it record dates or phone numbers?", a: "No — only customer, task, fee and paid status. Add a phone number inside the task text if you need it, e.g. 'PVC print, mob 98xxxxxx'." },
      { q: "Is customer data uploaded anywhere?", a: "No. Everything stays in this browser's local storage on this computer; nothing is uploaded or synced." },
    ],
    relatedSlugs: ["cafe-income-expense-tracker", "customer-token-queue-manager", "printing-cost-calculator", "cash-receipt-generator"],
  },

  "computer-usage-timer": {
    badgeLabel: "Printing & Cafe Ops",
    h1: "PC / Computer Usage Timer with Auto Bill Calculator",
    subtitle:
      "Run timers for three shop computers at your editable hourly rate (default ₹40) and see each customer's running bill in rupees — start, pause, reset per PC.",
    trustPills: ["Runs 100% in Your Browser", "3 PCs at Once", "Live Bill in ₹"],
    workspaceTabs: ["PC-1 / PC-2 / PC-3 Timers", "Start & Pause per PC", "Editable Rate per PC", "Survives Refresh"],
    aboutTitle: "About PC / Computer Usage Timer",
    aboutSubtitle: "PC time charge ka hisaab, bina ghadi dekhe.",
    aboutIntroHeading: "Fair billing for customers who rent a computer",
    aboutIntroBody:
      "In many cyber cafes customers rent a PC by time — filling forms, checking results, typing documents — and billing disputes start when start time is noted on paper and forgotten. This timer tracks three computers (PC-1, PC-2, PC-3) independently: press play when the customer sits, pause if they step away, and the bill at that PC's hourly rate (default ₹40, editable per PC) updates every second. Timers use real clock time and are saved in this browser, so a refresh does not lose a running session. At the end, read the amount, collect payment, and reset for the next customer. Both sides see the same clock, so charges feel fair.",
    advantagesHeading: "What the controls actually do",
    advantages: [
      "Three independent timers labelled PC-1, PC-2 and PC-3",
      "Play / pause button per PC — pause while the customer fetches documents",
      "Elapsed time shown as minutes:seconds, updating every second",
      "Bill calculated pro-rata at each PC's editable rate (default ₹40/hour) and shown live in ₹",
      "Reset button zeroes time and stops the timer after payment",
      "Runs in the browser tab — no software install on the counter PC",
    ],
    tableHeading: "Bill at the default ₹40 per hour",
    tableHeaders: ["Usage time", "Bill shown", "Typical work"],
    tableRows: [
      { col1: "15 minutes", col2: "₹10.00", col3: "Result check, quick form" },
      { col1: "30 minutes", col2: "₹20.00", col3: "Email, document typing" },
      { col1: "45 minutes", col2: "₹30.00", col3: "Full online form with uploads" },
      { col1: "1 hour", col2: "₹40.00", col3: "Project work, browsing session" },
    ],
    tipText:
      "Each PC's hourly rate is editable (default ₹40) and timers are saved in this browser using real clock time — refreshing or reopening the page keeps elapsed time and bill intact, even for a running PC.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Time-based PC rental at the counter",
            paragraphs: [
              "Students renting a PC for form filling, online classes or project typing are billed exactly for minutes used instead of a rounded guess. Pausing during document or OTP waits keeps the charge fair and customers happy. With three timers, one operator manages the whole row of PCs from the counter screen without walking over to check each machine.",
            ],
          },
        ],
        bullets: [
          "PC rental billing by the minute",
          "Form-filling sessions with OTP/document pauses",
          "Managing three customer PCs from one screen",
          "Ending 'kitni der hui' billing arguments",
        ],
      },
      {
        heading: "Settings + Common Problems & Solutions",
        subBlocks: [
          {
            subHeading: "Editable rate and saved timers",
            paragraphs: [
              "Each PC has its own editable hourly rate (default ₹40), so shops charging ₹30 or ₹60 — or different rates per machine — can set it directly. Timers use wall-clock timestamps and are persisted in this browser's local storage, so refresh, crash or tab close does not under-count usage; a running timer keeps counting while the page is closed. Clearing browser data or switching computer/browser resets them. There is no minimum charge or rounding; apply your shop's minimum (e.g. ₹10) verbally.",
            ],
          },
        ],
        bullets: [
          "My rate is ₹60/hour: type 60 into that PC's rate box and the bill updates",
          "Timer looks wrong after reopening: a running PC kept counting in real time — pause it when the customer leaves",
          "Customer used 4 minutes only: apply your minimum charge; the tool shows exact pro-rata",
          "More than 3 PCs in shop: track extra PCs on paper or a second device (tabs share the same saved timers)"
        ],
      },
      {
        heading: "Privacy & Data",
        subBlocks: [
          {
            subHeading: "No customer data involved",
            paragraphs: [
              "Timers hold only elapsed time and rate per PC, saved in this browser's local storage so sessions survive refresh. No names or usage details are recorded or uploaded.",
            ],
          },
        ],
      },
    ],
    focusTags: ["PC Timer", "Computer Usage Bill", "Cyber Cafe Billing", "Time Charge", "PC Rent"],
    howToTitle: "How to Bill PC Usage Time",
    howToSubtitle: "Play on sitting, pause on breaks, reset after payment.",
    steps: [
      { step: "Step 1", title: "Press play for that PC", desc: "Start PC-1, PC-2 or PC-3 when the customer sits down." },
      { step: "Step 2", title: "Pause during breaks", desc: "Pause while the customer waits for OTP or fetches documents." },
      { step: "Step 3", title: "Read the bill", desc: "Elapsed time and ₹ bill at that PC's rate are shown live." },
      { step: "Step 4", title: "Collect and reset", desc: "Take payment, then reset that PC for the next customer." },
    ],
    howToProTip:
      "Pro tip: customer ke baithte hi timer chalu karke screen ki taraf ishara kar do — dono ko time dikhta rehta hai to bill par behes hi nahi hoti.",
    specs: [
      { label: "PCS TRACKED", value: "3 (PC-1, PC-2, PC-3)", badge: "Independent" },
      { label: "RATE", value: "Editable per PC, default ₹40/hour, pro-rata", badge: "Your Rate" },
      { label: "CONTROLS", value: "Play / pause / reset per PC", badge: "Per PC" },
      { label: "DISPLAY", value: "Minutes:seconds + live ₹ bill", badge: "Real-Time" },
      { label: "STORAGE", value: "Saved in this browser — survives refresh", badge: "Persistent" },
    ],
    faqs: [
      { q: "Can I change the ₹40 per hour rate?", a: "Yes — each PC has an editable rate box (default ₹40/hour). Type your shop rate and the live bill recalculates pro-rata." },
      { q: "Page refresh ho gaya, timer zero ho gaya — ab kya?", a: "Koi baat nahi — timers is browser me save rehte hain aur real clock time se chalte hain, refresh ke baad bhi elapsed time aur bill waisa hi milega. Bas customer ke jaane par pause/reset karna mat bhoolo." },
      { q: "Is there a minimum charge?", a: "The tool bills exact pro-rata time with no minimum. Apply your shop's minimum charge (commonly ₹10) verbally for very short use." },
      { q: "Can I track more than three computers?", a: "Three timers are built in and saved in this browser. Extra PCs need paper tracking or a second device." },
      { q: "Does pausing stop the bill?", a: "Yes. Pause freezes both the clock and the bill until you press play again — useful during OTP or document waits." },
      { q: "Is any data saved or uploaded?", a: "No names are recorded. Only elapsed time and rate per PC are saved in this browser's local storage; nothing is uploaded." },
    ],
    relatedSlugs: ["customer-token-queue-manager", "stopwatch-countdown-timer", "cafe-income-expense-tracker", "time-hours-calculator"],
  },

  "digital-clock-world-clock": {
    badgeLabel: "Time & System Utilities",
    h1: "Digital Clock & World Clock — Live IST, London, New York, Dubai, Tokyo",
    subtitle:
      "A big live India Standard Time clock with current time in London, New York, Dubai and Tokyo — handy before calling abroad or joining online classes.",
    trustPills: ["Live Every Second", "IST + 4 World Cities", "Free, No Sign-Up"],
    workspaceTabs: ["Big IST Clock", "London Time", "New York Time", "Dubai & Tokyo Time"],
    aboutTitle: "About Digital & World Clock",
    aboutSubtitle: "Sahi samay, India aur duniya bhar ka.",
    aboutIntroHeading: "One screen for shop time and world time",
    aboutIntroBody:
      "Cyber cafes field constant time questions: a customer wants to call a son in Dubai, a student has an online class with a US tutor, a form deadline is in IST. This page shows a large live IST clock (Asia/Kolkata) updating every second, with London, New York, Dubai and Tokyo times below. Times are calculated by your browser from your device clock, including daylight-saving changes in London and New York, so set your device time correctly for accurate results.",
    advantagesHeading: "What the display actually shows",
    advantages: [
      "Large IST clock with seconds, updating every second",
      "Today's date under the main clock",
      "London (GMT/BST) current time",
      "New York (EST/EDT) current time",
      "Dubai (GST) and Tokyo (JST) current times",
      "Daylight-saving handled automatically by the browser's time-zone data",
    ],
    tableHeading: "Time difference from IST",
    tableHeaders: ["City", "Difference from IST", "Typical reason to check"],
    tableRows: [
      { col1: "Dubai", col2: "1.5 hours behind IST", col3: "Calling family working in the Gulf" },
      { col1: "London", col2: "4.5–5.5 hours behind (seasonal)", col3: "UK university / office calls" },
      { col1: "New York", col2: "9.5–10.5 hours behind (seasonal)", col3: "US online classes, client meetings" },
      { col1: "Tokyo", col2: "3.5 hours ahead of IST", col3: "Japan work or study schedules" },
    ],
    tipText:
      "The clock trusts your device's system time. If your PC clock is wrong, every city shown will be wrong by the same amount — enable automatic time sync in device settings.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Counter questions this answers",
            paragraphs: [
              "Before an international call, check whether it is a reasonable hour in Dubai or New York instead of waking someone at 3 a.m. Students confirm online class timings given in EST or GMT against IST. Shop owners keep the big IST clock open on the counter screen during form deadlines, where submission cut-offs are strict to the minute. Travellers and visa applicants sanity-check flight and appointment times across zones.",
            ],
          },
        ],
        bullets: [
          "Timing calls to family in Gulf, UK or USA",
          "Converting online class / webinar timings to IST",
          "Watching IST during form submission deadlines",
          "Counter display clock for the shop",
        ],
      },
      {
        heading: "Settings + Common Problems & Solutions",
        subBlocks: [
          {
            subHeading: "Accuracy depends on your device",
            paragraphs: [
              "Times are computed from your device clock using the browser's built-in time-zone database, which includes daylight-saving rules for London and New York — the IST difference therefore changes by an hour in summer, which is correct. The date line under the clock shows your device's local date. There is no alarm, stopwatch or custom city option here; use the Stopwatch & Countdown tool for timing, and the Time Zone Converter for converting a specific future date and time.",
            ],
          },
        ],
        bullets: [
          "All times look shifted: fix the device clock or enable automatic sync",
          "London difference changed: daylight saving started/ended — this is expected",
          "Need another city: use the Time Zone Converter tool for specific conversions",
          "Need an alarm: this is a display clock only; use your phone alarm",
        ],
      },
      {
        heading: "Privacy & Data",
        subBlocks: [
          {
            subHeading: "Nothing collected",
            paragraphs: [
              "The clock reads your device time locally. No location is requested, nothing is uploaded, and nothing is stored.",
            ],
          },
        ],
      },
    ],
    focusTags: ["World Clock", "IST Time", "Digital Clock", "Dubai Time", "New York Time", "London Time"],
    howToTitle: "How to Use the World Clock",
    howToSubtitle: "Open the page; times update every second.",
    steps: [
      { step: "Step 1", title: "Read the big IST clock", desc: "Current India time with seconds is shown at the top." },
      { step: "Step 2", title: "Check the city you need", desc: "London, New York, Dubai and Tokyo times are listed below." },
      { step: "Step 3", title: "Decide if it is a good hour", desc: "Avoid calling when the other city shows late night or early morning." },
      { step: "Step 4", title: "Keep it open if needed", desc: "Leave the tab open as a counter clock during deadline rush." },
    ],
    howToProTip:
      "Pro tip: videsh call karne se pehle wahan ka time dekh lo — Dubai humse sirf dedh ghanta peeche hai, lekin New York me usi waqt raat ke 2 baje ho sakte hain.",
    specs: [
      { label: "MAIN CLOCK", value: "IST (Asia/Kolkata), with seconds", badge: "Live" },
      { label: "WORLD CITIES", value: "London, New York, Dubai, Tokyo", badge: "4 Cities" },
      { label: "UPDATE RATE", value: "Every 1 second", badge: "Real-Time" },
      { label: "DAYLIGHT SAVING", value: "Automatic via browser time-zone data", badge: "Handled" },
      { label: "SOURCE", value: "Your device clock — keep it synced", badge: "Local" },
    ],
    faqs: [
      { q: "Is the IST time accurate?", a: "It is as accurate as your device clock, converted to Asia/Kolkata time. Enable automatic time sync on your device for second-level accuracy." },
      { q: "Dubai me abhi kya time hoga?", a: "Dubai IST se dedh ghanta (1.5 hours) peeche hai. Upar Dubai wala box live time dikhata hai — India me shaam 7 baje hain to Dubai me 5:30 honge." },
      { q: "Why did the London time difference change?", a: "London moves clocks forward in summer (BST) and back in winter (GMT). The browser applies this automatically, so the gap from IST changes between 4.5 and 5.5 hours during the year." },
      { q: "Can I add more cities?", a: "This page shows four fixed cities. For other places or a specific future date, use the Time Zone Converter tool." },
      { q: "Does it have an alarm?", a: "No, it is a display clock. Use the Stopwatch & Countdown tool for timing, or your phone for alarms." },
      { q: "Does it need my location?", a: "No location permission is asked. City times are calculated from your device clock and standard time-zone rules." },
    ],
    relatedSlugs: ["timezone-converter", "stopwatch-countdown-timer", "holiday-calendar", "computer-usage-timer"],
  },

  "stopwatch-countdown-timer": {
    badgeLabel: "Time & System Utilities",
    h1: "Online Stopwatch & Countdown Timer — Set Your Own Minutes",
    subtitle:
      "A stopwatch with tenth-of-a-second display for timing tasks, plus a countdown you can set to any minutes (default 5) for breaks, tests and counter turns.",
    trustPills: ["Runs 100% in Your Browser", "0.1s Stopwatch Display", "Free, No Sign-Up"],
    workspaceTabs: ["Stopwatch Start / Pause", "Stopwatch Reset", "Custom Countdown Minutes", "Countdown Pause / Reset"],
    aboutTitle: "About Stopwatch & Countdown Timer",
    aboutSubtitle: "Time measure karo, ya apne minutes ka countdown set karo.",
    aboutIntroHeading: "Two timers for study, sport and the counter",
    aboutIntroBody:
      "Students timing mock-test sections, a shop giving each customer a fair PC turn, or anyone timing a typing test needs a stopwatch that starts instantly without installing an app. This page pairs a stopwatch showing tenths of a second with a countdown you set to any whole minutes from 1 to 1440 (5 minutes by default). Both run side by side in the browser, each with its own start/pause and reset, so a study session and a break timer can run together.",
    advantagesHeading: "What the controls actually do",
    advantages: [
      "Stopwatch displays elapsed seconds to one decimal place (e.g. 42.7s)",
      "Stopwatch Start/Pause and Reset buttons",
      "Countdown minutes are customisable (1–1440, default 5) with a Set button",
      "Countdown Reset returns it to your set duration; a 'Countdown finished!' status shows at zero",
      "Both timers can run at the same time independently",
      "Fully local — no account, no data collected",
    ],
    tableHeading: "Which timer for which job",
    tableHeaders: ["Need", "Use", "Notes"],
    tableRows: [
      { col1: "Mock test / typing speed practice", col2: "Stopwatch", col3: "Pause between sections, reset to retry" },
      { col1: "5-minute PC turn during rush", col2: "Countdown", col3: "Fair, visible limit for each customer" },
      { col1: "Short break / tea timer", col2: "Countdown", col3: "Set 10 or 15 minutes; reset for the next round" },
      { col1: "Exercise or race timing", col2: "Stopwatch", col3: "Tenth-second display; no lap feature" },
    ],
    tipText:
      "Set any countdown duration in minutes (1–1440) and press Set before starting. There is no alarm sound at zero — a 'Countdown finished!' status appears instead, so keep the display in view or use a phone timer when you need a beep.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Study, counter and daily timing",
            paragraphs: [
              "Exam aspirants time each mock-test section with the stopwatch to build speed. During rush, a visible countdown (5 minutes, or whatever turn length you set) gives every customer an equal PC turn for quick work like result checking. Teachers run timed classroom activities, and home users time boiling, exercise sets or rest breaks without unlocking a phone app.",
            ],
          },
        ],
        bullets: [
          "Mock test and typing practice timing",
          "Equal timed PC turns during counter rush",
          "Classroom activities and quiz rounds",
          "Exercise sets, breaks and kitchen timing",
        ],
      },
      {
        heading: "Settings + Common Problems & Solutions",
        subBlocks: [
          {
            subHeading: "Precision and limits, honestly",
            paragraphs: [
              "The stopwatch updates every 100 milliseconds and shows one decimal place; over long runs, browser timer throttling in a background tab can make it drift slightly, so keep the tab visible for accurate timing. There is no lap/split feature. The countdown duration is set in whole minutes (1–1440, default 5) with the Set button; at zero it stops and shows a 'Countdown finished!' status, with no sound. Refreshing the page resets both timers.",
            ],
          },
        ],
        bullets: [
          "Need 10 or 25 minutes: type the minutes, press Set, then Start",
          "Timer slowed in background tab: keep the tab active and visible while timing",
          "No beep at zero: a 'Countdown finished!' status shows — watch the display for it",
          "Lost the time after refresh: timers are session-only and restart from zero/default 5:00"
        ],
      },
      {
        heading: "Privacy & Data",
        subBlocks: [
          {
            subHeading: "Nothing recorded",
            paragraphs: [
              "Timing happens locally in the page. No times are saved, uploaded or shared, and closing the tab clears both timers.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Stopwatch", "Countdown Timer", "Custom Timer", "Mock Test Timer", "Online Timer"],
    howToTitle: "How to Use the Stopwatch and Countdown",
    howToSubtitle: "Start, pause, reset — separately for each timer.",
    steps: [
      { step: "Step 1", title: "Start the stopwatch", desc: "Click Start; elapsed time shows in seconds with tenths." },
      { step: "Step 2", title: "Pause or reset", desc: "Pause to hold the time, Reset to return to 0.0s." },
      { step: "Step 3", title: "Set and start the countdown", desc: "Type the minutes (default 5), press Set, then Start for a timed turn or break." },
      { step: "Step 4", title: "Reset for the next round", desc: "Reset restores your set duration for the next customer or activity." },
    ],
    howToProTip:
      "Pro tip: bheed me har customer ko set kiya hua countdown (jaise 5 minute) dikha kar PC turn do — sabko barabar time milta hai aur line jaldi aage badhti hai.",
    specs: [
      { label: "STOPWATCH DISPLAY", value: "Seconds to 0.1s", badge: "Tenths" },
      { label: "COUNTDOWN", value: "Custom 1–1440 minutes (default 5), finish status shown", badge: "Set Your Minutes" },
      { label: "LAP / SPLIT", value: "Not included", badge: "Simple" },
      { label: "ALARM SOUND", value: "None — 'Countdown finished!' status at zero", badge: "Watch Display" },
      { label: "STORAGE", value: "None — refresh resets both", badge: "Session Only" },
    ],
    faqs: [
      { q: "Can I set the countdown to 10 or 25 minutes?", a: "Yes — type any whole minutes from 1 to 1440 in the countdown box, press Set, then Start. Reset returns to that set duration." },
      { q: "Countdown khatm hone par awaaz aayegi kya?", a: "Beep ya alarm nahi hai, lekin zero par 'Countdown finished!' status dikh jata hai. Screen par nazar rakho, ya awaaz chahiye to phone ka timer use karo." },
      { q: "How accurate is the stopwatch?", a: "It updates every tenth of a second and is accurate for study and casual timing while the tab stays visible. Background tabs can be throttled by the browser and drift slightly." },
      { q: "Does the stopwatch have lap times?", a: "No lap or split feature. Note intermediate times manually, or reset between rounds." },
      { q: "Can both timers run together?", a: "Yes, the stopwatch and countdown are independent and can run at the same time." },
      { q: "Is anything saved?", a: "No. Refreshing or closing the tab resets both timers." },
    ],
    relatedSlugs: ["digital-clock-world-clock", "computer-usage-timer", "typing-speed-test", "timezone-converter"],
  },

  "timezone-converter": {
    badgeLabel: "Time & System Utilities",
    h1: "Time Zone Converter — IST to New York, London, Dubai, Singapore, Tokyo",
    subtitle:
      "Pick a date and time and instantly see what it will be in New York, London, Dubai, Singapore or Tokyo — daylight saving handled automatically.",
    trustPills: ["Runs 100% in Your Browser", "Daylight Saving Automatic", "Free, No Sign-Up"],
    workspaceTabs: ["Date & Time Picker", "5 Target Cities", "Instant Converted Time", "DST-Aware Results"],
    aboutTitle: "About Time Zone Converter",
    aboutSubtitle: "Meeting ya class ka time, dusre desh me kitna hoga?",
    aboutIntroHeading: "Convert a specific date and time, not just 'now'",
    aboutIntroBody:
      "A webinar announced for 9 a.m. New York time, a client call fixed for London afternoon, a flight landing in Dubai — the question is always what that moment is in the other zone, on that specific date. This converter takes the date and time you pick (in your device's local time zone, which for most users here is IST) and shows the same moment in your chosen city. Because it uses the browser's time-zone database, daylight-saving shifts in New York and London are applied for the exact date selected.",
    advantagesHeading: "What the controls actually do",
    advantages: [
      "Date-time picker for any past or future moment",
      "Target city dropdown: New York, London, Dubai, Singapore, Tokyo",
      "Converted date and time shown instantly in Indian date format",
      "Daylight saving (EST/EDT, GMT/BST) applied automatically per date",
      "Works for scheduling ahead — next week's meeting, not just today",
      "Fully local calculation; nothing is uploaded",
    ],
    tableHeading: "IST to other cities (typical)",
    tableHeaders: ["City", "IST 12:00 noon becomes", "Note"],
    tableRows: [
      { col1: "Dubai (GST)", col2: "10:30 a.m. same day", col3: "Always 1.5 hours behind IST" },
      { col1: "Singapore (SGT)", col2: "2:30 p.m. same day", col3: "Always 2.5 hours ahead of IST" },
      { col1: "Tokyo (JST)", col2: "3:30 p.m. same day", col3: "Always 3.5 hours ahead of IST" },
      { col1: "New York (EST/EDT)", col2: "1:30 or 2:30 a.m. same day", col3: "Depends on daylight saving" },
    ],
    tipText:
      "The time you enter is read in your device's local time zone. If your device is set to IST, you are converting from IST; if the device is set to another zone, results shift accordingly — check device settings if a conversion looks off.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Scheduling across countries",
            paragraphs: [
              "Freelancers fixing a call with a US or UK client convert IST evening to the client's morning before confirming. Students check what a 9 a.m. EST webinar means in India on that date, including whether daylight saving is active. Families plan video calls with relatives in Dubai or Singapore at an hour that suits both sides. Travellers work out arrival-day plans from landing times in Tokyo or Dubai.",
            ],
          },
        ],
        bullets: [
          "Client meetings with US/UK time zones",
          "Webinar and online class timings in IST",
          "Family video calls across Gulf and Singapore",
          "Flight and travel schedule planning",
        ],
      },
      {
        heading: "Settings + Common Problems & Solutions",
        subBlocks: [
          {
            subHeading: "Direction of conversion and date changes",
            paragraphs: [
              "Conversion runs from your device's local zone to the selected city. To convert the other way — say a New York time into IST — use trial: adjust the input until the New York result matches the announced time, then read your input as IST; or use the World Clock for current times. Watch the date in the result: converting IST morning to New York often lands on the previous calendar day, which is correct, not an error.",
            ],
          },
        ],
        bullets: [
          "Result shows previous date: correct for New York/London conversions from IST morning",
          "Conversion looks one hour off: daylight saving changed between dates — the tool already accounts for it",
          "Device not set to IST: input is read in device zone, so fix device settings first",
          "Need a city not listed: only five target cities are available here",
        ],
      },
      {
        heading: "Privacy & Data",
        subBlocks: [
          {
            subHeading: "Local calculation only",
            paragraphs: [
              "Date conversion uses your browser's built-in time-zone data. Nothing is uploaded, saved or tracked.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Time Zone Converter", "IST to EST", "IST to GST", "World Time", "Meeting Planner"],
    howToTitle: "How to Convert a Time Zone",
    howToSubtitle: "Pick the moment, pick the city, read the result.",
    steps: [
      { step: "Step 1", title: "Pick date and time", desc: "Enter the moment in your local time (IST for most users)." },
      { step: "Step 2", title: "Choose the target city", desc: "New York, London, Dubai, Singapore or Tokyo." },
      { step: "Step 3", title: "Read converted time", desc: "The same moment in that city appears instantly, with date." },
      { step: "Step 4", title: "Confirm before scheduling", desc: "Check the date as well as the hour before fixing a meeting or call." },
    ],
    howToProTip:
      "Pro tip: meeting fix karte time dono time likh kar bhejo — '7 PM IST / 9:30 AM EST' — dusri taraf wale ko conversion ki galti ki gunjaish hi nahi rehti.",
    specs: [
      { label: "INPUT", value: "Date + time in device local zone", badge: "Any Date" },
      { label: "TARGET CITIES", value: "New York, London, Dubai, Singapore, Tokyo", badge: "5 Cities" },
      { label: "DAYLIGHT SAVING", value: "Automatic per selected date", badge: "DST-Aware" },
      { label: "OUTPUT", value: "Converted date + time, instant", badge: "Live" },
      { label: "STORAGE", value: "None — nothing saved", badge: "Private" },
    ],
    faqs: [
      { q: "Am I converting from IST?", a: "The input is read in your device's local time zone. If your device is set to IST (Asia/Kolkata), as most Indian devices are, then yes — you are converting from IST to the selected city." },
      { q: "New York me date ek din peeche kyun dikh rahi hai?", a: "Kyunki New York IST se lagbhag saade nau-dus ghante peeche hai. India me subah ke 10 baje hain to New York me usi pal pichli raat ke 12:30 baje hote hain — date peeche dikhna sahi hai, galti nahi." },
      { q: "Does it handle daylight saving time?", a: "Yes. New York (EST/EDT) and London (GMT/BST) offsets are chosen by the browser's time-zone database for the exact date you pick." },
      { q: "Can I convert from New York time to IST?", a: "The tool converts from your local zone outward. Adjust the input until the New York result matches the announced time; your input is then the IST equivalent. For current times, the World Clock tool is quicker." },
      { q: "Which cities are available?", a: "New York, London, Dubai, Singapore and Tokyo as targets. Other cities are not included in this tool." },
      { q: "Is my data uploaded?", a: "No. Conversion is a local browser calculation." },
    ],
    relatedSlugs: ["digital-clock-world-clock", "holiday-calendar", "stopwatch-countdown-timer", "date-difference-calculator"],
  },

  "holiday-calendar": {
    badgeLabel: "Time & System Utilities",
    h1: "India Holiday Calendar 2026 — Major National & Festival Holidays",
    subtitle:
      "Quick list of nine major Indian holidays in 2026 — Republic Day, Holi, Eid-ul-Fitr, Diwali and more — with exact dates for planning.",
    trustPills: ["2026 Dates Listed", "Major Holidays at a Glance", "Free, No Sign-Up"],
    workspaceTabs: ["9 Holidays of 2026", "National Days", "Major Festivals", "Date-Wise Cards"],
    aboutTitle: "About India Holiday Calendar 2026",
    aboutSubtitle: "Saal ki badi chhuttiyan, ek nazar me.",
    aboutIntroHeading: "Plan shop closures, travel and form deadlines",
    aboutIntroBody:
      "Knowing holiday dates in advance helps a shop plan closures and staff leave, families plan travel, and students watch form and exam schedules around breaks. This page lists nine major all-India holidays for 2026 with their dates: Republic Day, Holi, Eid-ul-Fitr, Ambedkar Jayanti, Independence Day, Gandhi Jayanti, Dussehra, Diwali and Christmas. It is a quick reference list, not the complete official calendar — state holidays, bank holidays and regional festivals vary and must be confirmed from official sources.",
    advantagesHeading: "What the list actually contains",
    advantages: [
      "Nine major 2026 holidays with exact calendar dates",
      "National days: Republic Day, Independence Day, Gandhi Jayanti",
      "Major festivals: Holi, Eid-ul-Fitr, Dussehra, Diwali, Christmas",
      "Ambedkar Jayanti included",
      "Clean date cards, easy to screenshot and share",
      "No login; opens instantly at the counter",
    ],
    tableHeading: "2026 holidays in this list",
    tableHeaders: ["Date (2026)", "Holiday", "Planning note"],
    tableRows: [
      { col1: "26 January", col2: "Republic Day", col3: "National holiday; banks and offices closed" },
      { col1: "4 March", col2: "Holi", col3: "Festival; many shops close or open late" },
      { col1: "15 August", col2: "Independence Day", col3: "National holiday" },
      { col1: "8 November", col2: "Diwali", col3: "Major festival; plan stock and staff leave early" },
    ],
    tipText:
      "This is a short list of nine major 2026 holidays, not the full official calendar. Before planning around a bank, court or government-office closure, verify with the official gazette notification or your bank's holiday list, and check your state's own holiday list for regional festivals.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Planning around chhuttiyan",
            paragraphs: [
              "A shop owner marks Diwali and Holi weeks for staff leave and stock planning, and national holidays for likely bank and office closures affecting customer work. Families align train bookings and school breaks with festival dates. Students note holidays near exam-form deadlines, when CSC and bank services may be shut and last-day rush is worst.",
            ],
          },
        ],
        bullets: [
          "Shop closure and staff-leave planning",
          "Travel and family-visit planning around festivals",
          "Anticipating bank/office closures near deadlines",
          "School and college break awareness",
        ],
      },
      {
        heading: "Settings + Common Problems & Solutions",
        subBlocks: [
          {
            subHeading: "What this list does not cover",
            paragraphs: [
              "Only nine major holidays for the year 2026 are listed. Missing are many gazetted holidays (such as Mahavir Jayanti, Good Friday, Buddha Purnima, Bakrid, Muharram, Guru Nanak Jayanti), all state-specific holidays, and bank-specific closures, which differ by state under the Negotiable Instruments Act list. Festival dates tied to the lunar calendar can also shift by a day with moon sighting or regional practice. Always confirm critical dates with the official gazette or bank holiday list.",
            ],
          },
        ],
        bullets: [
          "Bank closed but not in list: bank holidays include state-wise days — check your bank's list",
          "Regional festival missing: state holidays are not covered here; see state government calendar",
          "Eid date may shift: lunar festivals depend on moon sighting; confirm locally",
          "Need another year: this list is 2026 only",
        ],
      },
      {
        heading: "Privacy & Data",
        subBlocks: [
          {
            subHeading: "A static reference list",
            paragraphs: [
              "The holiday list is fixed reference data shown in your browser. No personal data is collected, uploaded or stored.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Holiday Calendar 2026", "India Holidays", "Diwali 2026", "Holi 2026", "Bank Holidays", "National Holidays"],
    howToTitle: "How to Use the Holiday Calendar",
    howToSubtitle: "Scan the dates, then verify critical closures officially.",
    steps: [
      { step: "Step 1", title: "Scan the 2026 list", desc: "Nine major holidays are shown as date cards." },
      { step: "Step 2", title: "Note dates affecting you", desc: "Mark shop closures, travel or deadline clashes." },
      { step: "Step 3", title: "Verify with official sources", desc: "Confirm bank/government closures from gazette or bank holiday list." },
      { step: "Step 4", title: "Check state holidays separately", desc: "Regional festivals follow your state government's calendar." },
    ],
    howToProTip:
      "Pro tip: Diwali-Holi jaise bade tyoharon par staff ki chhutti aur stock ka plan ek mahina pehle bana lo — aakhri time par na staff milta hai, na samaan.",
    specs: [
      { label: "YEAR COVERED", value: "2026 only", badge: "2026" },
      { label: "HOLIDAYS LISTED", value: "9 major national/festival days", badge: "Short List" },
      { label: "STATE / BANK HOLIDAYS", value: "Not included — verify officially", badge: "Check Gazette" },
      { label: "REGIONAL FESTIVALS", value: "Not included", badge: "State List" },
      { label: "DATA COLLECTION", value: "None", badge: "Private" },
    ],
    faqs: [
      { q: "Which holidays and year does this list cover?", a: "Nine major holidays of 2026: Republic Day (26 Jan), Holi (4 Mar), Eid-ul-Fitr (21 Mar), Ambedkar Jayanti (14 Apr), Independence Day (15 Aug), Gandhi Jayanti (2 Oct), Dussehra (20 Oct), Diwali (8 Nov) and Christmas (25 Dec)." },
      { q: "Kya ye poori sarkari chhuttiyon ki list hai?", a: "Nahi, ye sirf 9 badi chhuttiyon ki short list hai. Poori gazetted list, state holidays aur bank holidays ke liye official gazette ya apne bank ki holiday list hi sahi source hai." },
      { q: "Why is my state festival not shown?", a: "State-specific and regional holidays are not included. Check your state government's holiday calendar for those dates." },
      { q: "Can festival dates change?", a: "Lunar festivals such as Eid depend on moon sighting and can shift by a day. Confirm locally before finalising travel or closure plans." },
      { q: "Are banks closed on all these days?", a: "National holidays generally close banks, but bank holiday lists also include state-wise days and may differ. Verify with your bank's official holiday list." },
      { q: "Does it show 2025 or 2027 holidays?", a: "No, this list covers 2026 only." },
    ],
    relatedSlugs: ["digital-clock-world-clock", "printable-calendar-maker", "date-difference-calculator", "age-dob-calculator"],
  },

  "file-size-converter": {
    badgeLabel: "Time & System Utilities",
    h1: "File Size Converter — Bytes, KB, MB, GB Online",
    subtitle:
      "Convert any file size between bytes, kilobytes, megabytes and gigabytes instantly — check upload limits for forms, email and portals.",
    trustPills: ["Runs 100% in Your Browser", "Instant Conversion", "Free, No Sign-Up"],
    workspaceTabs: ["Value + Unit Input", "Bytes Result", "KB / MB Results", "GB Result"],
    aboutTitle: "About File Size Converter",
    aboutSubtitle: "Form upload limit se pehle size ka hisaab.",
    aboutIntroHeading: "Will this file upload? Check the size first",
    aboutIntroBody:
      "Online forms reject uploads above limits like 100 KB for a photo or 2 MB for a document, and customers rarely know how KB and MB relate. This converter takes a value in bytes, KB, MB or GB and shows it in all four units at once, using the standard binary relation (1 KB = 1024 bytes). Check a file's size in its properties, convert here, and you will know whether it fits the portal limit or needs compression first.",
    advantagesHeading: "What the controls actually do",
    advantages: [
      "Number input plus unit selector: B, KB, MB or GB",
      "All four units shown together, updated as you type",
      "Binary conversion: 1 KB = 1024 B, 1 MB = 1024 KB, 1 GB = 1024 MB",
      "Results to four decimal places for precise limit checks",
      "Starts at 10 MB so the relationship is visible immediately",
      "Pure local calculation — no file upload needed",
    ],
    tableHeading: "Common size references",
    tableHeaders: ["Size", "Equals", "Typical example"],
    tableRows: [
      { col1: "100 KB", col2: "102,400 bytes", col3: "Passport photo upload limit on many forms" },
      { col1: "1 MB", col2: "1024 KB", col3: "Small PDF document" },
      { col1: "10 MB", col2: "10,240 KB", col3: "Phone photo set or scanned file" },
      { col1: "1 GB", col2: "1024 MB", col3: "Video file or software download" },
    ],
    tipText:
      "Storage makers often count 1 GB as 1000 MB, while computers use 1024 — that is why a '64 GB' pen drive shows about 59.6 GB usable. This tool uses the computer (1024) method.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Upload limits and storage questions",
            paragraphs: [
              "Before uploading a customer's photo or signature to an exam form, convert its size to KB and compare with the portal's limit, compressing first if needed instead of facing rejection mid-form. Email attachment limits (often 25 MB) and WhatsApp document limits are checked the same way. Customers asking why a pen drive shows less space than printed get a clear numeric explanation.",
            ],
          },
        ],
        bullets: [
          "Checking photo/signature size against form limits (KB)",
          "Email and WhatsApp attachment size checks (MB)",
          "Explaining pen drive / memory card usable capacity",
          "Estimating how many files fit in remaining storage",
        ],
      },
      {
        heading: "Settings + Common Problems & Solutions",
        subBlocks: [
          {
            subHeading: "1024 vs 1000, and reading results",
            paragraphs: [
              "This converter uses binary units (1024 steps), matching how Windows and most software report file sizes. Hard-disk and pen-drive makers use decimal units (1000 steps), so capacities differ by a few percent between the box and the computer — neither is wrong. Results show four decimals; for form limits, round up to be safe (100.0001 KB may still be rejected by a strict 100 KB limit).",
            ],
          },
        ],
        bullets: [
          "Pen drive shows less GB than printed: decimal vs binary counting, explained above",
          "File slightly over form limit: compress/resize, then re-check here",
          "Confusing KB with kb: file sizes use bytes (B); internet speed uses bits (b) — 8 bits = 1 byte",
          "Very small results show 0.0000 GB: read the KB or MB box for small files",
        ],
      },
      {
        heading: "Privacy & Data",
        subBlocks: [
          {
            subHeading: "Numbers only, no files",
            paragraphs: [
              "You type numbers; no file is uploaded or read. Nothing is stored, and the page resets on refresh.",
            ],
          },
        ],
      },
    ],
    focusTags: ["File Size Converter", "KB to MB", "MB to GB", "Upload Limit", "Bytes Converter"],
    howToTitle: "How to Convert a File Size",
    howToSubtitle: "Enter the size, read all four units.",
    steps: [
      { step: "Step 1", title: "Check the file size", desc: "Right-click the file → Properties, or view details on the phone." },
      { step: "Step 2", title: "Enter value and unit", desc: "Type the number and select B, KB, MB or GB." },
      { step: "Step 3", title: "Read all four results", desc: "Bytes, KB, MB and GB equivalents appear instantly." },
      { step: "Step 4", title: "Compare with the limit", desc: "If over the portal limit, compress the file and check again." },
    ],
    howToProTip:
      "Pro tip: form bharne se pehle photo ka size KB me check kar lo — limit se zyada hua to pehle compress karo, warna form aadha bhara reh jata hai aur session expire ho jata hai.",
    specs: [
      { label: "UNITS", value: "Bytes, KB, MB, GB", badge: "4 Units" },
      { label: "CONVERSION BASIS", value: "Binary: 1 KB = 1024 bytes", badge: "Computer Method" },
      { label: "PRECISION", value: "4 decimal places", badge: "Precise" },
      { label: "FILE UPLOAD", value: "Not needed — numbers only", badge: "Instant" },
      { label: "STORAGE", value: "None — resets on refresh", badge: "Private" },
    ],
    faqs: [
      { q: "How many KB are in 1 MB?", a: "1024 KB in this binary method, which is how computers report file sizes. So 10 MB equals 10,240 KB." },
      { q: "64 GB pen drive me sirf 59 GB kyun dikhta hai?", a: "Company 1 GB ko 1000 MB gin-ti hai, computer 1024 MB. Isi farq se 64 GB wala pen drive computer me lagbhag 59.6 GB dikhta hai — ye kharab nahi hai, ginne ka tareeka alag hai." },
      { q: "What is the difference between KB and kb?", a: "KB is kilobytes, used for file size. kb is kilobits, used for internet speed. One byte equals 8 bits, so a 100 KB file is 800 kb of data transfer." },
      { q: "My photo is 150 KB but the form limit is 100 KB. What now?", a: "Compress or resize the photo to bring it under 100 KB, then verify the new size here before uploading." },
      { q: "Does this tool read my actual file?", a: "No. You type the size number yourself; no file is uploaded or inspected." },
      { q: "Is it free?", a: "Yes, free with no sign-up, running entirely in your browser." },
    ],
    relatedSlugs: ["image-compressor", "pdf-compressor", "zip-creator-extractor", "file-inspector-hash"],
  },

  "zip-creator-extractor": {
    badgeLabel: "Time & System Utilities",
    h1: "ZIP Creator & Extractor Online — Make and Open ZIP Files in Browser",
    subtitle:
      "Bundle multiple documents into one archive.zip for email or form upload, or open a received ZIP and download its files one by one.",
    trustPills: ["Files Stay on Your Device", "Create + Extract ZIP", "No Software Install"],
    workspaceTabs: ["Create ZIP from Files", "Download archive.zip", "Extract ZIP Contents", "Download Files Individually"],
    aboutTitle: "About ZIP Creator & Extractor",
    aboutSubtitle: "Kai files, ek ZIP — bhejna aur kholna dono aasan.",
    aboutIntroHeading: "One attachment instead of ten",
    aboutIntroBody:
      "Customers often need to email a set of documents — mark sheets, ID proofs, photos — or a portal asks for a single ZIP upload. This tool bundles selected files into one archive.zip right in the browser, and the extractor side opens a received ZIP and lists its contents for individual download. It is ideal on a shop PC without WinRAR, or when a customer brings a ZIP on pen drive and just needs the PDF inside printed. Files are processed locally and never uploaded.",
    advantagesHeading: "What the two panels actually do",
    advantages: [
      "Create: select multiple files and download them as archive.zip",
      "Extract: open a .zip and see every file inside listed by name with its size",
      "Download extracted files individually, folders flattened to file names",
      "Duplicate file names are auto-renamed (name-1, name-2…) instead of overwriting",
      "Status message confirms how many files were packed; selected total size is shown",
      "Works without installing WinRAR or 7-Zip",
      "All packing/unpacking happens in browser memory — no upload",
    ],
    tableHeading: "Create vs extract",
    tableHeaders: ["Task", "Panel", "Result"],
    tableRows: [
      { col1: "Email 8 documents together", col2: "Create ZIP", col3: "One archive.zip attachment" },
      { col1: "Portal asks single ZIP upload", col2: "Create ZIP", col3: "All proofs in one file" },
      { col1: "Customer brought ZIP on pen drive", col2: "Extract ZIP", col3: "File list; download the needed PDF" },
      { col1: "Received ZIP on WhatsApp/email", col2: "Extract ZIP", col3: "Save each document separately" },
    ],
    tipText:
      "ZIP here has no password protection, and very large files (hundreds of MB) can make the browser slow or run out of memory. For big archives or password-protected ZIPs, use desktop software like 7-Zip.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Document bundles at the counter",
            paragraphs: [
              "A job applicant must email resume, mark sheets and ID proof together — one ZIP looks professional and nothing gets missed. Tender and admission portals that accept a single upload expect exactly this. On the receiving side, government or university ZIPs containing admit cards or certificates are opened and the needed file printed without hunting for extraction software on the shop PC.",
            ],
          },
        ],
        bullets: [
          "Emailing document sets as one attachment",
          "Single-ZIP uploads on admission/tender portals",
          "Opening customer ZIPs from pen drive for printing",
          "Extracting certificates and admit cards from official ZIPs",
        ],
      },
      {
        heading: "Settings + Common Problems & Solutions",
        subBlocks: [
          {
            subHeading: "Limits: passwords, size and folders",
            paragraphs: [
              "Password-protected ZIPs cannot be opened here, and created ZIPs have no password — do not use this for confidential bundles that need encryption. All selected files are packed flat into archive.zip; folder structure from your selection is not preserved, and extracted files download by file name only. Extremely large files are held in browser memory, so keep bundles to normal document sizes. If two selected files share the same name, duplicates are automatically renamed (name-1, name-2…) inside the ZIP instead of overwriting. Extracted entries show their size in KB next to the name.",
            ],
          },
        ],
        bullets: [
          "ZIP asks for password: this tool cannot open it — use 7-Zip/WinRAR with the password",
          "Browser hangs on huge files: split into smaller ZIPs or use desktop software",
          "Duplicate names in ZIP: they were auto-renamed with -1, -2 suffixes — check for those entries",
          "Extracted list empty: the ZIP may contain only folders or be corrupted — verify the source file",
        ],
      },
      {
        heading: "Privacy & Data",
        subBlocks: [
          {
            subHeading: "Documents never leave the device",
            paragraphs: [
              "Packing and extraction run in browser memory using a local ZIP library. Customer documents are not uploaded, stored or shared, and refreshing the page forgets the selected files. Downloaded ZIPs and extracted files go to the device's download folder — delete them from a shared shop PC after handing over.",
            ],
          },
        ],
      },
    ],
    focusTags: ["ZIP Creator", "ZIP Extractor", "Make ZIP Online", "Open ZIP File", "Compress Files"],
    howToTitle: "How to Create or Extract a ZIP",
    howToSubtitle: "Pick files to pack, or pick a ZIP to open.",
    steps: [
      { step: "Step 1", title: "To create, select files", desc: "Choose all documents to bundle in the Create panel." },
      { step: "Step 2", title: "Download the ZIP", desc: "Click Download ZIP to save archive.zip." },
      { step: "Step 3", title: "To extract, select a ZIP", desc: "Choose the .zip file in the Extract panel; contents are listed." },
      { step: "Step 4", title: "Download needed files", desc: "Click Download next to each file you want to save or print." },
    ],
    howToProTip:
      "Pro tip: email bhejne se pehle saare documents ek ZIP me daal do — customer ko ek hi attachment milta hai, koi file chhoot-ti nahi aur email professional lagta hai.",
    specs: [
      { label: "CREATE OUTPUT", value: "archive.zip with selected files", badge: "One File" },
      { label: "EXTRACT", value: "List contents, download individually", badge: "Selective" },
      { label: "PASSWORD ZIP", value: "Not supported (open or create)", badge: "Honest Scope" },
      { label: "FOLDER STRUCTURE", value: "Flattened to file names", badge: "Simple" },
      { label: "PROCESSING", value: "In-browser, no upload", badge: "Private" },
    ],
    faqs: [
      { q: "Are my files uploaded to create the ZIP?", a: "No. Packing and extraction happen in your browser's memory. Files are never sent to a server." },
      { q: "Password wala ZIP khul jayega kya?", a: "Nahi, password-protected ZIP is tool se nahi khulta, aur yahan bane ZIP par password bhi nahi lagta. Aise kaam ke liye 7-Zip ya WinRAR use karo." },
      { q: "How large can the ZIP be?", a: "Normal document bundles work well. Files of hundreds of MB are held in browser memory and may slow or crash the tab — use desktop software for very large archives." },
      { q: "Will folder structure be preserved?", a: "No. Selected files are packed flat, and extracted files download by name only. For structured archives, use desktop ZIP software." },
      { q: "What happens if two files have the same name?", a: "Duplicates are auto-renamed inside the archive (name-1, name-2…) instead of overwriting, so no file is lost. Extracted entries also show each file's size." },
      { q: "Can I rename archive.zip?", a: "Yes, rename the downloaded file to anything meaningful, like documents-name.zip, before emailing or uploading." },
    ],
    relatedSlugs: ["file-size-converter", "file-inspector-hash", "merge-pdf", "pdf-compressor"],
  },

  "file-inspector-hash": {
    badgeLabel: "Time & System Utilities",
    h1: "File Inspector — SHA-256 & SHA-1 Hash, MIME Type and Size",
    subtitle:
      "Select any file to see its name, size, MIME type and SHA-256 / SHA-1 fingerprints — verify a downloaded file is genuine and unchanged.",
    trustPills: ["File Stays on Your Device", "SHA-256 + SHA-1 Hash", "Instant Inspection"],
    workspaceTabs: ["Select Any File", "SHA-256 Fingerprint", "SHA-1 Fingerprint", "MIME Type + Size"],
    aboutTitle: "About File Inspector & Hash Checker",
    aboutSubtitle: "File asli hai ya badli hui — hash se pata karo.",
    aboutIntroHeading: "A fingerprint for every file",
    aboutIntroBody:
      "A hash is a fixed-length fingerprint computed from a file's contents: change even one byte and the fingerprint changes completely. Software publishers, government portals and exam bodies publish SHA-256 hashes so you can verify a download is genuine and uncorrupted. This inspector computes SHA-256 and SHA-1 for any file you select, and also shows its size and browser-reported MIME type — useful when a file will not open and you need to know what it really claims to be. Everything is computed locally; the file is never uploaded.",
    advantagesHeading: "What the inspection actually shows",
    advantages: [
      "File name and exact size in bytes",
      "MIME type as reported by the browser (e.g. application/pdf), or 'unknown'",
      "SHA-256 hash — the modern standard for integrity checks",
      "SHA-1 hash for older systems that still publish it",
      "Hashes shown in full hex, ready to compare character by character",
      "Computed with the browser's Web Crypto API, fully offline after load",
    ],
    tableHeading: "Reading the inspection result",
    tableHeaders: ["Field", "Example", "What it tells you"],
    tableRows: [
      { col1: "Name / Size", col2: "admit-card.pdf (184,320 bytes)", col3: "Exact file identity and weight" },
      { col1: "MIME type", col2: "application/pdf", col3: "What the browser believes the file is" },
      { col1: "SHA-256", col2: "64 hex characters", col3: "Fingerprint to match against publisher's hash" },
      { col1: "SHA-1", col2: "40 hex characters", col3: "Legacy fingerprint for older checks" },
    ],
    tipText:
      "Hash matching proves the file is identical to the publisher's copy — it does not prove the file is safe. Only download software from official sources, and match the hash published on that official page.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Verifying downloads and documents",
            paragraphs: [
              "Before installing software on the shop PC, compare its SHA-256 with the hash on the official download page to rule out tampered copies from random sites. When a customer claims a document was altered after submission, matching hashes prove whether two copies are byte-identical. Checking MIME type and size also diagnoses files that refuse to open — a 'PDF' that reports an image type was probably renamed wrongly.",
            ],
          },
        ],
        bullets: [
          "Verifying software downloads against official SHA-256",
          "Proving two document copies are identical (or not)",
          "Diagnosing files that will not open via MIME type",
          "Recording a file's fingerprint for office records",
        ],
      },
      {
        heading: "Settings + Common Problems & Solutions",
        subBlocks: [
          {
            subHeading: "Interpreting hashes correctly",
            paragraphs: [
              "Compare hashes exactly — a single different character means a different file. Copy both hashes into a text editor and compare, or use find (Ctrl+F) to check. The MIME type comes from the browser/OS file association, not from reading file contents, so it can say 'unknown' for unusual extensions; the hash remains reliable regardless. SHA-1 is shown for compatibility but is considered weak for security; prefer SHA-256 for verification. Very large files take longer and use memory while hashing.",
            ],
          },
        ],
        bullets: [
          "Hash does not match publisher's: do not install — re-download from the official source",
          "MIME shows 'unknown': unusual extension; trust the hash and file source instead",
          "Two files, same name, different hash: contents differ even if they look alike",
          "Huge file slow to hash: wait for completion; avoid selecting multi-GB files on low-RAM PCs",
        ],
      },
      {
        heading: "Privacy & Data",
        subBlocks: [
          {
            subHeading: "File never leaves the device",
            paragraphs: [
              "Hashing reads the file into browser memory and computes fingerprints locally with Web Crypto. Nothing is uploaded or stored, and refreshing forgets the result. Safe for personal documents whose integrity you need to check.",
            ],
          },
        ],
      },
    ],
    focusTags: ["SHA-256 Checker", "File Hash", "MIME Type", "Verify Download", "File Integrity"],
    howToTitle: "How to Inspect a File and Verify Its Hash",
    howToSubtitle: "Select the file, compare the fingerprint.",
    steps: [
      { step: "Step 1", title: "Select the file", desc: "Choose the downloaded or received file to inspect." },
      { step: "Step 2", title: "Read name, size, MIME", desc: "Confirm the file is the type and size you expected." },
      { step: "Step 3", title: "Copy the SHA-256", desc: "Select the full 64-character hash." },
      { step: "Step 4", title: "Compare with official hash", desc: "Match it character-for-character with the publisher's published value." },
    ],
    howToProTip:
      "Pro tip: shop PC par koi software install karne se pehle official website se SHA-256 match kar lo — nakli ya badla hua installer turant pakad me aa jata hai.",
    specs: [
      { label: "HASHES", value: "SHA-256 (64 hex) + SHA-1 (40 hex)", badge: "2 Algorithms" },
      { label: "FILE INFO", value: "Name, size in bytes, MIME type", badge: "Inspector" },
      { label: "ENGINE", value: "Browser Web Crypto API", badge: "Standard" },
      { label: "MIME SOURCE", value: "Browser/OS report, may be 'unknown'", badge: "Note" },
      { label: "PROCESSING", value: "In-browser, no upload", badge: "Private" },
    ],
    faqs: [
      { q: "What does a matching SHA-256 hash prove?", a: "It proves your file is byte-for-byte identical to the copy the publisher hashed — not corrupted and not tampered with. It does not by itself prove the software is safe; source still matters." },
      { q: "Hash match nahi ho raha, kya karu?", a: "File ko install ya use mat karo. Official website se dobara download karo aur phir hash check karo. Phir bhi match na ho to woh source bharosemand nahi hai." },
      { q: "Why show SHA-1 if it is weak?", a: "Some older systems and records still publish SHA-1 values, so it is included for comparison. For new verification, always prefer SHA-256." },
      { q: "MIME type shows 'unknown'. Is the file fake?", a: "Not necessarily — the browser simply has no registered type for that extension. Judge the file by its source and hash, not MIME alone." },
      { q: "Is my file uploaded for hashing?", a: "No. The hash is computed locally in your browser; the file never leaves the device." },
      { q: "Can two different files have the same SHA-256?", a: "Practically no. Finding such a collision is computationally infeasible, which is why SHA-256 is trusted for integrity checks." },
    ],
    relatedSlugs: ["zip-creator-extractor", "file-size-converter", "password-generator-checker", "device-screen-browser-info"],
  },

  "text-to-speech-stt": {
    badgeLabel: "Time & System Utilities",
    h1: "Text to Speech & Voice Dictation Online — Suno aur Bolo",
    subtitle:
      "Type or paste text and hear it read aloud, or click the mic and dictate in English (India) or Hindi to turn speech into text.",
    trustPills: ["Browser Voice Engine", "English (India) / Hindi", "Free, No Sign-Up"],
    workspaceTabs: ["Speak Text + Stop", "Dictate via Mic + Stop", "en-IN / hi-IN Language Select", "Chrome / Edge Dictation"],
    aboutTitle: "About Text to Speech & Dictation",
    aboutSubtitle: "Padhna mushkil ho to suno; likhna mushkil ho to bolo.",
    aboutIntroHeading: "A voice for the screen, ears for your words",
    aboutIntroBody:
      "Many counter customers read English slowly, and many find typing on a keyboard harder than speaking. This tool covers both: paste any text — a notice, form instructions, a paragraph — and the browser reads it aloud; or click Dictate, allow microphone permission, and speak in your selected language — English (India) or Hindi — while your words are added to the text box. Stop buttons halt speaking or listening at any time. It helps elderly customers understand documents, students proof-listen essays, and anyone draft messages by voice.",
    advantagesHeading: "What the buttons actually do",
    advantages: [
      "Speak Text reads the whole text box aloud; Stop Speaking halts it anytime",
      "Dictate via Mic listens and appends recognised speech; the same button stops listening",
      "Language selector: English (India) en-IN or Hindi hi-IN, for both speaking and dictation",
      "Text box stays fully editable before and after speaking/dictating",
      "Listening state is shown on the button while the mic is active",
      "Clear error message if the browser does not support dictation",
    ],
    tableHeading: "Speak vs dictate",
    tableHeaders: ["Need", "Button", "Requirement"],
    tableRows: [
      { col1: "Hear a notice / paragraph read aloud", col2: "Speak Text", col3: "Speakers or headphones; any modern browser" },
      { col1: "Type by speaking (English/Hindi)", col2: "Dictate via Mic", col3: "Chrome/Edge + mic permission; pick en-IN or hi-IN" },
      { col1: "Proof-listen an essay or letter", col2: "Speak Text", col3: "Paste the draft, listen for mistakes" },
      { col1: "Draft a message without typing", col2: "Dictate via Mic", col3: "Quiet room for best accuracy" },
    ],
    tipText:
      "Voice quality, language and dictation accuracy depend on your browser and device. Dictation works in Chrome/Edge and may send audio to the browser vendor's speech service for recognition — avoid dictating passwords or private details.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Accessibility at the counter",
            paragraphs: [
              "An elderly customer unsure about an English notice hears it read aloud before signing or paying. Students listen to their essay to catch awkward sentences the eye skips. Customers who cannot type dictate a letter or application draft, which the operator then formats and prints. Shop staff quickly check pronunciation of English words in documents.",
            ],
          },
        ],
        bullets: [
          "Reading notices and instructions aloud for customers",
          "Proof-listening essays, letters and applications",
          "Voice-drafting text for customers who cannot type",
          "Pronunciation checks for English documents",
        ],
      },
      {
        heading: "Settings + Common Problems & Solutions",
        subBlocks: [
          {
            subHeading: "Browser, mic and voice limits",
            paragraphs: [
              "Text-to-speech uses your browser's built-in voice with default speed and pitch; the language selector switches between English (India) en-IN and Hindi hi-IN for both speaking and dictation, and Stop buttons halt either. Hindi speech needs a Hindi voice installed on the device to sound right. Dictation requires Chrome or Edge (SpeechRecognition support) and microphone permission; Firefox and some browsers will show an error. Pick the language matching what you will speak — Hindi dictation with en-IN selected (or vice versa) transcribes poorly. Background noise at a busy counter reduces accuracy — dictate in a quieter corner and always proofread names, numbers and amounts.",
            ],
          },
        ],
        bullets: [
          "Dictate button shows error: switch to Chrome or Edge and allow microphone permission",
          "No sound on Speak: check speaker volume and that the tab is not muted",
          "Hindi text sounds wrong: device may lack a Hindi voice; English reads most reliably",
          "Dictation garbles names/numbers: correct them manually — recognition is approximate",
        ],
      },
      {
        heading: "Privacy & Data",
        subBlocks: [
          {
            subHeading: "Speech services may process audio",
            paragraphs: [
              "Text-to-speech is generated by the browser/device voice. Dictation, however, typically sends microphone audio to the browser vendor's speech-recognition service (for example Google's in Chrome) to convert it to text — it is not purely on-device. Do not dictate passwords, OTPs, Aadhaar numbers or other private details. Text in the box is not saved by this tool and clears on refresh.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Text to Speech", "Voice Dictation", "Speech to Text", "Read Aloud", "Indian English"],
    howToTitle: "How to Listen or Dictate",
    howToSubtitle: "Paste and press Speak, or press Dictate and talk.",
    steps: [
      { step: "Step 1", title: "Type or paste text", desc: "Put the notice, paragraph or draft into the text box." },
      { step: "Step 2", title: "Click Speak Text", desc: "The browser reads the text aloud in the selected language; Stop Speaking halts it." },
      { step: "Step 3", title: "Or click Dictate via Mic", desc: "Pick en-IN or hi-IN, allow microphone permission in Chrome/Edge when asked." },
      { step: "Step 4", title: "Speak and proofread", desc: "Your words are appended to the box — correct names and numbers before use." },
    ],
    howToProTip:
      "Pro tip: buzurg customer ko English notice samjhane ke liye text paste karke Speak dabao — sun kar samajhna padhne se aasan padta hai, aur galatfahmi kam hoti hai.",
    specs: [
      { label: "TEXT TO SPEECH", value: "Browser voice, default speed/pitch", badge: "Read Aloud" },
      { label: "LANGUAGE", value: "English (India) en-IN or Hindi hi-IN selector", badge: "Speak + Dictate" },
      { label: "DICTATION BROWSERS", value: "Chrome / Edge with mic permission", badge: "Required" },
      { label: "VOICE CONTROLS", value: "Language select + Stop Speaking / Stop Listening; default speed", badge: "Simple" },
      { label: "STORAGE", value: "Text not saved; clears on refresh", badge: "Session Only" },
    ],
    faqs: [
      { q: "Which browsers support dictation?", a: "Chrome and Edge support the SpeechRecognition feature this tool uses. Other browsers may show an error for dictation, though text-to-speech generally works in modern browsers." },
      { q: "Hindi bolne se text ban jayega kya?", a: "Haan — language selector me Hindi (hi-IN) chuno, phir Dictate dabakar Hindi bolo; text ban jayega. English ke liye en-IN rakho. Naam aur number hamesha check karke sudharo." },
      { q: "Is my voice recorded or sent anywhere?", a: "Dictation audio is typically processed by the browser vendor's speech service (e.g. Google in Chrome) to recognise words. Avoid dictating passwords, OTPs or private numbers." },
      { q: "Can I change the voice, language or speed?", a: "Language can be switched between English (India) en-IN and Hindi hi-IN, and Stop buttons halt speaking/listening. Voice and speed use the browser default; device settings may offer other voices system-wide." },
      { q: "Why is dictation inaccurate at my shop?", a: "Counter noise, fans and multiple voices confuse recognition. Dictate in a quieter spot, speak clearly in short sentences, and proofread the result." },
      { q: "Is the text saved?", a: "No. The text box clears on refresh; copy anything important before closing." },
    ],
    relatedSlugs: ["online-notepad", "hindi-english-translator", "word-character-counter", "typing-speed-test"],
  },

  "device-screen-browser-info": {
    badgeLabel: "Time & System Utilities",
    h1: "Screen & Browser Info — Resolution, Viewport, DPR, User Agent",
    subtitle:
      "Instantly check this device's screen resolution, browser viewport size, pixel ratio, language and user-agent string.",
    trustPills: ["Runs 100% in Your Browser", "Instant Device Readout", "No Data Collected"],
    workspaceTabs: ["Screen Resolution", "Viewport Size", "Pixel Ratio (DPR)", "Language + User Agent"],
    aboutTitle: "About Screen & Browser Info",
    aboutSubtitle: "Is device ki screen aur browser ki jaankari, turant.",
    aboutIntroHeading: "Answers for support calls and design checks",
    aboutIntroBody:
      "When a website looks broken, support first asks: what is your screen resolution and browser? When designing for mobile, the viewport size and pixel ratio decide how sharp images must be. This page reads those values directly from your browser — screen width × height, current viewport, device pixel ratio, browser language and the full user-agent string — and displays them in one place to read out or copy into a support message.",
    advantagesHeading: "What the readout actually shows",
    advantages: [
      "Screen resolution in pixels (full display size)",
      "Viewport size — the visible browser window area right now",
      "Device pixel ratio (DPR), e.g. 1x on desktop, 2x–3x on phones",
      "Browser language setting, e.g. en-IN",
      "Full user-agent string identifying browser and operating system",
      "Values read locally; nothing is sent or stored",
    ],
    tableHeading: "What each value means",
    tableHeaders: ["Value", "Example", "Used for"],
    tableRows: [
      { col1: "Screen", col2: "1920 × 1080 px", col3: "Monitor/display capability" },
      { col1: "Viewport", col2: "1366 × 640 px", col3: "How much of a web page is visible" },
      { col1: "Pixel ratio (DPR)", col2: "2x", col3: "Image sharpness needed on retina/phone screens" },
      { col1: "User agent", col2: "Mozilla/5.0 … Chrome/…", col3: "Identifying browser + OS for support" },
    ],
    tipText:
      "Viewport changes when you resize the window or rotate the phone — refresh the page after resizing to see updated values. Screen resolution stays fixed for the display.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Support, design and buying decisions",
            paragraphs: [
              "A customer reporting that a portal 'looks cut' can read out viewport and browser details so the operator understands the problem. Web designers check DPR to decide image sizes for sharp display on phones. Before buying a monitor or setting up a second display at the shop, confirming current resolution avoids mismatched purchases. Students note user-agent details for computer-science assignments.",
            ],
          },
        ],
        bullets: [
          "Answering tech-support questions accurately",
          "Checking viewport/DPR for responsive design",
          "Verifying monitor resolution before purchase/upgrade",
          "Identifying browser and OS version quickly",
        ],
      },
      {
        heading: "Settings + Common Problems & Solutions",
        subBlocks: [
          {
            subHeading: "Reading the values correctly",
            paragraphs: [
              "Screen size is the whole display; viewport is only the browser's visible area, reduced by toolbars, bookmarks bar and window size — the two rarely match. On phones, CSS pixels differ from physical pixels by the DPR: a 1080p phone may report a 360px-wide viewport at DPR 3, which is normal. The user-agent string can be spoofed or reduced by privacy settings, so treat it as indicative. This tool does not show IP address, location, RAM or CPU details.",
            ],
          },
        ],
        bullets: [
          "Viewport smaller than screen: browser chrome and window size reduce it — normal",
          "Phone viewport looks tiny vs specs: CSS pixels × DPR = physical pixels",
          "Values stale after resize/rotate: refresh the page",
          "Need IP address: not shown here; check your router or ISP page",
        ],
      },
      {
        heading: "Privacy & Data",
        subBlocks: [
          {
            subHeading: "Read locally, sent nowhere",
            paragraphs: [
              "All values are read from your browser on this device and displayed only to you. Nothing is uploaded, logged or stored. Share the user-agent only with support you trust, as it identifies your browser and OS versions.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Screen Resolution", "Browser Info", "Viewport Size", "Device Pixel Ratio", "User Agent"],
    howToTitle: "How to Check Screen & Browser Info",
    howToSubtitle: "Open the page and read the values.",
    steps: [
      { step: "Step 1", title: "Open this page", desc: "Values for the current device and browser appear instantly." },
      { step: "Step 2", title: "Read screen and viewport", desc: "Note both sizes; viewport is the visible page area." },
      { step: "Step 3", title: "Check DPR and language", desc: "Pixel ratio and browser language are shown alongside." },
      { step: "Step 4", title: "Copy user agent if needed", desc: "Select the user-agent text to paste into a support message." },
    ],
    howToProTip:
      "Pro tip: koi website sahi na dikhe to support ko screen size, viewport aur browser (user agent) batao — problem jaldi samajh aata hai aur solution bhi jaldi milta hai.",
    specs: [
      { label: "SCREEN", value: "Full display resolution in px", badge: "Display" },
      { label: "VIEWPORT", value: "Visible browser area in px", badge: "Live Size" },
      { label: "PIXEL RATIO", value: "Device pixel ratio (DPR)", badge: "Sharpness" },
      { label: "ALSO SHOWN", value: "Browser language + user agent", badge: "Identity" },
      { label: "NOT SHOWN", value: "IP address, location, RAM/CPU", badge: "Honest Scope" },
    ],
    faqs: [
      { q: "What is the difference between screen and viewport?", a: "Screen is the entire display resolution. Viewport is the part of the browser window where web pages render, reduced by toolbars and window size. Designers care about viewport; buyers care about screen." },
      { q: "Phone ki screen 1080p hai, viewport 360 kyun dikhta hai?", a: "Phone CSS pixels me layout karta hai. 360 CSS px × DPR 3 = 1080 physical px. Ye normal hai — isi se text padhne layak size me dikhta hai." },
      { q: "What is device pixel ratio used for?", a: "It tells designers how many physical pixels make one CSS pixel. Higher DPR needs higher-resolution images to look sharp, which is why phone images are served larger." },
      { q: "Does this page collect my device data?", a: "No. Values are read and displayed locally in your browser; nothing is uploaded or stored." },
      { q: "Can it show my IP address or location?", a: "No. This tool shows screen, viewport, DPR, language and user agent only — no IP or location." },
      { q: "Why did values change after rotating my phone?", a: "Viewport width and height swap in landscape. Refresh the page to see the updated readout." },
    ],
    relatedSlugs: ["internet-speed-test", "file-inspector-hash", "image-resizer", "paper-size-margin-calculator"],
  },

  "internet-speed-test": {
    badgeLabel: "Time & System Utilities",
    h1: "Internet Speed Test — Download Throughput & Latency Estimate",
    subtitle:
      "Measure download speed to this website's server and median latency — a quick estimate for shop Wi-Fi and mobile data checks, labelled as speed to this site, not a certified ISP test.",
    trustPills: ["Quick In-Browser Test", "Download + Latency", "Free, No App Install"],
    workspaceTabs: ["Run Speed Test Button", "Download Mbps (to this site)", "Median Latency (5 Requests)", "Re-Test Anytime"],
    aboutTitle: "About Internet Speed Test",
    aboutSubtitle: "Net chal raha hai ya reng raha hai — andaza lagao.",
    aboutIntroHeading: "A quick estimate, honestly labelled",
    aboutIntroBody:
      "When forms crawl and uploads stall, the first question is whether the connection itself is slow. This test measures speed between your device and this website's server: latency is the median of 5 small requests, and download throughput is measured over at least ~1.5 seconds, transferring about 1.3 MB per round and up to ~5 MB on fast connections. The result is labelled download speed to this site's server — useful for comparing Wi-Fi vs mobile data or checking whether the shop connection is alive — but it is not a certified ISP speed measurement, and upload speed is not measured.",
    advantagesHeading: "What the test actually measures",
    advantages: [
      "Downloads from this website's server with cache disabled, over ≥1.5s (~1.3–5 MB total)",
      "Throughput in Mbps, labelled as download speed to this site's server",
      "Latency is the median of 5 small requests, shown in milliseconds",
      "Button disables itself while testing so runs do not overlap",
      "Clear error message if the test cannot complete",
      "No app install; runs in the browser on PC or phone",
    ],
    tableHeading: "Reading your result",
    tableHeaders: ["Throughput", "Feels like", "Good enough for"],
    tableRows: [
      { col1: "Under 2 Mbps", col2: "Pages crawl, uploads stall", col3: "Basic browsing, messaging" },
      { col1: "2–10 Mbps", col2: "Forms and documents work", col3: "Cyber cafe daily work, SD video" },
      { col1: "10–50 Mbps", col2: "Smooth downloads and HD video", col3: "Multiple PCs, online classes" },
      { col1: "Latency under 50 ms", col2: "Snappy response", col3: "Calls, gaming, form submissions" },
    ],
    tipText:
      "This measures download speed to this website's server only (about 1.3 MB per round, up to ~5 MB on fast connections, over at least ~1.5 seconds) — it counts towards data usage, and upload is not tested. For an ISP complaint, also run your provider's official speed test and note both results with date and time.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Connection checks at the counter",
            paragraphs: [
              "Before starting a day of form filling, a quick test confirms the shop connection is healthy. When a customer says 'net slow hai', compare Wi-Fi and mobile data results on the spot to decide which to use for an urgent upload. After a router restart or plan upgrade, re-testing shows whether anything actually improved. Latency hints at call and gaming quality beyond raw Mbps.",
            ],
          },
        ],
        bullets: [
          "Morning check of shop broadband health",
          "Wi-Fi vs mobile data comparison for urgent work",
          "Verifying improvement after router restart/upgrade",
          "Basic evidence before raising an ISP complaint",
        ],
      },
      {
        heading: "Settings + Common Problems & Solutions",
        subBlocks: [
          {
            subHeading: "Why results vary between tests",
            paragraphs: [
              "Results depend on server distance, network congestion, Wi-Fi signal strength, other devices using the connection, and time of day — two runs minutes apart can differ. The transfer is capped at about 5 MB, so on very high-speed fibre it can finish before full speed is reached and the estimate may read low; the detail line shows exactly how much was downloaded and in how long. Run the test two or three times, close other downloads, and stand near the router for a fair reading. Upload speed, jitter and packet loss are not measured here.",
            ],
          },
        ],
        bullets: [
          "Result far below plan speed: retest near router, pause other downloads, try again",
          "Test fails with error: connection may be down or blocking — check basic browsing first",
          "Upload feels slow but download fine: upload is not measured here; use ISP's test",
          "Different result on phone vs PC: Wi-Fi band, signal and device capability all matter",
        ],
      },
      {
        heading: "Privacy & Data",
        subBlocks: [
          {
            subHeading: "A download, nothing more",
            paragraphs: [
              "The test only downloads a file from this website's server and times it. No personal data is collected by the tool, results are not saved, and refreshing clears them. As with any website visit, the server necessarily sees your IP address to deliver the file.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Internet Speed Test", "Download Speed", "Latency Test", "Wi-Fi Speed", "Mbps Checker"],
    howToTitle: "How to Test Your Internet Speed",
    howToSubtitle: "One click, a few seconds, read Mbps and latency.",
    steps: [
      { step: "Step 1", title: "Pause other downloads", desc: "Close heavy downloads/streams for a fair reading." },
      { step: "Step 2", title: "Click Run Speed & Latency Test", desc: "Latency (median of 5 requests) and download to this site's server are measured." },
      { step: "Step 3", title: "Read throughput and latency", desc: "Mbps shows download speed to this site; ms shows median latency." },
      { step: "Step 4", title: "Retest to confirm", desc: "Run two or three times and consider the typical value." },
    ],
    howToProTip:
      "Pro tip: ISP ko complaint karne se pehle din me 2-3 baar alag time par test karke result note kar lo — time ke saath likha record complaint ko mazboot banata hai.",
    specs: [
      { label: "MEASURES", value: "Download speed to this site's server, ≥1.5s, ~1.3–5 MB", badge: "Estimate" },
      { label: "LATENCY", value: "Median of 5 small requests, in milliseconds", badge: "Median" },
      { label: "UPLOAD SPEED", value: "Not measured", badge: "Honest Scope" },
      { label: "CERTIFIED ISP TEST", value: "No — use provider's official test for complaints", badge: "Estimate Only" },
      { label: "STORAGE", value: "Results not saved", badge: "Session Only" },
    ],
    faqs: [
      { q: "Is this an official ISP speed test?", a: "No. It estimates download speed from this website's server, which is practical for everyday checks but not a certified measurement. For billing or complaint purposes, also use your ISP's official speed test." },
      { q: "Upload speed kyun nahi dikhti?", a: "Ye tool sirf download throughput aur latency measure karta hai, upload nahi. Upload check karne ke liye apne ISP ka official speed test use karo." },
      { q: "Why is my result lower than my plan speed?", a: "Wi-Fi signal, other devices, congestion, server distance and the modest test-file size all affect the estimate, especially on fast fibre. Retest near the router with other downloads paused." },
      { q: "What latency is good?", a: "Under 50 ms feels snappy for calls and gaming; 50–100 ms is fine for browsing and forms; above 150 ms can feel laggy on calls." },
      { q: "Does the test use much data?", a: "About 1.3 MB per download round, up to roughly 5 MB on fast connections, plus 5 tiny latency requests. On very limited data plans, avoid repeated runs." },
      { q: "Are results saved or shared?", a: "No. Results exist only on this page until you refresh." },
    ],
    relatedSlugs: ["device-screen-browser-info", "file-size-converter", "digital-clock-world-clock", "online-notepad"],
  },

  "online-notepad": {
    badgeLabel: "Time & System Utilities",
    h1: "Online Notepad with Auto-Save & TXT Download",
    subtitle:
      "A clean scratchpad that auto-saves in this browser as you type — jot customer details, drafts and lists, then download as a .TXT file.",
    trustPills: ["Auto-Saves in This Browser", "Download as .TXT", "Free, No Sign-Up"],
    workspaceTabs: ["Large Writing Area", "Auto-Save While Typing", "Download .TXT Button", "Survives Page Refresh"],
    aboutTitle: "About Online Notepad",
    aboutSubtitle: "Counter ki rough copy, browser me hi.",
    aboutIntroHeading: "Quick notes without opening Word",
    aboutIntroBody:
      "Counter work needs constant rough notes: a customer's mobile number, form details to re-enter, a draft paragraph, tomorrow's purchase list. Opening heavy software for two lines wastes time, and paper slips get lost. This notepad is a single large text area that auto-saves into this browser's local storage as you type, so an accidental refresh or tab close does not lose the note. When finished, download it as a plain .TXT file to keep, print or send.",
    advantagesHeading: "What the notepad actually does",
    advantages: [
      "Large, distraction-free text area for notes and drafts",
      "Auto-saves to this browser's local storage on every keystroke",
      "Note is restored when you reopen the page in the same browser",
      "Download .TXT button saves the note as notepad.txt",
      "Plain text format opens on any phone or computer",
      "No account, no upload — notes stay on this device",
    ],
    tableHeading: "Good uses at the counter",
    tableHeaders: ["Note type", "Example", "Then"],
    tableRows: [
      { col1: "Customer details", col2: "Name, mobile, form number", col3: "Copy into the portal; clear after use" },
      { col1: "Draft text", col2: "Letter or application paragraph", col3: "Download TXT or paste into document" },
      { col1: "Shop list", col2: "Paper, toner, pouch to buy", col3: "Keep until purchased, then clear" },
      { col1: "Clipboard staging", col2: "Text copied from multiple places", col3: "Combine, clean, paste where needed" },
    ],
    tipText:
      "Auto-save lives in this browser's local storage only. Clearing browser data deletes the note permanently, and another browser or computer will not see it — download the .TXT for anything important.",
    aboutSections: [
      {
        heading: "Practical Use Cases",
        subBlocks: [
          {
            subHeading: "Rough work, safely kept",
            paragraphs: [
              "While filling a long form, park the customer's details in the notepad so a session timeout does not force you to ask again. Draft a leave application or shop notice in plain text before formatting it in Word. Keep the day's purchase and pending-work list where the next shift can see it on the same counter PC. Stage text copied from PDFs and websites, clean it up, and paste it into documents.",
            ],
          },
        ],
        bullets: [
          "Customer details during form filling",
          "Drafts of letters, notices and applications",
          "Daily purchase and pending-work lists",
          "Cleaning copied text before pasting into documents",
        ],
      },
      {
        heading: "Settings + Common Problems & Solutions",
        subBlocks: [
          {
            subHeading: "One note, plain text, this browser",
            paragraphs: [
              "There is a single note — no multiple files, folders, formatting, fonts or search. Starting a new note means clearing or downloading the old one first. Formatting like bold or tables will not survive; it is plain text by design. The note is tied to this browser on this computer: a different browser, incognito window or PC shows an empty pad. If the note vanished, browser site data was likely cleared — restore from your downloaded TXT if you saved one.",
            ],
          },
        ],
        bullets: [
          "Note disappeared: browser data cleared or different browser — check downloaded TXT backup",
          "Need a second note: download current as TXT, then clear the pad",
          "Formatting lost: plain text only — format later in Word/Google Docs",
          "Shared PC privacy: clear customer details after the job is done",
        ],
      },
      {
        heading: "Privacy & Data",
        subBlocks: [
          {
            subHeading: "Saved in this browser's local storage only",
            paragraphs: [
              "Your note is stored in this browser's local storage on this device. It is never uploaded, synced or backed up, and clearing browser data deletes it permanently. Anyone using the same browser profile on this computer can open the page and read the note, so do not leave passwords, OTPs or sensitive customer data sitting in it — download what you need, then clear the pad.",
            ],
          },
        ],
      },
    ],
    focusTags: ["Online Notepad", "Auto-Save Notes", "TXT Download", "Scratchpad", "Quick Notes"],
    howToTitle: "How to Use the Online Notepad",
    howToSubtitle: "Type freely — it saves itself; download when done.",
    steps: [
      { step: "Step 1", title: "Start typing", desc: "Click the pad and write; auto-save runs on every keystroke." },
      { step: "Step 2", title: "Leave and return safely", desc: "Refresh or reopen later in the same browser — the note is restored." },
      { step: "Step 3", title: "Download as TXT", desc: "Click Download .TXT to keep or share the note as notepad.txt." },
      { step: "Step 4", title: "Clear when finished", desc: "Select all and delete to ready the pad for the next note." },
    ],
    howToProTip:
      "Pro tip: lamba form bharte time customer ki details notepad me rakh lo — session expire ho bhi jaye to details dobara poochne ki zaroorat nahi padti.",
    specs: [
      { label: "AUTO-SAVE", value: "This browser's local storage, per keystroke", badge: "On-Device" },
      { label: "EXPORT", value: "Download as notepad.txt (plain text)", badge: "TXT" },
      { label: "NOTES COUNT", value: "One note at a time", badge: "Simple" },
      { label: "FORMATTING", value: "Plain text only — no bold/tables", badge: "Clean" },
      { label: "SYNC / BACKUP", value: "None — download TXT as backup", badge: "Manual Backup" },
    ],
    faqs: [
      { q: "Where is my note saved?", a: "In this browser's local storage on this device, automatically as you type. Reopening the page in the same browser restores it." },
      { q: "Browser data clear karne se note ud jayega kya?", a: "Haan, local storage clear hote hi note hamesha ke liye delete ho jayega. Zaroori note ko .TXT download karke surakshit rakho." },
      { q: "Can I keep multiple notes?", a: "The pad holds one note at a time. Download it as TXT, clear the pad, and start the next note." },
      { q: "Will my note appear on my phone or another PC?", a: "No — there is no sync. The note lives in this browser on this computer only; use the TXT download to move it." },
      { q: "Is it safe for passwords or OTPs?", a: "No. Anyone using this browser profile can read the pad. Never store passwords or OTPs here, and clear customer details after each job." },
      { q: "Does it support Hindi typing?", a: "Yes — type or paste Hindi (Devanagari) and Hinglish freely; the TXT download preserves Unicode text." },
    ],
    relatedSlugs: ["text-to-speech-stt", "word-character-counter", "case-converter", "online-text-editor"],
  },
};
