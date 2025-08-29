// seeds.js
const pool = require("./db");

async function seed() {
  try {
    // Clear old data
    await pool.query("DELETE FROM items");
    await pool.query("DELETE FROM categories");

    // Insert categories
    const categories = [
      { name: "Electronics", description: "Devices and gadgets" },
      { name: "Furniture", description: "Home and office furniture" },
      { name: "Groceries", description: "Everyday food and supplies" },
    ];

    const insertedCategories = [];

    for (const cat of categories) {
      const result = await pool.query(
        "INSERT INTO categories (name, description) VALUES ($1, $2) RETURNING id",
        [cat.name, cat.description]
      );
      insertedCategories.push(result.rows[0].id);
    }

    // Insert items
    const items = [
      {
        name: "Laptop",
        description: "Dell Inspiron 15",
        quantity: 10,
        price: 55000,
        category_id: insertedCategories[0], // Electronics
      },
      {
        name: "Office Chair",
        description: "Ergonomic chair with headrest",
        quantity: 5,
        price: 7500,
        category_id: insertedCategories[1], // Furniture
      },
      {
        name: "Rice 5kg",
        description: "Premium Basmati Rice",
        quantity: 20,
        price: 600,
        category_id: insertedCategories[2], // Groceries
      },
    ];

    for (const item of items) {
      await pool.query(
        "INSERT INTO items (name, description, quantity, price, category_id) VALUES ($1, $2, $3, $4, $5)",
        [
          item.name,
          item.description,
          item.quantity,
          item.price,
          item.category_id,
        ]
      );
    }

    console.log("✅ Database seeded successfully!");
  } catch (err) {
    console.error("❌ Error seeding database:", err);
  } finally {
    pool.end();
  }
}

seed();
