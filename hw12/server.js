import express from "express";
import dotenv from "dotenv";
import { connectDB, getDB } from "./db/db.js";
import { ObjectId } from "mongodb";

dotenv.config();

const app = express();
app.use(express.json());

let db;

app.post("/products", async (req, res) => {
  try {
    const { name, price, description } = req.body;

    const result = await db.collection("products").insertOne({
      name,
      price,
      description,
    });

    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/products", async (req, res) => {
  try {
    const products = await db.collection("products").find().toArray();
    res.status(201).json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/products/:id", async (req, res) => {
  try {
    const product = await db.collection("products").findOne({
      _id: new ObjectId(req.params.id),
    });

    if (!product) {
      return res.status(404).json({ message: "Not found" });
    }

    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/products/:id", async (req, res) => {
  try {
    const { name, price, description } = req.body;

    const result = await db.collection("products").updateOne(
      { _id: new ObjectId(req.params.id) },
      {
        $set: { name, price, description },
      },
    );

    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/products/:id", async (req, res) => {
  try {
    const result = await db.collection("products").deleteOne({
      _id: new ObjectId(req.params.id),
    });

    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

connectDB().then((database) => {
  db = database;

  app.listen(process.env.PORT, () => {
    console.log(`Server is running at http://localhost:${process.env.PORT}`);
  });
});
