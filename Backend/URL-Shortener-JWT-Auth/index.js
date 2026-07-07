require('dotenv').config();

const express = require('express');
const app = express();
const path = require('path');
const cookieParser = require('cookie-parser');
const {restrictToLoggedIn, checkAuth} = require('./middlewares/auth.js')
const PORT = process.env.PORT || 3001;
const { ConnectDB } = require('./connect.js');
const cors = require('cors');

const urlRoute = require('./routes/urlroutes');
const userroutes = require('./routes/userroutes');
const staticRoute = require('./routes/staticRoutes');

const URL = require('./models/url.js')

app.set("view engine","ejs");
app.set("views", path.resolve('./views'));

app.use(express.json());
app.use(express.urlencoded({ extended: false}));
app.use(cookieParser());
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));

app.use('/url', restrictToLoggedIn, urlRoute);
app.use('/', staticRoute);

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

app.get('/test', async (req, res) =>{
    const allUrls = await URL.find({});
    res.render('index',{
        urls: allUrls,
    });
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

app.listen(PORT, () =>{
    console.log(`Server Running at : ${PORT}`)
});
