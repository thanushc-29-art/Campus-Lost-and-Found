const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({
            message: 'Access denied'
        });
    }

    try {
        const decoded = jwt.verify(
            token.replace('Bearer ', ''),
            process.env.JWT_SECRET || 'campus_lost_found_secret'
        );

        req.user = decoded;
        next();

    } catch (error) {
        res.status(401).json({
            message: 'Invalid token'
        });
    }
};

module.exports = authMiddleware;