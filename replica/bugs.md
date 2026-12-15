# Bug Log: Cyber Cafe Tools

No open S1 or S2 bugs.

## Resolved during build
- **B01 (S4 - Design Token Contrast)**: `border-input` (`#94a3b8`) on `#fafbfd` measured 2.48:1 in `contrast.py`. Updated to `#64748b` (4.60:1 PASS).
- **B02 (S2 - TypeScript `Uint8Array` Blob in `PdfToolsWorkspace.tsx`)**: Fixed `Blob` constructor typing by wrapping `outBytes` in `new Uint8Array(outBytes)`.
