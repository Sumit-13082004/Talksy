import jwt from "jsonwebtoken";
import User from "../models/User.js";
import dotenv from "dotenv";
dotenv.config();


export const protectRoute = async (req, res, next) => {
	try {
		// Read token from cookie first
		let token = req.cookies?.jwt;

		// The Authorization header is an HTTP header often used to send authentication information.
		// When using "Bearer" tokens (a type of access token), the header looks like: Authorization: Bearer <token>
		// Here we check if the request provides such a header and extract the JWT token from it if present.
		if (!token && req.headers?.authorization) {
			const authHeader = req.headers.authorization;
			// "Bearer <token>" means the user is sending a Bearer token in their HTTP header for authentication
			if (authHeader.startsWith("Bearer ")) {
				token = authHeader.split(" ")[1];
			}
		}

		if (!token) {
			return res.status(401).json({ message: "Not authorized, token missing" });
		}

		const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
		if (!decoded?.userId) {
			return res.status(401).json({ message: "Not authorized, invalid token" });
		}

		const user = await User.findById(decoded.userId).select("-password");
		if (!user) {
			return res.status(401).json({ message: "Not authorized, user not found" });
		}
        
		// Store the authenticated user on req.user so that the onboard controller can access it
		req.user = user;
		next();
	} catch (error) {
		console.error("protectRoute error:", error?.message || error);
		return res.status(401).json({ message: "Not authorized" });
	}
}