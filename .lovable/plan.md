# Menu Audit & Fixes

Checked both the navigation menu and the service (pricing) menu.

## Navigation menu — what I found

- Header links (Home, Services, Gallery, About Us, Links) and the mobile sheet both work and highlight the active page correctly.
- "Book Now" buttons call `openBooking()`, which does a full browser reload (`window.location.href = "/book?..."`) instead of an in-app route change. Slow, flashes white, loses SPA feel.
- `/book` exists but is not in the menu, so there is no menu item for booking on desktop or mobile.
- Footer "Quick Links" mirror the header but also omit Book.
- Social buttons in the footer and social dock point at placeholder URLs (`facebook.com/`, `instagram.com/`, `yelp.com/`, `share.google/`) — clicking them leaves the site on a dead page.

### Fixes
1. Make `openBooking()` navigate client-side (React Router) while keeping the UTM/analytics tracking, so booking opens instantly with no reload.
2. Add "Book" to the header nav, mobile menu and footer Quick Links.
3. Replace placeholder social links with the real ones (see question below) or hide the buttons that have no real URL.

## Service menu — what I found

The prices in `data.ts` are still the generic starter list, not the real price list you sent earlier. Mismatches:

- Deluxe Pedicure listed $45, your list says $50.
- Missing combos: Basic Manicure & Pedicure $55, Basic Pedicure + Gel Manicure w/ Color $70, Manicure with Gel Color $35, Manicure with Gel French $40.
- Missing add-ons: Gel Color on Toes/Hands $20+, Take off + Basic Manicure $30+, Nail Take off + Gel Color $35, Gel Soak off w/ Gel Color $35, Paraffin Wax $7, Hot Stone $5, Cut Down / Nail Repair $3+, French or American $5+.
- Waxing prices differ: Lip $6 (listed $8), Under Arms $25 (listed $20), and Sideburns, Facial, Bikini, Full/Half Legs, Full/Half Arms, Back, Chest are missing entirely.
- Eyelash is $35 flat in your list, shown as "$35+" plus a Lash Lift & Tint $45 that was not in your list.
- "Kids & Students" prices were invented and are not in your list.

### Fixes
Rewrite `SERVICE_MENU` in `src/components/sections/data.ts` to exactly match your price list, organized as: Manicure & Pedicure, Enhancements/Nail Services, Add-Ons, Waxing, Eyelash. Remove invented categories and items. The Services page renders from this file, so the page updates automatically. Also refresh any pricing repeated in FAQ/structured data so nothing conflicts.

## Technical notes

- `src/components/sections/data.ts` — `SERVICE_MENU`, `LINKS`, `openBooking`.
- `src/components/layout/Header.tsx`, `Footer.tsx`, `SocialDock.tsx` — nav items and social URLs.
- Navigation change uses a router navigate callback so tracking stays intact for non-router callers.

## Question

Do you want the "Kids & Students" and "Lash Lift & Tint" entries removed, and can you send the real Facebook / Instagram / Google / Yelp page URLs? If you send nothing, I remove the invented items and hide the social buttons without real links.
