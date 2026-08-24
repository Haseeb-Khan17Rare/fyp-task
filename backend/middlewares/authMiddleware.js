const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).send("Token nahi mila!");

    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, 'secret123');
        req.user = decoded; // User ki info save ki
        next();
    } catch (err) {
        res.status(401).send("Invalid Token!");
    }
};

const checkRole = (requiredRole) => {
    return (req, res, next) => {
        // Agar user admin hai, toh usay sab access milega
        if (req.user && (req.user.role === 'admin' || req.user.role === requiredRole)) {
            next();
        } else {
            res.status(403).send("Aapke paas is area ka access nahi hai!");
        }
    };
};

module.exports = { verifyToken, checkRole };