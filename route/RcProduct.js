const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const {
  AddProduct,
  get,
  getByid,
  deleteProduct,
  UpdateProduct,
} = require("../Controller/CtProduct");

router.get("/get", get);
router.post("/add", upload.single("image"), AddProduct);
router.get("/getByid/:id", getByid);
router.delete("/delete/:id", deleteProduct);
router.put("/update/:id", UpdateProduct);

module.exports = router;
// 69b8e209f95cca53c42a8d2e = minuman
// 69b8e7214ee0ec5c356ed30e = jus
