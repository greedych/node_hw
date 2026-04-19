import express from "express";
import Book from "./models/Book.js";

const app = express();

app.use(express.json());

app.get("/books", async (req, res) => {
  try {
    const books = await Book.findAll();
    res.status(201).json({ message: "Successfully fetch books", books });
  } catch (e) {
    res.status(500).json({ message: "Faild fetch books" });
  }
});

app.post("/books", async (req, res) => {
  const { title, author, year } = req.body;
  if (!title || !author || !year) {
    return res
      .status(400)
      .json({ message: "title, author and year is required!" });
  }
  try {
    const book = await Book.create({
      title: title,
      author: author,
      year: year,
    });
    res.status(201).json({ message: "Successfully create book", book });
  } catch (e) {
    console.log(e);
    res.status(500).json({ message: "Faild create book" });
  }
});

app.listen(3333, () => {
  console.log("Server running at http://localhost:3333");
});
