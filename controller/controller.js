const Category = require("../model/category");
const Subcategory = require("../model/subcategory");
const Product = require("../model/product");

module.exports.home = (req, res) => {
  return res.render("home");
};

module.exports.products = async (req, res) => {
  const products = await Product.find({})
    .populate("category")
    .populate("subcategory");

  console.log(products);

  return res.render("products", { products });
};

module.exports.categories = async (req, res) => {

  const categories = await Category.find({});

  return res.render("category", { categories });
};

module.exports.subcategories = async (req, res) => {
  const subcategories = await Subcategory.find({});
  return res.render("subcategory", { subcategories });
};

module.exports.addproduct = async (req, res) => {
  const categories = await Category.find({});
  const subcategories = await Subcategory.find({});
  return res.render("addproducts", { categories, subcategories });
};

module.exports.addcategory = (req, res) => {
  return res.render("addcategory");
};
module.exports.addsubcategory = (req, res) => {
  return res.render("addsubcategory");
};

// ADD controller functions for adding products , categories , subcategories here

module.exports.createProduct = async (req, res) => {
  const { name, price, category, subcategory } = req.body;

  console.log(name, price, category, subcategory);

  // Logic to add the product to the database

  const products = await Product.create({ name, price, category, subcategory });
  res.redirect("/products");
};

module.exports.createCategory = async (req, res) => {
  const { name } = req.body;

  console.log(name);

  const category = await Category.create({ name });

  // Logic to add the category to the database
  res.redirect("/category");
};

module.exports.createSubcategory = async (req, res) => {
  const { name } = req.body;

  console.log(name);

  const subcategory = await Subcategory.create({ name });

  // Logic to add the subcategory to the database
  res.redirect("/subcategory");
};


// Edit code below this line only
module.exports.editProduct = async (req, res) => {
  const productId = req.params.id;
    const product = await Product.findById(productId);
    const categories = await Category.find({});
    const subcategories = await Subcategory.find({});
    return res.render("editproduct", { product, categories, subcategories });
};

module.exports.updateProduct = async (req, res) => {
  const productId = req.params.id;
    const { name, price, category, subcategory } = req.body;
    await Product.findByIdAndUpdate(productId, { name, price, category, subcategory });
    return res.redirect('/product');
}

module.exports.editCategory = async (req, res) => {
  const categoryId = req.params.id;
    const category = await Category.findById(categoryId);
    return res.render("editcategory", { category });
};

module.exports.updateCategory = async (req, res) => {
  const categoryId = req.params.id;
    const { name } = req.body;
    await   Category.findByIdAndUpdate(categoryId, { name });
    return res.redirect('/category');
};

module.exports.editSubcategory = async (req, res) => {
  const subcategoryId = req.params.id;
    const subcategory = await Subcategory.findById(subcategoryId);
    return res.render("editsubcategory", { subcategory });
};
module.exports.updateSubcategory = async (req, res) => {
  const subcategoryId = req.params.id;
    const { name } = req.body;
    await Subcategory.findByIdAndUpdate(subcategoryId, { name });
    return res.redirect('/subcategory');
};


// delete product controller
module.exports.deleteProduct = async (req, res) => {
  const productId = req.params.id;
    await Product.findByIdAndDelete(productId);
    return res.redirect('/product');
}

module.exports.deleteCategory = async (req, res) => {
  const categoryId = req.params.id;
    await Category.findByIdAndDelete(categoryId);
    return res.redirect('/category');
}
module.exports.deleteSubcategory = async (req, res) => {
  const subcategoryId = req.params.id;
    await Subcategory.findByIdAndDelete(subcategoryId);
    return res.redirect('/subcategory');
};


