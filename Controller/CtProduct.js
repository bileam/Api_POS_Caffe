const Product = require("../Models/MdProduct");

// post
const AddProduct = async (req, res) => {
  try {
    const { name, price, stock, category_id, image } = req.body;
    //   validasi
    if (!name || !price || !stock) {
      return res.status(400).json({
        message: "semua data harus di isi",
      });
    }

    // jika produk sudah ada
    const existing = await Product.findOne({ name });
    if (existing) {
      return res.status(400).json({
        message: "Product Sudah ada",
      });
    }

    const newProduct = await Product({
      name,
      price,
      stock,
      category_id,
      image,
    });

    const saveProduct = await newProduct.save();
    res.status(201).json({
      message: "Product berhasil disimpan",
      data: saveProduct,
    });
  } catch (error) {
    res.status(500).json({
      message: "terjadi masalah dengan server, silakan coba lagi beberapa saat",
      error: error.message,
    });
  }
};
// get
const get = async (req, res) => {
  try {
    const ProductData = await Product.find()
      .populate("category_id", "name")
      .sort({ createdAt: -1 });

    if (Product === 0) {
      return res.status(404).json({
        message: "tidak ada product",
      });
    }

    res.status(200).json({
      message: "berhasil mengambil Data",
      total: ProductData.length,
      data: ProductData,
    });
  } catch (error) {}
};

// getbyid

// delete

// update

module.exports = { AddProduct, get };
