'use strict';
/* #188 Food Delivery App - Advanced. Demo only: sample data, simulated tracking, no real order. */
var STORE_KEY = 'tousi188_food_v1';
var GST_RATE = 0.05;
var PLATFORM_FEE = 6;
var FREE_DELIVERY_ABOVE = 499;
var TRACK_STAGES = ['Order placed (demo)', 'Preparing (simulated)', 'Out for delivery (simulated)', 'Delivered (simulated)'];

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function fmt(n) { return 'Rs. ' + Math.round(Number(n) || 0).toLocaleString('en-IN'); }
function uid(p) { return p + '-' + Date.now().toString(36).toUpperCase() + Math.floor(Math.random() * 900 + 100); }
function validMobile(m) { return /^[6-9]\d{9}$/.test(String(m || '').trim()); }
function validPin(p) { return /^[1-9]\d{5}$/.test(String(p || '').trim()); }
function todayLabel() { return new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); }

function dish(id, name, price, veg, category, desc, best) {
  return { id: id, name: name, price: price, veg: !!veg, category: category, desc: desc, bestseller: !!best };
}
function seedRestaurants() {
  return [
    { id: 'R1', name: 'Hyderabadi Dum Biryani House', cuisine: 'Biryani', area: 'Tolichowki, Hyderabad', rating: 4.6, reviews: 5210, timeMins: 35, costForTwo: 700, deliveryFee: 40, minOrder: 149, vegOnly: false, color: '#9a3412', custom: false, menu: [
      dish('R1D1', 'Chicken Dum Biryani', 299, false, 'Biryani', 'Layered basmati with spiced chicken, mirchi ka salan and raita.', true),
      dish('R1D2', 'Mutton Dum Biryani', 399, false, 'Biryani', 'Slow-cooked mutton layered with saffron rice. Sample dish.'),
      dish('R1D3', 'Veg Dum Biryani', 199, true, 'Biryani', 'Seasonal vegetables and paneer layered with basmati.'),
      dish('R1D4', 'Chicken 65', 249, false, 'Starters', 'Fiery curry-leaf chicken starter, sample recipe.'),
      dish('R1D5', 'Paneer Tikka', 229, true, 'Starters', 'Charred cottage cheese with mint chutney.'),
      dish('R1D6', 'Double ka Meetha', 119, true, 'Desserts', 'Hyderabadi bread pudding with rabri and nuts.'),
      dish('R1D7', 'Butter Naan (2 pc)', 79, true, 'Breads', 'Tandoor naan brushed with butter.')
    ]},
    { id: 'R2', name: 'Udupi Tiffin Room', cuisine: 'South Indian', area: 'Jayanagar, Bengaluru', rating: 4.5, reviews: 3890, timeMins: 25, costForTwo: 350, deliveryFee: 30, minOrder: 99, vegOnly: true, color: '#166534', custom: false, menu: [
      dish('R2D1', 'Masala Dosa', 129, true, 'Tiffin', 'Crisp dosa, spiced potato, coconut chutney and sambar.', true),
      dish('R2D2', 'Idli Vada Combo', 99, true, 'Tiffin', 'Two idlis and a medu vada with chutney and sambar.'),
      dish('R2D3', 'Bisi Bele Bath', 149, true, 'Rice', 'Karnataka rice-lentil dish with ghee and boondi.'),
      dish('R2D4', 'Filter Coffee', 49, true, 'Beverages', 'Strong decoction coffee, sample serving.'),
      dish('R2D5', 'Onion Uttapam', 139, true, 'Tiffin', 'Thick pancake topped with onion and green chilli.'),
      dish('R2D6', 'Kesari Bath', 69, true, 'Desserts', 'Semolina sweet with pineapple and cashew.')
    ]},
    { id: 'R3', name: 'Punjabi Tadka Dhaba', cuisine: 'North Indian', area: 'Karol Bagh, New Delhi', rating: 4.3, reviews: 2740, timeMins: 40, costForTwo: 800, deliveryFee: 45, minOrder: 199, vegOnly: false, color: '#b45309', custom: false, menu: [
      dish('R3D1', 'Butter Chicken', 349, false, 'Main Course', 'Tomato-butter gravy with tandoori chicken pieces.', true),
      dish('R3D2', 'Paneer Butter Masala', 289, true, 'Main Course', 'Cottage cheese in creamy tomato gravy.'),
      dish('R3D3', 'Dal Makhani', 239, true, 'Main Course', 'Black lentils simmered overnight, sample style.'),
      dish('R3D4', 'Amritsari Kulcha (2 pc)', 149, true, 'Breads', 'Stuffed kulcha with chole and butter.'),
      dish('R3D5', 'Tandoori Chicken Half', 329, false, 'Starters', 'Clay-oven chicken with onion and lemon.'),
      dish('R3D6', 'Sweet Lassi', 99, true, 'Beverages', 'Thick Punjabi lassi with malai.')
    ]},
    { id: 'R4', name: 'Napoli Slice Co.', cuisine: 'Pizza', area: 'Indiranagar, Bengaluru', rating: 4.4, reviews: 1980, timeMins: 30, costForTwo: 900, deliveryFee: 50, minOrder: 249, vegOnly: false, color: '#991b1b', custom: false, menu: [
      dish('R4D1', 'Margherita Pizza', 299, true, 'Pizza', 'Tomato, mozzarella and basil on a hand-stretched base.', true),
      dish('R4D2', 'Peri Peri Chicken Pizza', 449, false, 'Pizza', 'Spiced chicken, onion and capsicum.'),
      dish('R4D3', 'Farmhouse Veg Pizza', 399, true, 'Pizza', 'Loaded garden vegetables and mozzarella.'),
      dish('R4D4', 'Garlic Breadsticks', 149, true, 'Sides', 'Baked sticks with herbed butter dip.'),
      dish('R4D5', 'Alfredo Pasta', 329, true, 'Pasta', 'Creamy white-sauce penne with exotic vegetables.'),
      dish('R4D6', 'Chicken Alfredo Pasta', 379, false, 'Pasta', 'White-sauce penne with grilled chicken.')
    ]},
    { id: 'R5', name: 'Malabar Coast Kitchen', cuisine: 'Kerala', area: 'Fort Kochi, Kochi', rating: 4.7, reviews: 1620, timeMins: 38, costForTwo: 750, deliveryFee: 40, minOrder: 179, vegOnly: false, color: '#0f766e', custom: false, menu: [
      dish('R5D1', 'Karimeen Pollichathu', 449, false, 'Seafood', 'Pearl spot fish in banana leaf, sample preparation.', true),
      dish('R5D2', 'Appam with Veg Stew', 219, true, 'Main Course', 'Lace appams with coconut-milk vegetable stew.'),
      dish('R5D3', 'Malabar Chicken Biryani', 319, false, 'Biryani', 'Short-grain rice biryani with fried onion and cashew.'),
      dish('R5D4', 'Avial', 199, true, 'Main Course', 'Mixed vegetables in coconut and curd.'),
      dish('R5D5', 'Prawn Roast', 379, false, 'Seafood', 'Spicy prawn roast with curry leaves.'),
      dish('R5D6', 'Payasam', 109, true, 'Desserts', 'Ada pradhaman style sweet, sample serving.')
    ]},
    { id: 'R6', name: 'Dragon Wok', cuisine: 'Chinese', area: 'Salt Lake, Kolkata', rating: 4.2, reviews: 2215, timeMins: 32, costForTwo: 650, deliveryFee: 35, minOrder: 149, vegOnly: false, color: '#7f1d1d', custom: false, menu: [
      dish('R6D1', 'Hakka Noodles Veg', 199, true, 'Noodles', 'Wok-tossed noodles with crunchy vegetables.', true),
      dish('R6D2', 'Chicken Hakka Noodles', 249, false, 'Noodles', 'Smoky noodles with chicken strips.'),
      dish('R6D3', 'Veg Manchurian', 209, true, 'Main Course', 'Vegetable dumplings in garlic-soy sauce.'),
      dish('R6D4', 'Chilli Chicken Dry', 279, false, 'Starters', 'Batter-fried chicken tossed with chilli and peppers.'),
      dish('R6D5', 'Steamed Veg Momos (8 pc)', 149, true, 'Starters', 'Steamed momos with spicy chutney.'),
      dish('R6D6', 'Chicken Fried Rice', 239, false, 'Rice', 'Wok rice with egg and chicken.')
    ]},
    { id: 'R7', name: 'Satvik Thali Bhavan', cuisine: 'Gujarati Thali', area: 'Navrangpura, Ahmedabad', rating: 4.6, reviews: 1430, timeMins: 28, costForTwo: 500, deliveryFee: 30, minOrder: 129, vegOnly: true, color: '#a16207', custom: false, menu: [
      dish('R7D1', 'Gujarati Thali', 279, true, 'Thali', 'Dal, shaak, rotli, rice, farsan and sweet. Sample thali.', true),
      dish('R7D2', 'Undhiyu with Puri', 249, true, 'Main Course', 'Winter mixed-vegetable undhiyu, seasonal sample.'),
      dish('R7D3', 'Khaman Dhokla (6 pc)', 99, true, 'Snacks', 'Steamed gram-flour cakes with tempering.'),
      dish('R7D4', 'Handvo', 129, true, 'Snacks', 'Baked lentil-rice cake with sesame crust.'),
      dish('R7D5', 'Chaas', 49, true, 'Beverages', 'Spiced buttermilk.'),
      dish('R7D6', 'Shrikhand', 119, true, 'Desserts', 'Saffron hung-curd sweet.')
    ]},
    { id: 'R8', name: 'Burger Barn', cuisine: 'Burgers', area: 'HSR Layout, Bengaluru', rating: 4.1, reviews: 3120, timeMins: 22, costForTwo: 550, deliveryFee: 35, minOrder: 129, vegOnly: false, color: '#92400e', custom: false, menu: [
      dish('R8D1', 'Classic Veg Burger', 149, true, 'Burgers', 'Crisp veg patty, house sauce, brioche bun.', true),
      dish('R8D2', 'Smoky Chicken Burger', 199, false, 'Burgers', 'Grilled chicken, smoked sauce, cheddar.'),
      dish('R8D3', 'Paneer Crunch Burger', 189, true, 'Burgers', 'Crunchy paneer patty with mint mayo.'),
      dish('R8D4', 'Peri Peri Fries', 119, true, 'Sides', 'Fries dusted with peri peri spice.'),
      dish('R8D5', 'Chicken Wings (6 pc)', 249, false, 'Sides', 'Glazed wings, sample portion.'),
      dish('R8D6', 'Cold Coffee', 129, true, 'Beverages', 'Blended cold coffee.')
    ]},
    { id: 'R9', name: 'Chettinad Spice Route', cuisine: 'Chettinad', area: 'Mylapore, Chennai', rating: 4.5, reviews: 1185, timeMins: 36, costForTwo: 720, deliveryFee: 40, minOrder: 169, vegOnly: false, color: '#831843', custom: false, menu: [
      dish('R9D1', 'Chicken Chettinad', 329, false, 'Main Course', 'Pepper-forward Chettinad gravy, sample recipe.', true),
      dish('R9D2', 'Mutton Sukka', 399, false, 'Starters', 'Dry-fried mutton with roasted spices.'),
      dish('R9D3', 'Kuzhi Paniyaram (8 pc)', 129, true, 'Snacks', 'Crisp rice dumplings with chutney.'),
      dish('R9D4', 'Veg Kurma with Parotta', 219, true, 'Main Course', 'Flaky parotta with vegetable kurma.'),
      dish('R9D5', 'Egg Kothu Parotta', 199, false, 'Main Course', 'Shredded parotta tossed with egg and salna.'),
      dish('R9D6', 'Jigarthanda', 119, true, 'Desserts', 'Madurai-style milk and almond-gum cooler.')
    ]},
    { id: 'R10', name: 'Anantapur Rayalaseema Ruchulu', cuisine: 'Andhra', area: 'Clock Tower, Anantapur', rating: 4.4, reviews: 860, timeMins: 30, costForTwo: 600, deliveryFee: 25, minOrder: 119, vegOnly: false, color: '#9a3412', custom: false, menu: [
      dish('R10D1', 'Rayalaseema Chicken Curry', 299, false, 'Main Course', 'Spicy groundnut and chilli curry, sample recipe.', true),
      dish('R10D2', 'Ragi Sangati with Natukodi', 349, false, 'Main Course', 'Ragi sangati with country-chicken curry.'),
      dish('R10D3', 'Gongura Pappu', 179, true, 'Main Course', 'Sorrel-leaf dal with ghee rice pairing.'),
      dish('R10D4', 'Mirchi Bajji (4 pc)', 89, true, 'Snacks', 'Stuffed chilli fritters.'),
      dish('R10D5', 'Andhra Veg Meals', 199, true, 'Thali', 'Rice, pappu, fry, sambar, curd and papad.'),
      dish('R10D6', 'Pootharekulu (2 pc)', 99, true, 'Desserts', 'Paper sweet with jaggery and ghee.')
    ]}
  ];
}
function seedOrders() {
  return [{
    id: 'DEMO-ORD-1001', restaurantId: 'R2', restaurantName: 'Udupi Tiffin Room',
    items: [{ dishId: 'R2D1', name: 'Masala Dosa', price: 129, qty: 2, veg: true }, { dishId: 'R2D4', name: 'Filter Coffee', price: 49, qty: 2, veg: true }],
    itemTotal: 356, discount: 0, gst: 18, deliveryFee: 30, platformFee: 6, total: 410, coupon: '',
    customerName: 'Sample Customer', mobile: '98XXXXXXXX', address: 'Sample address, Jayanagar', city: 'Bengaluru', pin: '560041',
    payment: 'cod', stage: 3, status: 'delivered', rating: 5, date: todayLabel()
  }];
}
function defaultState() {
  return { restaurants: seedRestaurants(), cart: { restaurantId: null, items: {} }, coupon: '', orders: seedOrders(), favourites: {} };
}
var state = loadState();
var openRestaurantId = null;
var menuVegFilter = 'all';
var trackTimers = {};

function loadState() {
  try {
    var raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      var p = JSON.parse(raw);
      if (p && Array.isArray(p.restaurants) && p.restaurants.length && Array.isArray(p.orders)) {
        if (!p.cart) p.cart = { restaurantId: null, items: {} };
        if (!p.favourites) p.favourites = {};
        return p;
      }
    }
  } catch (e) { /* file:// fallback */ }
  return defaultState();
}
function saveState() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* keep running */ } }
function $(id) { return document.getElementById(id); }
var toastTimer = null;
function toast(msg) {
  var t = $('toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.hidden = true; }, 3600);
}
function restById(id) { return state.restaurants.filter(function (r) { return r.id === id; })[0] || null; }
function dishById(rest, dishId) { return rest ? rest.menu.filter(function (d) { return d.id === dishId; })[0] || null : null; }

function couponDiscount(code, itemTotal, deliveryFee) {
  code = String(code || '').trim().toUpperCase();
  if (!code) return { amount: 0, freeDelivery: false, message: '' };
  if (code === 'TOUSI50') return itemTotal >= 299
    ? { amount: 50, freeDelivery: false, message: 'TOUSI50 applied: Rs. 50 off (demo).' }
    : { amount: 0, freeDelivery: false, message: 'TOUSI50 needs items worth Rs. 299 or more (demo).' };
  if (code === 'FEAST20') return itemTotal >= 499
    ? { amount: Math.min(150, Math.round(itemTotal * 0.2)), freeDelivery: false, message: 'FEAST20 applied: 20% off up to Rs. 150 (demo).' }
    : { amount: 0, freeDelivery: false, message: 'FEAST20 needs items worth Rs. 499 or more (demo).' };
  if (code === 'FREEDEL') return itemTotal >= 199
    ? { amount: 0, freeDelivery: true, message: 'FREEDEL applied: delivery is free (demo).' }
    : { amount: 0, freeDelivery: false, message: 'FREEDEL needs items worth Rs. 199 or more (demo).' };
  return { amount: 0, freeDelivery: false, message: 'That coupon is not valid in this demo.' };
}
function cartLines() {
  var rest = restById(state.cart.restaurantId);
  if (!rest) return [];
  return Object.keys(state.cart.items).map(function (dishId) {
    var d = dishById(rest, dishId);
    return d ? { dish: d, qty: state.cart.items[dishId] } : null;
  }).filter(Boolean);
}
function bill() {
  var rest = restById(state.cart.restaurantId);
  var lines = cartLines();
  var itemTotal = lines.reduce(function (s, l) { return s + l.dish.price * l.qty; }, 0);
  var baseFee = rest ? rest.deliveryFee : 0;
  var coupon = couponDiscount(state.coupon, itemTotal, baseFee);
  var deliveryFee = lines.length === 0 ? 0 : (coupon.freeDelivery || itemTotal >= FREE_DELIVERY_ABOVE ? 0 : baseFee);
  var taxable = Math.max(0, itemTotal - coupon.amount);
  var gst = Math.round(taxable * GST_RATE);
  var platformFee = lines.length ? PLATFORM_FEE : 0;
  return {
    restaurant: rest, lines: lines, itemTotal: itemTotal, discount: coupon.amount,
    couponMessage: coupon.message, freeDelivery: deliveryFee === 0 && lines.length > 0,
    deliveryFee: deliveryFee, gst: gst, platformFee: platformFee,
    total: taxable + gst + deliveryFee + platformFee,
    count: lines.reduce(function (s, l) { return s + l.qty; }, 0)
  };
}
function setQty(restaurantId, dishId, qty) {
  if (qty < 0) qty = 0;
  if (qty > 20) qty = 20;
  if (state.cart.restaurantId && state.cart.restaurantId !== restaurantId && Object.keys(state.cart.items).length) {
    return 'cart-other-restaurant';
  }
  state.cart.restaurantId = restaurantId;
  if (qty === 0) delete state.cart.items[dishId]; else state.cart.items[dishId] = qty;
  if (!Object.keys(state.cart.items).length) { state.cart.restaurantId = null; state.coupon = ''; }
  saveState();
  return '';
}
function vegMark(veg) {
  var c = veg ? '#166534' : '#b3261e';
  return '<span class="veg-mark" title="' + (veg ? 'Vegetarian' : 'Non-vegetarian') + '"><svg width="15" height="15" viewBox="0 0 16 16"><rect x="1" y="1" width="14" height="14" rx="2" fill="none" stroke="' + c + '" stroke-width="1.6"/><circle cx="8" cy="8" r="3.4" fill="' + c + '"/></svg></span>';
}
function starSvg() {
  return '<svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" fill="#fff"/></svg>';
}
function heartSvg(on) {
  return '<svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.9-10-9.3C.4 8.6 2.3 5 5.7 5c2 0 3.4 1.1 4.3 2.4h4C15 6.1 16.4 5 18.4 5c3.4 0 5.2 3.6 3.6 6.7C19.5 16.1 12 21 12 21z" transform="scale(0.92) translate(1 0)" fill="' + (on ? '#c2410c' : 'none') + '" stroke="#c2410c" stroke-width="1.8"/></svg>';
}
function restArt(r) {
  var initials = r.name.split(' ').slice(0, 2).map(function (w) { return w[0]; }).join('');
  return '<svg viewBox="0 0 340 140" role="img" aria-label="Illustration for ' + esc(r.name) + '">' +
    '<rect width="340" height="140" fill="' + esc(r.color) + '"/>' +
    '<circle cx="292" cy="34" r="42" fill="rgba(255,255,255,0.14)"/><circle cx="40" cy="118" r="52" fill="rgba(0,0,0,0.14)"/>' +
    '<path d="M118 92h104a52 34 0 0 1-104 0z" fill="#fdf6ec"/><path d="M110 100h120" stroke="#3b2314" stroke-width="6" stroke-linecap="round"/>' +
    '<circle cx="170" cy="52" r="9" fill="#fdf6ec"/><path d="M170 61v12" stroke="#3b2314" stroke-width="5" stroke-linecap="round"/>' +
    '<text x="18" y="42" font-size="26" font-weight="bold" fill="#fdf6ec" font-family="Verdana">' + esc(initials) + '</text></svg>';
}

function filteredRestaurants() {
  var q = $('q').value.trim().toLowerCase();
  var cuisine = $('cuisineFilter').value;
  var vegOnly = $('vegOnly').checked, favOnly = $('favOnly').checked;
  var list = state.restaurants.filter(function (r) {
    if (cuisine && r.cuisine !== cuisine) return false;
    if (vegOnly && !r.vegOnly) return false;
    if (favOnly && !state.favourites[r.id]) return false;
    if (q) {
      var hay = (r.name + ' ' + r.cuisine + ' ' + r.area + ' ' + r.menu.map(function (d) { return d.name; }).join(' ')).toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }
    return true;
  });
  var by = {
    rating: function (a, b) { return b.rating - a.rating; },
    time: function (a, b) { return a.timeMins - b.timeMins; },
    costLow: function (a, b) { return a.costForTwo - b.costForTwo; },
    costHigh: function (a, b) { return b.costForTwo - a.costForTwo; },
    name: function (a, b) { return a.name.localeCompare(b.name); },
    recommended: function (a, b) { return (b.rating * 100 - b.timeMins) - (a.rating * 100 - a.timeMins); }
  };
  return list.sort(by[$('sortBy').value] || by.recommended);
}
function renderCuisines() {
  var sel = $('cuisineFilter'), current = sel.value, set = {};
  state.restaurants.forEach(function (r) { set[r.cuisine] = true; });
  sel.innerHTML = '<option value="">All cuisines</option>' + Object.keys(set).sort().map(function (c) {
    return '<option value="' + esc(c) + '">' + esc(c) + '</option>';
  }).join('');
  sel.value = current;
  $('dRest').innerHTML = state.restaurants.map(function (r) {
    return '<option value="' + esc(r.id) + '">' + esc(r.name) + '</option>';
  }).join('');
}
function renderRestaurants() {
  var list = filteredRestaurants();
  $('resultCount').textContent = list.length + (list.length === 1 ? ' sample restaurant' : ' sample restaurants') + ' found';
  $('emptyState').hidden = list.length !== 0;
  $('restGrid').innerHTML = list.map(function (r) {
    var fav = !!state.favourites[r.id];
    return '<article class="rest-card"><div class="rest-art">' + restArt(r) +
      '<button class="fav-btn" data-fav="' + esc(r.id) + '" aria-label="' + (fav ? 'Remove from favourites' : 'Add to favourites') + '">' + heartSvg(fav) + '</button></div>' +
      '<div class="rest-body"><h3>' + esc(r.name) + '</h3><p class="loc">' + esc(r.cuisine) + ' - ' + esc(r.area) + (r.custom ? ' - added by you (demo)' : '') + '</p>' +
      '<div class="rating-row"><span class="rating-badge">' + starSvg() + ' ' + r.rating.toFixed(1) + '</span><span>' + r.reviews.toLocaleString('en-IN') + ' sample reviews</span><span>' + r.timeMins + ' min (simulated)</span></div>' +
      '<div class="tagrow">' + (r.vegOnly ? '<span class="tag vegtag">Pure Veg</span>' : '<span class="tag">Veg and Non-Veg</span>') +
      '<span class="tag">' + r.menu.length + ' dishes</span><span class="tag">Min order ' + fmt(r.minOrder) + '</span></div>' +
      '<div class="card-foot"><span>' + fmt(r.costForTwo) + ' for two (sample)<br>Delivery ' + fmt(r.deliveryFee) + ', free above ' + fmt(FREE_DELIVERY_ABOVE) + '</span>' +
      '<button class="btn primary small" data-menu="' + esc(r.id) + '">View menu</button></div></div></article>';
  }).join('');
  Array.prototype.forEach.call(document.querySelectorAll('[data-menu]'), function (btn) {
    btn.addEventListener('click', function () { openMenu(btn.getAttribute('data-menu')); });
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-fav]'), function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-fav');
      state.favourites[id] = !state.favourites[id];
      if (!state.favourites[id]) delete state.favourites[id];
      saveState(); renderRestaurants();
    });
  });
}
function qtyInCart(restaurantId, dishId) {
  return state.cart.restaurantId === restaurantId ? (state.cart.items[dishId] || 0) : 0;
}
function dishRow(r, d) {
  var qty = qtyInCart(r.id, d.id);
  var ctrl = qty === 0
    ? '<button class="btn primary small" data-add="' + esc(r.id) + '|' + esc(d.id) + '">Add</button>'
    : '<div class="qty-ctrl"><button class="qty-btn" data-dec="' + esc(r.id) + '|' + esc(d.id) + '" aria-label="Remove one">-</button><b>' + qty + '</b>' +
      '<button class="qty-btn" data-inc="' + esc(r.id) + '|' + esc(d.id) + '" aria-label="Add one">+</button></div>';
  return '<div class="dish"><div><h4>' + vegMark(d.veg) + esc(d.name) + (d.bestseller ? ' <span class="best">Bestseller (sample)</span>' : '') + '</h4>' +
    '<p class="desc">' + esc(d.category) + ' - ' + (d.veg ? 'Vegetarian' : 'Non-vegetarian') + '<br>' + esc(d.desc) + '</p>' +
    '<span class="dprice">' + fmt(d.price) + '</span></div><div>' + ctrl + '</div></div>';
}
function openMenu(id) {
  var r = restById(id);
  if (!r) return;
  openRestaurantId = id;
  renderMenu();
  $('menuModal').hidden = false;
}
function renderMenu() {
  var r = restById(openRestaurantId);
  if (!r) return;
  var veg = r.menu.filter(function (d) { return d.veg; });
  var nonVeg = r.menu.filter(function (d) { return !d.veg; });
  var sections = '';
  if (menuVegFilter !== 'nonveg' && veg.length) sections += '<h3>Vegetarian (' + veg.length + ')</h3>' + veg.map(function (d) { return dishRow(r, d); }).join('');
  if (menuVegFilter !== 'veg' && nonVeg.length) sections += '<h3>Non-vegetarian (' + nonVeg.length + ')</h3>' + nonVeg.map(function (d) { return dishRow(r, d); }).join('');
  if (!sections) sections = '<p class="hint">No dishes in this filter.</p>';
  var b = bill();
  $('menuBody').innerHTML =
    '<p class="kicker" style="color:#c2410c">Sample restaurant - demo</p><h2 id="menuTitle">' + esc(r.name) + '</h2>' +
    '<p class="loc">' + esc(r.cuisine) + ' - ' + esc(r.area) + ' - rating ' + r.rating.toFixed(1) + ' - ' + r.timeMins + ' min simulated delivery - min order ' + fmt(r.minOrder) + '</p>' +
    '<div class="menu-filter">' +
    ['all|All dishes', 'veg|Veg only', 'nonveg|Non-veg only'].map(function (pair) {
      var p = pair.split('|');
      return '<button type="button" class="chip' + (menuVegFilter === p[0] ? ' on' : '') + '" data-vegfilter="' + p[0] + '">' + p[1] + '</button>';
    }).join('') + '</div>' + sections +
    (b.count ? '<div class="bill">Cart: ' + b.count + ' item(s) from ' + esc(b.restaurant.name) + ' - item total ' + fmt(b.itemTotal) +
      '<div class="total"><button class="btn primary" id="menuCartBtn">View cart and checkout (demo)</button></div></div>' : '');
  Array.prototype.forEach.call(document.querySelectorAll('[data-vegfilter]'), function (btn) {
    btn.addEventListener('click', function () { menuVegFilter = btn.getAttribute('data-vegfilter'); renderMenu(); });
  });
  bindQtyButtons($('menuBody'));
  var mc = $('menuCartBtn');
  if (mc) mc.addEventListener('click', function () { $('menuModal').hidden = true; openCart(); });
}
function bindQtyButtons(root) {
  function handle(attr, delta) {
    Array.prototype.forEach.call(root.querySelectorAll('[' + attr + ']'), function (btn) {
      btn.addEventListener('click', function () {
        var parts = btn.getAttribute(attr).split('|');
        changeQty(parts[0], parts[1], delta);
      });
    });
  }
  handle('data-add', 1); handle('data-inc', 1); handle('data-dec', -1);
}
function changeQty(restaurantId, dishId, delta) {
  var current = qtyInCart(restaurantId, dishId);
  var result = setQty(restaurantId, dishId, current + delta);
  if (result === 'cart-other-restaurant') {
    var other = restById(state.cart.restaurantId);
    if (window.confirm('Your cart has items from ' + (other ? other.name : 'another restaurant') + '. Clear it and start a new cart here?')) {
      state.cart = { restaurantId: null, items: {} }; state.coupon = '';
      setQty(restaurantId, dishId, 1);
      toast('Cart cleared. New cart started (demo).');
    } else {
      toast('Kept your existing cart. Finish or clear it first.');
      return;
    }
  }
  renderCartCount();
  if (!$('menuModal').hidden) renderMenu();
  if (!$('cartDrawer').hidden) renderCart();
}
function renderCartCount() { $('cartCount').textContent = bill().count; }

function billHtml(b) {
  return '<div class="bill">' +
    'Item total: ' + fmt(b.itemTotal) + '<br>' +
    (b.discount ? 'Coupon discount: -' + fmt(b.discount) + '<br>' : '') +
    (b.couponMessage ? esc(b.couponMessage) + '<br>' : '') +
    'GST 5% (demo): ' + fmt(b.gst) + '<br>' +
    'Delivery fee: ' + (b.freeDelivery ? 'FREE (demo)' : fmt(b.deliveryFee)) + '<br>' +
    'Platform fee (demo): ' + fmt(b.platformFee) +
    '<div class="total">Demo total: ' + fmt(b.total) + ' - nothing will be charged</div></div>';
}
function openCart() { renderCart(); $('cartDrawer').hidden = false; }
function renderCart() {
  var b = bill();
  if (!b.count) {
    $('cartBody').innerHTML = '<div class="empty"><h3>Your cart is empty</h3><p>Add dishes from a sample restaurant menu.</p></div>';
    return;
  }
  var belowMin = b.itemTotal < b.restaurant.minOrder;
  $('cartBody').innerHTML =
    '<p class="meta">From <b>' + esc(b.restaurant.name) + '</b> (sample) - ' + esc(b.restaurant.area) + '</p>' +
    b.lines.map(function (l) {
      return '<div class="cart-line"><div>' + vegMark(l.dish.veg) + '<b>' + esc(l.dish.name) + '</b><br>' +
        '<span class="meta">' + fmt(l.dish.price) + ' x ' + l.qty + ' = ' + fmt(l.dish.price * l.qty) + '</span></div>' +
        '<div class="qty-ctrl"><button class="qty-btn" data-dec="' + esc(b.restaurant.id) + '|' + esc(l.dish.id) + '">-</button><b>' + l.qty + '</b>' +
        '<button class="qty-btn" data-inc="' + esc(b.restaurant.id) + '|' + esc(l.dish.id) + '">+</button></div></div>';
    }).join('') +
    '<label>Coupon code (demo)<span class="coupon-row"><input id="couponInput" placeholder="TOUSI50 / FEAST20 / FREEDEL" value="' + esc(state.coupon) + '">' +
    '<button class="btn ghost small" id="applyCoupon" type="button">Apply</button></span></label>' +
    billHtml(b) +
    (belowMin ? '<p class="error">Minimum order for this sample restaurant is ' + fmt(b.restaurant.minOrder) + '. Add ' + fmt(b.restaurant.minOrder - b.itemTotal) + ' more.</p>' : '') +
    '<button class="btn primary block" id="checkoutBtn"' + (belowMin ? ' disabled' : '') + '>Proceed to demo checkout</button>' +
    '<div class="card-actions"><button class="btn ghost small" id="clearCart">Clear cart</button></div>';
  bindQtyButtons($('cartBody'));
  $('applyCoupon').addEventListener('click', function () {
    state.coupon = $('couponInput').value.trim().toUpperCase();
    saveState(); renderCart();
    var msg = bill().couponMessage;
    if (msg) toast(msg);
  });
  $('clearCart').addEventListener('click', function () {
    state.cart = { restaurantId: null, items: {} }; state.coupon = '';
    saveState(); renderCartCount(); renderCart();
    if (!$('menuModal').hidden) renderMenu();
    toast('Cart cleared.');
  });
  var co = $('checkoutBtn');
  if (co) co.addEventListener('click', openCheckout);
}
function openCheckout() {
  var b = bill();
  if (!b.count) return;
  $('checkoutSummary').innerHTML = '<div class="summary-box"><b>' + esc(b.restaurant.name) + '</b> (sample)<br>' +
    b.lines.map(function (l) { return esc(l.dish.name) + ' x ' + l.qty + ' - ' + fmt(l.dish.price * l.qty); }).join('<br>') +
    '<br>Item total ' + fmt(b.itemTotal) + (b.discount ? ', discount -' + fmt(b.discount) : '') +
    ', GST ' + fmt(b.gst) + ', delivery ' + (b.freeDelivery ? 'FREE' : fmt(b.deliveryFee)) + ', platform fee ' + fmt(b.platformFee) +
    '<br><b>Demo total: ' + fmt(b.total) + ' - nothing will be charged</b></div>';
  $('checkoutError').textContent = '';
  $('cartDrawer').hidden = true;
  $('checkoutModal').hidden = false;
}
function placeOrder(customer) {
  var b = bill();
  if (!b.count) return { error: 'Your cart is empty.' };
  if (b.itemTotal < b.restaurant.minOrder) return { error: 'Below the minimum order of ' + fmt(b.restaurant.minOrder) + ' for this sample restaurant.' };
  var order = {
    id: uid('DEMO-ORD'), restaurantId: b.restaurant.id, restaurantName: b.restaurant.name,
    items: b.lines.map(function (l) { return { dishId: l.dish.id, name: l.dish.name, price: l.dish.price, qty: l.qty, veg: l.dish.veg }; }),
    itemTotal: b.itemTotal, discount: b.discount, gst: b.gst, deliveryFee: b.deliveryFee,
    platformFee: b.platformFee, total: b.total, coupon: state.coupon,
    customerName: customer.name, mobile: customer.mobile, address: customer.address,
    city: customer.city, pin: customer.pin, payment: customer.payment,
    stage: 0, status: 'active', rating: 0, date: todayLabel()
  };
  state.orders.unshift(order);
  state.cart = { restaurantId: null, items: {} }; state.coupon = '';
  saveState();
  renderOrders(); renderStats(); renderCartCount();
  startTracking(order.id);
  return { order: order };
}
function startTracking(orderId) {
  clearInterval(trackTimers[orderId]);
  trackTimers[orderId] = setInterval(function () { advanceOrder(orderId); }, 5000);
}
function advanceOrder(orderId) {
  var o = state.orders.filter(function (x) { return x.id === orderId; })[0];
  if (!o || o.status !== 'active') { clearInterval(trackTimers[orderId]); return null; }
  o.stage = Math.min(3, o.stage + 1);
  if (o.stage >= 3) { o.status = 'delivered'; clearInterval(trackTimers[orderId]); }
  saveState(); renderOrders(); renderStats();
  return o;
}
function renderOrders() {
  var filter = $('orderFilter').value;
  var list = state.orders.filter(function (o) { return filter === 'all' || o.status === filter; });
  $('orderCount').textContent = state.orders.filter(function (o) { return o.status === 'active'; }).length;
  $('noOrders').hidden = list.length !== 0;
  $('orderList').innerHTML = list.map(function (o) {
    var track = o.status === 'cancelled' ? '' :
      '<div class="track">' + TRACK_STAGES.map(function (s, i) {
        return '<div class="track-step' + (i <= o.stage ? ' done' : '') + '">' + esc(s) + '</div>';
      }).join('') + '</div>';
    return '<article class="order-card ' + esc(o.status) + '">' +
      '<span class="status ' + esc(o.status) + '">' + esc(o.status === 'active' ? TRACK_STAGES[o.stage] : o.status + ' (demo)') + '</span>' +
      '<h3>' + esc(o.restaurantName) + '</h3>' +
      '<p class="meta">' + o.items.map(function (i) { return vegMark(i.veg) + esc(i.name) + ' x ' + i.qty; }).join(' &nbsp; ') + '<br>' +
      'Order ' + esc(o.id) + ' - ' + esc(o.date) + ' - ' + esc(o.customerName) + ', ' + esc(o.address) + ', ' + esc(o.city) + ' - ' + esc(o.pin) + '<br>' +
      'Payment: ' + esc(o.payment.toUpperCase()) + ' (demo)' + (o.coupon ? ' - Coupon: ' + esc(o.coupon) : '') +
      (o.rating ? ' - Your rating: ' + o.rating + ' of 5' : '') + '</p>' + track +
      '<div class="card-actions"><span class="price">' + fmt(o.total) + '</span>' +
      (o.status === 'active' && o.stage < 2 ? '<button class="btn ghost small" data-cancel-order="' + esc(o.id) + '">Cancel demo order</button>' : '') +
      (o.status === 'active' ? '<button class="btn ghost small" data-advance="' + esc(o.id) + '">Fast-forward tracking (simulated)</button>' : '') +
      (o.status === 'delivered' && !o.rating ? [1, 2, 3, 4, 5].map(function (n) {
        return '<button class="btn ghost small" data-rate-order="' + esc(o.id) + '|' + n + '">Rate ' + n + '</button>';
      }).join('') : '') +
      '<button class="btn ghost small" data-reorder="' + esc(o.id) + '">Reorder (demo)</button></div></article>';
  }).join('');
  Array.prototype.forEach.call(document.querySelectorAll('[data-cancel-order]'), function (btn) {
    btn.addEventListener('click', function () {
      var o = state.orders.filter(function (x) { return x.id === btn.getAttribute('data-cancel-order'); })[0];
      if (o && o.status === 'active' && o.stage < 2) {
        o.status = 'cancelled'; clearInterval(trackTimers[o.id]);
        saveState(); renderOrders(); renderStats();
        toast('Demo order cancelled. Nothing was charged, so no refund exists.');
      }
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-advance]'), function (btn) {
    btn.addEventListener('click', function () { advanceOrder(btn.getAttribute('data-advance')); });
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-rate-order]'), function (btn) {
    btn.addEventListener('click', function () {
      var parts = btn.getAttribute('data-rate-order').split('|');
      var o = state.orders.filter(function (x) { return x.id === parts[0]; })[0];
      if (o) { o.rating = parseInt(parts[1], 10); saveState(); renderOrders(); renderStats(); toast('Thanks - demo rating saved: ' + o.rating + ' of 5.'); }
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-reorder]'), function (btn) {
    btn.addEventListener('click', function () {
      var o = state.orders.filter(function (x) { return x.id === btn.getAttribute('data-reorder'); })[0];
      if (!o || !restById(o.restaurantId)) { toast('That sample restaurant no longer exists.'); return; }
      state.cart = { restaurantId: o.restaurantId, items: {} }; state.coupon = '';
      o.items.forEach(function (i) { if (dishById(restById(o.restaurantId), i.dishId)) state.cart.items[i.dishId] = i.qty; });
      saveState(); renderCartCount(); openCart();
      toast('Demo cart refilled from your past order.');
    });
  });
}
function renderManage() {
  $('manageList').innerHTML = state.restaurants.map(function (r) {
    return '<div class="manage-item"><div><b>' + esc(r.name) + '</b><span>' + esc(r.cuisine) + ' - ' + esc(r.area) + ' - ' + r.menu.length + ' dishes' + (r.custom ? ' - added by you' : ' - sample') + '</span></div>' +
      '<div class="row-actions"><button class="btn ghost small" data-edit-rest="' + esc(r.id) + '">Edit</button>' +
      '<button class="btn ghost small" data-delete-rest="' + esc(r.id) + '">Delete</button></div></div>';
  }).join('');
  Array.prototype.forEach.call(document.querySelectorAll('[data-edit-rest]'), function (btn) {
    btn.addEventListener('click', function () { editRestaurant(btn.getAttribute('data-edit-rest')); });
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-delete-rest]'), function (btn) {
    btn.addEventListener('click', function () { deleteRestaurant(btn.getAttribute('data-delete-rest')); });
  });
}
function editRestaurant(id) {
  var r = restById(id);
  if (!r) return;
  $('editRestId').value = r.id; $('rName').value = r.name; $('rCuisine').value = r.cuisine; $('rArea').value = r.area;
  $('rRating').value = r.rating; $('rTime').value = r.timeMins; $('rCost').value = r.costForTwo;
  $('rFee').value = r.deliveryFee; $('rVegOnly').checked = r.vegOnly;
  $('restFormTitle').textContent = 'Edit restaurant'; $('restSaveBtn').textContent = 'Save changes';
  $('restCancelEdit').hidden = false; $('restFormError').textContent = '';
}
function resetRestForm() {
  $('restForm').reset(); $('editRestId').value = '';
  $('rRating').value = '4.2'; $('rTime').value = '35'; $('rCost').value = '600'; $('rFee').value = '40';
  $('restFormTitle').textContent = 'Add a sample restaurant'; $('restSaveBtn').textContent = 'Add restaurant';
  $('restCancelEdit').hidden = true; $('restFormError').textContent = '';
}
function deleteRestaurant(id) {
  if (state.cart.restaurantId === id && Object.keys(state.cart.items).length) {
    toast('Cannot delete: your cart has items from this restaurant. Clear the cart first.'); return;
  }
  var active = state.orders.some(function (o) { return o.restaurantId === id && o.status === 'active'; });
  if (active) { toast('Cannot delete: an active demo order exists for this restaurant.'); return; }
  state.restaurants = state.restaurants.filter(function (r) { return r.id !== id; });
  delete state.favourites[id];
  saveState(); renderAll(); toast('Restaurant deleted from demo data.');
}
function saveRestaurantFromForm() {
  var name = $('rName').value.trim(), cuisine = $('rCuisine').value.trim(), area = $('rArea').value.trim();
  var rating = parseFloat($('rRating').value), time = parseInt($('rTime').value, 10);
  var cost = parseInt($('rCost').value, 10), fee = parseInt($('rFee').value, 10);
  if (name.length < 3) return 'Restaurant name needs at least 3 characters.';
  if (cuisine.length < 2) return 'Enter a cuisine.';
  if (!area) return 'Enter an area.';
  if (!(rating >= 1 && rating <= 5)) return 'Rating must be between 1 and 5.';
  if (!(time >= 10 && time <= 90)) return 'Delivery time must be 10 to 90 minutes.';
  if (!(cost >= 100)) return 'Cost for two must be at least Rs. 100.';
  if (!(fee >= 0 && fee <= 200)) return 'Delivery fee must be Rs. 0 to Rs. 200.';
  var editId = $('editRestId').value;
  if (editId) {
    var r = restById(editId);
    if (!r) return 'That restaurant no longer exists.';
    r.name = name; r.cuisine = cuisine; r.area = area; r.rating = Math.round(rating * 10) / 10;
    r.timeMins = time; r.costForTwo = cost; r.deliveryFee = fee; r.vegOnly = $('rVegOnly').checked;
    toast('Restaurant updated (demo).');
  } else {
    var id = uid('R');
    state.restaurants.unshift({
      id: id, name: name, cuisine: cuisine, area: area, rating: Math.round(rating * 10) / 10,
      reviews: 0, timeMins: time, costForTwo: cost, deliveryFee: fee, minOrder: 129,
      vegOnly: $('rVegOnly').checked, color: '#c2410c', custom: true,
      menu: [
        dish(id + 'D1', 'House Special Thali', 249, true, 'Thali', 'Starter sample dish for your added restaurant.', true),
        dish(id + 'D2', 'Chef Special Curry', 279, !$('rVegOnly').checked ? false : true, 'Main Course', 'Second starter sample dish. Add more from Manage.')
      ]
    });
    toast('Sample restaurant added with a starter menu.');
  }
  saveState(); resetRestForm(); renderAll();
  return '';
}
function addDishFromForm() {
  var r = restById($('dRest').value);
  var name = $('dName').value.trim(), price = parseInt($('dPrice').value, 10);
  var category = $('dCategory').value.trim() || 'Main Course';
  if (!r) return 'Pick a restaurant first.';
  if (name.length < 3) return 'Dish name needs at least 3 characters.';
  if (!(price >= 10 && price <= 5000)) return 'Dish price must be Rs. 10 to Rs. 5,000.';
  if (r.vegOnly && !$('dVeg').checked) return 'That is a pure veg restaurant: only vegetarian dishes can be added.';
  r.menu.push(dish(uid('D'), name, price, $('dVeg').checked, category, 'Dish added by you in demo mode.', false));
  saveState(); renderAll();
  $('dName').value = ''; $('dCategory').value = '';
  toast('Dish added to ' + r.name + ' (demo).');
  return '';
}
function renderStats() {
  var delivered = state.orders.filter(function (o) { return o.status === 'delivered'; });
  var active = state.orders.filter(function (o) { return o.status === 'active'; });
  var spent = delivered.concat(active).reduce(function (s, o) { return s + o.total; }, 0);
  var dishes = state.restaurants.reduce(function (s, r) { return s + r.menu.length; }, 0);
  var rated = state.orders.filter(function (o) { return o.rating > 0; });
  var avgRating = rated.length ? rated.reduce(function (s, o) { return s + o.rating; }, 0) / rated.length : 0;
  var stats = [
    [state.restaurants.length, 'Sample restaurants'],
    [dishes, 'Dishes across menus'],
    [state.orders.length, 'Demo orders placed'],
    [delivered.length, 'Delivered (simulated)'],
    [active.length, 'In progress (simulated)'],
    [fmt(spent), 'Demo order value (not real money)'],
    [avgRating ? avgRating.toFixed(1) + ' of 5' : 'No ratings yet', 'Average rating you gave']
  ];
  $('statGrid').innerHTML = stats.map(function (s) {
    return '<div class="stat"><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></div>';
  }).join('');
  var byRest = {};
  state.orders.forEach(function (o) { byRest[o.restaurantName] = (byRest[o.restaurantName] || 0) + 1; });
  var max = Math.max.apply(null, Object.keys(byRest).map(function (c) { return byRest[c]; }).concat([1]));
  $('restBars').innerHTML = Object.keys(byRest).length ? Object.keys(byRest).sort().map(function (c) {
    return '<div class="bar-row"><span>' + esc(c) + '</span><div class="bar-track"><div class="bar-fill" style="width:' + Math.round(byRest[c] / max * 100) + '%"></div></div><b>' + byRest[c] + '</b></div>';
  }).join('') : '<p class="hint">No demo orders yet.</p>';
}
function renderAll() {
  renderCuisines(); renderRestaurants(); renderOrders(); renderManage(); renderStats(); renderCartCount();
}
function switchView(name) {
  Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (t) {
    t.classList.toggle('active', t.getAttribute('data-view') === name);
  });
  Array.prototype.forEach.call(document.querySelectorAll('.view'), function (v) {
    v.classList.toggle('active', v.id === 'view-' + name);
  });
}
function init() {
  Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (t) {
    t.addEventListener('click', function () { switchView(t.getAttribute('data-view')); });
  });
  $('searchForm').addEventListener('submit', function (e) { e.preventDefault(); });
  ['q', 'cuisineFilter', 'sortBy', 'vegOnly', 'favOnly'].forEach(function (id) {
    $(id).addEventListener('change', renderRestaurants);
    $(id).addEventListener('input', renderRestaurants);
  });
  $('cartBtn').addEventListener('click', openCart);
  $('orderFilter').addEventListener('change', renderOrders);
  $('restForm').addEventListener('submit', function (e) {
    e.preventDefault(); $('restFormError').textContent = saveRestaurantFromForm();
  });
  $('restCancelEdit').addEventListener('click', resetRestForm);
  $('dishForm').addEventListener('submit', function (e) {
    e.preventDefault(); $('dishFormError').textContent = addDishFromForm();
  });
  $('checkoutForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('cName').value.trim(), mobile = $('cMobile').value.trim();
    var address = $('cAddress').value.trim(), city = $('cCity').value.trim(), pin = $('cPin').value.trim();
    var err = '';
    if (name.length < 3) err = 'Enter your name (at least 3 characters).';
    else if (!validMobile(mobile)) err = 'Enter a valid 10-digit Indian mobile number starting with 6, 7, 8 or 9.';
    else if (address.length < 10) err = 'Enter a fuller delivery address (at least 10 characters).';
    else if (city.length < 2) err = 'Enter your city.';
    else if (!validPin(pin)) err = 'Enter a valid 6-digit Indian PIN code.';
    else if (!$('cAgree').checked) err = 'Please confirm you understand this is a demo order.';
    $('checkoutError').textContent = err;
    if (err) return;
    var result = placeOrder({ name: name, mobile: mobile, address: address, city: city, pin: pin, payment: $('cPayment').value });
    if (result.error) { $('checkoutError').textContent = result.error; return; }
    $('checkoutModal').hidden = true;
    $('checkoutForm').reset();
    renderAll(); switchView('orders');
    toast('Demo order placed: ' + result.order.id + '. Tracking is simulated; no food is coming and nothing was charged.');
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-close]'), function (btn) {
    btn.addEventListener('click', function () { $(btn.getAttribute('data-close')).hidden = true; });
  });
  $('resetDemo').addEventListener('click', function () {
    Object.keys(trackTimers).forEach(function (k) { clearInterval(trackTimers[k]); });
    state = defaultState(); menuVegFilter = 'all';
    saveState(); renderAll(); toast('Demo data reset to sample restaurants and orders.');
  });
  renderAll();
  state.orders.forEach(function (o) { if (o.status === 'active') startTracking(o.id); });
}
window.__app188 = {
  getState: function () { return state; },
  bill: bill, couponDiscount: couponDiscount, setQty: setQty, placeOrder: placeOrder,
  advanceOrder: advanceOrder, saveRestaurantFromForm: saveRestaurantFromForm,
  addDishFromForm: addDishFromForm, deleteRestaurant: deleteRestaurant,
  validMobile: validMobile, validPin: validPin, esc: esc, openMenu: openMenu,
  setCoupon: function (c) { state.coupon = c; saveState(); }
};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
