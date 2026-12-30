# Techie Taste · Phase 1

## Kitchen / counter dashboard

Click **Counter** in the header or **Kitchen dashboard** in the footer. It opens a full-screen workspace with six sheets:

- **Overview:** active queue, today’s order value, outstanding cash, requests waiting, kitchen load and activity.
- **Orders:** searchable spreadsheet, status/date filters, amount/time sorting, row selection, bulk advancement, individual advancement, room details and editable kitchen notes.
- **Requests:** quantity, due time, budget, quote per portion and total; send a quote or decline with a reason. Acceptance remains a hosteller action.
- **Menu:** edit dish names and prices directly in cells; toggle availability. Changes save in this browser and appear in the hosteller menu.
- **Payments:** cash outstanding / collected, reversible collection marking and clearly labelled simulated UPI totals.
- **Reports:** today/all-date totals, portions, average order, fulfilment counts, top dishes and dish-level sales. Order value includes pending orders; it is not revenue verification or profit.

Use **Counter order** to enter walk-in orders with multiple dishes, name/token, pickup or room delivery, slot, payment method and notes. Orders enter the same demo queue. **Export CSV** downloads the current sheet for Excel (with active filters for order/payment sheets); **Print** prints the displayed dashboard.

No Excel installation or paid service is needed. Everything remains local to this browser; different devices do not share a queue, WhatsApp enquiries are not imported, and UPI is not verified. Phase 2 needs a shared database, staff authentication and server-verified payments before real operation. Activity history is a convenience log, not an audit system.

## No-cost WhatsApp handoff

The **Food help** button provides a local, rules-based menu helper (dish search, budget search and demo order help). It does not use AI or a paid API. **Ask about my bag** drafts a food enquiry; **Chat with kitchen** drafts a general message. The visitor reviews the message, opens WhatsApp, and taps Send themselves. Messages go to +91 77059 12905, transcribed from the uploaded menu; change `WHATSAPP_NUMBER` in `whatsapp.js` if needed.

There is no automatic WhatsApp bot, message sending, quote syncing, payment confirmation or real order tracking. Kitchen staff reply manually. No API subscription or messaging provider is connected. Normal internet/data charges may apply.

For basic auto-replies on the kitchen phone, WhatsApp Business offers greeting and away messages. Suggested greeting: “Welcome to Techie Taste! Send your dishes and quantities, or describe a custom request. We will confirm availability and price before payment.” Configure this in the Business app; the website does not change your WhatsApp settings.

Reference: https://faq.whatsapp.com/5913398998672934 and https://whatsappbusiness.com/resources/resource-library/automation-101-whatsapp-business-app/

A buildless, mobile-first front-end sample. No dependencies or build step.

## Run

From this directory: `python -m http.server 4173` then open `http://localhost:4173`.

## Try it

- Browse seven menu sections using tabs, swipe gestures, or left/right arrow keys on tabs. Search across the whole menu.
- Add dishes, open the bag, create a simulated account and check out with pickup or room delivery (+₹15). UPI is simulated; cash is recorded as due.
- Request a dish with quantity, time and optional budget. Use **Kitchen demo** in the footer to quote or decline. Return to **Your requests** to accept a quote before checkout.
- Use Kitchen demo to advance orders, change prices, or mark dishes sold out. Tracking appears under Orders.

Dishes and base prices are transcribed from the supplied cafeteria menu. Accounts, quotes, orders, payments, availability, preparation times, and delivery fees are simulated. Dietary marks require kitchen confirmation. No real order or payment is sent. State persists in browser localStorage; clear the `techie-taste-demo` key to reset. Do not enter sensitive information.

## Replace the menu

Edit `menu.js`: category metadata and all dishes live in one file. Keep category IDs for their current visual treatments. Each item has a unique ID, category ID, name, description, price, veg flag, availability flag, optional badge, and an Unsplash photo ID. Photo IDs resolve to representative Unsplash images, not photographs of the actual dishes. Replace them with owned/local assets for production. Demo kitchen changes override the source data locally until browser state is cleared.

## Phase 2

Connect a backend and database; enforce user/admin roles; authenticate sessions; validate stock, quote acceptance, amounts and delivery slots on the server; integrate a payment gateway with server-side verification and idempotent webhooks; add realtime order updates; deploy and configure monitoring. Current kitchen controls are intentionally open demo controls, not a secure admin panel.

The botanical theme is inspired by the first uploaded reference; the menu image is used only for names and prices, never its pictures or QR codes. Patties use the printed combined totals (₹30 + ₹10 and ₹40 + ₹10). Tea retains three price tiers with no invented sizes.

The sample loads independent, illustrative food imagery from Unsplash and optional Google Fonts. System fonts and image backgrounds provide fallbacks. Reduced-motion preferences disable transitions and animation.
