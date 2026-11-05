const Router = require("express");
const productController = require("../controllers/productController");
const router = new Router();

// *API (.../api/v1/auth/product/...)

//* LIST OF PRODUCTs
router.post("/list_products", productController.createListProduct); // create list of products
router.get("/list_products/:id", productController.getListProduct); // get list of products
// router.put("/list_products"); // rename list of products
// router.delete("/list_products"); // delete list of products

//* PRODUCTS
router.get("/list");

module.exports = router;
