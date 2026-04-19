import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "product_db",
});

db.connect((err) => {
  if (err) {
    console.log("Error connection to the database:", err.stack);
    return;
  }

  console.log("Connected to the database as id " + db.threadId);
});

export default db;
