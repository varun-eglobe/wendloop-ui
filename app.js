const ORDERS = [
  {
    id: "112-8472910-3345812",
    channel: "Amazon",
    received: "30 Nov 2026, 8:12 AM",
    recipient: "Maria Chen",
    destination: "Austin, TX",
    itemsLabel: "2 items",
    itemsDetail: "Echo Dot (5th Gen); Amazon Basics USB-C cable, 2-pack",
    items: [
      {
        name: "Echo Dot (5th Gen)",
        sku: "ED-5G-01",
        qty: 1,
        giftWrap: true,
        giftMessage: "Happy Birthday! Hope you love it — Maria"
      },
      { name: "Amazon Basics USB-C cable, 2-pack", sku: "USBC-2P", qty: 1 }
    ],
    warehouse: "Austin",
    merchant: "Northline Home",
    stage: "Picking",
    shipper: "Not assigned",
    tracking: "",
    shipBy: "1 Dec 2026",
    shippingAddress: {
      line1: "4820 S Congress Ave",
      line2: "Apt 210",
      cityStateZip: "Austin, TX 78745",
      country: "United States",
      phone: "(512) 555-0184"
    }
  },
  {
    id: "#10482",
    channel: "Shopify",
    received: "30 Nov 2026, 7:04 AM",
    recipient: "James Okonkwo",
    destination: "Seattle, WA",
    itemsLabel: "1 item",
    itemsDetail: "Kindle Paperwhite (16 GB), Black",
    items: [
      { name: "Kindle Paperwhite (16 GB), Black", sku: "KPW-16B", qty: 1 }
    ],
    warehouse: "Dallas",
    merchant: "Harbor & Oak",
    stage: "Received",
    shipper: "Not assigned",
    tracking: "",
    shipBy: "2 Dec 2026",
    orderNote: "Leave package at the front porch if no answer."
  },
  {
    id: "58219",
    channel: "WooCommerce",
    received: "29 Nov 2026, 6:40 PM",
    recipient: "Sophie Laurent",
    destination: "London, UK",
    itemsLabel: "2 items",
    itemsDetail: "Hydro Flask Wide Mouth 32 oz, Black × 2",
    items: [
      { name: "Hydro Flask Wide Mouth 32 oz, Black", sku: "HF-32B", qty: 2 }
    ],
    warehouse: "Chicago",
    merchant: "Harbor & Oak",
    stage: "On hold",
    shipper: "Not assigned",
    tracking: "",
    shipBy: "1 Dec 2026",
    orderNote: "Call on arrival — apartment gate code #4421."
  },
  {
    id: "100045872",
    channel: "Adobe Commerce",
    received: "29 Nov 2026, 2:18 PM",
    recipient: "Daniel Brooks",
    destination: "Denver, CO",
    itemsLabel: "1 item",
    itemsDetail: "Sony WH-1000XM5 Headphones, Black",
    items: [
      { name: "Sony WH-1000XM5 Headphones, Black", sku: "SN-XM5B", qty: 1 }
    ],
    warehouse: "Newark",
    merchant: "Summit Supply Co.",
    stage: "Packing",
    shipper: "Not assigned",
    tracking: "",
    shipBy: "30 Nov 2026"
  },
  {
    id: "112-7745103-2286401",
    channel: "Amazon",
    received: "29 Nov 2026, 11:02 AM",
    recipient: "Aisha Rahman",
    destination: "Dubai, AE",
    itemsLabel: "3 items",
    itemsDetail: "Fire TV Stick 4K Max; Amazon Basics USB-C cable, 2-pack × 2",
    items: [
      {
        name: "Fire TV Stick 4K Max",
        sku: "FTV-4KM",
        qty: 1,
        giftWrap: true,
        giftMessage: "Warmest wishes for the holidays!"
      },
      { name: "Amazon Basics USB-C cable, 2-pack", sku: "USBC-2P", qty: 2 }
    ],
    warehouse: "Los Angeles",
    merchant: "Harbor & Oak",
    stage: "Ready for shipper",
    shipper: "Aramex",
    tracking: "",
    shipBy: "30 Nov 2026"
  },
  {
    id: "#10461",
    channel: "Shopify",
    received: "28 Nov 2026, 4:46 PM",
    recipient: "Robert Nguyen",
    destination: "Chicago, IL",
    itemsLabel: "4 items",
    itemsDetail: "Echo Dot × 2; Fire TV Stick 4K Max; Hydro Flask 32 oz; Kindle Paperwhite",
    items: [
      { name: "Echo Dot (5th Gen)", sku: "ED-5G-01", qty: 2 },
      { name: "Fire TV Stick 4K Max", sku: "FTV-4KM", qty: 1 },
      { name: "Hydro Flask Wide Mouth 32 oz, Black", sku: "HF-32B", qty: 1 },
      { name: "Kindle Paperwhite (16 GB), Black", sku: "KPW-16B", qty: 1 }
    ],
    warehouse: "Chicago",
    merchant: "Northline Home",
    stage: "Sent to shipper",
    shipper: "UPS",
    tracking: "1Z8493W20394817205",
    shipBy: "29 Nov 2026",
    orderNote: "Include printed invoice inside the box."
  },
  {
    id: "113-6621840-7752104",
    channel: "Amazon",
    received: "28 Nov 2026, 9:15 AM",
    recipient: "Priya Shah",
    destination: "Portland, OR",
    itemsLabel: "1 item",
    itemsDetail: "Echo Dot (5th Gen), Charcoal",
    items: [
      {
        name: "Echo Dot (5th Gen), Charcoal",
        sku: "ED-5G-01",
        qty: 1,
        giftWrap: true,
        giftMessage: "Congrats on the new place!"
      }
    ],
    warehouse: "Austin",
    merchant: "Northline Home",
    stage: "Exception",
    shipper: "FedEx",
    tracking: "",
    shipBy: "29 Nov 2026"
  },
  {
    id: "58102",
    channel: "WooCommerce",
    received: "30 Nov 2026, 9:28 AM",
    recipient: "Carlos Mendes",
    destination: "Miami, FL",
    itemsLabel: "3 items",
    itemsDetail: "Amazon Basics USB-C cable, 2-pack × 3",
    items: [
      { name: "Amazon Basics USB-C cable, 2-pack", sku: "USBC-2P", qty: 3 }
    ],
    warehouse: "Dallas",
    merchant: "Summit Supply Co.",
    stage: "Picking",
    shipper: "Not assigned",
    tracking: "",
    shipBy: "2 Dec 2026"
  },
  {
    id: "#10490",
    channel: "Shopify",
    received: "28 Nov 2026, 1:33 PM",
    recipient: "Elena Vasquez",
    destination: "San Diego, CA",
    itemsLabel: "1 item",
    itemsDetail: "Hydro Flask Wide Mouth 32 oz, Black",
    items: [
      { name: "Hydro Flask Wide Mouth 32 oz, Black", sku: "HF-32B", qty: 1 }
    ],
    warehouse: "Los Angeles",
    merchant: "Harbor & Oak",
    stage: "Ready for shipper",
    shipper: "FedEx",
    tracking: "",
    shipBy: "30 Nov 2026"
  },
  {
    id: "100045901",
    channel: "Adobe Commerce",
    received: "27 Nov 2026, 3:20 PM",
    recipient: "Noah Patel",
    destination: "Newark, NJ",
    itemsLabel: "2 items",
    itemsDetail: "Kindle Paperwhite (16 GB); Echo Dot (5th Gen)",
    items: [
      { name: "Kindle Paperwhite (16 GB), Black", sku: "KPW-16B", qty: 1 },
      { name: "Echo Dot (5th Gen)", sku: "ED-5G-01", qty: 1 }
    ],
    warehouse: "Newark",
    merchant: "Northline Home",
    stage: "Sent to shipper",
    shipper: "UPS",
    tracking: "1Z7762R50933184612",
    shipBy: "28 Nov 2026"
  },
  {
    id: "#10455",
    channel: "Shopify",
    received: "27 Nov 2026, 10:05 AM",
    recipient: "Hannah Kim",
    destination: "Boston, MA",
    itemsLabel: "2 items",
    itemsDetail: "Sony WH-1000XM5 Headphones; USB-C Cable",
    items: [
      { name: "Sony WH-1000XM5 Headphones, Black", sku: "SN-XM5B", qty: 1 },
      { name: "Amazon Basics USB-C cable, 2-pack", sku: "USBC-2P", qty: 1 }
    ],
    warehouse: "Newark",
    merchant: "Summit Supply Co.",
    stage: "Sent to shipper",
    shipper: "UPS",
    tracking: "1Z4410A90283746190",
    shipBy: "28 Nov 2026"
  },
  {
    id: "114-2901847-5501928",
    channel: "Amazon",
    received: "26 Nov 2026, 5:42 PM",
    recipient: "Lucas Meyer",
    destination: "Phoenix, AZ",
    itemsLabel: "1 item",
    itemsDetail: "Fire TV Stick 4K Max",
    items: [
      { name: "Fire TV Stick 4K Max", sku: "FTV-4KM", qty: 1 }
    ],
    warehouse: "Los Angeles",
    merchant: "Northline Home",
    stage: "Packing",
    shipper: "Not assigned",
    tracking: "",
    shipBy: "28 Nov 2026",
    shippingAddress: {
      line1: "7135 E Camelback Rd",
      line2: "Suite 140",
      cityStateZip: "Phoenix, AZ 85018",
      country: "United States",
      phone: "(480) 555-0162"
    }
  },
  {
    id: "#10501",
    channel: "Shopify",
    received: "27 Nov 2026, 9:15 AM",
    recipient: "Maria Chen",
    destination: "Austin, TX",
    itemsLabel: "2 items",
    itemsDetail: "Anker PowerCore 10000 · USB-C Cable 2-Pack",
    items: [
      { name: "Anker PowerCore 10000", sku: "ANK-10K", qty: 1 },
      { name: "USB-C Cable 2-Pack", sku: "USBC-2P", qty: 1 }
    ],
    warehouse: "Dallas",
    merchant: "Northline Home",
    stage: "Packing",
    shipper: "Not assigned",
    tracking: "",
    shipBy: "29 Nov 2026",
    shippingAddress: {
      line1: "4820 South Congress Avenue",
      line2: "Unit #210",
      cityStateZip: "Austin, TX 78745-4102",
      country: "United States",
      phone: "+1 512-555-0184"
    }
  },
  {
    id: "#10502",
    channel: "Shopify",
    received: "27 Nov 2026, 10:05 AM",
    recipient: "Lucas Meyer",
    destination: "Phoenix, AZ",
    itemsLabel: "1 item",
    itemsDetail: "Logitech MX Master 3S",
    items: [
      { name: "Logitech MX Master 3S", sku: "LG-MX3S", qty: 1 }
    ],
    warehouse: "Los Angeles",
    merchant: "Northline Home",
    stage: "Packing",
    shipper: "Not assigned",
    tracking: "",
    shipBy: "29 Nov 2026",
    shippingAddress: {
      line1: "7135 East Camelback Road",
      line2: "Ste 140",
      cityStateZip: "Phoenix, AZ 85018-3210",
      country: "United States",
      phone: "480-555-0162"
    }
  },
  {
    id: "#10503",
    channel: "WooCommerce",
    received: "27 Nov 2026, 11:20 AM",
    recipient: "Maria Chen",
    destination: "Austin, TX",
    itemsLabel: "2 items",
    itemsDetail: "Apple AirTag 4-Pack",
    items: [
      { name: "Apple AirTag 4-Pack", sku: "APL-AT4", qty: 2 }
    ],
    warehouse: "Dallas",
    merchant: "Northline Home",
    stage: "Packing",
    shipper: "Not assigned",
    tracking: "",
    shipBy: "29 Nov 2026",
    shippingAddress: {
      line1: "4820 Congress Ave.",
      line2: "210",
      cityStateZip: "Austin, TX 78745",
      country: "USA",
      phone: "(512) 555-0184"
    }
  },
  {
    id: "#KIT-201",
    channel: "Shopify",
    received: "28 Nov 2026, 8:40 AM",
    recipient: "Elena Rostova",
    destination: "Seattle, WA",
    itemsLabel: "3 items",
    itemsDetail: "Work-From-Home Starter Kit (Echo Dot, USB-C Cable, PowerCore)",
    kitName: "Work-From-Home Starter Kit",
    isKitting: true,
    kittingApproved: false,
    items: [
      { name: "Echo Dot (5th Gen)", sku: "ED-5G-01", qty: 1 },
      { name: "Amazon Basics USB-C cable, 2-pack", sku: "USBC-2P", qty: 1 },
      { name: "Anker PowerCore 10000", sku: "ANK-10K", qty: 1 }
    ],
    warehouse: "Austin",
    merchant: "Northline Home",
    stage: "Kitting",
    shipper: "Not assigned",
    tracking: "",
    shipBy: "30 Nov 2026"
  },
  {
    id: "#KIT-202",
    channel: "Amazon",
    received: "28 Nov 2026, 9:55 AM",
    recipient: "Marcus Vance",
    destination: "Chicago, IL",
    itemsLabel: "3 items",
    itemsDetail: "Reader & Travel Bundle (Kindle Paperwhite, Hydro Flask, PowerCore)",
    kitName: "Reader & Travel Bundle",
    isKitting: true,
    kittingApproved: false,
    items: [
      { name: "Kindle Paperwhite (16 GB), Black", sku: "KPW-16B", qty: 1 },
      { name: "Hydro Flask Wide Mouth 32 oz, Black", sku: "HF-32B", qty: 1 },
      { name: "Anker PowerCore 10000", sku: "ANK-10K", qty: 1 }
    ],
    warehouse: "Dallas",
    merchant: "Harbor & Oak",
    stage: "Kitting",
    shipper: "Not assigned",
    tracking: "",
    shipBy: "30 Nov 2026"
  },
  {
    id: "#KIT-203",
    channel: "WooCommerce",
    received: "28 Nov 2026, 11:10 AM",
    recipient: "Priya Nair",
    destination: "Boston, MA",
    itemsLabel: "2 items",
    itemsDetail: "Studio Audio Kit (Sony WH-1000XM5, USB-C Cable)",
    kitName: "Studio Audio Kit",
    isKitting: true,
    kittingApproved: false,
    items: [
      { name: "Sony WH-1000XM5 Headphones, Black", sku: "SN-XM5B", qty: 1 },
      { name: "Amazon Basics USB-C cable, 2-pack", sku: "USBC-2P", qty: 1 }
    ],
    warehouse: "Newark",
    merchant: "Summit Supply Co.",
    stage: "Kitting",
    shipper: "Not assigned",
    tracking: "",
    shipBy: "1 Dec 2026"
  }
];

const CARRIER_OPTIONS = [
  "UPS Ground – $10.00",
  "UPS Next Day Delivery – $30.00",
  "FedEx Home Delivery – $12.00",
  "FedEx 2Day – $22.00",
  "Aramex Express – $18.00",
  "USPS Priority Mail – $8.50"
];

const WAREHOUSE_OPTIONS = [
  "Austin",
  "Chicago",
  "Dallas",
  "Los Angeles",
  "Newark"
];

const SKU_LOCATIONS = {
  "ED-5G-01": { rack: "A-04", bin: "B-12" },
  "USBC-2P": { rack: "C-02", bin: "A-08" },
  "KPW-16B": { rack: "A-09", bin: "D-03" },
  "HF-32B": { rack: "B-11", bin: "C-05" },
  "SN-XM5B": { rack: "D-01", bin: "A-02" },
  "FTV-4KM": { rack: "A-06", bin: "B-19" },
  "ANK-10K": { rack: "B-03", bin: "A-11" },
  "LG-MX3S": { rack: "C-07", bin: "D-04" },
  "APL-AT4": { rack: "A-02", bin: "B-06" }
};

const SKU_DIMENSIONS = {
  "ED-5G-01": { l: 4, w: 4, h: 4 },
  "USBC-2P": { l: 6, w: 4, h: 1.5 },
  "KPW-16B": { l: 8, w: 6, h: 1.5 },
  "HF-32B": { l: 10, w: 4, h: 4 },
  "SN-XM5B": { l: 10, w: 8, h: 4 },
  "FTV-4KM": { l: 6, w: 4, h: 2 },
  "ANK-10K": { l: 5, w: 3, h: 1.5 },
  "LG-MX3S": { l: 6, w: 4, h: 3 },
  "APL-AT4": { l: 4, w: 4, h: 1.5 }
};

const BOX_CATALOG = [
  { id: "small", name: "Small Box (8×6×4\")", l: 8, w: 6, h: 4, maxVol: 192 },
  { id: "medium", name: "Medium Box (12×9×6\")", l: 12, w: 9, h: 6, maxVol: 648 },
  { id: "large", name: "Large Box (16×12×8\")", l: 16, w: 12, h: 8, maxVol: 1536 },
  { id: "xl", name: "XL Box (20×14×10\")", l: 20, w: 14, h: 10, maxVol: 2800 }
];

function formatDim(sku) {
  const d = SKU_DIMENSIONS[sku] || { l: 6, w: 4, h: 3 };
  return `${d.l}×${d.w}×${d.h}"`;
}

function pickBestBoxId(units) {
  if (!units.length) return "small";
  let maxL = 0;
  let maxW = 0;
  let maxH = 0;
  let totalVol = 0;
  units.forEach((u) => {
    const d = SKU_DIMENSIONS[u.sku] || { l: 6, w: 4, h: 3 };
    if (d.l > maxL) maxL = d.l;
    if (d.w > maxW) maxW = d.w;
    if (d.h > maxH) maxH = d.h;
    totalVol += d.l * d.w * d.h;
  });
  const fit = BOX_CATALOG.find(
    (b) => b.l >= maxL && b.w >= maxW && b.h >= maxH && b.maxVol >= totalVol
  );
  return fit ? fit.id : "xl";
}

function groupBoxUnits(units) {
  const map = new Map();
  units.forEach((u) => {
    const existing = map.get(u.sku);
    if (existing) {
      existing.qty += 1;
    } else {
      map.set(u.sku, { name: u.name, sku: u.sku, qty: 1 });
    }
  });
  return [...map.values()];
}

function suggestBoxesForShipment(items) {
  const units = [];
  items.forEach((p) => {
    const d = SKU_DIMENSIONS[p.sku] || { l: 6, w: 4, h: 3 };
    const vol = d.l * d.w * d.h;
    for (let i = 0; i < p.qty; i += 1) {
      units.push({ name: p.name, sku: p.sku, vol });
    }
  });

  if (!units.length) {
    return [{ boxId: "small", items: [] }];
  }

  const MAX_ITEMS_PER_BOX = 3;
  const TARGET_BOX_VOL = 280;
  const rawBoxes = [[]];
  let currentVol = 0;

  units.forEach((u) => {
    const currentBox = rawBoxes[rawBoxes.length - 1];
    const wouldExceedCount = currentBox.length >= MAX_ITEMS_PER_BOX;
    const wouldExceedVol = currentBox.length > 0 && currentVol + u.vol > TARGET_BOX_VOL;
    if (wouldExceedCount || wouldExceedVol) {
      rawBoxes.push([u]);
      currentVol = u.vol;
    } else {
      currentBox.push(u);
      currentVol += u.vol;
    }
  });

  return rawBoxes.map((boxUnits) => ({
    boxId: pickBestBoxId(boxUnits),
    items: groupBoxUnits(boxUnits)
  }));
}

const SKU_PRICES = {
  "ED-5G-01": 49.99,
  "USBC-2P": 12.99,
  "KPW-16B": 149.99,
  "HF-32B": 39.95,
  "SN-XM5B": 349.00,
  "FTV-4KM": 59.99,
  "ANK-10K": 29.99,
  "LG-MX3S": 99.99,
  "APL-AT4": 99.00
};

const OUT_OF_STOCK_SKUS = new Set(["LG-MX3S"]);

function isSkuOutOfStock(sku) {
  return OUT_OF_STOCK_SKUS.has(sku);
}

function renderOutOfStockBadge() {
  return `<span class="out-of-stock-tag" title="Out of stock">
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m15 9-6 6" /><path d="m9 9 6 6" /></svg>
    <span>Out of stock</span>
  </span>`;
}

const ORDER_ADDRESS_ISSUES = {
  "#10482": {
    reason: "Unverified street suffix & ZIP code mismatch",
    issues: [
      "Unverified street suffix",
      "ZIP code mismatch"
    ],
    original: {
      line1: "742 Oakridg Blvd",
      line2: "Suite 4",
      cityStateZip: "Chicago, IL 60699",
      country: "United States",
      phone: "(312) 555-0142"
    },
    suggested: {
      line1: "742 Oakridge Boulevard",
      line2: "Suite 4B",
      cityStateZip: "Chicago, IL 60611",
      country: "United States",
      phone: "(312) 555-0142"
    }
  },
  "112-7745103-2286401": {
    reason: "Missing unit number & abbreviated street name",
    issues: [
      "Missing unit number",
      "Abbreviated street name"
    ],
    original: {
      line1: "88 Pine St.",
      line2: "",
      cityStateZip: "Denver, CO 80201",
      country: "United States",
      phone: "(303) 555-0174"
    },
    suggested: {
      line1: "880 Pinewood Street",
      line2: "Apt 204",
      cityStateZip: "Denver, CO 80202",
      country: "United States",
      phone: "(303) 555-0174"
    }
  }
};

const orderAddressOverrides = new Map();
const orderLogs = new Map();
let isEditingAddressManually = false;
let activeDetailTab = "details";

function formatLogTime(date = new Date()) {
  return date.toLocaleString("en-US", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit"
  });
}

function addOrderLog(orderId, { action, actor = CURRENT_PICKER, detail = "", type = "received" }) {
  if (!orderId) return;
  if (!orderLogs.has(orderId)) {
    orderLogs.set(orderId, []);
  }
  orderLogs.get(orderId).unshift({
    action,
    actor,
    detail,
    type,
    time: formatLogTime(new Date())
  });
}

function getOrderLogs(order) {
  const live = orderLogs.get(order.id) || [];
  const baseline = [];
  if (order.stage === "Sent to shipper") {
    baseline.push({
      action: "Order Shipped",
      actor: order.shipper !== "Not assigned" ? order.shipper : "System",
      detail: order.tracking ? `Tracking: ${order.tracking}` : "Dispatched to carrier",
      type: "shipped",
      time: order.received
    });
  }
  const activeClaim = getOrderClaim(order.id);
  if (activeClaim && !live.some((l) => l.type === "claim" && l.actor === activeClaim.picker)) {
    baseline.push({
      action: "Order Claimed",
      actor: activeClaim.picker,
      detail: `Reserved for 1 hour (${formatClaimRemaining(activeClaim.remainingMs)})`,
      type: "claim",
      time: formatLogTime(new Date(activeClaim.claimedAt))
    });
  }
  baseline.push({
    action: "Order Received",
    actor: order.channel,
    detail: `Imported to ${order.warehouse} warehouse`,
    type: "received",
    time: order.received
  });
  return [...live, ...baseline];
}

function getOrderAddressIssue(order) {
  return ORDER_ADDRESS_ISSUES[order.id] || null;
}

function hasOrderAddressError(order) {
  return Boolean(ORDER_ADDRESS_ISSUES[order.id] && !orderAddressOverrides.has(order.id));
}

function getOrderDetailsMeta(order) {
  const slug = order.recipient.toLowerCase().replace(/[^a-z]+/g, ".");
  const isUK = order.destination.endsWith(", UK");
  const isAE = order.destination.endsWith(", AE");
  const country = isUK ? "United Kingdom" : isAE ? "United Arab Emirates" : "United States";
  const postal = isUK ? "SW1A 1AA" : isAE ? "00000" : "62704";
  const issue = getOrderAddressIssue(order);
  const overrideAddr = orderAddressOverrides.get(order.id);
  const shippingAddress = overrideAddr || (issue ? issue.original : order.shippingAddress || {
    line1: "1245 Elmwood Avenue",
    line2: "Apt 302",
    cityStateZip: `${order.destination} ${postal}`,
    country,
    phone: "(217) 555-0198"
  });

  return {
    soldTo: {
      name: order.recipient,
      phone: "+1 987 456 321",
      email: `${slug}@mailclient.com`
    },
    shippingAddress
  };
}

function renderItemMeta(sku) {
  const loc = SKU_LOCATIONS[sku] || { rack: "A-01", bin: "B-01" };
  return `
    <div class="item-meta-row">
      <span class="sku">${escapeHtml(sku)}</span>
      <span class="location-tag">Rack ${escapeHtml(loc.rack)}</span>
      <span class="location-tag">Bin ${escapeHtml(loc.bin)}</span>
    </div>
  `;
}

function renderOrderNotes(order) {
  if (!order.orderNote || order.channel === "Amazon") return "";
  return `
    <div class="order-notes-box">
      <div class="order-note-row"><span class="order-note-label">${escapeHtml(order.channel)} note:</span> ${escapeHtml(order.orderNote)}</div>
    </div>
  `;
}

function renderItemGiftWrap(item) {
  if (!item.giftWrap && !item.giftMessage) return "";
  return `
    <div class="item-gift-box">
      ${item.giftWrap ? `<span class="gift-wrap-badge">Gift wrap requested</span>` : ""}
      ${item.giftMessage
      ? `<div class="order-note-row"><span class="order-note-label">Gift message:</span> &ldquo;${escapeHtml(item.giftMessage)}&rdquo;</div>`
      : ""
    }
    </div>
  `;
}

function renderOrderHeaderFlags(order, items = order.items) {
  const hasOrderNote = order.channel !== "Amazon" && Boolean(order.orderNote);
  const hasGiftWrap = items.some((p) => p.giftWrap || p.giftMessage);
  const addressIssue = hasOrderAddressError(order) ? getOrderAddressIssue(order) : null;
  const outOfStockItems = items.filter((p) => isSkuOutOfStock(p.sku));
  return `${addressIssue
    ? `<span class="order-head-flag is-address-error" title="Address error: ${escapeHtml(addressIssue.reason)}" aria-label="Address error">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><path d="M12 7v4" /><path d="M12 15h.01" /></svg>
        </span>`
    : ""
    }${outOfStockItems.length
      ? `<span class="order-head-flag is-out-of-stock" title="Out of stock: ${escapeHtml(outOfStockItems.map((p) => p.name).join(", "))}" aria-label="Out of stock">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m15 9-6 6" /><path d="m9 9 6 6" /></svg>
        </span>`
      : ""
    }${hasOrderNote
      ? `<span class="order-head-flag is-note" title="Order note: ${escapeHtml(order.orderNote)}" aria-label="Has order note">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z" /><path d="M15 3v4a2 2 0 0 0 2 2h4" /><path d="M7 13h10" /><path d="M7 17h6" /></svg>
        </span>`
      : ""
    }${hasGiftWrap
      ? `<span class="order-head-flag is-gift" title="Gift wrap or gift message requested" aria-label="Has gift wrap">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="4" rx="1" /><path d="M12 8v13" /><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" /><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" /></svg>
        </span>`
      : ""
    }`;
}

const STAGE_CLASS_MAP = {
  "Picking": "stage-picking",
  "Received": "stage-received",
  "On hold": "stage-on-hold",
  "Packing": "stage-packing",
  "Ready for shipper": "stage-ready-for-shipper",
  "Sent to shipper": "stage-sent-to-shipper",
  "Exception": "stage-exception"
};

const state = {
  orderView: "ready",
  search: "",
  channels: new Set(),
  assignees: new Set(),
  fulfillmentStatuses: new Set(),
  partialOnly: false,
  addressIssueOnly: false,
  dateSort: "asc",
  page: 1,
  perPage: 10
};

const CURRENT_PICKER = "Me";
const CLAIM_DURATION_MS = 60 * 60 * 1000;

const CHANNEL_OPTIONS = [
  "Amazon",
  "Shopify",
  "WooCommerce",
  "Adobe Commerce"
];

const ASSIGNEE_OPTIONS = [
  "Unclaimed",
  "Me",
  "Alex Rivera",
  "Priya Nair",
  "Sam Chen",
  "Jordan Lee"
];

const FULFILLMENT_STATUS_OPTIONS = [
  "Items Picked",
  "Label Printed",
  "Carrier Selected",
  "Ready to Ship"
];

const selected = new Set();
const orderNumbers = new Map();
const pickedProducts = new Set();
const shipmentConfig = new Map();
const shipmentBoxes = new Map();
const expandedOrders = new Set();
const kittingCompletedOrders = new Set();
const kittingBoxPicked = new Set();
const kittingApproverRoles = new Map();
const KITTING_PERMITTED_ROLES = [
  "Warehouse Lead",
  "Shift Supervisor",
  "Fulfillment Manager"
];

function getKittingProgress(order) {
  const shipments = getAllOrderShipments(order);
  const s = shipments[0] || { id: "s1", items: order.items || [] };
  const totalComponents = s.items.length;
  const pickedCount = s.items.filter((p) =>
    pickedProducts.has(`${order.id}::${s.id}::${p.sku}`)
  ).length;
  const allComponentsPicked = totalComponents > 0 && pickedCount === totalComponents;
  const boxPicked = kittingBoxPicked.has(order.id);
  const kittingComplete = allComponentsPicked && boxPicked && kittingCompletedOrders.has(order.id);
  return {
    shipment: s,
    totalComponents,
    pickedCount,
    completedCount: kittingComplete ? totalComponents : pickedCount,
    allComponentsPicked,
    allComponentsCompleted: kittingComplete,
    boxPicked,
    kittingComplete,
    isReadyForApproval: kittingComplete
  };
}

function getShipmentBoxes(order, shipment) {
  const key = `${order.id}::${shipment.id}`;
  if (!shipmentBoxes.has(key)) {
    shipmentBoxes.set(key, suggestBoxesForShipment(shipment.items));
  }
  return shipmentBoxes.get(key);
}
const orderClaims = new Map([
  ["100045872", { picker: "Alex Rivera", claimedAt: Date.now() - 15 * 60 * 1000 }],
  ["58102", { picker: "Priya Nair", claimedAt: Date.now() - 42 * 60 * 1000 }],
  ["#10490", { picker: "Sam Chen", claimedAt: Date.now() - 8 * 60 * 1000 }]
]);
let activeView = null;
let assignTargetOrderIds = [];
let pickingMode = false;
let focusedOrderId = null;
function getInitialProcessMode() {
  try {
    const param = new URLSearchParams(window.location.search).get("mode");
    if (param === "batch") return "batch";
    if (param === "individual" || param === "single") return "single";
  } catch {
    // ignore URL parsing errors
  }
  return "single";
}

let processMode = getInitialProcessMode();

function selectOrder(orderId) {
  selected.add(orderId);
  if (!orderNumbers.has(orderId)) {
    const used = new Set(orderNumbers.values());
    let num = 1;
    while (used.has(num)) num += 1;
    orderNumbers.set(orderId, num);
  }
}

function resetOrderFulfillmentState(orderId) {
  expandedOrders.delete(orderId);
  if (focusedOrderId === orderId) focusedOrderId = null;
  [...pickedProducts].forEach((k) => {
    if (k.startsWith(`${orderId}::`)) pickedProducts.delete(k);
  });
  kittingCompletedOrders.delete(orderId);
  kittingBoxPicked.delete(orderId);
  [...shipmentConfig.keys()].forEach((k) => {
    if (k.startsWith(`${orderId}::`)) shipmentConfig.delete(k);
  });
  [...shipmentBoxes.keys()].forEach((k) => {
    if (k.startsWith(`${orderId}::`)) shipmentBoxes.delete(k);
  });
}

function deselectOrder(orderId) {
  selected.delete(orderId);
  orderNumbers.delete(orderId);
  resetOrderFulfillmentState(orderId);
}

function clearAllSelectedOrders() {
  selected.clear();
  orderNumbers.clear();
  expandedOrders.clear();
  pickedProducts.clear();
  shipmentConfig.clear();
  shipmentBoxes.clear();
  focusedOrderId = null;
}

function clearSingleSelectionOnly() {
  selected.clear();
  orderNumbers.clear();
  expandedOrders.clear();
  focusedOrderId = null;
}

function renderOrderStepStatus(order) {
  if (order.isKitting && state.orderView === "kitting") {
    const kp = getKittingProgress(order);
    const isApproved = Boolean(order.kittingApproved);
    const kittingSteps = [
      {
        label: "Pick Components",
        state: isApproved || kp.allComponentsPicked ? "done" : kp.pickedCount > 0 ? "partial" : "pending",
        icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="20" y="3.2" width="3.2" height="10.8" rx="1" /><circle cx="21.6" cy="12" r="0.65" fill="currentColor" stroke="none" /><path d="M20 4.3h-1.8c-1.2 0-2.4.2-3.7.7L2 9.8a1.4 1.4 0 0 0 1 2.6l5.8-2.2" /><path d="M7.5 10.7 2.2 13.2a1.4 1.4 0 0 0 1.2 2.5l2.2-1" /><path d="M11.4 8.6 7.6 10.5c-1.1.6-1.6 1.5-1.6 2.8v3.5c0 1.2 1 2 2 2 .6 0 1-.3 1.2-.8-.5-.7-.6-1.4-.6-2.2v-1.8c0-1 .7-1.7 1.8-2.1l1.4-.5c1.5-.2 2.2.8 2.2 2.1 0 1-.6 1.9-1.5 2.9l-1.4 1.6c-.7.8-.5 2 .3 2.6.7.5 1.7.4 2.3-.3l3-3.4c1.1-1.2 1.6-2.5 1.6-4.1v-.7h2" /></svg>`
      },
      {
        label: "Kit Box",
        state: isApproved || kp.boxPicked ? "done" : "pending",
        icon: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" /></svg>`
      },
      {
        label: "Kitting Complete",
        state: isApproved || kp.allComponentsCompleted ? "done" : kp.completedCount > 0 ? "partial" : "pending",
        icon: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" /><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" /><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" /></svg>`
      },
      {
        label: "Supervisor Approval",
        state: isApproved ? "done" : "pending",
        icon: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" /><path d="m9 12 2 2 4-4" /></svg>`
      },
      {
        label: "Ready to Ship",
        state: isApproved ? "done" : "pending",
        icon: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 10v12" /><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" /></svg>`
      }
    ];
    return `
      <div class="order-step-strip" aria-label="Kitting progress">
        ${kittingSteps
          .map((st) => {
            const statusText = st.state === "done" ? "Completed" : st.state === "partial" ? "In progress" : "Pending";
            const stateClass = st.state === "done" ? "is-done" : st.state === "partial" ? "is-partial" : "";
            return `
              <span class="order-step-item ${stateClass}" title="${st.label}: ${statusText}" aria-label="${st.label}: ${statusText}">
                <span class="order-step-icon">${st.icon}</span>
              </span>
            `;
          })
          .join("")}
      </div>
    `;
  }

  const allShipments = getAllOrderShipments(order);
  const remaining = getOrderShipments(order);
  const activeShipments = remaining.length ? remaining : allShipments;
  const isPartiallyShipped = isOrderPartiallyShipped(order);

  const activePickKeys = activeShipments.flatMap((s) =>
    s.items.map((p) => `${order.id}::${s.id}::${p.sku}`)
  );
  const pickedCount = activePickKeys.filter((k) => pickedProducts.has(k)).length;
  const isPickedDone =
    order.labelPrinted ||
    (activePickKeys.length > 0 && pickedCount === activePickKeys.length);
  const isPickedPartial =
    !isPickedDone && (pickedCount > 0 || isPartiallyShipped);
  const isBoxDone =
    order.labelPrinted ||
    (activeShipments.length > 0 &&
      activeShipments.every((s) => {
        const boxes = getShipmentBoxes(order, s);
        return boxes.length > 0 && boxes.every((b) => Boolean(b.boxId));
      }));
  const carrierSelectedCount = activeShipments.filter((s) =>
    Boolean(getShipmentSettings(order, s).carrier)
  ).length;
  const isCarrierDone =
    order.labelPrinted ||
    (activeShipments.length > 0 &&
      carrierSelectedCount === activeShipments.length);
  const isCarrierPartial =
    !isCarrierDone && (carrierSelectedCount > 0 || isPartiallyShipped);
  const isPrintDone = Boolean(order.labelPrinted);
  const isPrintPartial = !isPrintDone && isPartiallyShipped;
  const isReadyToShipDone = Boolean(
    order.readyToShip || (order.isKitting && order.kittingApproved)
  );
  const isReadyToShipPartial =
    !isReadyToShipDone &&
    Array.isArray(order.readyToShipShipments) &&
    order.readyToShipShipments.length > 0;

  const steps = [
    {
      label: "Pick",
      state: isPickedDone ? "done" : isPickedPartial ? "partial" : "pending",
      icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="20" y="3.2" width="3.2" height="10.8" rx="1" /><circle cx="21.6" cy="12" r="0.65" fill="currentColor" stroke="none" /><path d="M20 4.3h-1.8c-1.2 0-2.4.2-3.7.7L2 9.8a1.4 1.4 0 0 0 1 2.6l5.8-2.2" /><path d="M7.5 10.7 2.2 13.2a1.4 1.4 0 0 0 1.2 2.5l2.2-1" /><path d="M11.4 8.6 7.6 10.5c-1.1.6-1.6 1.5-1.6 2.8v3.5c0 1.2 1 2 2 2 .6 0 1-.3 1.2-.8-.5-.7-.6-1.4-.6-2.2v-1.8c0-1 .7-1.7 1.8-2.1l1.4-.5c1.5-.2 2.2.8 2.2 2.1 0 1-.6 1.9-1.5 2.9l-1.4 1.6c-.7.8-.5 2 .3 2.6.7.5 1.7.4 2.3-.3l3-3.4c1.1-1.2 1.6-2.5 1.6-4.1v-.7h2" /></svg>`
    },
    {
      label: "Box",
      state: isBoxDone ? "done" : "pending",
      icon: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" /></svg>`
    },
    {
      label: "Carrier",
      state: isCarrierDone ? "done" : isCarrierPartial ? "partial" : "pending",
      icon: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /><path d="M15 18H9" /><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" /><circle cx="17" cy="18" r="2" /><circle cx="7" cy="18" r="2" /></svg>`
    },
    {
      label: "Label Print",
      state: isPrintDone ? "done" : isPrintPartial ? "partial" : "pending",
      icon: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect width="12" height="8" x="6" y="14" /></svg>`
    },
    {
      label: "Ready to Ship",
      state: isReadyToShipDone ? "done" : isReadyToShipPartial ? "partial" : "pending",
      icon: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 10v12" /><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" /></svg>`
    }
  ];

  return `
    <div class="order-step-strip" aria-label="Order fulfillment progress">
      ${steps
      .map((st) => {
        const statusText =
          st.state === "done"
            ? "Completed"
            : st.state === "partial"
              ? "Partially shipped"
              : "Pending";
        const stateClass =
          st.state === "done"
            ? "is-done"
            : st.state === "partial"
              ? "is-partial"
              : "";
        return `
            <span class="order-step-item ${stateClass}" title="${st.label}: ${statusText}" aria-label="${st.label}: ${statusText}">
              ${st.icon}
            </span>
          `;
      })
      .join("")}
    </div>
  `;
}

function getOrderClaim(orderId) {
  const claim = orderClaims.get(orderId);
  if (!claim) return null;
  const elapsed = Date.now() - claim.claimedAt;
  if (elapsed >= CLAIM_DURATION_MS) {
    orderClaims.delete(orderId);
    return null;
  }
  const expiresAt = claim.claimedAt + CLAIM_DURATION_MS;
  return {
    picker: claim.picker,
    claimedAt: claim.claimedAt,
    assigned: Boolean(claim.assigned),
    expiresAt,
    remainingMs: expiresAt - Date.now()
  };
}

function formatClaimRemaining(ms) {
  const mins = Math.max(1, Math.ceil(ms / 60000));
  return `${mins}m left`;
}

function isOrderLockedByOther(orderId) {
  const claim = getOrderClaim(orderId);
  return Boolean(claim && claim.picker !== CURRENT_PICKER);
}

function claimOrder(orderId, picker = CURRENT_PICKER, { assigned = false } = {}) {
  orderClaims.set(orderId, { picker, claimedAt: Date.now(), assigned });
  addOrderLog(orderId, {
    action: assigned ? "Order Assigned" : "Order Claimed",
    actor: CURRENT_PICKER,
    detail: assigned ? `Assigned to ${picker} · Reserved for 1 hour` : "Reserved for 1 hour",
    type: "claim"
  });
}

function releaseOrderClaim(orderId) {
  const prev = orderClaims.get(orderId);
  orderClaims.delete(orderId);
  selected.delete(orderId);
  orderNumbers.delete(orderId);
  resetOrderFulfillmentState(orderId);
  addOrderLog(orderId, {
    action: "Claim Released",
    actor: prev?.picker || CURRENT_PICKER,
    detail: "Order returned to available listing and picking/box/carrier selections were reset",
    type: "release"
  });
}

function getOrderAssignee(orderId) {
  const claim = getOrderClaim(orderId);
  return claim ? claim.picker : "Unclaimed";
}

const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const sideMenuNav = document.getElementById("sideMenuNav");
const processModeToggle = document.getElementById("processModeToggle");
const fullscreenContentBtn = document.getElementById("fullscreenContentBtn");
const pageTitle = document.getElementById("pageTitle");
const breadcrumbCurrent = document.getElementById("breadcrumbCurrent");
const channelFilterWrap = document.getElementById("channelFilterWrap");
const channelFilterBtn = document.getElementById("channelFilterBtn");
const channelFilterLabel = document.getElementById("channelFilterLabel");
const channelFilterMenu = document.getElementById("channelFilterMenu");
const channelCheckboxes = document.getElementById("channelCheckboxes");
const assigneeFilterWrap = document.getElementById("assigneeFilterWrap");
const assigneeFilterBtn = document.getElementById("assigneeFilterBtn");
const assigneeFilterLabel = document.getElementById("assigneeFilterLabel");
const assigneeFilterMenu = document.getElementById("assigneeFilterMenu");
const assigneeCheckboxes = document.getElementById("assigneeCheckboxes");
const fulfillmentFilterWrap = document.getElementById("fulfillmentFilterWrap");
const fulfillmentFilterBtn = document.getElementById("fulfillmentFilterBtn");
const fulfillmentFilterLabel = document.getElementById("fulfillmentFilterLabel");
const fulfillmentFilterMenu = document.getElementById("fulfillmentFilterMenu");
const fulfillmentCheckboxes = document.getElementById("fulfillmentCheckboxes");
const dateSortFilter = document.getElementById("dateSortFilter");
const partialFilter = document.getElementById("partialFilter");
const addressIssueFilter = document.getElementById("addressIssueFilter");
const clearAllBtn = document.getElementById("clearAllBtn");
const mobileFiltersBtn = document.getElementById("mobileFiltersBtn");
const mobileFilterCount = document.getElementById("mobileFilterCount");
const activeFilterChips = document.getElementById("activeFilterChips");
const mobileFilterBackdrop = document.getElementById("mobileFilterBackdrop");
const mobileFilterModal = document.getElementById("mobileFilterModal");
const closeMobileFilterBtn = document.getElementById("closeMobileFilterBtn");
const mobileChannelCheckboxes = document.getElementById("mobileChannelCheckboxes");
const mobileDateSortFilter = document.getElementById("mobileDateSortFilter");
const mobilePartialFilter = document.getElementById("mobilePartialFilter");
const mobileAddressIssueFilter = document.getElementById("mobileAddressIssueFilter");
const mobileAssigneeCheckboxes = document.getElementById("mobileAssigneeCheckboxes");
const mobileFulfillmentCheckboxes = document.getElementById("mobileFulfillmentCheckboxes");
const mobileFilterClearBtn = document.getElementById("mobileFilterClearBtn");
const mobileFilterApplyBtn = document.getElementById("mobileFilterApplyBtn");
const printConfirmBackdrop = document.getElementById("printConfirmBackdrop");
const printConfirmModal = document.getElementById("printConfirmModal");
const printConfirmSubtitle = document.getElementById("printConfirmSubtitle");
const printConfirmBody = document.getElementById("printConfirmBody");
const closePrintConfirmBtn = document.getElementById("closePrintConfirmBtn");
const cancelPrintConfirmBtn = document.getElementById("cancelPrintConfirmBtn");
const confirmPrintBtn = document.getElementById("confirmPrintBtn");
const printingStatusBackdrop = document.getElementById("printingStatusBackdrop");
const printingStatusModal = document.getElementById("printingStatusModal");
const printingStatusIcon = document.getElementById("printingStatusIcon");
const printingStatusTitle = document.getElementById("printingStatusTitle");
const printingStatusText = document.getElementById("printingStatusText");
const mergeStatusBackdrop = document.getElementById("mergeStatusBackdrop");
const mergeStatusModal = document.getElementById("mergeStatusModal");
const mergeStatusIcon = document.getElementById("mergeStatusIcon");
const mergeStatusTitle = document.getElementById("mergeStatusTitle");
const mergeStatusText = document.getElementById("mergeStatusText");
const mergeProgressFill = document.getElementById("mergeProgressFill");
const allPickedBackdrop = document.getElementById("allPickedBackdrop");
const allPickedModal = document.getElementById("allPickedModal");
const allPickedConfetti = document.getElementById("allPickedConfetti");
const clearSelectionBackdrop = document.getElementById("clearSelectionBackdrop");
const clearSelectionModal = document.getElementById("clearSelectionModal");
const clearSelectionText = document.getElementById("clearSelectionText");
const closeClearSelectionBtn = document.getElementById("closeClearSelectionBtn");
const cancelClearSelectionBtn = document.getElementById("cancelClearSelectionBtn");
const confirmClearSelectionBtn = document.getElementById("confirmClearSelectionBtn");
let allPickedCloseTimer = null;
let printingStepTimer = null;
let printingCloseTimer = null;
let pendingPrintMessage = "";
let pendingPrintEntries = [];
let pendingPrintedShipments = [];
const orderList = document.getElementById("orderList");
const emptyState = document.getElementById("emptyState");
const pageNumbers = document.getElementById("pageNumbers");
const prevPageBtn = document.getElementById("prevPageBtn");
const nextPageBtn = document.getElementById("nextPageBtn");
const perPageSelect = document.getElementById("perPageSelect");

const availableCount = document.getElementById("availableCount");
const assignToSelect = document.getElementById("assignToSelect");
const mergeOrdersBtn = document.getElementById("mergeOrdersBtn");
const selectAllBtn = document.getElementById("selectAllBtn");
const mergeBackdrop = document.getElementById("mergeBackdrop");
const mergeModal = document.getElementById("mergeModal");
const mergeModalSubtitle = document.getElementById("mergeModalSubtitle");
const mergeModalBody = document.getElementById("mergeModalBody");
const closeMergeModalBtn = document.getElementById("closeMergeModalBtn");
const cancelMergeBtn = document.getElementById("cancelMergeBtn");
const confirmMergeBtn = document.getElementById("confirmMergeBtn");
const mergeConfirmBackdrop = document.getElementById("mergeConfirmBackdrop");
const mergeConfirmModal = document.getElementById("mergeConfirmModal");
const mergeConfirmText = document.getElementById("mergeConfirmText");
const closeMergeConfirmBtn = document.getElementById("closeMergeConfirmBtn");
const cancelMergeConfirmBtn = document.getElementById("cancelMergeConfirmBtn");
const confirmMergeActionBtn = document.getElementById("confirmMergeActionBtn");

const mergeSelected = new Set();
let selectedMergeAddressOrderId = null;

function getMergeSelectedOrders() {
  return Array.from(mergeSelected)
    .map((id) => ORDERS.find((o) => o.id === id))
    .filter(Boolean);
}

function updateAssignToSelectState() {
  if (!assignToSelect) return;
  const hasChecked = processMode === "single" ? mergeSelected.size > 0 : selected.size > 0;
  assignToSelect.disabled = !hasChecked;
  assignToSelect.title = hasChecked
    ? "Assign checked orders to another user (1h reservation)"
    : "Check one or more orders to assign";
}

function updateMergeButtonState() {
  updateAssignToSelectState();
  if (!mergeOrdersBtn) return;
  if (processMode !== "single") {
    mergeOrdersBtn.hidden = true;
    return;
  }
  const ordersToMerge = getMergeSelectedOrders().filter(
    (o) => !o.partiallyShipped && !o.labelPrinted
  );
  if (ordersToMerge.length < 2) {
    mergeOrdersBtn.hidden = true;
    return;
  }
  const firstCustomer = ordersToMerge[0].recipient;
  const sameCustomer = ordersToMerge.every((o) => o.recipient === firstCustomer);
  mergeOrdersBtn.hidden = !sameCustomer;
  if (sameCustomer) {
    mergeOrdersBtn.textContent = `Merge Orders (${ordersToMerge.length})`;
  }
}
const selectedCount = document.getElementById("selectedCount");
const rightTitle = document.getElementById("rightTitle");
const rightSubtitle = document.getElementById("rightSubtitle");
const rightContent = document.getElementById("rightContent");
const mobileBackBtn = document.getElementById("mobileBackBtn");
const mobileSelectedFab = document.getElementById("mobileSelectedFab");
const mobileSelectedFabCount = document.getElementById("mobileSelectedFabCount");
const orderDetailBackdrop = document.getElementById("orderDetailBackdrop");
const orderDetailOffcanvas = document.getElementById("orderDetailOffcanvas");
const orderDetailTitle = document.getElementById("orderDetailTitle");
const orderDetailSubtitle = document.getElementById("orderDetailSubtitle");
const orderDetailBody = document.getElementById("orderDetailBody");
const orderDetailFooter = document.getElementById("orderDetailFooter");
const closeOrderDetailBtn = document.getElementById("closeOrderDetailBtn");
const detailNavPos = document.getElementById("detailNavPos");
const detailPrevBtn = document.getElementById("detailPrevBtn");
const detailNextBtn = document.getElementById("detailNextBtn");
const allProductsBackdrop = document.getElementById("allProductsBackdrop");
const allProductsModal = document.getElementById("allProductsModal");
const allProductsSubtitle = document.getElementById("allProductsSubtitle");
const allProductsSort = document.getElementById("allProductsSort");
const allProductsCountPill = document.getElementById("allProductsCountPill");
const allProductsProgressWrap = document.getElementById("allProductsProgressWrap");
const allProductsProgressLabel = document.getElementById("allProductsProgressLabel");
const allProductsProgressPct = document.getElementById("allProductsProgressPct");
const allProductsProgressBar = document.getElementById("allProductsProgressBar");
const allProductsProgressFill = document.getElementById("allProductsProgressFill");
const allProductsBody = document.getElementById("allProductsBody");
const closeAllProductsBtn = document.getElementById("closeAllProductsBtn");
const closeAllProductsFooterBtn = document.getElementById("closeAllProductsFooterBtn");
const assignBackdrop = document.getElementById("assignBackdrop");
const assignModal = document.getElementById("assignModal");
const assignModalSubtitle = document.getElementById("assignModalSubtitle");
const assignSelect = document.getElementById("assignSelect");
const closeAssignModalBtn = document.getElementById("closeAssignModalBtn");
const cancelAssignBtn = document.getElementById("cancelAssignBtn");
const saveAssignBtn = document.getElementById("saveAssignBtn");
const FULFILLED_BY_DATE = {
  today: 15,
  yesterday: 22,
  week: 98,
  month: 314
};

const fulfilledCount = document.getElementById("fulfilledCount");
const fulfilledDateFilter = document.getElementById("fulfilledDateFilter");
const fulfilledDateRange = document.getElementById("fulfilledDateRange");
const fulfilledStartDate = document.getElementById("fulfilledStartDate");
const fulfilledEndDate = document.getElementById("fulfilledEndDate");
const toastEl = document.getElementById("toast");

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function toast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2600);
}

const selectedOrders = () =>
  ORDERS.filter((o) => selected.has(o.id)).sort(
    (a, b) => (orderNumbers.get(a.id) || 0) - (orderNumbers.get(b.id) || 0)
  );
const totalUnits = (list) =>
  list.reduce(
    (sum, o) =>
      sum +
      getOrderShipments(o).reduce(
        (sSum, s) => sSum + s.items.reduce((iSum, p) => iSum + p.qty, 0),
        0
      ),
    0
  );
const uniqueSkus = (list) =>
  new Set(
    list.flatMap((o) =>
      getOrderShipments(o).flatMap((s) => s.items.map((p) => p.sku))
    )
  ).size;

function defaultCarrierForOrder() {
  return "";
}

function getAllOrderShipments(order) {
  if (order.items.length > 1) {
    const mid = Math.ceil(order.items.length / 2);
    const firstItems = order.items.slice(0, mid);
    const secondItems = order.items.slice(mid);
    const altWarehouse =
      WAREHOUSE_OPTIONS.find((w) => w !== order.warehouse) || order.warehouse;
    return [
      {
        id: "s1",
        label: "Shipment 1",
        warehouse: order.warehouse,
        carrier: defaultCarrierForOrder(order),
        items: firstItems
      },
      {
        id: "s2",
        label: "Shipment 2",
        warehouse: altWarehouse,
        carrier: defaultCarrierForOrder(order),
        items: secondItems
      }
    ];
  }

  return [
    {
      id: "s1",
      label: "Shipment 1",
      warehouse: order.warehouse,
      carrier: defaultCarrierForOrder(order),
      items: order.items
    }
  ];
}

function getOrderShipments(order) {
  const shipped = order.shippedShipmentIds || [];
  return getAllOrderShipments(order).filter((s) => !shipped.includes(s.id));
}

function getShipmentSettings(order, shipment) {
  const key = `${order.id}::${shipment.id}`;
  if (!shipmentConfig.has(key)) {
    shipmentConfig.set(key, {
      carrier: shipment.carrier,
      warehouse: shipment.warehouse
    });
  }
  return shipmentConfig.get(key);
}

function isOrderPartiallyShipped(order) {
  const remaining = getOrderShipments(order);
  const shipped = (order.shippedShipmentIds || []).length;
  return Boolean(order.partiallyShipped && shipped > 0 && remaining.length > 0);
}

function orderMatchesFulfillmentStatus(order, status) {
  const allShipments = getAllOrderShipments(order);
  const remaining = getOrderShipments(order);
  const activeShipments = remaining.length ? remaining : allShipments;
  const activePickKeys = activeShipments.flatMap((s) =>
    s.items.map((p) => `${order.id}::${s.id}::${p.sku}`)
  );
  const pickedCount = activePickKeys.filter((k) => pickedProducts.has(k)).length;
  const carrierSelectedCount = activeShipments.filter((s) =>
    Boolean(getShipmentSettings(order, s).carrier)
  ).length;

  if (status === "Items Picked") {
    return Boolean(order.labelPrinted) || (activePickKeys.length > 0 && pickedCount === activePickKeys.length);
  }
  if (status === "Label Printed") {
    return Boolean(order.labelPrinted);
  }
  if (status === "Carrier Selected") {
    return Boolean(order.labelPrinted) || (activeShipments.length > 0 && carrierSelectedCount === activeShipments.length);
  }
  if (status === "Ready to Ship") {
    return Boolean(order.readyToShip);
  }
  return false;
}

function getFilteredOrders() {
  const query = state.search.trim().toLowerCase();
  const filtered = ORDERS.filter((order) => {
    if (state.orderView === "ready" && order.isKitting && !order.kittingApproved) {
      return false;
    }
    if (state.orderView === "shipped" && order.stage !== "Sent to shipper") {
      return false;
    }
    if (state.orderView === "on-hold" && order.stage !== "On hold") {
      return false;
    }
    if (state.orderView === "kitting" && !order.isKitting) {
      return false;
    }
    if (state.orderView === "pickup") {
      return false;
    }
    if (state.channels.size && !state.channels.has(order.channel)) return false;
    if (state.assignees.size && !state.assignees.has(getOrderAssignee(order.id))) {
      return false;
    }
    if (
      state.fulfillmentStatuses.size &&
      ![...state.fulfillmentStatuses].some((s) => orderMatchesFulfillmentStatus(order, s))
    ) {
      return false;
    }
    if (state.partialOnly && !isOrderPartiallyShipped(order)) {
      return false;
    }
    if (state.addressIssueOnly && !hasOrderAddressError(order)) {
      return false;
    }
    if (!query) return true;

    const searchable = [
      order.id,
      order.channel,
      order.recipient,
      order.destination,
      order.itemsDetail,
      order.warehouse,
      order.merchant,
      order.stage,
      order.shipper,
      order.tracking
    ]
      .join(" ")
      .toLowerCase();

    return searchable.includes(query);
  });

  filtered.sort((a, b) => {
    const timeA = Date.parse(a.received) || 0;
    const timeB = Date.parse(b.received) || 0;
    return state.dateSort === "asc" ? timeA - timeB : timeB - timeA;
  });

  return filtered;
}

function syncFiltersToUrl() {
  try {
    const url = new URL(window.location.href);
    const setOrDelete = (key, val) => {
      if (val) {
        url.searchParams.set(key, val);
      } else {
        url.searchParams.delete(key);
      }
    };

    setOrDelete("view", state.orderView !== "ready" ? state.orderView : "");
    setOrDelete("q", state.search.trim());
    setOrDelete("channels", state.channels.size ? [...state.channels].join(",") : "");
    setOrDelete("claimed", state.assignees.size ? [...state.assignees].join(",") : "");
    setOrDelete("progress", state.fulfillmentStatuses.size ? [...state.fulfillmentStatuses].join(",") : "");
    setOrDelete("partial", state.partialOnly ? "1" : "");
    setOrDelete("addressIssue", state.addressIssueOnly ? "1" : "");
    setOrDelete("sort", state.dateSort === "desc" ? "desc" : "");

    window.history.replaceState(null, "", url.toString());
  } catch {
    // ignore URL errors
  }
}

function applyFiltersFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const viewParam = params.get("view");
    if (viewParam && typeof VIEW_LABELS !== "undefined" && VIEW_LABELS[viewParam]) {
      state.orderView = viewParam;
      if (pageTitle) pageTitle.textContent = VIEW_LABELS[viewParam];
      if (breadcrumbCurrent) breadcrumbCurrent.textContent = VIEW_LABELS[viewParam];
      if (sideMenuNav) {
        sideMenuNav.querySelectorAll("[data-order-view]").forEach((btn) => {
          const active = btn.dataset.orderView === viewParam;
          btn.classList.toggle("is-active", active);
          if (active) btn.setAttribute("aria-current", "page");
          else btn.removeAttribute("aria-current");
        });
      }
    }

    const qParam = params.get("q");
    if (qParam) {
      state.search = qParam;
      if (searchInput) searchInput.value = qParam;
    }
    updateClearSearchButton();

    const channelsParam = params.get("channels");
    if (channelsParam) {
      channelsParam.split(",").forEach((ch) => {
        if (CHANNEL_OPTIONS.includes(ch)) state.channels.add(ch);
      });
    }

    const claimedParam = params.get("claimed");
    if (claimedParam) {
      claimedParam.split(",").forEach((a) => {
        if (ASSIGNEE_OPTIONS.includes(a)) state.assignees.add(a);
      });
    }

    const progressParam = params.get("progress");
    if (progressParam) {
      progressParam.split(",").forEach((p) => {
        if (FULFILLMENT_STATUS_OPTIONS.includes(p)) state.fulfillmentStatuses.add(p);
      });
    }

    if (params.get("partial") === "1") {
      state.partialOnly = true;
      if (partialFilter) partialFilter.checked = true;
    }

    if (params.get("addressIssue") === "1") {
      state.addressIssueOnly = true;
      if (addressIssueFilter) addressIssueFilter.checked = true;
    }

    const sortParam = params.get("sort");
    if (sortParam === "desc") {
      state.dateSort = "desc";
      if (dateSortFilter) {
        dateSortFilter.value = "desc";
        syncSelectStyle(dateSortFilter);
      }
    }
  } catch {
    // ignore URL parsing errors
  }
}

function renderOrders() {
  const isShippedView = state.orderView === "shipped";
  const isOnHoldView = state.orderView === "on-hold";
  const isKittingView = state.orderView === "kitting";
  const isTableOnlyView = isShippedView || isOnHoldView;
  document.body.classList.toggle("is-shipped-view", isTableOnlyView);
  document.body.classList.toggle("is-kitting-view", isKittingView);
  syncFiltersToUrl();
  updateMergeButtonState();
  const filtered = getFilteredOrders();
  const totalPages = Math.max(1, Math.ceil(filtered.length / state.perPage));
  if (state.page > totalPages) state.page = totalPages;

  const startIndex = (state.page - 1) * state.perPage;
  const pageItems = filtered.slice(startIndex, startIndex + state.perPage);

  availableCount.textContent = isShippedView
    ? `${filtered.length} shipped`
    : isOnHoldView
      ? `${filtered.length} on hold`
      : isKittingView
        ? `${filtered.length} kitting`
        : `${filtered.length} available`;
  const allFilteredSelected =
    filtered.length > 0 &&
    filtered.every((o) => selected.has(o.id));
  selectAllBtn.textContent = allFilteredSelected ? "Clear all" : "Select all";

  if (pageItems.length === 0) {
    orderList.innerHTML = "";
    emptyState.hidden = false;
  } else if (isTableOnlyView) {
    emptyState.hidden = true;
    orderList.innerHTML = `
      <div class="shipped-table-wrap">
        <table class="shipped-orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Channel</th>
              <th>Items</th>
              <th>${isOnHoldView ? "Note" : "Carrier &amp; Tracking"}</th>
              <th>Warehouse</th>
              <th>Received</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            ${pageItems
              .map((order) => {
                const totalQty = order.items.reduce((sum, p) => sum + p.qty, 0);
                const printedCarrierList = order.printedCarriers
                  ? [...new Set(Object.values(order.printedCarriers))].join(", ")
                  : "";
                const carrierDisplay =
                  printedCarrierList ||
                  (order.shipper && order.shipper !== "Not assigned" ? order.shipper : "—");
                return `
                  <tr class="shipped-table-row" data-shipped-row="${escapeHtml(order.id)}">
                    <td class="shipped-cell-id">${escapeHtml(order.id)}</td>
                    <td>
                      <div class="shipped-cell-customer">${escapeHtml(order.recipient)}</div>
                      <div class="shipped-cell-sub">${escapeHtml(order.destination)}</div>
                    </td>
                    <td>${escapeHtml(order.channel)}</td>
                    <td>
                      <div class="shipped-cell-qty">${totalQty} ${totalQty === 1 ? "item" : "items"}</div>
                      <div class="shipped-cell-sub shipped-cell-items-detail" title="${escapeHtml(order.itemsDetail)}">${escapeHtml(order.itemsDetail)}</div>
                    </td>
                    <td>
                      ${isOnHoldView
                        ? `<div class="shipped-cell-sub shipped-cell-items-detail" title="${escapeHtml(order.orderNote || "")}">${escapeHtml(order.orderNote || "—")}</div>`
                        : `<div class="shipped-cell-carrier">${escapeHtml(carrierDisplay)}</div>
                           ${order.tracking ? `<div class="shipped-cell-sub">${escapeHtml(order.tracking)}</div>` : ""}`
                      }
                    </td>
                    <td>${escapeHtml(order.warehouse)}</td>
                    <td class="shipped-cell-date">${escapeHtml(order.received)}</td>
                    <td>${isOnHoldView ? `<span class="on-hold-status-pill">On Hold</span>` : `<span class="shipped-status-pill">Shipped</span>`}</td>
                    <td class="shipped-cell-action">
                      <button type="button" class="view-btn" data-view="${escapeHtml(order.id)}">View</button>
                    </td>
                  </tr>
                `;
              })
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  } else {
    emptyState.hidden = true;
    orderList.innerHTML = pageItems
      .map((order) => {
        const isSelected = selected.has(order.id);
        const isMergeChecked = processMode === "single" && mergeSelected.has(order.id);
        const claim = getOrderClaim(order.id);
        const isClaimedByMe = Boolean(claim && claim.picker === CURRENT_PICKER);
        const isLocked = Boolean(claim && claim.picker !== CURRENT_PICKER);
        const hasAddressError = hasOrderAddressError(order);
        const remainingShipments = getOrderShipments(order);
        const allShipmentsCount = getAllOrderShipments(order).length;
        const shippedCount = (order.shippedShipmentIds || []).length;
        const isPartiallyShipped =
          order.partiallyShipped &&
          shippedCount > 0 &&
          remainingShipments.length > 0;
        const totalQty = order.labelPrinted
          ? order.items.reduce((sum, p) => sum + p.qty, 0)
          : remainingShipments.reduce(
            (sum, s) => sum + s.items.reduce((iSum, p) => iSum + p.qty, 0),
            0
          );
        const claimStatusHtml = order.labelPrinted
          ? `<div class="order-card-claim is-printed"></div>`
          : isLocked
            ? `<div class="order-card-claim is-locked-by-other">${claim.assigned ? "Assigned to" : "Claimed by"} <strong>${escapeHtml(claim.picker)}</strong> · ${formatClaimRemaining(claim.remainingMs)}</div>`
            : isClaimedByMe
              ? `<div class="order-card-claim is-claimed-by-me">${claim.assigned ? "Assigned to" : "Claimed by"} <strong>${escapeHtml(CURRENT_PICKER)}</strong> · ${formatClaimRemaining(claim.remainingMs)}</div>`
              : `<div class="order-card-claim is-unclaimed"></div>`;
        const claimActionBtnHtml = isClaimedByMe
          ? `<button type="button" class="view-btn claim-btn is-release" data-release="${escapeHtml(order.id)}">Release</button>`
          : "";

        const hideMergeCheckbox = processMode === "single" && isPartiallyShipped;
        if (hideMergeCheckbox && mergeSelected.has(order.id)) {
          mergeSelected.delete(order.id);
        }

        return `
          <article class="order-card ${(isSelected && processMode === "batch") || isMergeChecked ? "is-selected" : ""} ${isLocked ? "is-locked" : ""} ${hasAddressError ? "has-address-error" : ""}">
            <input
              type="checkbox"
              class="row-checkbox"
              aria-label="${processMode === "single" ? `Select ${escapeHtml(order.id)} to merge` : `Select ${escapeHtml(order.id)}`}"
              ${processMode === "single" ? `data-merge-select="${escapeHtml(order.id)}"` : `data-select="${escapeHtml(order.id)}"`}
              ${(processMode === "single" ? isMergeChecked : isSelected) ? "checked" : ""}
              ${isLocked || hasAddressError || order.labelPrinted || hideMergeCheckbox ? "disabled" : ""}
              ${hideMergeCheckbox ? 'style="visibility: hidden; pointer-events: none;" tabindex="-1"' : ""}
              title="${isLocked ? `Reserved by ${escapeHtml(claim.picker)}` : hasAddressError ? "Fix address error in View before processing" : order.labelPrinted ? "Label already printed" : processMode === "single" ? "Select orders from the same customer to merge" : "Select order (claims for 1 hour)"}"
            />
            <div class="order-card-main" data-order-id="${escapeHtml(order.id)}">
              <div class="order-card-id-row">
                <span class="order-card-id">${escapeHtml(order.id)}</span>
                ${order.mergedFromOrders && order.mergedFromOrders.length > 1
            ? `<span class="order-merged-icon" title="Merged order (${escapeHtml(order.mergedFromOrders.map((m) => m.id).join(", "))})" aria-label="Merged order">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M9 3H5a2 2 0 0 0-2 2v4" />
                        <path d="M3 15v4a2 2 0 0 0 2 2h4" />
                        <path d="M15 3h4a2 2 0 0 1 2 2v4" />
                        <path d="M21 15v4a2 2 0 0 1-2 2h-4" />
                        <path d="M2 12h7.5" />
                        <path d="m6.5 9 3 3-3 3" />
                        <path d="M22 12h-7.5" />
                        <path d="m17.5 9-3 3 3 3" />
                      </svg>
                    </span>`
            : ""
          }
                ${isLocked
            ? `<span class="order-locked-icon" title="Reserved by ${escapeHtml(claim.picker)} (${formatClaimRemaining(claim.remainingMs)})" aria-label="Locked by ${escapeHtml(claim.picker)}">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                      </svg>
                    </span>`
            : ""
          }
                ${renderOrderHeaderFlags(order, order.labelPrinted ? order.items : remainingShipments.flatMap((s) => s.items))}
                ${order.isKitting
                  ? `<span class="kitting-order-badge ${order.kittingApproved ? "is-approved" : ""}" title="${escapeHtml(order.kitName || "Kitting bundle")}">${order.kittingApproved ? "Kit Approved ✓" : "Kit"}</span>`
                  : ""
                }
                ${isPartiallyShipped
            ? `<span class="partial-shipped-badge" title="${shippedCount} of ${allShipmentsCount} shipments processed">Partially shipped · ${shippedCount}/${allShipmentsCount}</span>`
            : ""
          }
              </div>
              <div class="order-card-customer">
                ${order.isKitting && order.kitName
                  ? `<div class="order-card-kit-name">${escapeHtml(order.kitName)}</div>
                     <div class="order-card-customer-sub">${escapeHtml(order.recipient)}</div>`
                  : escapeHtml(order.recipient)
                }
              </div>
              <div class="order-card-meta">
                <span>${escapeHtml(order.received)}</span>
                <span aria-hidden="true">·</span>
                <span>${escapeHtml(order.channel)}</span>
                <span aria-hidden="true">·</span>
                <span>${totalQty} ${totalQty === 1 ? "item" : "items"}</span>
              </div>
              ${claimStatusHtml}
              ${renderOrderStepStatus(order)}
            </div>
            <div class="order-card-actions">
              ${claimActionBtnHtml}
              <button type="button" class="view-btn" data-view="${escapeHtml(order.id)}">View</button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  orderList.querySelectorAll("[data-merge-select]").forEach((el) => {
    el.addEventListener("change", () => {
      const orderId = el.dataset.mergeSelect;
      if (!orderId) return;
      if (el.checked) {
        const orderObj = ORDERS.find((x) => x.id === orderId);
        const existing = getMergeSelectedOrders();
        if (existing.length > 0 && orderObj && existing[0].recipient !== orderObj.recipient) {
          toast(`Select orders for ${existing[0].recipient} to merge together.`);
        }
        mergeSelected.add(orderId);
      } else {
        mergeSelected.delete(orderId);
      }
      renderOrders();
    });
  });

  orderList.querySelectorAll("[data-select]").forEach((el) => {
    el.addEventListener("change", () => {
      const orderId = el.dataset.select;
      if (isOrderLockedByOther(orderId)) {
        el.checked = false;
        const claim = getOrderClaim(orderId);
        toast(`Order ${orderId} is claimed by ${claim?.picker || "another picker"}.`);
        return;
      }
      const orderObj = ORDERS.find((x) => x.id === orderId);
      if (orderObj && hasOrderAddressError(orderObj)) {
        el.checked = false;
        toast(`Order ${orderId} has an address error. Open View to fix it first.`);
        return;
      }
      if (el.checked) {
        if (!getOrderClaim(orderId)) {
          claimOrder(orderId, CURRENT_PICKER);
        }
        selectOrder(orderId);
      } else {
        deselectOrder(orderId);
      }
      pickingMode = false;
      renderOrders();
    });
  });

  orderList.querySelectorAll(".order-card-main").forEach((el) => {
    el.addEventListener("click", () => {
      const orderId = el.dataset.orderId;
      if (!orderId) return;
      if (isOrderLockedByOther(orderId)) {
        const claim = getOrderClaim(orderId);
        toast(`Order ${orderId} is claimed by ${claim?.picker || "another picker"} (${formatClaimRemaining(claim?.remainingMs || 0)}).`);
        return;
      }
      const orderObj = ORDERS.find((x) => x.id === orderId);
      if (orderObj && hasOrderAddressError(orderObj)) {
        showOrder(orderId);
        return;
      }
      if (processMode === "single" || isKittingView) {
        if (!orderObj?.labelPrinted && !getOrderClaim(orderId)) {
          claimOrder(orderId, CURRENT_PICKER);
        }
        clearSingleSelectionOnly();
        selectOrder(orderId);
        expandedOrders.add(orderId);
        focusedOrderId = orderId;
        pickingMode = false;
        renderOrders();
        return;
      }
      const card = el.closest(".order-card");
      const checkbox = card && card.querySelector("[data-select]");
      if (!checkbox || checkbox.disabled) return;
      if (selected.has(checkbox.dataset.select)) {
        deselectOrder(checkbox.dataset.select);
      } else {
        if (!getOrderClaim(checkbox.dataset.select)) {
          claimOrder(checkbox.dataset.select, CURRENT_PICKER);
        }
        selectOrder(checkbox.dataset.select);
      }
      pickingMode = false;
      renderOrders();
    });
  });

  orderList.querySelectorAll("[data-release]").forEach((el) => {
    el.addEventListener("click", () => {
      const orderId = el.dataset.release;
      releaseOrderClaim(orderId);
      if (selected.has(orderId)) {
        deselectOrder(orderId);
      }
      toast(`Order ${orderId} released back to available orders.`);
      renderOrders();
    });
  });

  orderList.querySelectorAll("[data-shipped-row]").forEach((row) => {
    row.addEventListener("click", (event) => {
      if (event.target.closest("[data-view]")) return;
      const orderId = row.dataset.shippedRow;
      if (orderId) showOrder(orderId);
    });
  });

  orderList.querySelectorAll("[data-view]").forEach((el) => {
    el.addEventListener("click", () => {
      showOrder(el.dataset.view);
    });
  });

  renderPagination(totalPages);
  renderRight();
  updateMobileFilterUI();
}

function renderPagination(totalPages) {
  prevPageBtn.disabled = state.page <= 1;
  nextPageBtn.disabled = state.page >= totalPages;

  const buttons = [];
  for (let p = 1; p <= totalPages; p += 1) {
    const activeClass = p === state.page ? "is-active" : "";
    buttons.push(
      `<button type="button" class="page-btn ${activeClass}" data-page="${p}" aria-label="Go to page ${p}" ${p === state.page ? 'aria-current="page"' : ""
      }>${p}</button>`
    );
  }
  pageNumbers.innerHTML = buttons.join("");
}

function hasAnyPickedItems(orderId) {
  return [...pickedProducts].some((k) => k.startsWith(`${orderId}::`));
}

function unmergeOrder(mergedOrderId) {
  const idx = ORDERS.findIndex((o) => o.id === mergedOrderId);
  if (idx === -1) return;
  const mergedOrder = ORDERS[idx];
  const sourceOrders = mergedOrder.mergedFromOrders;
  if (!sourceOrders || sourceOrders.length < 2) return;
  if (hasAnyPickedItems(mergedOrderId) || mergedOrder.labelPrinted || (mergedOrder.shippedShipmentIds && mergedOrder.shippedShipmentIds.length)) {
    toast("Cannot unmerge after items have been picked or shipped.");
    return;
  }

  ORDERS.splice(idx, 1, ...sourceOrders.map((o) => ({ ...o, items: o.items.map((item) => ({ ...item })) })));
  deselectOrder(mergedOrderId);
  orderClaims.delete(mergedOrderId);
  orderAddressOverrides.delete(mergedOrderId);

  sourceOrders.forEach((src) => {
    addOrderLog(src.id, {
      action: "Unmerged Order",
      actor: CURRENT_PICKER,
      detail: `Restored from merged order ${mergedOrderId}`,
      type: "release"
    });
  });

  closeOrderDetail();
  updateFulfilledCount();
  renderChannelFilter();
  renderOrders();
  toast(`Unmerged ${mergedOrderId} back into ${sourceOrders.length} orders.`);
}

function showOrder(id) {
  activeView = id;
  isEditingAddressManually = false;
  activeDetailTab = "details";
  renderOrderDetail();
  orderDetailBackdrop.hidden = false;
  orderDetailOffcanvas.hidden = false;
}

function closeOrderDetail() {
  activeView = null;
  isEditingAddressManually = false;
  activeDetailTab = "details";
  orderDetailBackdrop.hidden = true;
  orderDetailOffcanvas.hidden = true;
}

function getDetailNavList() {
  return selected.size > 0 ? selectedOrders() : getFilteredOrders();
}

function renderOrderDetail() {
  if (!activeView) return;
  const o = ORDERS.find((x) => x.id === activeView);
  if (!o) {
    closeOrderDetail();
    return;
  }

  const navList = getDetailNavList();
  const navIdx = navList.findIndex((x) => x.id === o.id);
  const scopeLabel = selected.size > 0 ? "Selected" : "Filtered";
  if (navList.length === 0) {
    detailNavPos.textContent = "0 orders";
    detailPrevBtn.disabled = true;
    detailNextBtn.disabled = true;
  } else if (navIdx === -1) {
    detailNavPos.textContent = `${scopeLabel} (${navList.length})`;
    detailPrevBtn.disabled = true;
    detailNextBtn.disabled = false;
  } else {
    detailNavPos.textContent = `${scopeLabel}: ${navIdx + 1} of ${navList.length}`;
    detailPrevBtn.disabled = navIdx <= 0;
    detailNextBtn.disabled = navIdx >= navList.length - 1;
  }

  const badgeClass = STAGE_CLASS_MAP[o.stage] || "stage-picking";
  const isSelected = selected.has(o.id);
  const totalItemQty = o.items.reduce((s, p) => s + p.qty, 0);

  const claimInfo = getOrderClaim(o.id);
  const claimLabel = claimInfo
    ? `${claimInfo.picker} (${formatClaimRemaining(claimInfo.remainingMs)})`
    : "Unclaimed";
  const detailsMeta = getOrderDetailsMeta(o);
  const subtotal = o.items.reduce(
    (sum, p) => sum + (SKU_PRICES[p.sku] || 25) * p.qty,
    0
  );
  const tax = +(subtotal * 0.08).toFixed(2);
  const orderTotal = +(subtotal + tax).toFixed(2);

  orderDetailTitle.textContent = `Order ${o.id}`;
  orderDetailSubtitle.textContent = `${o.recipient} · ${o.received}`;
  const logs = getOrderLogs(o);

  const detailsTabHtml = `
    <div class="detail-box">
      <div class="detail-head">
        <div>
          <div class="selected-id-row">
            <span class="detail-title">${escapeHtml(o.id)}</span>
            ${renderOrderHeaderFlags(o)}
          </div>
          <div class="detail-meta">${escapeHtml(o.recipient)} (${escapeHtml(o.destination)})</div>
        </div>
      </div>
      <div class="detail-badges">
        <span class="stage-badge ${badgeClass}">${escapeHtml(o.stage)}</span>
        <span class="detail-meta">${escapeHtml(o.channel)} · ${escapeHtml(o.warehouse)} (${escapeHtml(o.merchant)})</span>
      </div>
      <div class="detail-meta" style="margin-top:10px">
        Shipper: <strong>${escapeHtml(o.shipper)}</strong>${o.tracking ? ` · ${escapeHtml(o.tracking)}` : ""} · Ship by ${escapeHtml(o.shipBy)} · Claimed by: <strong>${escapeHtml(claimLabel)}</strong>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">Sold To</div>
        <div class="detail-info-line">Name: <strong>${escapeHtml(detailsMeta.soldTo.name)}</strong></div>
        <div class="detail-info-line">Phone: ${escapeHtml(detailsMeta.soldTo.phone)}</div>
        <div class="detail-info-line">Email: ${escapeHtml(detailsMeta.soldTo.email)}</div>
      </div>

      <div class="detail-section">
        <div class="detail-section-head">
          <div class="detail-section-title">Shipping Address</div>
          ${orderAddressOverrides.has(o.id) ? `<span class="address-verified-badge">Address updated</span>` : ""}
        </div>
        ${(() => {
      const issue = hasOrderAddressError(o) ? getOrderAddressIssue(o) : null;
      const issueAlertHtml = issue
        ? `
              <div class="address-issue-alert">
                <div class="address-issue-head">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                  <span>Address error detected</span>
                </div>
                <ul class="address-issue-list">
                  ${(issue.issues || [issue.reason])
          .map((point) => `<li>${escapeHtml(point)}</li>`)
          .join("")}
                </ul>
              </div>
            `
        : "";

      if (isEditingAddressManually) {
        return `
              ${issueAlertHtml}
              <div class="address-edit-form">
                <input type="text" id="editAddrLine1" class="address-edit-input" placeholder="Address line 1" value="${escapeHtml(detailsMeta.shippingAddress.line1)}" aria-label="Address line 1" />
                <input type="text" id="editAddrLine2" class="address-edit-input" placeholder="Apt, Suite, Unit (optional)" value="${escapeHtml(detailsMeta.shippingAddress.line2 || "")}" aria-label="Address line 2" />
                <input type="text" id="editAddrCityStateZip" class="address-edit-input" placeholder="City, State, ZIP" value="${escapeHtml(detailsMeta.shippingAddress.cityStateZip)}" aria-label="City, State and ZIP" />
                <input type="text" id="editAddrCountry" class="address-edit-input" placeholder="Country" value="${escapeHtml(detailsMeta.shippingAddress.country)}" aria-label="Country" />
                <input type="text" id="editAddrPhone" class="address-edit-input" placeholder="Phone" value="${escapeHtml(detailsMeta.shippingAddress.phone)}" aria-label="Phone" />
                <div class="address-edit-actions">
                  <button type="button" class="address-apply-btn" id="saveManualAddressBtn">Save Address</button>
                  <button type="button" class="view-btn" id="cancelManualAddressBtn">Cancel</button>
                </div>
              </div>
            `;
      }

      return `
            <div class="detail-info-line">${escapeHtml(detailsMeta.shippingAddress.line1)}</div>
            ${detailsMeta.shippingAddress.line2 ? `<div class="detail-info-line">${escapeHtml(detailsMeta.shippingAddress.line2)}</div>` : ""}
            <div class="detail-info-line">${escapeHtml(detailsMeta.shippingAddress.cityStateZip)}</div>
            <div class="detail-info-line">${escapeHtml(detailsMeta.shippingAddress.country)}</div>
            <div class="detail-info-line">Phone: ${escapeHtml(detailsMeta.shippingAddress.phone)}</div>
            ${issueAlertHtml}
            ${issue
          ? `
                <div class="address-issue-card">
                  <div class="address-suggested-box">
                    <div class="address-suggested-label">Suggested address</div>
                    <div>${escapeHtml(issue.suggested.line1)}${issue.suggested.line2 ? `, ${escapeHtml(issue.suggested.line2)}` : ""}</div>
                    <div>${escapeHtml(issue.suggested.cityStateZip)}, ${escapeHtml(issue.suggested.country)}</div>
                  </div>
                  <div class="address-issue-actions">
                    <button type="button" class="address-apply-btn" id="applySuggestedAddressBtn">Apply Suggested Address</button>
                    <button type="button" class="view-btn" id="openManualAddressBtn">Edit Manually</button>
                  </div>
                </div>
              `
          : ""
        }
          `;
    })()}
      </div>

      ${renderOrderNotes(o)}
      <div class="detail-products">
        <strong style="font-size:13px">Order items (${totalItemQty})</strong>
        ${o.items
      .map((p) => {
        const lineTotal = ((SKU_PRICES[p.sku] || 25) * p.qty).toFixed(2);
        return `
              <div class="product-row">
                <div>
                  <div class="product-name">${escapeHtml(p.name)}</div>
                  ${renderItemMeta(p.sku)}
                  ${renderItemGiftWrap(p)}
                </div>
                <div class="detail-item-right">
                  <span class="qty-pill">× ${p.qty}</span>
                  <span class="detail-item-price">$${lineTotal}</span>
                </div>
              </div>
            `;
      })
      .join("")}
      </div>

      <div class="detail-totals">
        <div class="detail-total-row">
          <span>Subtotal</span>
          <span>$${subtotal.toFixed(2)}</span>
        </div>
        <div class="detail-total-row">
          <span>Tax</span>
          <span>$${tax.toFixed(2)}</span>
        </div>
        <div class="detail-total-row detail-total-grand">
          <span>Order Total</span>
          <span>$${orderTotal.toFixed(2)}</span>
        </div>
      </div>
    </div>
  `;

  const logTabHtml = `
    <div class="detail-box">
      <div class="detail-head">
        <div>
          <div class="selected-id-row">
            <span class="detail-title">Activity Log</span>
          </div>
          <div class="detail-meta">Claim, picking, carrier, print, and shipment history for ${escapeHtml(o.id)}</div>
        </div>
      </div>
      <div class="order-log-timeline">
        ${logs
      .map(
        (entry) => `
              <div class="order-log-item">
                <span class="log-dot is-${escapeHtml(entry.type)}" aria-hidden="true"></span>
                <div class="order-log-head">
                  <span class="order-log-action">${escapeHtml(entry.action)}</span>
                  <span class="order-log-time">${escapeHtml(entry.time)}</span>
                </div>
                ${entry.detail ? `<div class="order-log-detail">${escapeHtml(entry.detail)}</div>` : ""}
                <div class="order-log-actor">By <strong>${escapeHtml(entry.actor)}</strong></div>
              </div>
            `
      )
      .join("")}
      </div>
    </div>
  `;

  orderDetailBody.innerHTML = `
    <div class="detail-tabs" role="tablist" aria-label="Order view tabs">
      <button type="button" class="detail-tab-btn ${activeDetailTab === "details" ? "is-active" : ""}" data-detail-tab="details" role="tab" aria-selected="${activeDetailTab === "details"}">Details</button>
      <button type="button" class="detail-tab-btn ${activeDetailTab === "log" ? "is-active" : ""}" data-detail-tab="log" role="tab" aria-selected="${activeDetailTab === "log"}">
        Log <span class="detail-tab-count">${logs.length}</span>
      </button>
    </div>
    ${activeDetailTab === "log" ? logTabHtml : detailsTabHtml}
  `;

  orderDetailBody.querySelectorAll("[data-detail-tab]").forEach((btn) => {
    btn.onclick = () => {
      activeDetailTab = btn.dataset.detailTab || "details";
      renderOrderDetail();
    };
  });

  const isMergedOrder = Boolean(o.mergedFromOrders && o.mergedFromOrders.length > 1);
  const canUnmerge =
    isMergedOrder &&
    !hasAnyPickedItems(o.id) &&
    !o.labelPrinted &&
    !(o.shippedShipmentIds && o.shippedShipmentIds.length) &&
    !isOrderLockedByOther(o.id);

  const hideProcessBtn =
    state.orderView === "shipped" ||
    state.orderView === "on-hold" ||
    o.stage === "Sent to shipper" ||
    o.stage === "On hold";

  orderDetailFooter.innerHTML = `
    ${canUnmerge
      ? `<button type="button" class="secondary-btn unmerge-order-btn" id="unmergeFromViewBtn">Unmerge Order</button>`
      : ""
    }
    <button type="button" class="secondary-btn" id="closeDetailModalBtn">Close</button>
    ${hideProcessBtn
      ? ""
      : `<button type="button" class="primary-btn" id="toggleFromViewBtn" ${isOrderLockedByOther(o.id) || hasOrderAddressError(o) ? "disabled" : ""}>
           ${isOrderLockedByOther(o.id) ? "Locked by another picker" : hasOrderAddressError(o) ? "Fix address to process" : "Process Order"}
         </button>`
    }
  `;

  const unmergeFromViewBtn = document.getElementById("unmergeFromViewBtn");
  if (unmergeFromViewBtn) {
    unmergeFromViewBtn.onclick = () => {
      unmergeOrder(o.id);
    };
  }

  const openManualAddressBtn = document.getElementById("openManualAddressBtn");
  if (openManualAddressBtn) {
    openManualAddressBtn.onclick = () => {
      isEditingAddressManually = true;
      renderOrderDetail();
    };
  }

  const cancelManualAddressBtn = document.getElementById("cancelManualAddressBtn");
  if (cancelManualAddressBtn) {
    cancelManualAddressBtn.onclick = () => {
      isEditingAddressManually = false;
      renderOrderDetail();
    };
  }

  const applySuggestedAddressBtn = document.getElementById("applySuggestedAddressBtn");
  if (applySuggestedAddressBtn) {
    applySuggestedAddressBtn.onclick = () => {
      const issue = getOrderAddressIssue(o);
      if (!issue) return;
      orderAddressOverrides.set(o.id, { ...issue.suggested });
      isEditingAddressManually = false;
      addOrderLog(o.id, {
        action: "Suggested Address Applied",
        actor: "Admin",
        detail: `${issue.suggested.line1}, ${issue.suggested.cityStateZip}`,
        type: "address"
      });
      toast("Suggested shipping address applied.");
      renderOrderDetail();
      renderOrders();
    };
  }

  const saveManualAddressBtn = document.getElementById("saveManualAddressBtn");
  if (saveManualAddressBtn) {
    saveManualAddressBtn.onclick = () => {
      const line1 = document.getElementById("editAddrLine1").value.trim();
      const line2 = document.getElementById("editAddrLine2").value.trim();
      const cityStateZip = document.getElementById("editAddrCityStateZip").value.trim();
      const country = document.getElementById("editAddrCountry").value.trim();
      const phone = document.getElementById("editAddrPhone").value.trim();
      if (!line1 || !cityStateZip) {
        toast("Address line 1 and City, State & ZIP are required.");
        return;
      }
      orderAddressOverrides.set(o.id, {
        line1,
        line2,
        cityStateZip,
        country: country || "United States",
        phone: phone || detailsMeta.shippingAddress.phone
      });
      isEditingAddressManually = false;
      addOrderLog(o.id, {
        action: "Address Edited Manually",
        actor: "Admin",
        detail: `${line1}, ${cityStateZip}`,
        type: "address"
      });
      toast("Shipping address updated.");
      renderOrderDetail();
      renderOrders();
    };
  }

  document.getElementById("closeDetailModalBtn").onclick = closeOrderDetail;
  const toggleFromViewBtn = document.getElementById("toggleFromViewBtn");
  if (toggleFromViewBtn) {
    toggleFromViewBtn.onclick = () => {
      if (isOrderLockedByOther(o.id)) {
        const claim = getOrderClaim(o.id);
        toast(`Order ${o.id} is claimed by ${claim?.picker || "another picker"}.`);
        return;
      }
      if (hasOrderAddressError(o)) {
        toast("Fix the shipping address error before processing this order.");
        return;
      }
      if (!getOrderClaim(o.id)) {
        claimOrder(o.id, CURRENT_PICKER);
      }
      if (processMode === "single") {
        clearSingleSelectionOnly();
      }
      selectOrder(o.id);
      expandedOrders.add(o.id);
      focusedOrderId = o.id;
      pickingMode = false;
      closeOrderDetail();
      renderOrders();
    };
  }
}

function renderRight() {
  const list = selectedOrders();
  selectedCount.textContent = `${list.length} selected`;
  mobileSelectedFabCount.textContent = list.length;
  mobileSelectedFab.hidden = list.length === 0;

  if (pickingMode && list.length) {
    showPicking();
    return;
  }

  rightTitle.textContent = "Selected Orders";
  rightSubtitle.textContent = "Orders added to your fulfillment batch";

  if (!list.length) {
    rightContent.innerHTML = `
      <div class="drawer-empty">
        <strong>Select orders to begin</strong>
        <p>Check one or more orders from the left column. Their products and batch summary will appear here.</p>
      </div>
    `;
    return;
  }

  const units = totalUnits(list);
  const hasCollapsed = list.some((o) => !expandedOrders.has(o.id));
  const readyShipmentEntries = [];
  list.forEach((order) => {
    getOrderShipments(order).forEach((s) => {
      const settings = getShipmentSettings(order, s);
      const allItemsPicked = s.items.every((p) =>
        pickedProducts.has(`${order.id}::${s.id}::${p.sku}`)
      );
      if (allItemsPicked && settings.carrier) {
        readyShipmentEntries.push({
          orderId: order.id,
          shipmentId: s.id,
          shipmentLabel: s.label,
          carrier: settings.carrier,
          warehouse: settings.warehouse,
          itemCount: s.items.reduce((sum, p) => sum + p.qty, 0)
        });
      }
    });
  });
  const readyToPrintLabel = readyShipmentEntries.length > 0;
  const totalShipmentsCount = list.reduce(
    (sum, o) => sum + getOrderShipments(o).length,
    0
  );
  const focusNavList =
    processMode === "single" || state.orderView === "kitting"
      ? getFilteredOrders().filter(
        (x) => !isOrderLockedByOther(x.id) && !hasOrderAddressError(x)
      )
      : list;
  if (focusedOrderId && !selected.has(focusedOrderId)) {
    focusedOrderId = null;
  }
  rightContent.innerHTML = `
    ${focusedOrderId ? `<div class="focus-order-backdrop" id="focusOrderBackdrop"></div>` : ""}
    <div class="batch-summary">
      <div class="summary-top">
        <span class="summary-icon" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" /></svg>
        </span>
        <strong>Batch summary</strong>
        <span class="stage-badge stage-ready-for-shipper">Ready to process</span>
      </div>
      <div class="summary-stats">
        <div class="summary-stat-chip">
          <div class="stat-number">${list.length}</div>
          <div class="stat-label">Orders</div>
        </div>
        <div class="summary-stat-chip">
          <div class="stat-number">${units}</div>
          <div class="stat-label">Total units</div>
        </div>
        <div class="summary-stat-chip">
          <div class="stat-number">${uniqueSkus(list)}</div>
          <div class="stat-label">Unique SKUs</div>
        </div>
      </div>
    </div>
    <div class="selected-heading">
      <strong>Orders in this batch</strong>
      <div class="selected-heading-actions">
        <button type="button" class="view-btn" id="viewAllProductsBtn">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="7" height="7" x="3" y="3" rx="1" /><rect width="7" height="7" x="3" y="14" rx="1" /><path d="M14 4h7" /><path d="M14 9h7" /><path d="M14 15h7" /><path d="M14 20h7" /></svg>
          <span>Pick All Products</span>
        </button>
        <button type="button" class="toolbar-link-btn" id="clearSelectionBtn">Clear selection</button>
      </div>
    </div>
    <div class="selected-list">
      ${list
      .map((o, orderIdx) => {
        const isFocused = focusedOrderId === o.id;
        const allShipments = getAllOrderShipments(o);
        const pendingShipments = o.labelPrinted ? allShipments : getOrderShipments(o);
        const shipments = isFocused || o.labelPrinted ? allShipments : pendingShipments;
        const hasMultipleShipments = shipments.length > 1;
        const isCollapsed = !expandedOrders.has(o.id);
        const allOrderItems = pendingShipments.flatMap((s) =>
          s.items.map((p) => `${o.id}::${s.id}::${p.sku}`)
        );
        const totalItemsCount = allOrderItems.length;
        const pickedItemsCount = o.labelPrinted
          ? totalItemsCount
          : allOrderItems.filter((k) => pickedProducts.has(k)).length;
        const totalShipments = pendingShipments.length;
        const readyShipmentsCount = o.labelPrinted
          ? totalShipments
          : pendingShipments.filter((s) =>
            Boolean(getShipmentSettings(o, s).carrier)
          ).length;
        const orderCarriersReady =
          totalShipments > 0 && readyShipmentsCount === totalShipments;
        const shipmentStatusClass = orderCarriersReady
          ? "shipment-status-ready"
          : readyShipmentsCount > 0
            ? "shipment-status-partial"
            : "shipment-status-pending";

        let pickedStatusClass = "picked-status-none";
        let pickedStatusLabel = `0/${totalItemsCount} picked`;
        if (pickedItemsCount > 0 && pickedItemsCount < totalItemsCount) {
          pickedStatusClass = "picked-status-partial";
          pickedStatusLabel = `${pickedItemsCount}/${totalItemsCount} picked`;
        } else if (totalItemsCount > 0 && pickedItemsCount === totalItemsCount) {
          pickedStatusClass = "picked-status-all";
          pickedStatusLabel = `All picked <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>`;
        }
        const orderNum = orderNumbers.get(o.id) || "";
        const effectiveCollapsed = !isFocused;
        const navIdx = focusNavList.findIndex((x) => x.id === o.id);
        const prevOrder = navIdx > 0 ? focusNavList[navIdx - 1] : null;
        const nextOrder =
          navIdx >= 0 && navIdx < focusNavList.length - 1
            ? focusNavList[navIdx + 1]
            : null;
        const navCounterText =
          navIdx >= 0 ? `${navIdx + 1} / ${focusNavList.length}` : "1 / 1";
        const focusClaim = getOrderClaim(o.id);
        const focusClaimedByMe = Boolean(
          focusClaim && focusClaim.picker === CURRENT_PICKER
        );
        const focusLocked = Boolean(
          focusClaim && focusClaim.picker !== CURRENT_PICKER
        );

        return `
            <article class="selected-card ${effectiveCollapsed ? "is-collapsed" : ""} ${isFocused ? "is-focused" : ""}">
              <div
                class="selected-card-head"
                role="button"
                tabindex="0"
                aria-expanded="${!effectiveCollapsed}"
                data-accordion-toggle="${escapeHtml(o.id)}"
              >
                <div class="selected-card-title-group">
                  <div>
                    <div class="selected-id-row">
                      <span class="selected-id">${escapeHtml(o.id)}</span>
                      ${renderOrderHeaderFlags(o, shipments.flatMap((s) => s.items))}
                    </div>
                    <div class="selected-customer">${escapeHtml(o.recipient)} · ${escapeHtml(o.channel)}</div>
                  </div>
                </div>
                <div class="selected-card-head-actions">
                  <span
                    class="selected-order-num"
                    title="Pick and keep items for this order in Tray ${escapeHtml(orderNum)}"
                    aria-label="Tray ${escapeHtml(orderNum)}"
                  >
                    <span class="tray-label">Tray</span>
                    <span class="tray-value">${escapeHtml(orderNum)}</span>
                  </span>
                  <span
                    class="shipment-status-icon ${shipmentStatusClass}"
                    title="${readyShipmentsCount}/${totalShipments} carrier${totalShipments === 1 ? "" : "s"} selected"
                    aria-label="${readyShipmentsCount} of ${totalShipments} carriers selected"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /><path d="M15 18H9" /><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" /><circle cx="17" cy="18" r="2" /><circle cx="7" cy="18" r="2" /></svg>
                    <span>${readyShipmentsCount}/${totalShipments}</span>
                    ${orderCarriersReady
            ? `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>`
            : ""
          }
                  </span>
                  <span class="picked-status-badge ${pickedStatusClass}">${pickedStatusLabel}</span>
                  <button type="button" class="remove-btn" aria-label="Remove ${escapeHtml(o.id)}" data-remove="${escapeHtml(o.id)}">&times;</button>
                  ${isFocused
            ? `<div class="focus-nav-group">
                          ${focusLocked
              ? `<span class="order-locked-icon" title="Reserved by ${escapeHtml(focusClaim.picker)} (${formatClaimRemaining(focusClaim.remainingMs)})" aria-label="Locked by ${escapeHtml(focusClaim.picker)}">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>`
              : focusClaimedByMe
                ? `<button type="button" class="view-btn claim-btn is-release focus-claim-btn" data-focus-release="${escapeHtml(o.id)}" title="Reserved for ${formatClaimRemaining(focusClaim.remainingMs)}">Release (${formatClaimRemaining(focusClaim.remainingMs)})</button>`
                : ""
            }
                          <button
                            type="button"
                            class="view-btn focus-nav-btn"
                            data-focus-nav="${prevOrder ? escapeHtml(prevOrder.id) : ""}"
                            ${prevOrder ? "" : "disabled"}
                            aria-label="Previous order"
                          >&larr; Previous</button>
                          <span class="focus-nav-counter">${navCounterText}</span>
                          <button
                            type="button"
                            class="view-btn focus-nav-btn"
                            data-focus-nav="${nextOrder ? escapeHtml(nextOrder.id) : ""}"
                            ${nextOrder ? "" : "disabled"}
                            aria-label="Next order"
                          >Next &rarr;</button>
                        </div>`
            : ""
          }
                  <button
                    type="button"
                    class="focus-expand-btn"
                    data-focus-order="${escapeHtml(o.id)}"
                    title="${isFocused ? "Exit focus view" : "Expand to full screen"}"
                    aria-label="${isFocused ? "Exit focus view" : "Expand to full screen"}"
                  >
                    ${isFocused
            ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 14 10 14 10 20" /><polyline points="20 10 14 10 14 4" /><line x1="14" y1="10" x2="21" y2="3" /><line x1="3" y1="21" x2="10" y2="14" /></svg>`
            : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9" /><polyline points="9 21 3 21 3 15" /><line x1="21" y1="3" x2="14" y2="10" /><line x1="3" y1="21" x2="10" y2="14" /></svg>`
          }
                  </button>
                </div>
              </div>
              <div class="selected-card-body ${hasMultipleShipments ? "has-multi-shipments" : ""}" ${effectiveCollapsed ? "hidden" : ""}>
                ${o.labelPrinted
            ? `<div class="printed-order-banner">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect width="12" height="8" x="6" y="14" /></svg>
                      <span><strong>Label Printed:</strong> All shipments for this order have been processed.</span>
                    </div>`
            : ""
          }
                ${renderOrderNotes(o)}
                ${o.isKitting && state.orderView === "kitting"
            ? (() => {
              const isKitApproved = Boolean(o.kittingApproved);
              const kp = getKittingProgress(o);
              const s = kp.shipment;
              const shipKey = `${o.id}::${s.id}`;
              const boxes = getShipmentBoxes(o, s);
              const primaryBox = boxes[0] || { boxId: "medium" };
              const selectedRole = kittingApproverRoles.get(o.id) || KITTING_PERMITTED_ROLES[0];
              return `
                <div class="kitting-banner">
                  <div>
                    <strong>Kit Bundle:</strong> ${escapeHtml(o.kitName || o.itemsDetail)}
                  </div>
                  <span class="kitting-status-pill ${isKitApproved || kp.isReadyForApproval ? "is-ready" : ""}">
                    ${isKitApproved ? "Approved · Moved to Shipping Queue ✓" : kp.isReadyForApproval ? "Ready for Approval" : `${kp.pickedCount}/${kp.totalComponents} components picked`}
                  </span>
                </div>
                <div class="shipment-block">
                  <div class="shipment-section-row">
                    <div class="shipment-section-aside">
                      <div class="shipment-section-title">Kit Components</div>
                      <div class="shipment-section-sub ${kp.allComponentsPicked ? "is-ready" : ""}">
                        ${kp.allComponentsPicked
                          ? "All components picked ✓"
                          : `${kp.pickedCount}/${kp.totalComponents} picked`
                        }
                      </div>
                    </div>
                    <div class="shipment-section-content">
                      <div class="product-list">
                        ${s.items
                          .map((p) => {
                            const pickKey = `${o.id}::${s.id}::${p.sku}`;
                            const isOutOfStock = isSkuOutOfStock(p.sku);
                            const isPicked = !isOutOfStock && pickedProducts.has(pickKey);
                            return `
                              <div class="product-row ${isPicked ? "is-picked" : ""} ${isOutOfStock ? "is-out-of-stock" : ""}">
                                <div>
                                  <div class="product-name">${escapeHtml(p.name)} ${isOutOfStock ? renderOutOfStockBadge() : ""}</div>
                                  ${renderItemMeta(p.sku)}
                                </div>
                                <div class="product-row-actions">
                                  <span class="qty-pill">× ${p.qty}</span>
                                  <button
                                    type="button"
                                    class="mark-picked-btn ${isPicked ? "is-picked" : ""}"
                                    data-pick="${escapeHtml(pickKey)}"
                                    aria-pressed="${isPicked}"
                                    ${isOutOfStock ? 'disabled title="Out of stock — cannot pick"' : ""}
                                  >
                                    ${isPicked ? "Picked ✓" : "Mark as picked"}
                                  </button>
                                </div>
                              </div>
                            `;
                          })
                          .join("")}
                      </div>
                    </div>
                  </div>

                  <div class="shipment-section-row is-smart-box">
                    <div class="shipment-section-aside">
                      <div class="shipment-section-title">Kit Box</div>
                      <div class="shipment-section-sub ${kp.boxPicked ? "is-ready" : ""}">
                        ${kp.boxPicked ? "Box picked ✓" : "Pick & confirm kit box"}
                      </div>
                    </div>
                    <div class="shipment-section-content">
                      <div class="kit-box-pick-row">
                        <span class="kit-assigned-box">
                          ${escapeHtml((BOX_CATALOG.find((b) => b.id === primaryBox.boxId) || BOX_CATALOG[1]).name)}
                        </span>
                        <button
                          type="button"
                          class="mark-picked-btn ${kp.boxPicked ? "is-picked" : ""}"
                          data-kit-box-pick="${escapeHtml(o.id)}"
                          aria-pressed="${kp.boxPicked}"
                        >
                          ${kp.boxPicked ? "Box Picked ✓" : "Pick Kit Box"}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div class="shipment-section-row">
                    <div class="shipment-section-aside">
                      <div class="shipment-section-title">Kitting Complete</div>
                      <div class="shipment-section-sub ${kp.kittingComplete ? "is-ready" : ""}">
                        ${kp.kittingComplete
                          ? "Kit assembled ✓"
                          : kp.allComponentsPicked && kp.boxPicked
                            ? "Ready to mark complete"
                            : "Pick components & box first"
                        }
                      </div>
                    </div>
                    <div class="shipment-section-content">
                      <button
                        type="button"
                        class="mark-picked-btn kit-complete-btn ${kp.kittingComplete ? "is-picked" : ""}"
                        data-kit-order-complete="${escapeHtml(o.id)}"
                        aria-pressed="${kp.kittingComplete}"
                        ${kp.allComponentsPicked && kp.boxPicked ? "" : 'disabled title="Pick all components and Kit Box first"'}
                      >
                        ${kp.kittingComplete ? "Kitting Complete ✓" : "Mark Kitting Complete"}
                      </button>
                    </div>
                  </div>

                  <div class="shipment-section-row shipment-controls">
                    <div class="shipment-section-aside">
                      <div class="shipment-section-title">Approval</div>
                      <div class="shipment-section-sub ${isKitApproved || kp.isReadyForApproval ? "is-selected" : ""}">
                        ${isKitApproved ? `Approved by ${escapeHtml(selectedRole)} ✓` : kp.isReadyForApproval ? "Permitted role required" : "Mark kitting complete first"}
                      </div>
                    </div>
                    <div class="shipment-section-content">
                      <div class="kitting-approval-controls">
                        <div class="shipment-select-wrap">
                          <select
                            class="shipment-select"
                            data-kit-role="${escapeHtml(o.id)}"
                            aria-label="Permitted approver role for ${escapeHtml(o.id)}"
                            ${kp.isReadyForApproval && !isKitApproved ? "" : "disabled"}
                          >
                            ${KITTING_PERMITTED_ROLES.map(
                              (role) => `<option value="${escapeHtml(role)}" ${selectedRole === role ? "selected" : ""}>${escapeHtml(role)}</option>`
                            ).join("")}
                          </select>
                          <img src="assets/d3de6.svg" alt="" width="18" height="18" class="shipment-select-chevron" />
                        </div>
                        <button
                          type="button"
                          class="primary-btn kitting-approve-btn ${isKitApproved ? "is-approved" : ""}"
                          data-approve-kit="${escapeHtml(o.id)}"
                          ${kp.isReadyForApproval && !isKitApproved ? "" : "disabled"}
                        >
                          ${isKitApproved ? "Approved &amp; In Shipping Queue ✓" : "Approve &amp; Move to Shipping Queue"}
                        </button>
                      </div>
                      <div class="kitting-permission-note">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>
                        <span>Note: This section will only be shown to users with the <code>kit-release</code> role permission.</span>
                      </div>
                    </div>
                  </div>
                </div>
              `;
            })()
            : shipments
            .map((s) => {
              const settings = getShipmentSettings(o, s);
              const isOrderPrinted =
                Boolean(o.labelPrinted) ||
                (Array.isArray(o.shippedShipmentIds) &&
                  o.shippedShipmentIds.includes(s.id));
              const isShipmentReadyToShip =
                Boolean(o.readyToShip) ||
                (Array.isArray(o.readyToShipShipments) &&
                  o.readyToShipShipments.includes(s.id));
              const shipmentAllPicked =
                isOrderPrinted ||
                s.items.every((p) =>
                  pickedProducts.has(`${o.id}::${s.id}::${p.sku}`)
                );
              const effectiveCarrier =
                settings.carrier ||
                (o.printedCarriers && o.printedCarriers[s.id]) ||
                "";
              const shipmentReady = shipmentAllPicked && Boolean(effectiveCarrier);
              return `
                      <div class="shipment-block ${hasMultipleShipments ? "is-multi-card" : ""}">
                        ${hasMultipleShipments
                  ? `<div class="shipment-block-header">
                                <div class="shipment-block-title-group">
                                  <span class="shipment-block-pill">${escapeHtml(s.label)}</span>
                                  <span class="shipment-block-warehouse">${escapeHtml(settings.warehouse)}</span>
                                </div>
                                <div class="shipment-block-meta">
                                  <span class="shipment-block-count">${s.items.length} ${s.items.length === 1 ? "item" : "items"}</span>
                                  <span class="shipment-block-state ${shipmentReady || isShipmentReadyToShip ? "is-ready" : ""}">${isShipmentReadyToShip ? "Ready to Ship ✓" : isOrderPrinted ? "Label Printed" : shipmentReady ? "Ready" : "Pending"}</span>
                                </div>
                              </div>`
                  : ""
                }
                        <div class="shipment-section-row">
                          <div class="shipment-section-aside">
                            <div class="shipment-section-title">Items to Pick</div>
                            <div class="shipment-section-sub ${shipmentAllPicked ? "is-ready" : ""}">
                              ${shipmentAllPicked
                  ? "All picked ✓"
                  : `${s.items.filter((p) => pickedProducts.has(`${o.id}::${s.id}::${p.sku}`)).length}/${s.items.length} picked`
                }
                            </div>
                          </div>
                          <div class="shipment-section-content">
                            <div class="product-list">
                              ${s.items
                  .map((p) => {
                    const pickKey = `${o.id}::${s.id}::${p.sku}`;
                    const isOutOfStock = isSkuOutOfStock(p.sku);
                    const isPicked = !isOutOfStock && (isOrderPrinted || pickedProducts.has(pickKey));
                    return `
                                    <div class="product-row ${isPicked ? "is-picked" : ""} ${isOutOfStock ? "is-out-of-stock" : ""}">
                                      <div>
                                        <div class="product-name">${escapeHtml(p.name)} ${isOutOfStock ? renderOutOfStockBadge() : ""}</div>
                                        ${renderItemMeta(p.sku)}
                                        ${renderItemGiftWrap(p)}
                                      </div>
                                      <div class="product-row-actions">
                                        <span class="qty-pill">× ${p.qty}</span>
                                        <button
                                          type="button"
                                          class="mark-picked-btn ${isPicked ? "is-picked" : ""}"
                                          data-pick="${escapeHtml(pickKey)}"
                                          aria-pressed="${isPicked}"
                                          ${isOrderPrinted || isOutOfStock ? "disabled" : ""}
                                          title="${isOutOfStock ? "Out of stock — cannot pick" : ""}"
                                        >
                                          ${isPicked ? "Picked ✓" : "Mark as picked"}
                                        </button>
                                      </div>
                                    </div>
                                  `;
                  })
                  .join("")}
                            </div>
                          </div>
                        </div>
                        ${(() => {
                  const shipKey = `${o.id}::${s.id}`;
                  const boxes = getShipmentBoxes(o, s);
                  return `
                            <div class="shipment-section-row is-smart-box">
                              <div class="shipment-section-aside">
                                <div class="shipment-section-title">Smart Box</div>
                                <div class="smart-box-header-actions">
                                  <button type="button" class="toolbar-link-btn" data-reset-boxes="${escapeHtml(shipKey)}">Auto</button>
                                  ${s.items.length > 1
                      ? `<button type="button" class="view-btn smart-box-add-btn" data-add-box="${escapeHtml(shipKey)}">+ Add box</button>`
                      : ""
                    }
                                </div>
                              </div>
                              <div class="shipment-section-content">
                                <div class="smart-box-list">
                                  ${boxes
                      .map((box, boxIdx) => {
                        const boxUnits = box.items.reduce((sum, it) => sum + it.qty, 0);
                        return `
                                        <div class="smart-box-card">
                                          <div class="smart-box-card-head">
                                            <span class="smart-box-label">Box ${boxIdx + 1}</span>
                                            <div class="shipment-select-wrap smart-box-select-wrap">
                                              <select
                                                class="shipment-select"
                                                data-box-select="${escapeHtml(shipKey)}::${boxIdx}"
                                                aria-label="Choose box for Box ${boxIdx + 1}"
                                              >
                                                ${BOX_CATALOG.map(
                          (b) =>
                            `<option value="${escapeHtml(b.id)}" ${box.boxId === b.id ? "selected" : ""}>${escapeHtml(b.name)}</option>`
                        ).join("")}
                                              </select>
                                              <img src="assets/d3de6.svg" alt="" width="18" height="18" class="shipment-select-chevron" />
                                            </div>
                                            <span class="qty-pill">${boxUnits} ${boxUnits === 1 ? "item" : "items"}</span>
                                            ${boxes.length > 1
                            ? `<button type="button" class="remove-btn" aria-label="Remove Box ${boxIdx + 1}" data-remove-box="${escapeHtml(shipKey)}::${boxIdx}">&times;</button>`
                            : ""
                          }
                                          </div>
                                          <div class="smart-box-items">
                                            ${box.items.length
                            ? box.items
                              .map(
                                (it, itemIdx) => `
                                                        <div class="smart-box-item-row">
                                                          <span class="smart-box-item-info">
                                                            <span>${escapeHtml(it.name)} × ${it.qty}</span>
                                                            <span class="smart-box-dim">(${escapeHtml(formatDim(it.sku))})</span>
                                                          </span>
                                                          ${boxes.length > 1
                                    ? `<select class="smart-box-move-select" data-move-item="${escapeHtml(shipKey)}::${boxIdx}::${itemIdx}" aria-label="Move ${escapeHtml(it.name)} to another box">
                                                                  ${boxes
                                      .map(
                                        (_, targetIdx) =>
                                          `<option value="${targetIdx}" ${targetIdx === boxIdx ? "selected" : ""}>Box ${targetIdx + 1}</option>`
                                      )
                                      .join("")}
                                                                </select>`
                                    : ""
                                  }
                                                        </div>
                                                      `
                              )
                              .join("")
                            : `<div class="smart-box-dim">Empty box — move items here or choose box size</div>`
                          }
                                          </div>
                                        </div>
                                      `;
                      })
                      .join("")}
                                </div>
                              </div>
                            </div>
                          `;
                })()}
                        <div class="shipment-section-row shipment-controls">
                          <div class="shipment-section-aside">
                            <div class="shipment-section-title">Carrier</div>
                            <div class="shipment-section-sub ${shipmentAllPicked && effectiveCarrier ? "is-selected" : ""}">
                              ${!shipmentAllPicked ? "Pick all items first" : effectiveCarrier ? escapeHtml(effectiveCarrier) : "Select shipping carrier"}
                            </div>
                          </div>
                          <div class="shipment-section-content">
                            <div class="shipment-select-wrap">
                              <select
                                class="shipment-select"
                                data-carrier-select="${escapeHtml(o.id)}::${escapeHtml(s.id)}"
                                aria-label="Choose carrier for ${escapeHtml(o.id)} ${escapeHtml(s.label)}"
                                ${shipmentAllPicked && !isOrderPrinted ? "" : "disabled"}
                                title="${isOrderPrinted ? "Label already printed" : shipmentAllPicked ? "" : "Pick all items first to select a carrier"}"
                              >
                                <option value="">Choose carrier</option>
                                ${CARRIER_OPTIONS.map(
                  (opt) =>
                    `<option value="${escapeHtml(opt)}" ${effectiveCarrier === opt ? "selected" : ""
                    }>${escapeHtml(opt)}</option>`
                ).join("")}
                              </select>
                              <img src="assets/d3de6.svg" alt="" width="18" height="18" class="shipment-select-chevron" />
                            </div>
                          </div>
                        </div>
                        ${isOrderPrinted
                  ? `<div class="shipment-footer">
                                ${isShipmentReadyToShip
                                  ? `<span class="ready-to-ship-done-badge">Ready to Ship ✓</span>
                                     <button
                                       type="button"
                                       class="view-btn cancel-ready-to-ship-btn"
                                       data-cancel-ready-to-ship="${escapeHtml(o.id)}::${escapeHtml(s.id)}"
                                     >
                                       Cancel Ready to Ship
                                     </button>`
                                  : `<button
                                       type="button"
                                       class="print-label-sm-btn ready-to-ship-btn"
                                       data-ready-to-ship="${escapeHtml(o.id)}::${escapeHtml(s.id)}"
                                     >
                                       Ready to Ship
                                     </button>`
                                }
                              </div>`
                  : shipmentAllPicked && effectiveCarrier
                    ? `<div class="shipment-footer">
                                  <button
                                    type="button"
                                    class="print-label-sm-btn"
                                    data-print-shipment="${escapeHtml(o.id)}::${escapeHtml(s.label)}"
                                  >
                                    Print Label
                                  </button>
                                </div>`
                    : ""
                }
                      </div>
                    `;
            })
            .join("")}
              </div>
            </article>
          `;
      })
      .join("")}
    </div>
    ${readyToPrintLabel
      ? `<div class="drawer-footer">
            <div class="next-note">
              <strong>Ready to ship:</strong> All items are picked and shipping carriers are selected for every order.
            </div>
            <button type="button" class="primary-btn print-label-btn" id="printOrdersLabelBtn">Print Orders Label</button>
          </div>`
      : ""
    }
  `;

  document.getElementById("viewAllProductsBtn").onclick = openAllProductsModal;

  const focusOrderBackdrop = document.getElementById("focusOrderBackdrop");
  if (focusOrderBackdrop) {
    focusOrderBackdrop.onclick = () => {
      if (processMode === "single" || state.orderView === "kitting") {
        clearSingleSelectionOnly();
        focusedOrderId = null;
        renderOrders();
        return;
      }
      focusedOrderId = null;
      renderRight();
    };
  }

  function toggleFocusOrder(orderId) {
    if (!orderId) return;
    if (focusedOrderId === orderId) {
      if (processMode === "single" || state.orderView === "kitting") {
        clearSingleSelectionOnly();
        focusedOrderId = null;
        renderOrders();
        return;
      }
      focusedOrderId = null;
    } else {
      focusedOrderId = orderId;
      expandedOrders.add(orderId);
    }
    renderRight();
  }

  rightContent.querySelectorAll("[data-focus-order]").forEach((btn) => {
    btn.onclick = (event) => {
      event.stopPropagation();
      toggleFocusOrder(btn.dataset.focusOrder);
    };
  });

  rightContent.querySelectorAll("[data-focus-nav]").forEach((btn) => {
    btn.onclick = (event) => {
      event.stopPropagation();
      const targetId = btn.dataset.focusNav;
      if (!targetId) return;
      const isSingleOrKitting = processMode === "single" || state.orderView === "kitting";
      if (isSingleOrKitting) {
        clearSingleSelectionOnly();
        if (!getOrderClaim(targetId)) {
          claimOrder(targetId, CURRENT_PICKER);
        }
        selectOrder(targetId);
      }
      focusedOrderId = targetId;
      expandedOrders.add(targetId);
      if (isSingleOrKitting) {
        renderOrders();
      } else {
        renderRight();
      }
    };
  });

  rightContent.querySelectorAll("[data-focus-claim]").forEach((btn) => {
    btn.onclick = (event) => {
      event.stopPropagation();
      const orderId = btn.dataset.focusClaim;
      if (!orderId || isOrderLockedByOther(orderId)) return;
      claimOrder(orderId, CURRENT_PICKER);
      if (processMode === "batch") {
        selectOrder(orderId);
        toast(`Order ${orderId} claimed and added to Selected Orders.`);
      } else {
        toast(`Order ${orderId} claimed for 1 hour.`);
      }
      renderOrders();
    };
  });

  rightContent.querySelectorAll("[data-focus-release]").forEach((btn) => {
    btn.onclick = (event) => {
      event.stopPropagation();
      const orderId = btn.dataset.focusRelease;
      if (!orderId) return;
      releaseOrderClaim(orderId);
      toast(`Order ${orderId} released back to available orders.`);
      renderOrders();
    };
  });

  rightContent.querySelectorAll("[data-accordion-toggle]").forEach((head) => {
    const toggle = (event) => {
      if (event.target.closest("[data-remove], [data-focus-order], [data-focus-nav], [data-focus-claim], [data-focus-release]")) return;
      const orderId = head.dataset.accordionToggle;
      if (focusedOrderId === orderId) return;
      toggleFocusOrder(orderId);
    };
    head.addEventListener("click", toggle);
    head.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggle(event);
      }
    });
  });

  rightContent.querySelectorAll("[data-carrier-select]").forEach((sel) => {
    sel.onchange = () => {
      const key = sel.dataset.carrierSelect;
      const [orderId, shipId] = key.split("::");
      const current = shipmentConfig.get(key) || {};
      shipmentConfig.set(key, { ...current, carrier: sel.value });
      if (sel.value) {
        addOrderLog(orderId, {
          action: "Carrier Selected",
          actor: CURRENT_PICKER,
          detail: `${sel.value} (${shipId.toUpperCase()})`,
          type: "carrier"
        });
      }
      renderRight();
    };
  });

  rightContent.querySelectorAll("[data-add-box]").forEach((btn) => {
    btn.onclick = () => {
      const key = btn.dataset.addBox;
      const boxes = shipmentBoxes.get(key) || [];
      boxes.push({ boxId: "small", items: [] });
      shipmentBoxes.set(key, boxes);
      renderRight();
    };
  });

  rightContent.querySelectorAll("[data-reset-boxes]").forEach((btn) => {
    btn.onclick = () => {
      const key = btn.dataset.resetBoxes;
      shipmentBoxes.delete(key);
      toast("Smart Box suggestion restored.");
      renderRight();
    };
  });

  rightContent.querySelectorAll("[data-box-select]").forEach((sel) => {
    sel.onchange = () => {
      const parts = sel.dataset.boxSelect.split("::");
      const boxIdx = Number(parts.pop());
      const key = parts.join("::");
      const boxes = shipmentBoxes.get(key);
      if (boxes && boxes[boxIdx]) {
        boxes[boxIdx].boxId = sel.value;
      }
    };
  });

  rightContent.querySelectorAll("[data-remove-box]").forEach((btn) => {
    btn.onclick = () => {
      const parts = btn.dataset.removeBox.split("::");
      const boxIdx = Number(parts.pop());
      const key = parts.join("::");
      const boxes = shipmentBoxes.get(key);
      if (!boxes || boxes.length <= 1) return;
      const [removed] = boxes.splice(boxIdx, 1);
      if (removed && removed.items.length) {
        removed.items.forEach((it) => {
          const existing = boxes[0].items.find((x) => x.sku === it.sku);
          if (existing) {
            existing.qty += it.qty;
          } else {
            boxes[0].items.push({ ...it });
          }
        });
      }
      renderRight();
    };
  });

  rightContent.querySelectorAll("[data-move-item]").forEach((sel) => {
    sel.onchange = () => {
      const parts = sel.dataset.moveItem.split("::");
      const itemIdx = Number(parts.pop());
      const fromBoxIdx = Number(parts.pop());
      const key = parts.join("::");
      const toBoxIdx = Number(sel.value);
      const boxes = shipmentBoxes.get(key);
      if (!boxes || fromBoxIdx === toBoxIdx || !boxes[fromBoxIdx] || !boxes[toBoxIdx]) return;
      const [moved] = boxes[fromBoxIdx].items.splice(itemIdx, 1);
      if (moved) {
        const existing = boxes[toBoxIdx].items.find((x) => x.sku === moved.sku);
        if (existing) {
          existing.qty += moved.qty;
        } else {
          boxes[toBoxIdx].items.push(moved);
        }
      }
      renderRight();
    };
  });

  rightContent.querySelectorAll("[data-kit-order-complete]").forEach((btn) => {
    btn.onclick = () => {
      const orderId = btn.dataset.kitOrderComplete;
      if (!orderId) return;
      if (kittingCompletedOrders.has(orderId)) {
        kittingCompletedOrders.delete(orderId);
      } else {
        kittingCompletedOrders.add(orderId);
        addOrderLog(orderId, {
          action: "Kitting Complete",
          actor: CURRENT_PICKER,
          detail: "All kit components and box assembled & marked complete",
          type: "picked"
        });
      }
      renderOrders();
    };
  });

  rightContent.querySelectorAll("[data-kit-box-pick]").forEach((btn) => {
    btn.onclick = () => {
      const orderId = btn.dataset.kitBoxPick;
      if (!orderId) return;
      if (kittingBoxPicked.has(orderId)) {
        kittingBoxPicked.delete(orderId);
        kittingCompletedOrders.delete(orderId);
      } else {
        kittingBoxPicked.add(orderId);
        addOrderLog(orderId, {
          action: "Kit Box Picked",
          actor: CURRENT_PICKER,
          detail: "Kit box picked and assigned",
          type: "picked"
        });
      }
      renderOrders();
    };
  });

  rightContent.querySelectorAll("[data-kit-role]").forEach((sel) => {
    sel.onchange = () => {
      const orderId = sel.dataset.kitRole;
      if (orderId) kittingApproverRoles.set(orderId, sel.value);
    };
  });

  rightContent.querySelectorAll("[data-approve-kit]").forEach((btn) => {
    btn.onclick = () => {
      const orderId = btn.dataset.approveKit;
      const order = ORDERS.find((x) => x.id === orderId);
      if (!order) return;
      const kp = getKittingProgress(order);
      if (!kp.isReadyForApproval) {
        toast("Mark all components Kitting Complete and pick the Kit Box first.");
        return;
      }
      const role = kittingApproverRoles.get(orderId) || KITTING_PERMITTED_ROLES[0];
      order.kittingApproved = true;
      order.stage = "Packing";
      deselectOrder(orderId);
      orderClaims.delete(orderId);
      addOrderLog(orderId, {
        action: "Kitting Approved",
        actor: role,
        detail: `Kit approved by ${role} and moved to Shipping Queue`,
        type: "shipped"
      });
      toast(`Kit ${orderId} approved by ${role} and moved to Shipping Queue.`);
      updateFulfilledCount();
      renderOrders();
    };
  });

  rightContent.querySelectorAll("[data-pick]").forEach((btn) => {
    btn.onclick = () => {
      const wasAllPicked = areAllSelectedProductsPicked();
      const key = btn.dataset.pick;
      const [orderId, , sku] = key.split("::");
      if (pickedProducts.has(key)) {
        pickedProducts.delete(key);
        addOrderLog(orderId, {
          action: "Pick Undone",
          actor: CURRENT_PICKER,
          detail: `SKU ${sku} unmarked`,
          type: "pick"
        });
      } else {
        pickedProducts.add(key);
        addOrderLog(orderId, {
          action: "Product Picked",
          actor: CURRENT_PICKER,
          detail: `SKU ${sku} picked`,
          type: "pick"
        });
        toast("Product marked as picked.");
      }
      renderRight();
      if (!wasAllPicked && areAllSelectedProductsPicked()) {
        showAllPickedPopup();
      }
    };
  });

  document.getElementById("clearSelectionBtn").onclick = () => {
    openClearSelectionModal();
  };

  rightContent.querySelectorAll("[data-remove]").forEach((btn) => {
    btn.onclick = () => {
      deselectOrder(btn.dataset.remove);
      renderOrders();
    };
  });

  rightContent.querySelectorAll("[data-ready-to-ship]").forEach((btn) => {
    btn.onclick = () => {
      const [orderId, shipmentId] = (btn.dataset.readyToShip || "").split("::");
      const order = ORDERS.find((x) => x.id === orderId);
      if (!order) return;
      if (!Array.isArray(order.readyToShipShipments)) {
        order.readyToShipShipments = [];
      }
      if (shipmentId && !order.readyToShipShipments.includes(shipmentId)) {
        order.readyToShipShipments.push(shipmentId);
      }
      const allShips = getAllOrderShipments(order);
      const allMarkedReady =
        allShips.length > 0 &&
        allShips.every((sh) => order.readyToShipShipments.includes(sh.id));
      if (allMarkedReady) {
        order.readyToShip = true;
        order.stage = "Sent to shipper";
      }
      addOrderLog(orderId, {
        action: "Ready to Ship",
        actor: CURRENT_PICKER,
        detail: `${shipmentId || "Order"} packed, labelled, and marked ready to ship`,
        type: "shipped"
      });
      toast(`Order ${orderId}${shipmentId ? ` (${shipmentId})` : ""} marked Ready to Ship.`);
      updateFulfilledCount();
      renderOrders();
    };
  });

  rightContent.querySelectorAll("[data-cancel-ready-to-ship]").forEach((btn) => {
    btn.onclick = () => {
      const [orderId, shipmentId] = (btn.dataset.cancelReadyToShip || "").split("::");
      const order = ORDERS.find((x) => x.id === orderId);
      if (!order) return;
      if (Array.isArray(order.readyToShipShipments) && shipmentId) {
        order.readyToShipShipments = order.readyToShipShipments.filter((id) => id !== shipmentId);
      } else {
        order.readyToShipShipments = [];
      }
      order.readyToShip = false;
      order.stage = "Packing";
      addOrderLog(orderId, {
        action: "Ready to Ship Cancelled",
        actor: CURRENT_PICKER,
        detail: `${shipmentId || "Order"} ready-to-ship status cancelled`,
        type: "release"
      });
      toast(`Order ${orderId}${shipmentId ? ` (${shipmentId})` : ""} Ready to Ship cancelled.`);
      updateFulfilledCount();
      renderOrders();
    };
  });

  rightContent.querySelectorAll("[data-print-shipment]").forEach((btn) => {
    btn.onclick = () => {
      const [orderId, shipmentLabel] = btn.dataset.printShipment.split("::");
      const order = ORDERS.find((x) => x.id === orderId);
      if (!order) return;
      const shipment = getOrderShipments(order).find(
        (s) => s.label === shipmentLabel
      );
      if (!shipment) return;
      const settings = getShipmentSettings(order, shipment);
      openPrintConfirmModal(
        [
          {
            orderId: order.id,
            shipmentId: shipment.id,
            shipmentLabel: shipment.label,
            carrier: settings.carrier,
            warehouse: settings.warehouse,
            itemCount: shipment.items.reduce((sum, p) => sum + p.qty, 0)
          }
        ],
        `Printing label for ${orderId} (${shipmentLabel}).`
      );
    };
  });

  const printOrdersLabelBtn = document.getElementById("printOrdersLabelBtn");
  if (printOrdersLabelBtn) {
    printOrdersLabelBtn.onclick = () => {
      openPrintConfirmModal(
        readyShipmentEntries,
        `Printing labels for ${readyShipmentEntries.length} ready shipment${readyShipmentEntries.length === 1 ? "" : "s"
        }.`
      );
    };
  }
}

function openAllProductsModal() {
  renderAllProductsModal();
  allProductsBackdrop.hidden = false;
  allProductsModal.hidden = false;
}

function closeAllProductsModal() {
  allProductsBackdrop.hidden = true;
  allProductsModal.hidden = true;
}

function renderAllProductsModal() {
  const list = selectedOrders();
  const groupMap = new Map();
  let totalUnits = 0;
  let pickedUnits = 0;

  list.forEach((o) => {
    const trayNum = orderNumbers.get(o.id) || 0;
    const shipments = getOrderShipments(o);
    shipments.forEach((s) => {
      s.items.forEach((p) => {
        const loc = SKU_LOCATIONS[p.sku] || { rack: "A-01", bin: "B-01" };
        const pickKey = `${o.id}::${s.id}::${p.sku}`;
        const isPicked = pickedProducts.has(pickKey);
        totalUnits += p.qty;
        if (isPicked) pickedUnits += p.qty;
        if (!groupMap.has(p.sku)) {
          groupMap.set(p.sku, {
            sku: p.sku,
            name: p.name,
            rack: loc.rack,
            bin: loc.bin,
            totalQty: 0,
            entries: []
          });
        }
        const group = groupMap.get(p.sku);
        group.totalQty += p.qty;
        group.entries.push({
          pickKey,
          orderId: o.id,
          trayNum,
          recipient: o.recipient,
          shipmentLabel: shipments.length > 1 ? s.label : "",
          qty: p.qty,
          isPicked: pickedProducts.has(pickKey)
        });
      });
    });
  });

  const groups = Array.from(groupMap.values()).map((g) => {
    g.entries.sort((a, b) => a.trayNum - b.trayNum);
    g.allPicked = g.entries.every((e) => e.isPicked);
    g.minTray = g.entries[0]?.trayNum || 0;
    g.firstOrderId = g.entries[0]?.orderId || "";
    return g;
  });

  const sortMode = allProductsSort.value;
  groups.sort((a, b) => {
    if (sortMode === "order-asc") return a.firstOrderId.localeCompare(b.firstOrderId);
    if (sortMode === "order-desc") return b.firstOrderId.localeCompare(a.firstOrderId);
    if (sortMode === "product-asc") return a.name.localeCompare(b.name);
    if (sortMode === "rack-asc") return a.rack.localeCompare(b.rack);
    return 0;
  });

  allProductsSubtitle.textContent = `${groups.length} unique product${groups.length === 1 ? "" : "s"} (${totalUnits} unit${totalUnits === 1 ? "" : "s"}) across ${list.length} selected order${list.length === 1 ? "" : "s"}`;
  allProductsCountPill.textContent = `${groups.length} ${groups.length === 1 ? "SKU" : "SKUs"}`;

  const pct = totalUnits > 0 ? Math.round((pickedUnits / totalUnits) * 100) : 0;
  const isComplete = totalUnits > 0 && pickedUnits === totalUnits;
  allProductsProgressWrap.hidden = !groups.length;
  allProductsProgressLabel.textContent = `${pickedUnits} / ${totalUnits} unit${totalUnits === 1 ? "" : "s"} picked`;
  allProductsProgressPct.textContent = `${pct}%`;
  allProductsProgressPct.classList.toggle("is-complete", isComplete);
  allProductsProgressBar.setAttribute("aria-valuenow", String(pct));
  allProductsProgressFill.style.width = `${pct}%`;
  allProductsProgressFill.classList.toggle("is-complete", isComplete);

  if (!groups.length) {
    allProductsBody.innerHTML = `<div class="drawer-empty"><strong>No products selected</strong><p>Select one or more orders first.</p></div>`;
    return;
  }

  allProductsBody.innerHTML = `
    <table class="modal-products-table">
      <thead>
        <tr>
          <th>Product</th>
          <th>Rack</th>
          <th>Bin</th>
          <th>Total Qty</th>
          <th>Trays &amp; Orders</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        ${groups
      .map(
        (g) => `
              <tr>
                <td>
                  <div class="modal-product-name">${escapeHtml(g.name)} ${isSkuOutOfStock(g.sku) ? renderOutOfStockBadge() : ""}</div>
                  <div class="sku">${escapeHtml(g.sku)}</div>
                </td>
                <td><span class="location-tag">Rack ${escapeHtml(g.rack)}</span></td>
                <td><span class="location-tag">Bin ${escapeHtml(g.bin)}</span></td>
                <td><span class="qty-pill">× ${g.totalQty}</span></td>
                <td>
                  <div class="modal-tray-list">
                    ${g.entries
            .map(
              (e) => `
                          <div class="modal-tray-item ${e.isPicked ? "is-picked" : ""}">
                            <div class="modal-tray-left">
                              <span class="selected-order-num" title="Place ${e.qty} in Tray ${escapeHtml(e.trayNum)}">
                                <span class="tray-label">Tray</span>
                                <span class="tray-value">${escapeHtml(e.trayNum)}</span>
                              </span>
                              <span class="modal-tray-sep" aria-hidden="true">·</span>
                              <span class="modal-order-link">${escapeHtml(e.orderId)}</span>
                            </div>
                            <span class="qty-pill">× ${e.qty}</span>
                          </div>
                        `
            )
            .join("")}
                  </div>
                </td>
                <td>
                  ${g.entries.length > 1
            ? `<button
                          type="button"
                          class="mark-picked-btn ${g.allPicked ? "is-picked" : ""}"
                          data-modal-pick-group="${escapeHtml(g.sku)}"
                          aria-pressed="${g.allPicked}"
                          ${isSkuOutOfStock(g.sku) ? 'disabled title="Out of stock — cannot pick"' : ""}
                        >
                          ${g.allPicked ? "All picked ✓" : "Pick all"}
                        </button>`
            : `<button
                          type="button"
                          class="mark-picked-btn ${g.entries[0].isPicked ? "is-picked" : ""}"
                          data-modal-pick="${escapeHtml(g.entries[0].pickKey)}"
                          aria-pressed="${g.entries[0].isPicked}"
                          ${isSkuOutOfStock(g.sku) ? 'disabled title="Out of stock — cannot pick"' : ""}
                        >
                          ${g.entries[0].isPicked ? "Picked ✓" : "Mark as picked"}
                        </button>`
          }
                </td>
              </tr>
            `
      )
      .join("")}
      </tbody>
    </table>
  `;

  allProductsBody.querySelectorAll("[data-modal-pick]").forEach((btn) => {
    btn.onclick = () => {
      const wasAllPicked = areAllSelectedProductsPicked();
      const key = btn.dataset.modalPick;
      const [orderId, , sku] = key.split("::");
      if (pickedProducts.has(key)) {
        pickedProducts.delete(key);
        addOrderLog(orderId, {
          action: "Pick Undone",
          actor: CURRENT_PICKER,
          detail: `SKU ${sku} unmarked`,
          type: "pick"
        });
      } else {
        pickedProducts.add(key);
        addOrderLog(orderId, {
          action: "Product Picked",
          actor: CURRENT_PICKER,
          detail: `SKU ${sku} picked`,
          type: "pick"
        });
        toast("Product marked as picked.");
      }
      renderAllProductsModal();
      renderRight();
      if (!wasAllPicked && areAllSelectedProductsPicked()) {
        showAllPickedPopup();
      }
    };
  });

  allProductsBody.querySelectorAll("[data-modal-pick-group]").forEach((btn) => {
    btn.onclick = () => {
      const wasAllPicked = areAllSelectedProductsPicked();
      const sku = btn.dataset.modalPickGroup;
      const group = groupMap.get(sku);
      if (!group) return;
      const shouldPickAll = !group.entries.every((e) => pickedProducts.has(e.pickKey));
      group.entries.forEach((e) => {
        if (shouldPickAll) {
          pickedProducts.add(e.pickKey);
          addOrderLog(e.orderId, {
            action: "Product Picked",
            actor: CURRENT_PICKER,
            detail: `${group.name} (${sku}) × ${e.qty}`,
            type: "pick"
          });
        } else {
          pickedProducts.delete(e.pickKey);
          addOrderLog(e.orderId, {
            action: "Pick Undone",
            actor: CURRENT_PICKER,
            detail: `${group.name} (${sku}) unmarked`,
            type: "pick"
          });
        }
      });
      if (shouldPickAll) {
        toast(`${group.name} marked as picked for all trays.`);
      }
      renderAllProductsModal();
      renderRight();
      if (!wasAllPicked && areAllSelectedProductsPicked()) {
        showAllPickedPopup();
      }
    };
  });
}

function showPicking() {
  const list = selectedOrders();
  if (!list.length) {
    pickingMode = false;
    renderRight();
    return;
  }

  const skuMap = new Map();
  list.forEach((o) =>
    o.items.forEach((p) => {
      const existing = skuMap.get(p.sku) || { name: p.name, qty: 0 };
      existing.qty += p.qty;
      skuMap.set(p.sku, existing);
    })
  );

  rightTitle.textContent = "Batch Picking";
  rightSubtitle.textContent = `${list.length} orders · ${totalUnits(list)} units`;

  rightContent.innerHTML = `
    <div class="detail-box">
      <div class="detail-head">
        <div>
          <div class="detail-title">Picking checklist</div>
          <div class="detail-meta">Scan each SKU to validate the batch quantity.</div>
        </div>
        <span class="selected-pill">${skuMap.size} SKUs</span>
      </div>
      <div class="scanner-box">
        <label for="barcodeInput" class="scanner-label">Scan product barcode</label>
        <div class="scanner-row">
          <input id="barcodeInput" class="scanner-input" placeholder="Scan or enter barcode / SKU" />
          <button type="button" class="scanner-validate-btn" id="validateScanBtn">Validate</button>
        </div>
        <div class="scanner-hint">Connect a USB / Bluetooth scanner or use a compatible device camera scanner.</div>
      </div>
      <div class="detail-products">
        <strong style="font-size:13px">Products to pick</strong>
        ${[...skuMap.entries()]
      .map(
        ([sku, p]) => `
              <div class="product-row">
                <div>
                  <div class="product-name">${escapeHtml(p.name)}</div>
                  ${renderItemMeta(sku)}
                </div>
                <span class="qty-pill">${p.qty} units</span>
              </div>
            `
      )
      .join("")}
      </div>
      <div class="drawer-actions-row">
        <button type="button" class="secondary-btn" style="flex:1" id="backToBatchBtn">← Back</button>
        <button type="button" class="primary-btn" style="flex:2" id="finishPickBtn">Complete picking</button>
      </div>
    </div>
  `;

  const barcodeInput = document.getElementById("barcodeInput");
  const validateBtn = document.getElementById("validateScanBtn");

  validateBtn.onclick = () => {
    const val = barcodeInput.value.trim();
    if (!val) {
      toast("Scan or enter a barcode first.");
      return;
    }
    const match = [...skuMap.keys()].find((s) => s.toLowerCase() === val.toLowerCase());
    toast(
      match
        ? `SKU ${match} validated. Confirm the picked quantity.`
        : "Barcode not matched. Check the product and try again."
    );
    barcodeInput.value = "";
  };

  barcodeInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") validateBtn.click();
  });

  document.getElementById("backToBatchBtn").onclick = () => {
    pickingMode = false;
    renderRight();
  };

  document.getElementById("finishPickBtn").onclick = () => {
    toast("Demo only: picking completion requires scan and quantity confirmation.");
  };
}

function syncSelectStyle(selectEl) {
  selectEl.classList.toggle("has-value", Boolean(selectEl.value));
}

function updateClearSearchButton() {
  if (!clearSearchBtn || !searchInput) return;
  clearSearchBtn.hidden = !searchInput.value;
}

searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  state.page = 1;
  updateClearSearchButton();
  renderOrders();
});

if (clearSearchBtn) {
  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    state.search = "";
    state.page = 1;
    updateClearSearchButton();
    renderOrders();
    searchInput.focus();
  });
}

dateSortFilter.addEventListener("change", (event) => {
  state.dateSort = event.target.value;
  state.page = 1;
  syncSelectStyle(dateSortFilter);
  renderOrders();
});

partialFilter.addEventListener("change", (event) => {
  state.partialOnly = event.target.checked;
  state.page = 1;
  renderOrders();
});

addressIssueFilter.addEventListener("change", (event) => {
  state.addressIssueOnly = event.target.checked;
  state.page = 1;
  renderOrders();
});

clearAllBtn.addEventListener("click", () => {
  state.search = "";
  state.channels.clear();
  state.assignees.clear();
  state.fulfillmentStatuses.clear();
  state.partialOnly = false;
  state.addressIssueOnly = false;
  state.dateSort = "asc";
  state.page = 1;

  searchInput.value = "";
  updateClearSearchButton();
  partialFilter.checked = false;
  addressIssueFilter.checked = false;
  dateSortFilter.value = "asc";
  syncSelectStyle(dateSortFilter);
  renderChannelFilter();
  renderAssigneeFilter();
  renderFulfillmentFilter();

  renderOrders();
});

selectAllBtn.addEventListener("click", () => {
  const claimable = getFilteredOrders().filter(
    (o) => !isOrderLockedByOther(o.id) && !hasOrderAddressError(o)
  );
  const allSelected =
    claimable.length > 0 &&
    claimable.every((o) => selected.has(o.id));
  claimable.forEach((o) => {
    if (allSelected) {
      deselectOrder(o.id);
    } else {
      if (!getOrderClaim(o.id)) {
        claimOrder(o.id, CURRENT_PICKER);
      }
      selectOrder(o.id);
    }
  });
  pickingMode = false;
  renderOrders();
});

function renderChannelFilter() {
  const count = state.channels.size;
  if (count === 0) {
    channelFilterLabel.textContent = "Sales channel";
  } else if (count === 1) {
    channelFilterLabel.textContent = [...state.channels][0];
  } else {
    channelFilterLabel.textContent = `Sales channel (${count})`;
  }
  channelFilterBtn.classList.toggle("has-value", count > 0);

  channelCheckboxes.innerHTML = CHANNEL_OPTIONS.map(
    (name) => `
      <label class="multi-select-option">
        <input
          type="checkbox"
          value="${escapeHtml(name)}"
          data-channel-filter="${escapeHtml(name)}"
          ${state.channels.has(name) ? "checked" : ""}
        />
        <span>${escapeHtml(name)}</span>
      </label>
    `
  ).join("");

  channelCheckboxes.querySelectorAll("[data-channel-filter]").forEach((cb) => {
    cb.addEventListener("change", () => {
      if (cb.checked) {
        state.channels.add(cb.dataset.channelFilter);
      } else {
        state.channels.delete(cb.dataset.channelFilter);
      }
      state.page = 1;
      renderChannelFilter();
      renderOrders();
    });
  });
}

channelFilterBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  const isOpen = !channelFilterMenu.hidden;
  channelFilterMenu.hidden = isOpen;
  channelFilterBtn.setAttribute("aria-expanded", String(!isOpen));
  if (!isOpen) {
    assigneeFilterMenu.hidden = true;
    assigneeFilterBtn.setAttribute("aria-expanded", "false");
    if (fulfillmentFilterMenu) {
      fulfillmentFilterMenu.hidden = true;
      fulfillmentFilterBtn.setAttribute("aria-expanded", "false");
    }
  }
});

function renderAssigneeFilter() {
  const count = state.assignees.size;
  if (count === 0) {
    assigneeFilterLabel.textContent = "Claimed by";
  } else if (count === 1) {
    assigneeFilterLabel.textContent = [...state.assignees][0];
  } else {
    assigneeFilterLabel.textContent = `Claimed by (${count})`;
  }
  assigneeFilterBtn.classList.toggle("has-value", count > 0);

  assigneeCheckboxes.innerHTML = ASSIGNEE_OPTIONS.map(
    (name) => `
      <label class="multi-select-option">
        <input
          type="checkbox"
          value="${escapeHtml(name)}"
          data-assignee-filter="${escapeHtml(name)}"
          ${state.assignees.has(name) ? "checked" : ""}
        />
        <span>${escapeHtml(name)}</span>
      </label>
    `
  ).join("");

  assigneeCheckboxes.querySelectorAll("[data-assignee-filter]").forEach((cb) => {
    cb.addEventListener("change", () => {
      if (cb.checked) {
        state.assignees.add(cb.dataset.assigneeFilter);
      } else {
        state.assignees.delete(cb.dataset.assigneeFilter);
      }
      state.page = 1;
      renderAssigneeFilter();
      renderOrders();
    });
  });
}

function renderFulfillmentFilter() {
  if (!fulfillmentFilterLabel || !fulfillmentFilterBtn || !fulfillmentCheckboxes) return;
  const count = state.fulfillmentStatuses.size;
  if (count === 0) {
    fulfillmentFilterLabel.textContent = "Progress";
  } else if (count === 1) {
    fulfillmentFilterLabel.textContent = [...state.fulfillmentStatuses][0];
  } else {
    fulfillmentFilterLabel.textContent = `Progress (${count})`;
  }
  fulfillmentFilterBtn.classList.toggle("has-value", count > 0);

  fulfillmentCheckboxes.innerHTML = FULFILLMENT_STATUS_OPTIONS.map(
    (status) => `
      <label class="multi-select-option">
        <input
          type="checkbox"
          value="${escapeHtml(status)}"
          data-fulfillment-filter="${escapeHtml(status)}"
          ${state.fulfillmentStatuses.has(status) ? "checked" : ""}
        />
        <span>${escapeHtml(status)}</span>
      </label>
    `
  ).join("");

  fulfillmentCheckboxes.querySelectorAll("[data-fulfillment-filter]").forEach((cb) => {
    cb.addEventListener("change", () => {
      if (cb.checked) {
        state.fulfillmentStatuses.add(cb.dataset.fulfillmentFilter);
      } else {
        state.fulfillmentStatuses.delete(cb.dataset.fulfillmentFilter);
      }
      state.page = 1;
      renderFulfillmentFilter();
      renderOrders();
    });
  });
}

if (fulfillmentFilterBtn) {
  fulfillmentFilterBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = !fulfillmentFilterMenu.hidden;
    fulfillmentFilterMenu.hidden = isOpen;
    fulfillmentFilterBtn.setAttribute("aria-expanded", String(!isOpen));
    if (!isOpen) {
      channelFilterMenu.hidden = true;
      channelFilterBtn.setAttribute("aria-expanded", "false");
      assigneeFilterMenu.hidden = true;
      assigneeFilterBtn.setAttribute("aria-expanded", "false");
    }
  });
}

assigneeFilterBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  const isOpen = !assigneeFilterMenu.hidden;
  assigneeFilterMenu.hidden = isOpen;
  assigneeFilterBtn.setAttribute("aria-expanded", String(!isOpen));
  if (!isOpen) {
    channelFilterMenu.hidden = true;
    channelFilterBtn.setAttribute("aria-expanded", "false");
    if (fulfillmentFilterMenu) {
      fulfillmentFilterMenu.hidden = true;
      fulfillmentFilterBtn.setAttribute("aria-expanded", "false");
    }
  }
});

document.addEventListener("click", (event) => {
  if (!channelFilterWrap.contains(event.target)) {
    channelFilterMenu.hidden = true;
    channelFilterBtn.setAttribute("aria-expanded", "false");
  }
  if (!assigneeFilterWrap.contains(event.target)) {
    assigneeFilterMenu.hidden = true;
    assigneeFilterBtn.setAttribute("aria-expanded", "false");
  }
  if (fulfillmentFilterWrap && !fulfillmentFilterWrap.contains(event.target)) {
    fulfillmentFilterMenu.hidden = true;
    fulfillmentFilterBtn.setAttribute("aria-expanded", "false");
  }
});

closeOrderDetailBtn.addEventListener("click", closeOrderDetail);
orderDetailBackdrop.addEventListener("click", closeOrderDetail);
detailPrevBtn.addEventListener("click", () => {
  const navList = getDetailNavList();
  const idx = navList.findIndex((x) => x.id === activeView);
  if (idx > 0) {
    activeView = navList[idx - 1].id;
    isEditingAddressManually = false;
    renderOrderDetail();
  }
});
detailNextBtn.addEventListener("click", () => {
  const navList = getDetailNavList();
  if (!navList.length) return;
  const idx = navList.findIndex((x) => x.id === activeView);
  if (idx === -1) {
    activeView = navList[0].id;
    isEditingAddressManually = false;
    renderOrderDetail();
  } else if (idx < navList.length - 1) {
    activeView = navList[idx + 1].id;
    isEditingAddressManually = false;
    renderOrderDetail();
  }
});
closeAllProductsBtn.addEventListener("click", closeAllProductsModal);
closeAllProductsFooterBtn.addEventListener("click", closeAllProductsModal);
allProductsBackdrop.addEventListener("click", closeAllProductsModal);
allProductsSort.addEventListener("change", renderAllProductsModal);

function updatePrintConfirmState() {
  const total = pendingPrintEntries.length;
  if (processMode === "single") {
    printConfirmSubtitle.textContent = `${total} shipment${total === 1 ? "" : "s"} ready to print`;
    confirmPrintBtn.disabled = total === 0;
    return;
  }

  const checkboxes = printConfirmBody.querySelectorAll("[data-print-idx]");
  let checkedCount = 0;
  checkboxes.forEach((cb) => {
    const itemEl = cb.closest(".print-confirm-item");
    if (cb.checked) {
      checkedCount += 1;
      itemEl.classList.remove("is-skipped");
    } else {
      itemEl.classList.add("is-skipped");
    }
  });

  printConfirmSubtitle.textContent = `${checkedCount} of ${total} shipment${total === 1 ? "" : "s"
    } selected to print`;
  confirmPrintBtn.disabled = checkedCount === 0;
}

function openPrintConfirmModal(entries, successMessage) {
  pendingPrintMessage = successMessage;
  pendingPrintEntries = entries;
  const isSingle = processMode === "single";

  printConfirmBody.innerHTML = `
    <p class="print-confirm-note">
      ${isSingle
      ? "Review shipment details before printing."
      : "Uncheck any order/shipment to skip printing its label."
    }
    </p>
    <div class="print-confirm-list">
      ${entries
      .map(
        (e, idx) => `
            <div class="print-confirm-item">
              <div class="print-confirm-item-info">
                <div class="print-confirm-item-top">
                  <span>${escapeHtml(e.orderId)} · ${escapeHtml(e.shipmentLabel)}</span>
                  <span class="qty-pill">${e.itemCount} ${e.itemCount === 1 ? "item" : "items"}</span>
                </div>
                <div class="print-confirm-item-meta">
                  Carrier: <strong>${escapeHtml(e.carrier)}</strong> · Warehouse: ${escapeHtml(e.warehouse)}
                </div>
              </div>
              ${isSingle
            ? ""
            : `<label class="print-confirm-check-wrap" title="Uncheck to skip printing">
                      <input type="checkbox" data-print-idx="${idx}" checked />
                      <span>Print</span>
                    </label>`
          }
            </div>
          `
      )
      .join("")}
    </div>
  `;

  printConfirmBody.querySelectorAll("[data-print-idx]").forEach((cb) => {
    cb.addEventListener("change", updatePrintConfirmState);
  });

  updatePrintConfirmState();
  printConfirmBackdrop.hidden = false;
  printConfirmModal.hidden = false;
}

function closePrintConfirmModal() {
  pendingPrintMessage = "";
  pendingPrintEntries = [];
  printConfirmBackdrop.hidden = true;
  printConfirmModal.hidden = true;
}

function closePrintingStatusPopup() {
  clearTimeout(printingStepTimer);
  clearTimeout(printingCloseTimer);
  printingStatusBackdrop.hidden = true;
  printingStatusModal.hidden = true;

  if (pendingPrintedShipments.length) {
    const shipmentsByOrder = new Map();
    pendingPrintedShipments.forEach(({ orderId, shipmentId }) => {
      if (!shipmentsByOrder.has(orderId)) {
        shipmentsByOrder.set(orderId, new Set());
      }
      if (shipmentId) {
        shipmentsByOrder.get(orderId).add(shipmentId);
      }
    });
    pendingPrintedShipments = [];

    shipmentsByOrder.forEach((printedIds, orderId) => {
      const order = ORDERS.find((x) => x.id === orderId);
      if (order) {
        if (!order.printedCarriers) order.printedCarriers = {};
        printedIds.forEach((sid) => {
          const cfg = shipmentConfig.get(`${orderId}::${sid}`);
          if (cfg && cfg.carrier) {
            order.printedCarriers[sid] = cfg.carrier;
          }
        });
      }
      if (focusedOrderId === orderId) {
        printedIds.forEach((sid) => {
          const prefix = `${orderId}::${sid}::`;
          [...pickedProducts].forEach((k) => {
            if (k.startsWith(prefix)) pickedProducts.delete(k);
          });
          shipmentConfig.delete(`${orderId}::${sid}`);
          shipmentBoxes.delete(`${orderId}::${sid}`);
        });
      } else {
        deselectOrder(orderId);
      }
      if (!order) return;
      if (!Array.isArray(order.shippedShipmentIds)) {
        order.shippedShipmentIds = [];
      }
      printedIds.forEach((sid) => {
        if (!order.shippedShipmentIds.includes(sid)) {
          order.shippedShipmentIds.push(sid);
        }
      });

      const remaining = getOrderShipments(order);
      if (remaining.length === 0) {
        order.labelPrinted = true;
        order.partiallyShipped = false;
        orderClaims.delete(orderId);
        addOrderLog(orderId, {
          action: "Order Shipped",
          actor: CURRENT_PICKER,
          detail: "All shipments processed and dispatched",
          type: "shipped"
        });
      } else {
        order.partiallyShipped = true;
        addOrderLog(orderId, {
          action: "Partially Shipped",
          actor: CURRENT_PICKER,
          detail: `${printedIds.size} shipment processed, ${remaining.length} remaining`,
          type: "shipped"
        });
      }
    });
    renderOrders();
  }
}

function showPrintingStatusPopup(msg, printedShipments = []) {
  clearTimeout(printingStepTimer);
  clearTimeout(printingCloseTimer);
  pendingPrintedShipments = [...printedShipments];

  printingStatusIcon.className = "printing-status-icon is-loading";
  printingStatusIcon.innerHTML = `
    <div class="print-queue-anim" aria-hidden="true">
      <div class="print-queue-track">
        <span class="print-queue-label label-1"></span>
        <span class="print-queue-label label-2"></span>
        <span class="print-queue-label label-3"></span>
      </div>
      <div class="print-queue-printer">
        <svg width="34" height="34" viewBox="0 0 32 32" fill="none">
          <rect x="8" y="3" width="16" height="7" rx="1.5" fill="#ffffff" stroke="#2a79d2" stroke-width="1.8" />
          <rect x="4" y="10" width="24" height="12" rx="3" fill="#e8f1fa" stroke="#2a79d2" stroke-width="1.8" />
          <circle class="printer-led" cx="23" cy="14" r="1.5" fill="#2a79d2" />
          <rect x="9" y="18" width="14" height="10" rx="1.5" fill="#ffffff" stroke="#2a79d2" stroke-width="1.8" />
          <line x1="12" y1="21.5" x2="20" y2="21.5" stroke="#60a5fa" stroke-width="1.5" stroke-linecap="round" />
          <line x1="12" y1="24.5" x2="17" y2="24.5" stroke="#93c5fd" stroke-width="1.5" stroke-linecap="round" />
        </svg>
      </div>
    </div>
  `;
  printingStatusTitle.textContent = "Sending to printer...";
  printingStatusText.textContent = msg;

  printingStatusBackdrop.hidden = false;
  printingStatusModal.hidden = false;

  printingStepTimer = setTimeout(() => {
    printingStatusIcon.className = "printing-status-icon is-done";
    printingStatusIcon.innerHTML = `<svg class="printing-check-svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline class="printing-check-path" points="20 6 9 17 4 12" /></svg>`;
    printingStatusTitle.textContent = "Print Request Sent";
  }, 900);

  printingCloseTimer = setTimeout(() => {
    closePrintingStatusPopup();
  }, 2000);
}

printingStatusBackdrop.addEventListener("click", closePrintingStatusPopup);

function areAllSelectedProductsPicked() {
  const list = selectedOrders();
  if (!list.length) return false;
  return list.every((o) =>
    getOrderShipments(o).every((s) =>
      s.items.every((p) => pickedProducts.has(`${o.id}::${s.id}::${p.sku}`))
    )
  );
}

function closeAllPickedPopup() {
  clearTimeout(allPickedCloseTimer);
  allPickedBackdrop.hidden = true;
  allPickedModal.hidden = true;
  allPickedConfetti.innerHTML = "";
}

function showAllPickedPopup() {
  clearTimeout(allPickedCloseTimer);

  const colors = ["#2a79d2", "#16a34a", "#f59e0b", "#ec4899", "#8b5cf6", "#06b6d4"];
  const pieces = Array.from({ length: 36 }, (_, i) => {
    const angle = (Math.PI * 2 * i) / 36 + (Math.random() - 0.5) * 0.25;
    const dist = 120 + Math.random() * 140;
    const tx = Math.round(Math.cos(angle) * dist);
    const ty = Math.round(Math.sin(angle) * dist + 45);
    const rot = Math.round((Math.random() - 0.5) * 720);
    const delay = (Math.random() * 0.16).toFixed(2);
    const dur = (1.1 + Math.random() * 0.5).toFixed(2);
    const w = 6 + Math.round(Math.random() * 5);
    const h = 8 + Math.round(Math.random() * 7);
    const color = colors[i % colors.length];
    return `<span class="confetti-piece" style="--tx:${tx}px;--ty:${ty}px;--rot:${rot}deg;--delay:${delay}s;--dur:${dur}s;--w:${w}px;--h:${h}px;--color:${color};"></span>`;
  }).join("");

  allPickedConfetti.innerHTML = pieces;
  allPickedBackdrop.hidden = false;
  allPickedModal.hidden = false;

  allPickedCloseTimer = setTimeout(() => {
    closeAllPickedPopup();
  }, 1000);
}

allPickedBackdrop.addEventListener("click", closeAllPickedPopup);

function openClearSelectionModal() {
  const count = selected.size;
  if (!count) return;
  clearSelectionText.textContent = `This will remove ${count} selected order${count === 1 ? "" : "s"
    } from your batch and clear their tray numbers, picked items, and carrier selections.`;
  clearSelectionBackdrop.hidden = false;
  clearSelectionModal.hidden = false;
}

function closeClearSelectionModal() {
  clearSelectionBackdrop.hidden = true;
  clearSelectionModal.hidden = true;
}

closeClearSelectionBtn.addEventListener("click", closeClearSelectionModal);
cancelClearSelectionBtn.addEventListener("click", closeClearSelectionModal);
clearSelectionBackdrop.addEventListener("click", closeClearSelectionModal);
confirmClearSelectionBtn.addEventListener("click", () => {
  clearAllSelectedOrders();
  closeClearSelectionModal();
  renderOrders();
});

closePrintConfirmBtn.addEventListener("click", closePrintConfirmModal);
cancelPrintConfirmBtn.addEventListener("click", closePrintConfirmModal);
printConfirmBackdrop.addEventListener("click", closePrintConfirmModal);
confirmPrintBtn.addEventListener("click", () => {
  const selectedEntries =
    processMode === "single"
      ? [...pendingPrintEntries]
      : [...printConfirmBody.querySelectorAll("[data-print-idx]:checked")]
        .map((cb) => pendingPrintEntries[Number(cb.dataset.printIdx)])
        .filter(Boolean);

  const printedCount = selectedEntries.length;
  const skippedCount = pendingPrintEntries.length - printedCount;

  if (printedCount === 0) return;

  const msg =
    skippedCount > 0
      ? `Printing labels for ${printedCount} shipment${printedCount === 1 ? "" : "s"
      } (${skippedCount} skipped).`
      : pendingPrintMessage ||
      `Printing labels for ${printedCount} shipment${printedCount === 1 ? "" : "s"
      }.`;

  const printedShipments = selectedEntries.map((entry) => {
    addOrderLog(entry.orderId, {
      action: "Label Print Requested",
      actor: CURRENT_PICKER,
      detail: `${entry.shipmentLabel} · ${entry.carrier} (${entry.warehouse})`,
      type: "print"
    });
    return {
      orderId: entry.orderId,
      shipmentId: entry.shipmentId
    };
  });

  closePrintConfirmModal();
  showPrintingStatusPopup(msg, printedShipments);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (mergeStatusModal && !mergeStatusModal.hidden) {
      closeMergeStatusPopup();
    } else if (mergeConfirmModal && !mergeConfirmModal.hidden) {
      closeMergeConfirmModal();
    } else if (mergeModal && !mergeModal.hidden) {
      closeMergeModal();
    } else if (!clearSelectionModal.hidden) {
      closeClearSelectionModal();
    } else if (!allPickedModal.hidden) {
      closeAllPickedPopup();
    } else if (!printingStatusModal.hidden) {
      closePrintingStatusPopup();
    } else if (!printConfirmModal.hidden) {
      closePrintConfirmModal();
    } else if (!mobileFilterModal.hidden) {
      closeMobileFilterModal();
    } else if (!assignModal.hidden) {
      closeAssignModal();
    } else if (!allProductsModal.hidden) {
      closeAllProductsModal();
    } else if (!orderDetailOffcanvas.hidden) {
      closeOrderDetail();
    } else if (!channelFilterMenu.hidden || !assigneeFilterMenu.hidden) {
      channelFilterMenu.hidden = true;
      channelFilterBtn.setAttribute("aria-expanded", "false");
      assigneeFilterMenu.hidden = true;
      assigneeFilterBtn.setAttribute("aria-expanded", "false");
    } else if (focusedOrderId) {
      if (processMode === "single") {
        clearSingleSelectionOnly();
        focusedOrderId = null;
        renderOrders();
      } else {
        focusedOrderId = null;
        renderRight();
      }
    } else if (document.body.classList.contains("is-content-fullscreen")) {
      setContentFullscreen(false);
    }
  }
});

mobileSelectedFab.addEventListener("click", () => {
  pickingMode = false;
  document.body.classList.add("show-details");
  renderRight();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

mobileBackBtn.addEventListener("click", () => {
  activeView = null;
  document.body.classList.remove("show-details");
  renderRight();
});

pageNumbers.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-page]");
  if (!btn) return;
  state.page = Number(btn.dataset.page);
  renderOrders();
});

prevPageBtn.addEventListener("click", () => {
  if (state.page > 1) {
    state.page -= 1;
    renderOrders();
  }
});

nextPageBtn.addEventListener("click", () => {
  const totalPages = Math.max(1, Math.ceil(getFilteredOrders().length / state.perPage));
  if (state.page < totalPages) {
    state.page += 1;
    renderOrders();
  }
});

perPageSelect.addEventListener("change", (event) => {
  state.perPage = Number(event.target.value);
  state.page = 1;
  renderOrders();
});

function openAssignModal(target) {
  assignTargetOrderIds = Array.isArray(target) ? target : [target];
  const isBulk = assignTargetOrderIds.length > 1;
  const current = isBulk ? "Me" : getOrderAssignee(assignTargetOrderIds[0]);
  assignModalSubtitle.textContent = isBulk
    ? `Assigning ${assignTargetOrderIds.length} selected orders`
    : `Order ${assignTargetOrderIds[0]}`;
  assignSelect.innerHTML = ASSIGNEE_OPTIONS.map(
    (name) =>
      `<option value="${escapeHtml(name)}" ${name === current ? "selected" : ""
      }>${escapeHtml(name)}</option>`
  ).join("");
  assignBackdrop.hidden = false;
  assignModal.hidden = false;
}

function closeAssignModal() {
  assignTargetOrderIds = [];
  assignBackdrop.hidden = true;
  assignModal.hidden = true;
}

closeAssignModalBtn.addEventListener("click", closeAssignModal);
cancelAssignBtn.addEventListener("click", closeAssignModal);
assignBackdrop.addEventListener("click", closeAssignModal);
saveAssignBtn.addEventListener("click", () => {
  if (!assignTargetOrderIds.length) return;
  const nextAssignee = assignSelect.value;
  assignTargetOrderIds.forEach((orderId) => {
    orderAssignees.set(orderId, nextAssignee);
  });
  const msg =
    assignTargetOrderIds.length === 1
      ? `Order ${assignTargetOrderIds[0]} assigned to ${nextAssignee}.`
      : `${assignTargetOrderIds.length} orders assigned to ${nextAssignee}.`;
  toast(msg);
  closeAssignModal();
  renderOrders();
  if (activeView) renderOrderDetail();
});

function getTodayIsoDate() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function initFulfilledDateRange() {
  const todayIso = getTodayIsoDate();
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 6);
  const weekAgoIso = `${weekAgo.getFullYear()}-${String(weekAgo.getMonth() + 1).padStart(2, "0")}-${String(weekAgo.getDate()).padStart(2, "0")}`;

  fulfilledStartDate.max = todayIso;
  fulfilledEndDate.max = todayIso;
  fulfilledStartDate.value = weekAgoIso;
  fulfilledEndDate.value = todayIso;
}

function updateFulfilledCount() {
  const key = fulfilledDateFilter.value;
  const isCustom = key === "custom";
  fulfilledDateRange.hidden = !isCustom;

  if (!isCustom) {
    fulfilledCount.textContent = FULFILLED_BY_DATE[key] ?? 15;
    return;
  }

  const todayIso = getTodayIsoDate();
  let start = fulfilledStartDate.value || todayIso;
  let end = fulfilledEndDate.value || todayIso;

  if (start > todayIso) start = todayIso;
  if (end > todayIso) end = todayIso;
  if (start > end) end = start;

  fulfilledStartDate.value = start;
  fulfilledEndDate.value = end;

  if (start === todayIso && end === todayIso) {
    fulfilledCount.textContent = 15;
    return;
  }

  const diffDays =
    Math.round((new Date(end) - new Date(start)) / (1000 * 60 * 60 * 24)) + 1;
  fulfilledCount.textContent = Math.max(1, diffDays * 14 + 1);
}

fulfilledDateFilter.addEventListener("change", updateFulfilledCount);
fulfilledStartDate.addEventListener("change", updateFulfilledCount);
fulfilledEndDate.addEventListener("change", updateFulfilledCount);

initFulfilledDateRange();
function updateMobileFilterUI() {
  const chips = [];
  state.channels.forEach((name) => {
    chips.push({ type: "channel", value: name, label: `Channel: ${name}` });
  });
  if (state.dateSort === "desc") {
    chips.push({ type: "dateSort", label: "Date: Newest first" });
  }
  if (state.partialOnly) {
    chips.push({ type: "partial", label: "Partially shipped" });
  }
  if (state.addressIssueOnly) {
    chips.push({ type: "addressIssue", label: "Address issue" });
  }
  state.assignees.forEach((name) => {
    chips.push({ type: "assignee", value: name, label: `Claimed: ${name}` });
  });
  state.fulfillmentStatuses.forEach((status) => {
    chips.push({ type: "fulfillment", value: status, label: status });
  });

  mobileFilterCount.textContent = chips.length;
  mobileFilterCount.hidden = chips.length === 0;

  if (!chips.length) {
    activeFilterChips.hidden = true;
    activeFilterChips.innerHTML = "";
    return;
  }

  activeFilterChips.hidden = false;
  activeFilterChips.innerHTML = chips
    .map(
      (c) => `
        <button
          type="button"
          class="filter-chip"
          data-chip-type="${escapeHtml(c.type)}"
          data-chip-value="${escapeHtml(c.value || "")}"
          aria-label="Remove ${escapeHtml(c.label)}"
        >
          <span>${escapeHtml(c.label)}</span>
          <span aria-hidden="true">&times;</span>
        </button>
      `
    )
    .join("");

  activeFilterChips.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.onclick = () => {
      const type = chip.dataset.chipType;
      const val = chip.dataset.chipValue;
      if (type === "channel") {
        state.channels.delete(val);
        renderChannelFilter();
      } else if (type === "dateSort") {
        state.dateSort = "asc";
        dateSortFilter.value = "asc";
        syncSelectStyle(dateSortFilter);
      } else if (type === "partial") {
        state.partialOnly = false;
        partialFilter.checked = false;
      } else if (type === "addressIssue") {
        state.addressIssueOnly = false;
        addressIssueFilter.checked = false;
      } else if (type === "assignee") {
        state.assignees.delete(val);
        renderAssigneeFilter();
      } else if (type === "fulfillment") {
        state.fulfillmentStatuses.delete(val);
        renderFulfillmentFilter();
      }
      state.page = 1;
      renderOrders();
    };
  });
}

function openMobileFilterModal() {
  mobileChannelCheckboxes.innerHTML = CHANNEL_OPTIONS.map(
    (name) => `
      <label class="multi-select-option">
        <input
          type="checkbox"
          value="${escapeHtml(name)}"
          data-mobile-channel="${escapeHtml(name)}"
          ${state.channels.has(name) ? "checked" : ""}
        />
        <span>${escapeHtml(name)}</span>
      </label>
    `
  ).join("");
  mobileDateSortFilter.value = state.dateSort;
  mobilePartialFilter.checked = state.partialOnly;
  mobileAddressIssueFilter.checked = state.addressIssueOnly;
  mobileAssigneeCheckboxes.innerHTML = ASSIGNEE_OPTIONS.map(
    (name) => `
      <label class="multi-select-option">
        <input
          type="checkbox"
          value="${escapeHtml(name)}"
          data-mobile-assignee="${escapeHtml(name)}"
          ${state.assignees.has(name) ? "checked" : ""}
        />
        <span>${escapeHtml(name)}</span>
      </label>
    `
  ).join("");
  if (mobileFulfillmentCheckboxes) {
    mobileFulfillmentCheckboxes.innerHTML = FULFILLMENT_STATUS_OPTIONS.map(
      (status) => `
        <label class="multi-select-option">
          <input
            type="checkbox"
            value="${escapeHtml(status)}"
            data-mobile-fulfillment="${escapeHtml(status)}"
            ${state.fulfillmentStatuses.has(status) ? "checked" : ""}
          />
          <span>${escapeHtml(status)}</span>
        </label>
      `
    ).join("");
  }
  mobileFilterBackdrop.hidden = false;
  mobileFilterModal.hidden = false;
}

function closeMobileFilterModal() {
  mobileFilterBackdrop.hidden = true;
  mobileFilterModal.hidden = true;
}

mobileFiltersBtn.addEventListener("click", openMobileFilterModal);
closeMobileFilterBtn.addEventListener("click", closeMobileFilterModal);
mobileFilterBackdrop.addEventListener("click", closeMobileFilterModal);

mobileFilterClearBtn.addEventListener("click", () => {
  mobileChannelCheckboxes
    .querySelectorAll("[data-mobile-channel]")
    .forEach((cb) => {
      cb.checked = false;
    });
  mobileDateSortFilter.value = "asc";
  mobilePartialFilter.checked = false;
  mobileAddressIssueFilter.checked = false;
  mobileAssigneeCheckboxes
    .querySelectorAll("[data-mobile-assignee]")
    .forEach((cb) => {
      cb.checked = false;
    });
  if (mobileFulfillmentCheckboxes) {
    mobileFulfillmentCheckboxes
      .querySelectorAll("[data-mobile-fulfillment]")
      .forEach((cb) => {
        cb.checked = false;
      });
  }
});

mobileFilterApplyBtn.addEventListener("click", () => {
  state.channels.clear();
  mobileChannelCheckboxes
    .querySelectorAll("[data-mobile-channel]:checked")
    .forEach((cb) => {
      state.channels.add(cb.value);
    });
  state.dateSort = mobileDateSortFilter.value;
  state.partialOnly = mobilePartialFilter.checked;
  state.addressIssueOnly = mobileAddressIssueFilter.checked;
  state.assignees.clear();
  mobileAssigneeCheckboxes
    .querySelectorAll("[data-mobile-assignee]:checked")
    .forEach((cb) => {
      state.assignees.add(cb.value);
    });
  state.fulfillmentStatuses.clear();
  if (mobileFulfillmentCheckboxes) {
    mobileFulfillmentCheckboxes
      .querySelectorAll("[data-mobile-fulfillment]:checked")
      .forEach((cb) => {
        state.fulfillmentStatuses.add(cb.value);
      });
  }
  state.page = 1;

  partialFilter.checked = state.partialOnly;
  addressIssueFilter.checked = state.addressIssueOnly;
  dateSortFilter.value = state.dateSort;
  syncSelectStyle(dateSortFilter);
  renderChannelFilter();
  renderAssigneeFilter();
  renderFulfillmentFilter();

  closeMobileFilterModal();
  renderOrders();
});

const VIEW_LABELS = {
  ready: "New Orders",
  shipped: "Shipped Orders",
  "on-hold": "On Hold Orders",
  kitting: "Kitting Orders",
  pickup: "Pickup Orders"
};

sideMenuNav.querySelectorAll("[data-order-view]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const view = btn.dataset.orderView;
    state.orderView = view;
    state.page = 1;
    sideMenuNav.querySelectorAll("[data-order-view]").forEach((item) => {
      const active = item.dataset.orderView === view;
      item.classList.toggle("is-active", active);
      if (active) {
        item.setAttribute("aria-current", "page");
      } else {
        item.removeAttribute("aria-current");
      }
    });
    const label = VIEW_LABELS[view] || "Ready to Ship";
    pageTitle.textContent = label;
    breadcrumbCurrent.textContent = label;
    renderOrders();
  });
});

function setContentFullscreen(enabled) {
  document.body.classList.toggle("is-content-fullscreen", enabled);
  if (fullscreenContentBtn) {
    fullscreenContentBtn.setAttribute("aria-pressed", String(enabled));
    const label = enabled ? "Exit full screen" : "Expand main content full screen";
    fullscreenContentBtn.title = label;
    fullscreenContentBtn.setAttribute("aria-label", label);
  }
}

if (fullscreenContentBtn) {
  fullscreenContentBtn.addEventListener("click", () => {
    const next = !document.body.classList.contains("is-content-fullscreen");
    setContentFullscreen(next);
  });
}

function syncProcessModeUIAndUrl() {
  document.body.classList.toggle("is-single-mode", processMode === "single");
  if (processModeToggle) {
    processModeToggle.querySelectorAll("[data-process-mode]").forEach((b) => {
      const active = b.dataset.processMode === processMode;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
  }
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("mode", processMode === "batch" ? "batch" : "individual");
    window.history.replaceState(null, "", url.toString());
  } catch {
    // ignore history errors
  }
}

if (processModeToggle) {
  processModeToggle.querySelectorAll("[data-process-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.processMode;
      if (!mode || mode === processMode) return;
      processMode = mode;
      syncProcessModeUIAndUrl();
      clearAllSelectedOrders();
      mergeSelected.clear();
      focusedOrderId = null;
      pickingMode = false;
      renderOrders();
    });
  });
}

function openMergeModal() {
  const ordersToMerge = getMergeSelectedOrders();
  if (ordersToMerge.length < 2) return;
  const customerName = ordersToMerge[0].recipient;
  if (!ordersToMerge.every((o) => o.recipient === customerName)) {
    toast("Selected orders must belong to the same customer to merge.");
    return;
  }

  if (!selectedMergeAddressOrderId || !ordersToMerge.some((o) => o.id === selectedMergeAddressOrderId)) {
    selectedMergeAddressOrderId = ordersToMerge[0].id;
  }
  const canRemoveOrder = ordersToMerge.length > 2;
  const orderIdsText = ordersToMerge.map((o) => o.id).join(", ");
  const channelsText = [...new Set(ordersToMerge.map((o) => o.channel))].join(" + ");
  const warehousesText = [...new Set(ordersToMerge.map((o) => o.warehouse))].join(", ");
  const totalQty = ordersToMerge.reduce(
    (sum, o) => sum + o.items.reduce((iSum, item) => iSum + item.qty, 0),
    0
  );

  const combinedItemsMap = new Map();
  ordersToMerge.forEach((o) => {
    o.items.forEach((item) => {
      const existing = combinedItemsMap.get(item.sku);
      if (existing) {
        existing.qty += item.qty;
        if (!existing.sources.includes(o.id)) {
          existing.sources.push(o.id);
        }
      } else {
        combinedItemsMap.set(item.sku, {
          name: item.name,
          sku: item.sku,
          qty: item.qty,
          sources: [o.id]
        });
      }
    });
  });

  const customerInitials = customerName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  mergeModalSubtitle.textContent = `${ordersToMerge.length} orders for ${customerName} will be combined into a single shipment pack`;

  mergeModalBody.innerHTML = `
    <div class="merge-summary-bar">
      <div class="merge-summary-customer">
        <span class="merge-customer-avatar" aria-hidden="true">${escapeHtml(customerInitials)}</span>
        <div class="merge-summary-item">
          <span class="merge-summary-label">Customer</span>
          <span class="merge-summary-value">${escapeHtml(customerName)}</span>
        </div>
      </div>
      <div class="merge-summary-item">
        <span class="merge-summary-label">Orders (${ordersToMerge.length})</span>
        <div class="merge-summary-pills">
          ${ordersToMerge.map((o) => `<span class="merge-summary-pill">${escapeHtml(o.id)}</span>`).join("")}
        </div>
      </div>
      <div class="merge-summary-item">
        <span class="merge-summary-label">Channels</span>
        <span class="merge-summary-value">${escapeHtml(channelsText)}</span>
      </div>
      <div class="merge-summary-item">
        <span class="merge-summary-label">Total Pack</span>
        <span class="merge-summary-value">${totalQty} ${totalQty === 1 ? "item" : "items"}</span>
      </div>
      <div class="merge-summary-item">
        <span class="merge-summary-label">Warehouse</span>
        <span class="merge-summary-value">${escapeHtml(warehousesText)}</span>
      </div>
    </div>

    <div>
      <h3 class="merge-section-title">Compare Orders &amp; Select Shipping Address</h3>
      <div class="merge-address-grid">
        ${ordersToMerge
      .map((o) => {
        const meta = getOrderDetailsMeta(o);
        const addr = meta.shippingAddress;
        const isChosen = o.id === selectedMergeAddressOrderId;
        const orderItemCount = o.items.reduce((sum, item) => sum + item.qty, 0);
        return `
              <label class="merge-address-col ${isChosen ? "is-selected" : ""}" data-merge-addr-id="${escapeHtml(o.id)}">
                <div class="merge-address-col-head">
                  <div class="merge-address-radio-wrap">
                    <input type="radio" name="mergeAddressChoice" value="${escapeHtml(o.id)}" ${isChosen ? "checked" : ""} />
                    <div class="merge-col-id-group">
                      <span class="merge-col-order-id">${escapeHtml(o.id)}</span>
                      <span class="merge-col-order-date">${escapeHtml(o.received)}</span>
                    </div>
                  </div>
                  <span class="merge-col-head-right">
                    <span class="merge-address-channel">${escapeHtml(o.channel)}</span>
                    ${canRemoveOrder
            ? `<button type="button" class="merge-col-remove-btn" data-merge-remove="${escapeHtml(o.id)}" title="Remove ${escapeHtml(o.id)} from merge">Remove</button>`
            : ""
          }
                  </span>
                </div>
                <div class="merge-address-section">
                  <div class="merge-address-section-head">
                    <span class="merge-col-products-title">Shipping Address</span>
                    ${isChosen ? `<span class="merge-selected-badge">Selected</span>` : ""}
                  </div>
                  <div class="merge-address-lines">
                    <div class="merge-address-name">${escapeHtml(o.recipient)}</div>
                    <div>${escapeHtml(addr.line1)}${addr.line2 ? `, ${escapeHtml(addr.line2)}` : ""}</div>
                    <div>${escapeHtml(addr.cityStateZip)}</div>
                    <div>${escapeHtml(addr.country)}</div>
                    <div class="merge-address-phone">${escapeHtml(addr.phone)}</div>
                  </div>
                </div>
                <div class="merge-col-products">
                  <div class="merge-col-products-title">Products (${orderItemCount} ${orderItemCount === 1 ? "item" : "items"})</div>
                  <div class="merge-items-list">
                    ${o.items
            .map(
              (item) => `
                          <div class="merge-item-row">
                            <div class="merge-item-info">
                              <span class="merge-item-name">${escapeHtml(item.name)}</span>
                              <span class="merge-item-meta">${escapeHtml(item.sku)}</span>
                            </div>
                            <span class="merge-item-qty">&times;${item.qty}</span>
                          </div>
                        `
            )
            .join("")}
                  </div>
                </div>
              </label>
            `;
      })
      .join("")}
      </div>
    </div>
  `;

  mergeModalBody.querySelectorAll('input[name="mergeAddressChoice"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      selectedMergeAddressOrderId = radio.value;
      mergeModalBody.querySelectorAll(".merge-address-col").forEach((col) => {
        const isNowSelected = col.dataset.mergeAddrId === selectedMergeAddressOrderId;
        col.classList.toggle("is-selected", isNowSelected);
        const head = col.querySelector(".merge-address-section-head");
        if (head) {
          const existingBadge = head.querySelector(".merge-selected-badge");
          if (isNowSelected && !existingBadge) {
            const badge = document.createElement("span");
            badge.className = "merge-selected-badge";
            badge.textContent = "Selected";
            head.appendChild(badge);
          } else if (!isNowSelected && existingBadge) {
            existingBadge.remove();
          }
        }
      });
    });
  });

  mergeModalBody.querySelectorAll("[data-merge-remove]").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const removeId = btn.dataset.mergeRemove;
      if (!removeId || mergeSelected.size <= 2) return;
      mergeSelected.delete(removeId);
      renderOrders();
      openMergeModal();
    });
  });

  mergeBackdrop.hidden = false;
  mergeModal.hidden = false;
}

function closeMergeModal() {
  if (!mergeBackdrop || !mergeModal) return;
  mergeBackdrop.hidden = true;
  mergeModal.hidden = true;
}

if (assignToSelect) {
  const otherUsers = ASSIGNEE_OPTIONS.filter((u) => u !== "Unclaimed" && u !== CURRENT_PICKER);
  assignToSelect.innerHTML = [
    `<option value="">Assign to...</option>`,
    ...otherUsers.map((name) => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`)
  ].join("");

  assignToSelect.addEventListener("change", () => {
    const targetUser = assignToSelect.value;
    if (!targetUser) return;
    const targetIds = processMode === "single" ? Array.from(mergeSelected) : Array.from(selected);
    if (!targetIds.length) {
      assignToSelect.value = "";
      return;
    }

    targetIds.forEach((orderId) => {
      claimOrder(orderId, targetUser, { assigned: true });
      if (processMode === "batch" && selected.has(orderId)) {
        deselectOrder(orderId);
      }
    });

    if (processMode === "single") {
      mergeSelected.clear();
    }
    assignToSelect.value = "";
    renderOrders();
    toast(
      targetIds.length === 1
        ? `Order ${targetIds[0]} assigned to ${targetUser}.`
        : `${targetIds.length} orders assigned to ${targetUser}.`
    );
  });
}

if (mergeOrdersBtn) {
  mergeOrdersBtn.addEventListener("click", openMergeModal);
}
if (closeMergeModalBtn) {
  closeMergeModalBtn.addEventListener("click", closeMergeModal);
}
if (cancelMergeBtn) {
  cancelMergeBtn.addEventListener("click", closeMergeModal);
}
if (mergeBackdrop) {
  mergeBackdrop.addEventListener("click", closeMergeModal);
}
let mergeStepTimer = null;
let mergeCloseTimer = null;

function closeMergeStatusPopup() {
  clearTimeout(mergeStepTimer);
  clearTimeout(mergeCloseTimer);
  if (!mergeStatusBackdrop || !mergeStatusModal) return;
  mergeStatusBackdrop.hidden = true;
  mergeStatusModal.hidden = true;
}

function showMergeStatusPopup(sourceCount, mergedId, onComplete) {
  if (!mergeStatusBackdrop || !mergeStatusModal) {
    if (onComplete) onComplete();
    return;
  }
  clearTimeout(mergeStepTimer);
  clearTimeout(mergeCloseTimer);

  mergeStatusIcon.className = "printing-status-icon is-loading";
  mergeStatusIcon.innerHTML = `
    <div class="merge-anim-stage">
      <span class="merge-box merge-box-left"></span>
      <span class="merge-box merge-box-right"></span>
    </div>
  `;
  mergeStatusTitle.textContent = "Merging orders...";
  mergeStatusText.textContent = `Combining ${sourceCount} orders into ${mergedId}`;
  mergeProgressFill.classList.remove("is-done");
  mergeProgressFill.style.width = "0%";

  mergeStatusBackdrop.hidden = false;
  mergeStatusModal.hidden = false;

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      mergeProgressFill.style.width = "82%";
    });
  });

  mergeStepTimer = setTimeout(() => {
    if (onComplete) onComplete();
    mergeProgressFill.style.width = "100%";
    mergeProgressFill.classList.add("is-done");
    mergeStatusIcon.className = "printing-status-icon is-done merge-done-pulse";
    mergeStatusIcon.innerHTML = `<svg class="printing-check-svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline class="printing-check-path" points="20 6 9 17 4 12" /></svg>`;
    mergeStatusTitle.textContent = "Orders Merged!";
    mergeStatusText.textContent = `${sourceCount} orders packed together as ${mergedId}`;
  }, 950);

  mergeCloseTimer = setTimeout(() => {
    closeMergeStatusPopup();
  }, 2200);
}

if (mergeStatusBackdrop) {
  mergeStatusBackdrop.addEventListener("click", closeMergeStatusPopup);
}

function closeMergeConfirmModal() {
  if (!mergeConfirmBackdrop || !mergeConfirmModal) return;
  mergeConfirmBackdrop.hidden = true;
  mergeConfirmModal.hidden = true;
}

function openMergeConfirmModal() {
  const ordersToMerge = getMergeSelectedOrders();
  if (ordersToMerge.length < 2) {
    closeMergeModal();
    return;
  }
  const primaryOrder = ordersToMerge[0];
  const addrSourceOrder =
    ordersToMerge.find((o) => o.id === selectedMergeAddressOrderId) || primaryOrder;
  const orderIdsText = ordersToMerge.map((o) => o.id).join(", ");
  if (mergeConfirmText) {
    mergeConfirmText.textContent = `Merge ${ordersToMerge.length} orders (${orderIdsText}) for ${primaryOrder.recipient} using the shipping address from ${addrSourceOrder.id}?`;
  }
  mergeConfirmBackdrop.hidden = false;
  mergeConfirmModal.hidden = false;
}

function executeOrderMerge() {
  const ordersToMerge = getMergeSelectedOrders();
  if (ordersToMerge.length < 2) {
    closeMergeConfirmModal();
    closeMergeModal();
    return;
  }

  const primaryOrder = ordersToMerge[0];
  const addrSourceOrder =
    ordersToMerge.find((o) => o.id === selectedMergeAddressOrderId) || primaryOrder;
  const chosenAddress = { ...getOrderDetailsMeta(addrSourceOrder).shippingAddress };

  const mergedItemsMap = new Map();
  ordersToMerge.forEach((o) => {
    o.items.forEach((item) => {
      const existing = mergedItemsMap.get(item.sku);
      if (existing) {
        existing.qty += item.qty;
      } else {
        mergedItemsMap.set(item.sku, { ...item });
      }
    });
  });
  const mergedItems = Array.from(mergedItemsMap.values());
  const totalQty = mergedItems.reduce((sum, i) => sum + i.qty, 0);
  const mergedId = `MRG-${primaryOrder.id.replace(/^#/, "")}`;

  const mergedOrder = {
    id: mergedId,
    channel: [...new Set(ordersToMerge.map((o) => o.channel))].join(" + "),
    received: primaryOrder.received,
    recipient: primaryOrder.recipient,
    destination: addrSourceOrder.destination,
    itemsLabel: `${totalQty} ${totalQty === 1 ? "item" : "items"}`,
    itemsDetail: mergedItems.map((i) => i.name).join(" · "),
    items: mergedItems,
    warehouse: primaryOrder.warehouse,
    merchant: primaryOrder.merchant,
    stage: "Packing",
    shipper: "Not assigned",
    tracking: "",
    shipBy: primaryOrder.shipBy,
    shippingAddress: chosenAddress,
    notes: `Merged from orders: ${ordersToMerge.map((o) => o.id).join(", ")}`,
    mergedFromOrders: ordersToMerge.map((o) => ({
      ...o,
      items: o.items.map((item) => ({ ...item }))
    }))
  };

  const mergedIdsSet = new Set(ordersToMerge.map((o) => o.id));
  closeMergeConfirmModal();
  closeMergeModal();

  showMergeStatusPopup(ordersToMerge.length, mergedId, () => {
    for (let i = ORDERS.length - 1; i >= 0; i -= 1) {
      if (mergedIdsSet.has(ORDERS[i].id)) {
        ORDERS.splice(i, 1);
      }
    }
    ORDERS.unshift(mergedOrder);
    orderAddressOverrides.set(mergedId, chosenAddress);

    addOrderLog(mergedId, {
      action: "Merged Orders",
      actor: CURRENT_PICKER,
      detail: `Combined ${ordersToMerge.map((o) => o.id).join(", ")} into ${mergedId} using address from ${addrSourceOrder.id}`,
      type: "received"
    });

    mergeSelected.clear();
    updateFulfilledCount();
    renderChannelFilter();
    renderOrders();
  });
}

if (closeMergeConfirmBtn) {
  closeMergeConfirmBtn.addEventListener("click", closeMergeConfirmModal);
}
if (cancelMergeConfirmBtn) {
  cancelMergeConfirmBtn.addEventListener("click", closeMergeConfirmModal);
}
if (mergeConfirmBackdrop) {
  mergeConfirmBackdrop.addEventListener("click", closeMergeConfirmModal);
}
if (confirmMergeActionBtn) {
  confirmMergeActionBtn.addEventListener("click", executeOrderMerge);
}

if (confirmMergeBtn) {
  confirmMergeBtn.addEventListener("click", openMergeConfirmModal);
}

setInterval(() => {
  let expiredAny = false;
  orderClaims.forEach((claim, orderId) => {
    if (Date.now() - claim.claimedAt >= CLAIM_DURATION_MS) {
      orderClaims.delete(orderId);
      expiredAny = true;
    }
  });
  if (expiredAny || orderClaims.size > 0) {
    renderOrders();
  }
}, 30000);

syncProcessModeUIAndUrl();
applyFiltersFromUrl();
updateFulfilledCount();
renderChannelFilter();
renderAssigneeFilter();
renderFulfillmentFilter();
renderOrders();
