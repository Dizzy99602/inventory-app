const pool = require("../db");

// 📌 List all items
exports.list = async (req, res, next) => {
  try {
    const result = await pool.query(`
      SELECT items.*, categories.name AS category_name
      FROM items
      JOIN categories ON items.category_id = categories.id
      ORDER BY items.name
    `);
    res.render("items/index", { items: result.rows });
  } catch (err) {
    next(err);
  }
};

// 📌 Item detail
exports.detail = async (req, res, next) => {
  try {
    const itemId = req.params.id;
    const result = await pool.query(
      `
      SELECT items.*, categories.name AS category_name
      FROM items
      JOIN categories ON items.category_id = categories.id
      WHERE items.id = $1
    `,
      [itemId]
    );

    if (result.rows.length === 0) {
      return res.status(404).render("404", { title: "Item Not Found" });
    }

    res.render("items/detail", { item: result.rows[0] });
  } catch (err) {
    next(err);
  }
};

// 📌 Show create form
exports.createForm = async (req, res, next) => {
  try {
    const categories = await pool.query(
      "SELECT * FROM categories ORDER BY name"
    );
    res.render("items/form", { item: null, categories: categories.rows });
  } catch (err) {
    next(err);
  }
};

// 📌 Handle create
exports.create = async (req, res, next) => {
  try {
    const { name, description, quantity, price, category_id } = req.body;
    await pool.query(
      "INSERT INTO items (name, description, quantity, price, category_id) VALUES ($1, $2, $3, $4, $5)",
      [name, description, quantity, price, category_id]
    );
    res.redirect("/items");
  } catch (err) {
    next(err);
  }
};

// 📌 Show update form
exports.updateForm = async (req, res, next) => {
  try {
    const itemId = req.params.id;
    const itemResult = await pool.query("SELECT * FROM items WHERE id=$1", [
      itemId,
    ]);
    const categories = await pool.query(
      "SELECT * FROM categories ORDER BY name"
    );

    if (itemResult.rows.length === 0) {
      return res.status(404).render("404", { title: "Item Not Found" });
    }

    res.render("items/form", {
      item: itemResult.rows[0],
      categories: categories.rows,
    });
  } catch (err) {
    next(err);
  }
};

// 📌 Handle update
exports.update = async (req, res, next) => {
  try {
    const { name, description, quantity, price, category_id } = req.body;
    await pool.query(
      "UPDATE items SET name=$1, description=$2, quantity=$3, price=$4, category_id=$5 WHERE id=$6",
      [name, description, quantity, price, category_id, req.params.id]
    );
    res.redirect("/items/" + req.params.id);
  } catch (err) {
    next(err);
  }
};

// 📌 Handle delete
exports.delete = async (req, res, next) => {
  try {
    const { admin_password } = req.body;
    if (admin_password !== process.env.ADMIN_PASSWORD) {
      return res.send("Invalid password");
    }

    await pool.query("DELETE FROM items WHERE id=$1", [req.params.id]);
    res.redirect("/items");
  } catch (err) {
    next(err);
  }
};
