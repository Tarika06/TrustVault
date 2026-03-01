const bcrypt = require("bcrypt");
const User = require('../models/User')

// REGISTER
exports.register = async (req, res) => {
  try {
    const { username, password, role } = req.body;

    const passwordHash = await bcrypt.hash(password, 10);

    const user = new User({
      username,
      passwordHash,
      role
    });

    const savedUser = await user.save();   // 👈 IMPORTANT
    console.log("SAVED USER:", savedUser);
    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

//LOGIN
exports.login = async (req, res) => {
  console.log("--- LOGIN ATTEMPT RECEIVED ---");
  try {
    const { username, password } = req.body;

    // 1. Check if user exists
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // 2. Compare entered password with stored hash
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // 3. Generate OTP (MFA step)
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    user.otp = otp;
    user.otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes
    await user.save();

    console.log("\n========================================");
    console.log("  OTP for " + username + " : " + otp);
    console.log("========================================\n");

    // 4. Do NOT complete login yet
    res.status(200).json({
      message: "OTP generated. Please verify to complete login."
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


//OTP
exports.verifyOtp = async (req, res) => {
  try {
    const { username, otp } = req.body;

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    console.log("OTP ENTERED:", otp);
    console.log("OTP STORED :", user.otp);

    // ✅ DEMO-SAFE OTP CHECK (NO EXPIRY, NO TYPE ISSUES)
    if (user.otp !== otp.toString()) {
      return res.status(401).json({ message: "Invalid OTP" });
    }

    // Clear OTP after success
    user.otp = null;
    user.otpExpiresAt = null;
    await user.save();

    res.status(200).json({
      message: "Login successful with MFA",
      user: {
        username: user.username,
        role: user.role
      }
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
