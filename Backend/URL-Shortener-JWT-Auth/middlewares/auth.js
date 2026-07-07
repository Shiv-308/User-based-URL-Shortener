const { getUser } = require('../service/Auth.js');

async function restrictToLoggedIn(req, res, next){
    const token = req.cookies.uid;

    if(!token) return res.status(401).json({error: "No token provided"});
    
    try {
        const user = getUser(token);
        if(!user) return res.status(401).json({error: "Invalid token"});
        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({error: "Invalid token"});
    }
}

async function checkAuth(req, res, next){
    const token = req.cookies.uid;
    if(!token) {
        req.user = null;
        return next();
    }
    
    try {
        const user = getUser(token);
        req.user = user;
        next();
    } catch (error) {
        req.user = null;
        next();
    }
}

module.exports = {
    restrictToLoggedIn,
    checkAuth,
} 