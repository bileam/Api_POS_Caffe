const express = require("express");
const router = express.Router();

const {
  AddCategory,
  getCategory,
  CategoryByid,
  updateCategory,
  DeleteCategory,
} = require("../Controller/CtCategory");

// endpoint

router.post("/add", AddCategory);
router.get("/get", getCategory);
router.get("/categoryById/:id", CategoryByid);
router.put("/update/:id", updateCategory);
router.delete("/delete/:id", DeleteCategory);

module.exports = router;
