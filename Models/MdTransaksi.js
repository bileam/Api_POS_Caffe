const mongoose = require("mongoose");

const NewSchema = new mongoose.Schema(
  {
    customer_name: {
      type: String,
      required: true,
      trim: true,
    },
    total: {
      type: Number,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true, // otomatis membuat createdAdd dan updateat
  }
);

module.exports = mongoose.model("MdTransaksi", NewSchema);
