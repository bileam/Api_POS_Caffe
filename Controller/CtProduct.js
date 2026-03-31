const Product = require("../Models/MdProduct");

// post
const AddProduct = async (req, res) => {
  try {
    const { name, price, stock, category_id } = req.body;
    let imageUrl = null;
    //   validasi
    if (req.file) {
      imageUrl = `http://localhost:3000/uploads/products/${req.file.filename}`;
    }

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
      image: imageUrl,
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
const getByid = async (req, res) => {
  try {
    const { id } = req.params;

    // if (!mongoose.Types.ObjectId.isValid(id)) {
    //   return res.status(400).json({
    //     message: "id tidak valid",
    //   });
    // }

    const ProdukByid = await Product.findById(id);
    if (!ProdukByid) {
      return res.status(404).json({
        message: "tidak ada data",
      });
    }
    res.status(200).json({
      message: "berhasil mengambil data",
      data: ProdukByid,
    });
  } catch (error) {
    res.status(505).json({
      message: "terjadi kesalahan pada server",
      error: error.message,
    });
  }
};

// delete
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const produckData = await Product.findByIdAndDelete(id);
    if (!produckData) {
      return res.status(404).json({
        message: "tidak memiliki data",
      });
    }
    res.status(201).json({
      message: "data berhasil di hapus",
      data: produckData,
    });
  } catch (error) {
    res.status(505).json({
      message: "terjadi masalah pada server, coba beberapa saat lagi",
      error: error.message,
    });
  }
};

// update

const UpdateProduct = async (req, res) => {
  try {
    const { name, price, stock, category_id, image } = req.body;
    const { id } = req.params;
    const dataProduct = await Product.findById(id);

    if (!dataProduct) {
      return res.status(400).json({
        message: "data product tidak ada",
      });
    }

    dataProduct.name = name || dataProduct.name;
    dataProduct.price = price || dataProduct.price;
    dataProduct.stock = stock || dataProduct.stock;
    dataProduct.category_id = category_id || dataProduct.category_id;
    dataProduct.image = image || dataProduct.image;

    const updateProduct = await dataProduct.save();
    res.status(201).json({
      message: "data berhasil di update",
      data: updateProduct,
    });
  } catch (error) {
    res.status(505).json({
      message: "server lagi bermasalah",
      error: error.message,
    });
  }
};
module.exports = { AddProduct, get, getByid, deleteProduct, UpdateProduct };
