
import jwt from "jsonwebtoken";

export const protect = (req, res, next) => {
    try {
        // Check JWT configuration
        if (!process.env.JWT_SECRET) {
            console.error("JWT_SECRET is not configured.");

            return res.status(500).json({
                success: false,
                message: "Server authentication configuration error.",
            });
        }

        // Read Authorization header
        const authHeader = req.headers.authorization;

        if (
            !authHeader ||
            !authHeader.startsWith("Bearer ")
        ) {
            return res.status(401).json({
                success: false,
                message: "Authentication required.",
            });
        }

        // Extract token
        const token = authHeader.slice(7).trim();

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Authentication token is missing.",
            });
        }

        // Verify JWT token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        if (!decoded.userId) {
            return res.status(401).json({
                success: false,
                message: "Invalid authentication token.",
            });
        }

        // Attach authenticated user to request
        req.user = {
            userId: decoded.userId,
        };

        // Continue to protected route
        next();

    } catch (error) {
        console.error(
            "JWT Verification Failed:",
            error.name
        );

        return res.status(401).json({
            success: false,
            message: "Invalid or expired token.",
        });
    }
};
