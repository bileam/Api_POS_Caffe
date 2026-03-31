const MdTransaksiItem = require("../Models/MdTransaksiItem");
const mdProduck = require("../Models/MdProduct");
const mdTransaksi = require("../Models/MdTransaksi");

const createTransaksi = async (req, res) => {
  try {
    const { customer_name, items } = req.body;

    // VALIDASI customer
    if (!customer_name) {
      return res.status(400).json({
        message: "customer_name wajib diisi",
      });
    }

    // apakah items ada isinya?
    if (!items || items.length === 0) {
      return res.status(400).json({
        message: "items tidak boleh kosong",
      });
    }

    // 1. mengambil idProduct dari req
    const productIds = items.map((item) => item.product_id); //output berupa id product dari req

    // console.log(productIds);

    // validasi produck mengambil data produck dengan id yang ada didalam mdProduct
    const products = await mdProduck.find({
      _id: { $in: productIds },
    }); //outpunya semud data md product yang sesuai dengan id yang diberikan

    // 2. Mapping + hitung subtotal
    const transaksiItemData = await Promise.all(
      items.map(async (item) => {
        const product = products.find(
          (p) => p._id.toString() === item.product_id
        );

        if (!product) {
          throw new Error(`product tidak ditemukan : ${item.product_id}`);
        }

        const price = Number(product.price);
        const qty = Number(item.qty);

        if (product.stock < qty) {
          throw new Error(`stock tidak cukup ${product.name}`);
        }

        // ✅ langsung update DB
        await mdProduck.findByIdAndUpdate(product._id, {
          $inc: { stock: -qty },
        });

        const subtotal = price * qty;

        return {
          product_id: product._id,
          name: product.name,
          qty,
          price_at_transaction: price,
          subtotal,
        };
      })
    );

    // 3. Hitung total
    const total = transaksiItemData.reduce(
      (acc, item) => acc + item.subtotal,
      0
    );

    // 4. Simpan transaksi
    const transaksi = await mdTransaksi.create({
      customer_name,
      total,
    });

    // 5. Tambahkan transaksi_id
    const finalItems = transaksiItemData.map((item) => ({
      ...item,
      transaksi_id: transaksi._id,
    }));

    // 6. Simpan item (FIXED)
    const saveditems = await MdTransaksiItem.insertMany(finalItems);

    // 7. Response
    res.status(201).json({
      message: "Transaksi berhasil",
      transaksi,
      items: saveditems,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = { createTransaksi };
