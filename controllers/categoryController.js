const pool = require("../db");

exports.list = async (req, res) => {
  const result = await pool.query("SELECT * FROM categories ORDER BY name");
  res.render("categories/index", { categories: result.rows });
};

exports.detail = async (req, res) => {
  const categoryId = req.params.id;
  const category = await pool.query("SELECT * FROM categories WHERE id=$1", [
    categoryId,
  ]);
  const items = await pool.query("SELECT * FROM items WHERE category_id=$1", [
    categoryId,
  ]);
  res.render("categories/detail", {
    category: category.rows[0],
    items: items.rows,
  });
};

exports.createForm = (req, res) => {
  res.render("categories/form", { category: null });
};

exports.create = async (req, res) => {
  const { name, description } = req.body;
  await pool.query(
    "INSERT INTO categories (name, description) VALUES ($1, $2)",
    [name, description]
  );
  res.redirect("/categories");
};

exports.updateForm = async (req, res) => {
  const result = await pool.query("SELECT * FROM categories WHERE id=$1", [
    req.params.id,
  ]);
  res.render("categories/form", { category: result.rows[0] });
};

exports.update = async (req, res) => {
  const { name, description } = req.body;
  await pool.query(
    "UPDATE categories SET name=$1, description=$2 WHERE id=$3",
    [name, description, req.params.id]
  );
  res.redirect("/categories/" + req.params.id);
};

exports.delete = async (req, res) => {
  const { admin_password } = req.body;
  if (admin_password !== process.env.ADMIN_PASSWORD) {
    return res.send("Invalid password");
  }
  await pool.query("DELETE FROM categories WHERE id=$1", [req.params.id]);
  res.redirect("/categories");
};
