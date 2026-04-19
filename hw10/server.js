import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { authJwt } from "./middleware/authJwt.js";
import { authRole } from "./middleware/authRole.js";

const app = express();
app.use(express.json());

const SECRET = "secret_key";

let users = [
  {
    id: 1,
    username: "Mark",
    email: "mark@test.com",
    password: await bcrypt.hash("1234", 10),
    role: "admin",
  },
  {
    id: 2,
    username: "Jay",
    email: "jay@test.com",
    password: await bcrypt.hash("1234", 10),
    role: "user",
  },
];

app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = users.find((u) => u.email === email);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(400).json({ message: "Invalid pasword" });
  }

  const token = jwt.sign({ id: user.id, role: user.role }, SECRET, {
    expiresIn: "1h",
  });

  res.status(201).json({ token });
});

app.put("/update-email", authJwt, (req, res) => {
  const { email } = req.body;

  const user = users.find((u) => u.id === req.user.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.email = email;

  res.status(201).json({
    message: "Email updating",
    user,
  });
});

app.delete("/delete-account", authJwt, (req, res) => {
  const userId = req.user.id;

  const exists = users.some((u) => u.id === userId);

  if (!exists) {
    return res.status(404).json({ message: "User not found" });
  }

  users = users.filter((u) => u.id !== userId);

  res.status(201).json({ message: "Accound delete" });
});

app.put("/update-role", authJwt, authRole("admin"), (req, res) => {
  const { id, role } = req.body;

  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.role = role;

  res.status(201).json({
    message: "Role update",
    user,
  });
});

app.post("/refresh-token", (req, res) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "Token not found" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, SECRET);

    const newToken = jwt.sign({ id: decoded.id, role: decoded.role }, SECRET, {
      expiresIn: "1h",
    });

    res.status(201).json({ token: newToken });
  } catch (err) {
    return res.status(401).json({ message: "Token is invalid or expired!" });
  }
});

app.listen(3333, () => {
  console.log("Server is running at http://localhost:3333");
});
