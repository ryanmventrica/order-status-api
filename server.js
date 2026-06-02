const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ── Fake order database ──────────────────────────────────────────────
const orders = {
  "ACM-HG72-TP91-01": {
    reference: "ACM-HG72-TP91-01",
    customerName: "Sarah Thompson",
    status: "confirmed",
    items: ["Wireless Headphones x1", "USB-C Cable x2"],
    total: "£89.97",
    orderDate: "2026-05-28",
    estimatedDelivery: "2026-06-05",
    shippingAddress: "14 King Street, Manchester, M2 4WQ",
  },
  "ACM-LR58-QW34-02": {
    reference: "ACM-LR58-QW34-02",
    customerName: "James Carter",
    status: "processing",
    items: ["Running Shoes - Size 10 x1"],
    total: "£124.99",
    orderDate: "2026-06-01",
    estimatedDelivery: "2026-06-08",
    shippingAddress: "7 Queens Road, Leeds, LS1 3AB",
  },
  "ACM-BN44-XK87-03": {
    reference: "ACM-BN44-XK87-03",
    customerName: "Emily Nguyen",
    status: "shipped",
    items: ["Desk Lamp x1", "Notebook Set x3"],
    total: "£56.50",
    orderDate: "2026-05-25",
    estimatedDelivery: "2026-06-03",
    trackingNumber: "RM9283746501GB",
    shippingAddress: "22 Park Avenue, Birmingham, B1 1AA",
  },
  "ACM-DV09-MZ63-04": {
    reference: "ACM-DV09-MZ63-04",
    customerName: "David Okonkwo",
    status: "cancelled",
    items: ["Bluetooth Speaker x1"],
    total: "£45.00",
    orderDate: "2026-05-20",
    cancellationReason: "Customer requested cancellation",
    refundStatus: "Refund processed – 3-5 business days",
    shippingAddress: "3 Elm Close, Bristol, BS1 5QD",
  },
};

// ── GET /api/order/:reference ────────────────────────────────────────
app.get("/api/order/:reference", (req, res) => {
  const ref = req.params.reference.toUpperCase();
  const order = orders[ref];

  if (!order) {
    return res.status(404).json({
      success: false,
      message: `No order found for reference "${ref}". Please check and try again.`,
    });
  }

  return res.json({
    success: true,
    order,
  });
});

// ── Health check ─────────────────────────────────────────────────────
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// ── Start server ─────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Order API running → http://localhost:${PORT}`);
  console.log(`Try: http://localhost:${PORT}/api/order/ACM-HG72-TP91-01`);
});
