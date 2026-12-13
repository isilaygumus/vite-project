const jwt = require("jsonwebtoken");



function authenticate_token(req, res, next) {
    const auth_header = req.headers['authorization'];
    const token = auth_header && auth_header.split(' ')[1];

    console.log("middleware token:", token);

    if (!token) {
        return res.status(401).json({ error: "Token gerekli" });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(401).json({ error: "Geçersiz token" });
        }
        req.user = user;
        next();
    });
}

module.exports = authenticate_token;