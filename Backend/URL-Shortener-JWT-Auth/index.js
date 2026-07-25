require('dotenv').config();

const express = require('express');
const app = express();
const cookieParser = require('cookie-parser');
const {restrictToLoggedIn, checkAuth} = require('./middlewares/auth.js')
const PORT = process.env.PORT || 3001;
const { ConnectDB } = require('./connect.js');
const { redisClient, connectRedis } = require('./connectRedis.js');
const cors = require('cors');

const urlRoute = require('./routes/urlroutes');
const userroutes = require('./routes/userroutes');

const URL = require('./models/url.js')

app.use(express.json());
app.use(express.urlencoded({ extended: false}));
app.use(cookieParser());
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));

app.use('/url', restrictToLoggedIn, urlRoute);
app.use('/users', userroutes);

app.get('/getall', checkAuth, async (req, res) => {
  if(!req.user) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  if(req.user.role === 'admin') {
    const urls = await URL.find({}).populate('createdBy');
    res.json({ urls });
  }
  else{
    const urls = await URL.find({ createdBy: req.user._id }).populate('createdBy');
    console.log('Found URLs:', urls.length);
    res.json({ urls });
  }
});

app.get('/check', (req, res) =>{
    res.json("Backend running..");
});

app.get('/check-auth', checkAuth, (req, res) => {
    if (req.user) {
        res.json({ user: req.user });
    } else {
        res.json({ user: null });
    }
});

const db = require('./connect.js');
console.log('DB IMPORT →', db);

ConnectDB(process.env.MONGODB_URL || 'mongodb://localhost:27017/urlShortenerDB')
.then(() => console.log("Mongo Connected.."));

connectRedis().then(() => console.log("Redis Connected.."));

app.listen(PORT, () =>{
    console.log(`Server Running at : ${PORT}`)
});
