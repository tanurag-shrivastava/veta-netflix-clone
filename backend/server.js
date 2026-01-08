import express from "express";
import cookieParser from "cookie-parser";
import path from "path";

import authRoutes from "./routes/auth.route.js";
import movieRoutes from "./routes/movie.route.js";
import tvRoutes from "./routes/tv.route.js";
import searchRoutes from "./routes/search.route.js";

import { ENV_VARS } from "./config/envVars.js";
import { connectDB } from "./config/db.js";
import { protectRoute } from "./middleware/protectRoute.js";

const app = express();

const PORT = ENV_VARS.PORT;
const __dirname = path.resolve();

// Middleware
app.use(express.json({ limit: "10mb" })); // Parse JSON bodies
app.use(cookieParser()); // Parse cookies

// API Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/movie", protectRoute, movieRoutes);
app.use("/api/v1/tv", protectRoute, tvRoutes);
app.use("/api/v1/search", protectRoute, searchRoutes);

// Serve static files in production
if (ENV_VARS.NODE_ENV === "production") {
	app.use(express.static(path.join(__dirname, "/frontend/dist")));

	// Handle client-side routing
	app.get("*", (req, res) => {
		res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
	});
}

// Global error handler
app.use((err, req, res, next) => {
	console.error("Global error handler:", err.stack);
	res.status(500).json({ 
		success: false, 
		message: ENV_VARS.NODE_ENV === "production" ? "Internal Server Error" : err.message 
	});
});

// Handle 404 for API routes
app.use("/api/*", (req, res) => {
	res.status(404).json({ success: false, message: "API endpoint not found" });
});

app.listen(PORT, () => {
	console.log("Server started at http://localhost:" + PORT);
	connectDB();
});
