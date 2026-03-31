const express = require("express");
const router = express.Router();
const { createTransaksi } = require("../Controller/CtTransaksi");

router.post("/add", createTransaksi);

module.exports = router;
