# Test Plan: Cyber Cafe Tools

## F01: Search and launch a cyber cafe tool
- **F01-H1 (Happy path)**: On `/`, type "Passport" in the hero search bar -> only matching tool(s) remain -> click "Passport Photo Maker" -> navigates to `/tools/passport-photo`.
- **F01-E1 (Empty search)**: Type "xyznonexistent" -> empty state renders with "Show all 23 tools" reset button -> clicking reset restores all 4 categories.
- **F01-E2 (Mobile width)**: At 390px width, hero search, 4 tool grids, and navbar mobile drawer render without horizontal overflow.

## F02: Filter and open a citizen portal shortcut
- **F02-H1 (Happy path)**: On `/#portals`, click "Identity & Cards (3)" tab -> grid filters to 3 identity portals -> click "Open" link (`target="_blank"`).
- **F02-E1 (Switch back)**: Click "All Portals (15)" -> all 15 portal cards are visible.

## F03: Generate Counter UPI Payment QR
- **F03-H1 (Happy path)**: Navigate to `/payment-qr`, enter shop name and UPI ID -> live QR code renders on the printable tent card.
- **F03-E1 (Fixed amount)**: Enter `50` in Fixed Amount -> "Amount: ₹50" badge appears on tent card.

## F04: Browse FAQ & Contact Support
- **F04-H1 (Happy path)**: Scroll to `#faq`, click a collapsed question -> answer expands (`aria-expanded="true"`), clicking again collapses it.
