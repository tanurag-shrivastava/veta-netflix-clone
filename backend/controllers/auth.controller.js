import { User } from "../models/user.model.js";
import bcryptjs from "bcryptjs";
import { generateTokenAndSetCookie } from "../utils/generateToken.js";

export async function signup(req, res) {
	try {
		const { email, password, username } = req.body;

		// Input validation
		if (!email || !password || !username) {
			return res.status(400).json({ success: false, message: "All fields are required" });
		}

		// Trim whitespace
		const trimmedEmail = email.trim().toLowerCase();
		const trimmedUsername = username.trim();

		// Email validation
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(trimmedEmail)) {
			return res.status(400).json({ success: false, message: "Invalid email format" });
		}

		// Password validation
		if (password.length < 6) {
			return res.status(400).json({ success: false, message: "Password must be at least 6 characters" });
		}

		// Username validation
		if (trimmedUsername.length < 3) {
			return res.status(400).json({ success: false, message: "Username must be at least 3 characters" });
		}

		// Check for existing users
		const existingUserByEmail = await User.findOne({ email: trimmedEmail });
		if (existingUserByEmail) {
			return res.status(400).json({ success: false, message: "Email already exists" });
		}

		const existingUserByUsername = await User.findOne({ username: trimmedUsername });
		if (existingUserByUsername) {
			return res.status(400).json({ success: false, message: "Username already exists" });
		}

		// Hash password
		const salt = await bcryptjs.genSalt(10);
		const hashedPassword = await bcryptjs.hash(password, salt);

		// Random profile picture
		const PROFILE_PICS = ["/avatar1.png", "/avatar2.png", "/avatar3.png"];
		const image = PROFILE_PICS[Math.floor(Math.random() * PROFILE_PICS.length)];

		// Create new user
		const newUser = new User({
			email: trimmedEmail,
			password: hashedPassword,
			username: trimmedUsername,
			image,
		});

		generateTokenAndSetCookie(newUser._id, res);
		await newUser.save();

		res.status(201).json({
			success: true,
			user: {
				...newUser._doc,
				password: "",
			},
		});
	} catch (error) {
		console.log("Error in signup controller", error.message);
		res.status(500).json({ success: false, message: "Internal server error" });
	}
}

export async function login(req, res) {
	try {
		const { email, password } = req.body;

		// Input validation
		if (!email || !password) {
			return res.status(400).json({ success: false, message: "All fields are required" });
		}

		// Trim and normalize email
		const trimmedEmail = email.trim().toLowerCase();

		// Find user by email
		const user = await User.findOne({ email: trimmedEmail });
		if (!user) {
			return res.status(404).json({ success: false, message: "Invalid credentials" });
		}

		// Verify password
		const isPasswordCorrect = await bcryptjs.compare(password, user.password);
		if (!isPasswordCorrect) {
			return res.status(400).json({ success: false, message: "Invalid credentials" });
		}

		// Generate token and respond
		generateTokenAndSetCookie(user._id, res);

		res.status(200).json({
			success: true,
			user: {
				...user._doc,
				password: "",
			},
		});
	} catch (error) {
		console.log("Error in login controller", error.message);
		res.status(500).json({ success: false, message: "Internal server error" });
	}
}

export async function logout(req, res) {
	try {
		res.clearCookie("jwt-netflix");
		res.status(200).json({ success: true, message: "Logged out successfully" });
	} catch (error) {
		console.log("Error in logout controller", error.message);
		res.status(500).json({ success: false, message: "Internal server error" });
	}
}

export async function authCheck(req, res) {
	try {
		console.log("req.user:", req.user);
		res.status(200).json({ success: true, user: req.user });
	} catch (error) {
		console.log("Error in authCheck controller", error.message);
		res.status(500).json({ success: false, message: "Internal server error" });
	}
}
