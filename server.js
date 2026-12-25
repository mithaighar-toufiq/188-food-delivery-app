'use strict';
const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');
const FLOW = ['placed', 'preparing', 'out-for-delivery', 'delivered'];

function seed() {
  return {
    restaurants: [
      { id: 'rest-1', name: 'Spice Route Kitchen', cuisine: 'North Indian', rating: 4.6, deliveryFee: 40, deliveryTimeMins: 35, menu: [
        { id: 'item-1', name: 'Butter Chicken', description: 'Creamy tomato curry with tandoori chicken', price: 349, category: 'Main Course', veg: false },
        { id: 'item-2', name: 'Paneer Tikka', description: 'Char-grilled cottage cheese with peppers', price: 279, category: 'Starter', veg: true },
        { id: 'item-3', name: 'Garlic Naan', description: 'Buttered flatbread with garlic', price: 79, category: 'Bread', veg: true }
      ]},
      { id: 'rest-2', name: 'Dragon Bowl', cuisine: 'Chinese', rating: 4.4, deliveryFee: 30, deliveryTimeMins: 30, menu: [
        { id: 'item-4', name: 'Hakka Noodles', description: 'Wok-tossed noodles with vegetables', price: 199, category: 'Main Course', veg: true },
        { id: 'item-5', name: 'Chicken Manchurian', description: 'Chicken dumplings in garlic soy sauce', price: 259, category: 'Main Course', veg: false },
        { id: 'item-6', name: 'Veg Spring Rolls', description: 'Crisp rolls with sweet chilli dip', price: 149, category: 'Starter', veg: true }
      ]},
      { id: 'rest-3', name: 'Olive and Basil', cuisine: 'Italian', rating: 4.7, deliveryFee: 50, deliveryTimeMins: 40, menu: [
        { id: 'item-7', name: 'Margherita Pizza', description: 'Tomato, mozzarella and basil', price: 399, category: 'Pizza', veg: true },
        { id: 'item-8', name: 'Alfredo Pasta', description: 'Creamy white sauce pasta', price: 329, category: 'Pasta', veg: true },
        { id: 'item-9', name: 'Tiramisu', description: 'Coffee-soaked layered dessert', price: 219, category: 'Dessert', veg: true }
      ]}
    ],
    orders: []
  };
}
function load() {
  if (!fs.existsSync(DATA_FILE)) { const d = seed(); fs.writeFileSync(DATA_FILE, JSON.stringify(d, null, 2)); return d; }
  try { return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); } catch { const d = seed(); fs.writeFileSync(DATA_FILE, JSON.stringify(d, null, 2)); return d; }
}
let db = load();
function save() { fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2)); }
const id = (p) => p + '-' + crypto.randomUUID().slice(0, 8);
const now = () => new Date().toISOString();
const bad = (res, msg) => res.status(400).json({ error: msg });
const notFound = (res, what) => res.status(404).json({ error: what + ' not found' });

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/health', (req, res) => res.json({ status: 'ok', service: '188-food-delivery-app', timestamp: now() }));

app.get('/api/restaurants', (req, res) => {
  const q = String(req.query.search || req.query.q || '').toLowerCase().trim();
  let list = db.restaurants;
  if (q) list = list.filter(r => (r.name + ' ' + r.cuisine).toLowerCase().includes(q));
  const data = list.map(({ menu, ...rest }) => ({ ...rest, menuItemCount: menu.length }));
  res.json({ data, count: data.length });
});
app.get('/api/restaurants/:id', (req, res) => {
  const r = db.restaurants.find(x => x.id === req.params.id);
  if (!r) return notFound(res, 'restaurant');
  res.json({ data: r });
});
app.get('/api/restaurants/:id/menu', (req, res) => {
  const r = db.restaurants.find(x => x.id === req.params.id);
  if (!r) return notFound(res, 'restaurant');
  res.json({ data: r.menu, count: r.menu.length, restaurantId: r.id, restaurantName: r.name });
});

app.get('/api/orders', (req, res) => {
  let list = [...db.orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  if (req.query.status) list = list.filter(o => o.status === req.query.status);
  res.json({ data: list, count: list.length });
});
app.post('/api/orders', (req, res) => {
  const { restaurantId, customerName, address, phone = '', items } = req.body || {};
  if (!restaurantId) return bad(res, 'restaurantId is required');
  const restaurant = db.restaurants.find(r => r.id === restaurantId);
  if (!restaurant) return notFound(res, 'restaurant');
  if (!customerName || !String(customerName).trim()) return bad(res, 'customerName is required');
  if (!address || !String(address).trim()) return bad(res, 'address is required');
  if (!Array.isArray(items) || items.length === 0) return bad(res, 'items must be a non-empty array');
  const lines = [];
  for (const item of items) {
    const menuItemId = item && (item.menuItemId || item.id || item.itemId);
    const qty = item && (item.qty !== undefined ? item.qty : item.quantity);
    if (!menuItemId) return bad(res, 'each item needs menuItemId');
    if (!Number.isInteger(qty) || qty < 1) return bad(res, 'each item qty must be a positive integer');
    const menuItem = restaurant.menu.find(m => m.id === menuItemId);
    if (!menuItem) return bad(res, 'menu item ' + menuItemId + ' does not belong to this restaurant');
    lines.push({ menuItemId, name: menuItem.name, price: menuItem.price, qty, lineTotal: menuItem.price * qty });
  }
  const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0);
  const deliveryFee = restaurant.deliveryFee;
  const order = {
    id: id('order'), restaurantId, restaurantName: restaurant.name,
    customerName: String(customerName).trim(), address: String(address).trim(), phone,
    items: lines, subtotal, deliveryFee, total: subtotal + deliveryFee,
    status: 'placed', statusHistory: [{ status: 'placed', at: now() }],
    createdAt: now(), updatedAt: now()
  };
  db.orders.push(order); save();
  res.status(201).json({ data: order });
});
app.get('/api/orders/:id', (req, res) => {
  const o = db.orders.find(x => x.id === req.params.id);
  if (!o) return notFound(res, 'order');
  res.json({ data: o });
});
app.patch('/api/orders/:id/status', (req, res) => {
  const o = db.orders.find(x => x.id === req.params.id);
  if (!o) return notFound(res, 'order');
  const { status } = req.body || {};
  if (!FLOW.includes(status)) return bad(res, 'status must be one of: ' + FLOW.join(', '));
  const currentIdx = FLOW.indexOf(o.status);
  const nextIdx = FLOW.indexOf(status);
  if (nextIdx !== currentIdx + 1) {
    return res.status(409).json({ error: 'invalid status transition from ' + o.status + ' to ' + status + '; next allowed status is ' + (FLOW[currentIdx + 1] || 'none') });
  }
  o.status = status; o.updatedAt = now();
  o.statusHistory.push({ status, at: now() });
  save(); res.json({ data: o });
});

app.use('/api', (req, res) => res.status(404).json({ error: 'route not found' }));
app.use((err, req, res, next) => {
  if (err && err.type === 'entity.parse.failed') return res.status(400).json({ error: 'invalid JSON body' });
  res.status(500).json({ error: 'internal server error' });
});
app.listen(PORT, () => console.log('188-food-delivery-app listening on port ' + PORT));
