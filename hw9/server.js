import express from "express";
import bcrypt from "bcrypt";
import User from "./models/User.js";
import { isAdmin } from "./middleware/isAdmin.js";

const app = express();

app.use(express.json());

app.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await User.findOne({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Email is busy",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      email,
      password: hashedPassword,
      mustChangePassword: false,
      role: "user",
    });

    res.status(201).json({
      message: "User created",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/change-password", async (req, res) => {
  try {
    const { newPassword } = req.body;

    const user = await User.findByPk(req.user.id);

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await user.update({
      password: hashedPassword,
      mustChangePassword: false,
    });

    res.json({
      message: "Password successful edited",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/delete-account", async (req, res) => {
  try {
    const { password } = req.body;

    const user = await User.findByPk(req.user.id);

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Password error",
      });
    }

    await user.destroy();

    res.json({
      message: "Acount deleted!",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/admin", isAdmin, (req, res) => {
  res.json({
    message: "Welcome, Admin",
  });
});

app.post("/change-email", async (req, res) => {
  try {
    const { newEmail, password } = req.body;

    const user = await User.findByPk(req.user.id);

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Password error!",
      });
    }

    const existingUser = await User.findOne({
      where: { email: newEmail },
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Email is busy",
      });
    }

    await user.update({
      email: newEmail,
    });

    res.json({
      message: "Email edited",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3333, () => {
  console.log("Server is running at http://localhost:3333");
});
