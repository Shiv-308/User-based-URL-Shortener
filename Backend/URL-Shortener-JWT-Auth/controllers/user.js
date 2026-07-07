const {v4: uuidv4} = require('uuid');
const user = require('../models/newuser');
const {setUser} = require('../service/Auth.js')

async function handleUserSignup(req, res){
    const {name, email, password} = req.body;
    const newUser = await user.create({
        name,
        email,
        password,
        role: 'user'
    })
    return res.json({ user: newUser });
}

async function handleUserLogin(req, res){
    const {email, password} = req.body;
    const founduser = await user.findOne({email, password});
    if(!founduser){
        return res.status(401).json({ error: 'Invalid Username or Password' });
    }
    const token = setUser(founduser);
    res.cookie('uid', token);
    return res.json({ user: founduser });
}

async function handleUserLogout(req, res){
    await res.clearCookie('uid');
    res.json({ success: true });
};

module.exports = {
    handleUserSignup,
    handleUserLogin,
    handleUserLogout,
};
