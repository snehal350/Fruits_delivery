// ============================================================
// data.js — All your app data lives here. Edit freely!
// ============================================================

const APP_DATA = {

  // ---- STATS ----
  stats: {
    ordersToday: 24,
    revenueToday: 2840,
    activeDeliveries: 3,
    avgRating: 4.8,
    totalReviews: 38
  },

  // ---- WEEKLY CHART ----
  weeklyOrders: [
    { day: "Mon", orders: 14 },
    { day: "Tue", orders: 21 },
    { day: "Wed", orders: 16 },
    { day: "Thu", orders: 28 },
    { day: "Fri", orders: 19 },
    { day: "Sat", orders: 25 },
    { day: "Today", orders: 31, isToday: true }
  ],

  // ---- LIVE ORDERS ----
  orders: [
    {
      id: "ORD001",
      name: "Priya Sharma",
      emoji: "🧕",
      avatarClass: "av-pink",
      items: "🍎 Apples ×2 · 🍌 Bananas ×1",
      location: "Sector 7",
      price: 185,
      status: "on-the-way",       // "preparing" | "on-the-way" | "delivered"
      time: "12:34 PM"
    },
    {
      id: "ORD002",
      name: "Sunita Patel",
      emoji: "👩",
      avatarClass: "av-peach",
      items: "🍇 Grapes ×1 · 🥭 Mango ×2",
      location: "Market Road",
      price: 340,
      status: "delivered",
      time: "11:50 AM"
    },
    {
      id: "ORD003",
      name: "Ravi Kumar",
      emoji: "👦",
      avatarClass: "av-green",
      items: "🍓 Strawberries ×1 · 🍊 Orange ×3",
      location: "Old Town",
      price: 220,
      status: "preparing",
      time: "1:10 PM"
    },
    {
      id: "ORD004",
      name: "Meera Joshi",
      emoji: "👩‍🦱",
      avatarClass: "av-blue",
      items: "🍉 Watermelon ×1",
      location: "Sector 7",
      price: 90,
      status: "on-the-way",
      time: "1:30 PM"
    }
  ],

  // ---- FRUIT INVENTORY ----
  fruits: [
    {
      id: "F01",
      emoji: "🍎",
      name: "Apple (Shimla)",
      priceLabel: "₹80 / kg",
      price: 80,
      unit: "kg",
      stock: 42,
      stockStatus: "ok"         // "ok" | "low" | "out"
    },
    {
      id: "F02",
      emoji: "🥭",
      name: "Alphonso Mango",
      priceLabel: "₹120 / kg",
      price: 120,
      unit: "kg",
      stock: 6,
      stockStatus: "low"
    },
    {
      id: "F03",
      emoji: "🍌",
      name: "Banana (Robusta)",
      priceLabel: "₹30 / dozen",
      price: 30,
      unit: "dozen",
      stock: 18,
      stockStatus: "ok"
    },
    {
      id: "F04",
      emoji: "🍓",
      name: "Strawberry",
      priceLabel: "₹90 / 250g",
      price: 90,
      unit: "250g",
      stock: 0,
      stockStatus: "out"
    },
    {
      id: "F05",
      emoji: "🍇",
      name: "Green Grapes",
      priceLabel: "₹60 / kg",
      price: 60,
      unit: "kg",
      stock: 22,
      stockStatus: "ok"
    },
    {
      id: "F06",
      emoji: "🍊",
      name: "Nagpur Orange",
      priceLabel: "₹50 / kg",
      price: 50,
      unit: "kg",
      stock: 8,
      stockStatus: "low"
    }
  ],

  // ---- DELIVERY ZONES ----
  zones: [
    {
      id: "Z01",
      name: "Sector 7 & Market Road",
      sub: "2 km radius · Free delivery above ₹150",
      active: true
    },
    {
      id: "Z02",
      name: "Old Town Area",
      sub: "3.5 km · ₹20 delivery charge",
      active: false
    },
    {
      id: "Z03",
      name: "Gandhi Nagar",
      sub: "1 km radius · Free delivery always",
      active: true
    }
  ],

  // ---- SUGGESTIONS ----
  tips: [
    "Seasonal fruit calendar — show what's fresh this week",
    "Subscription baskets — weekly fruit boxes for regular customers",
    "WhatsApp order button — one-tap order sharing for local customers",
    "Freshness badges — 'Arrived today' tag on newly stocked fruits",
    "Loyalty stamps — buy 10 kg, get ₹50 off next order",
    "Festival bundles — special packs for Diwali, Navratri, etc.",
    "Customer wishlist — notify when out-of-stock fruit is back",
    "Reorder shortcut — repeat last order in one tap"
  ]

};