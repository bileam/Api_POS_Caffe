const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    stock: {
      type: Number,
      required: true,
      default: 0,
    },
    //   relasi database
    category_id: {
      type: mongoose.Schema.Types.ObjectId, //type object
      ref: "Category", // relasi ke category
      required: true,
    },

    //   url gambar
    image: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true, // otomatis membuat createdAdd dan updateat
  }
);

module.exports = mongoose.model("Product", ProductSchema);
