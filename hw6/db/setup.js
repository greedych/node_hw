import db from "./db.js";

const createProductTable = `
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10, 2) NOT NULL
)
`;

db.query(createProductTable, (err, result) => {
  if (err) {
    console.error("Error creating user table:", err.stack);
    return;
  }

  console.log("Products table created successfully");
  db.end();
});
