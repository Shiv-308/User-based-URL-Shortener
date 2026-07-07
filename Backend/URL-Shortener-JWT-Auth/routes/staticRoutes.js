const express = require('express');
const shortid = require('shortid');
const router = express.Router();
const URL = require('../models/url.js');
const {checkAuth} = require('../middlewares/auth.js');

router.get('/', checkAuth, (req, res) =>{
    if(req.user) {
    res.render('redirect',{
        id: shortid,
            user: req.user
    });
    } else {
        res.render('login');
    }
});

router.get("/signup", (req, res) => {
  res.render("signup");
});

router.get("/login", (req, res) => {
  res.render("login");
});

module.exports = router;