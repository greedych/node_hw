import express from "express";
import db from "./db/db.js";

const server = express();

server.use(express.json());

server.get("/", (req, res) => {
  try {
    res.status(201).send("Hello");
  } catch (e) {
    res.status(500).send("Error GET");
  }
});

server.post("/", (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).send("Error fetch data");
    }

    res.status(201).json({ body: req.body });
  } catch (e) {
    res.status(500).send("Error POST");
  }
});

server.post("/products", async (req, res) => {
  const { name, price } = req.body;

  if (!name || !price) {
    return res.status(400).json({ error: "name and price is required" });
  }

  try {
    db.query(
      `INSERT INTO products (name, price) VALUES(?, ?)`,
      [name, price],
      (err, results) => {
        if (err) console.log(err);
        else console.log(results);
      },
    );

    res.send("Product created");
  } catch {
    res.status(500).send("Product created error");
  }
});

server.get("/products", async (req, res) => {
  try {
    db.query("SELECT * FROM products", (err, results) => {
      if (err) console.log(err);
      else console.log(results);
      res.status(201).json(results);
    });
  } catch (err) {
    res.status(500).send("Get products error!");
  }
});

server.listen(3333, () => {
  console.log("Sever is running at http://localhost:3333");
});
