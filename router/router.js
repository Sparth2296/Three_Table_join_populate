const express = require('express');     
const router = express.Router();

const controller = require('../controller/controller');


// show the pages
router.get('/', controller.home);
router.get('/product', controller.products);
router.get('/category', controller.categories);
router.get('/subcategory', controller.subcategories);
router.get('/add_product', controller.addproduct);
router.get('/add_category', controller.addcategory);
router.get('/add_subcategory', controller.addsubcategory);

// ADD products , categories , subcategories routes here
router.post('/products', controller.createProduct);
router.post('/categories', controller.createCategory);
router.post('/subcategories', controller.createSubcategory);


// Edit code above this line only


router.get('/edit_product/:id', controller.editProduct);
router.post('/edit_product/:id', controller.updateProduct);
router.get('/edit_category/:id', controller.editCategory);
router.post('/edit_category/:id', controller.updateCategory);
router.get('/edit_subcategory/:id', controller.editSubcategory);
router.post('/edit_subcategory/:id', controller.updateSubcategory);


// delete product route
router.get('/delete_product/:id', controller.deleteProduct);
router.get('/delete_category/:id', controller.deleteCategory);
router.get('/delete_subcategory/:id', controller.deleteSubcategory);

module.exports = router;

