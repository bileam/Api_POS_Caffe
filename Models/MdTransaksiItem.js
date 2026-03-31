const mongoose = require("mongoose");

const NewTransaksiItem = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  qty: {
    type: Number,
    required: true,
    min: 1,
  },
  price_at_transaction: {
    type: Number,
    required: true,
  },
  transaksi_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "MdTransaksi",
    required: true,
  },

  product_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true,
  },
  subtotal: {
    type: Number,
  },
});

module.exports = mongoose.model("MdTransaksiItem", NewTransaksiItem);
