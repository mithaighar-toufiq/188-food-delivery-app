# #188 Food Delivery App - Advanced

A food-delivery demo app that runs fully offline in the browser.
Part of the 280-project roadmap (152 projects, then 48 Advanced #153-200,
50 Cybersecurity, 30 AI).

**Built by MITHAIGHAR TOUFIQ**

## Honest label

This is a **demo**. All restaurants, menus, prices, ratings and reviews are
sample data invented for this project (real Indian city and cuisine names are
used for familiarity only). No real order is placed, no food is delivered,
no payment is taken and nothing is charged. Order tracking is simulated.
The UI says this in the top strip, the checkout and the confirmation message.
All data lives in one browser's localStorage.

## How to run

Double-click `index.html`. No server, no build step, no internet needed.
Files: `index.html` + `style.css` + `script.js` + this `README.md`.
Zero external assets: no CDN, no web fonts, no images, no APIs. Restaurant
visuals, veg/non-veg marks and icons are inline SVG.

## Features

- **Restaurants** - 10 seeded sample restaurants (Biryani, South Indian,
  North Indian, Pizza, Kerala, Chinese, Gujarati Thali, Burgers, Chettinad,
  Andhra) across Hyderabad, Bengaluru, New Delhi, Kochi, Kolkata, Ahmedabad,
  Chennai and Anantapur, each with a 6-7 dish menu (61 dishes total).
- **Discovery** - search by restaurant or dish, cuisine filter, pure-veg-only
  toggle, favourites-only toggle (heart button), sorting (recommended,
  rating, delivery time, cost for two, name).
- **Veg / non-veg separation** - menus are split into Vegetarian and
  Non-vegetarian sections with the Indian green/red square-dot mark on every
  dish, plus All / Veg only / Non-veg only menu filters. Pure-veg
  restaurants are badged and refuse non-veg dish additions in Manage.
- **Cart** - single-restaurant cart with a clear-and-switch prompt, quantity
  steppers, per-line totals, minimum-order enforcement per restaurant.
- **Coupons and bill math** - TOUSI50 (Rs. 50 off above Rs. 299), FEAST20
  (20% off up to Rs. 150 above Rs. 499), FREEDEL (free delivery above
  Rs. 199); item total, discount, 5% GST (demo), delivery fee (free above
  Rs. 499), Rs. 6 platform fee (demo), grand total in INR.
- **Demo checkout** - name, 10-digit Indian mobile (starts 6-9), address,
  city, 6-digit PIN validation, payment method (COD / UPI demo / Card demo),
  required "this is a demo" confirmation.
- **Simulated tracking** - four stages (placed, preparing, out for delivery,
  delivered) that auto-advance on a timer with a fast-forward button;
  cancel is allowed before the out-for-delivery stage; rate delivered
  orders 1-5; reorder refills the cart. One sample delivered order is seeded.
- **Manage (CRUD)** - add, edit and delete sample restaurants (with a starter
  menu), add dishes to any menu with validation. Deletion is blocked while
  the cart or an active demo order uses that restaurant.
- **Dashboard** - restaurant/dish/order counts, delivered and in-progress
  counts, demo order value, average rating given, orders-by-restaurant
  bars, coupon list and reset.
- **Safety** - all user text is HTML-escaped before display, localStorage is
  guarded with try/catch so the app runs from file:// (in-memory fallback).

## Architecture

Plain HTML/CSS/JavaScript, no framework. `script.js` holds the seed data,
state load/save, search/filter/sort, cart and bill math, coupon rules, the
order/tracking state machine, rendering for the four views (Restaurants,
My orders, Manage, Dashboard), the menu modal, cart drawer and checkout
modal. State (restaurants, cart, coupon, orders, favourites) persists under
one localStorage key.

## Honest limits

- Sample data only: restaurants, dishes, prices, ratings and delivery times
  are invented and do not describe real businesses.
- No real ordering, cooking, delivery, payment, refund or support exists.
- GST, platform fee and coupon rules are demo figures, not a real bill.
- Tracking stages advance on a timer for demonstration; nothing is tracked.
- Data is per-browser localStorage only; it does not sync between devices.
