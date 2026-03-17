const Category = require("../Models/MdKategori");

// post
const AddCategory = async (req, res) => {
  try {
    // mengambil request dari body
    const { name } = req.body;

    // validasi
    if (!name) {
      return res.status(400).json({
        message: "name wajib diisi",
      });
    }

    const existingcategory = await Category.findOne({ name });
    if (existingcategory) {
      return res.status(400).json({
        message: "name sudah ada",
      });
    }

    // membuat object baru untuk masukkan data
    const newCategory = new Category({
      name,
    });

    // menyimpan data kedalam database
    const saveCategory = await newCategory.save();

    res.status(201).json({
      message: "Categori berhasil di input",
      data: saveCategory,
    });
  } catch (error) {
    // jika terjadi eror di server
    res.status(500).json({
      message: "terjadi kesalah pada server",
      error: error.message,
    });
    console.error(error.message);
  }
};

// get
const getCategory = async (req, res) => {
  try {
    const dataCategory = await Category.find();
    // jika tidak adap produk
    if (dataCategory.length === 0) {
      return res.status(404).json({
        message: "category kosong",
      });
    }

    // jika berhasil
    res.status(200).json({
      message: "data berhasil di ambil",
      total: dataCategory.length,
      data: dataCategory,
    });
  } catch (error) {
    res.status(500).json({
      message: "terjadi kesalahan pada server",
      error: error.message,
    });
  }
};

// menampilkan data berdasarkan id
const CategoryByid = async (req, res) => {
  try {
    const { id } = req.params;
    const CategoryDatas = await Category.findById(id);
    if (!CategoryDatas) {
      return res.status(404).json({
        message: "category tidak ada",
      });
    }

    // jika berhasil

    res.status(200).json({
      message: "berhasil mengambil category",
      data: CategoryDatas,
    });
  } catch (error) {
    res.status(500).json({
      message: "terjadi kesalahan pada server, coba kembali beberapa saat lagi",
      error: error.message,
    });
  }
};

// update
const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    // mengecek apakah id tersebut ada
    const CategoryData = await Category.findById(id);
    if (!CategoryData) {
      return res.status(404).json({
        message: "category tidak di temukan",
      });
    }
    //   jika ada maka update dan jika tidak ada data yang dimasukan maka gunakan data lama
    CategoryData.name = name || Category.name;

    // menyimpan perubahan
    const updateCategorory = await CategoryData.save();
    res.status(200).json({
      message: "Category berhasil di update",
      data: updateCategorory,
    });
  } catch (error) {
    res.status(500).json({
      message: "terjadi kesalahan pada server, coba kembali beberapa saat lagi",
      error: error.message,
    });
  }
};

// delete
const DeleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const categoryDelete = await Category.findByIdAndDelete(id);
    if (!categoryDelete) {
      res.status(404).json({
        message: "Category tidak ditemukan",
      });
    }
    res.status(200).json({
      message: "category berhasil di hapus",
      data: categoryDelete,
    });
  } catch (error) {
    res.status(500).json({
      message: "terjadi kesalahan pada server, coba kembali beberapa saat lagi",
      error: error.message,
    });
  }
};

module.exports = {
  AddCategory,
  getCategory,
  CategoryByid,
  updateCategory,
  DeleteCategory,
};
