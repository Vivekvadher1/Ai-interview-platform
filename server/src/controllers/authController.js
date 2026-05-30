const bcrypt = require("bcryptjs");

const User = require("../models/User");

const asyncHandler = require("../utils/asyncHandler");

// Generate JWT

const generateToken = require("../utils/generateToken");

// --------------- Register User ------------------

const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  // ---------- Validation ----------

  if (!name || !email || !password) {
    res.status(400);

    throw new Error("All fields are required");
  }

  // ---------- Check Existing User ----------

  const existingUser = await User.findOne({
    email,
  });

  if (existingUser) {
    res.status(400);

    throw new Error("User already exists");
  }

  // ---------- Hash Password ----------

  const salt = await bcrypt.genSalt(10);

  const hashedPassword = await bcrypt.hash(password, salt);

  // ---------- Create User ----------
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: "candidate",
  });

  res.status(201).json({
    token: generateToken(user._id),

    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});

// ------------------ Login User --------------------

const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // ---------- Validation ----------

  if (!email || !password) {
    res.status(400);

    throw new Error("Email and Password are required");
  }

  // ---------- Find User ----------

  const user = await User.findOne({
    email,
  });

  if (!user) {
    res.status(400);

    throw new Error("Invalid credentials");
  }

  // ---------- Compare Password ----------

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    res.status(401);

    throw new Error("Invalid credentials");
  }

  res.json({
    token: generateToken(user._id),

    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});

// ------------------ Current User -------------

const getCurrentUser = asyncHandler(async (req, res) => {
  res.json(req.user);
});

module.exports = {
  registerUser,
  loginUser,
  getCurrentUser,
};
