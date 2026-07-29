const shortid = require('shortid');
const redisClient = require('../connectRedis.js');
const URL = require('../models/url');

async function handleGenerateNewShortUrl(req, res) {
    const { url } = req.body;
    
    if (!url) {
        return res.status(400).json({ error: 'URL not found' });
    }
    
    if (!req.user || !req.user._id) {
        return res.status(401).json({ error: 'User not authenticated' });
    }
   
    try {
        const shortID = shortid.generate();
        const newUrl = await URL.create({
            shortID: shortID,
            redirectUrl: url,
            visitHistory: [],
            createdBy: req.user._id,
        });
        
        console.log('URL created successfully:', {
            shortID,
            redirectUrl: url,
            createdBy: req.user._id,
            userEmail: req.user.email
        });
        
        await redisClient.set(`url:${shortID}`, url, {
            EX: 86400 // 24 hours
        });
        
        return res.json({ id: shortID, user: req.user });
    } catch (error) {
        console.error('Error creating URL:', error);
        return res.status(500).json({ error: 'Failed to create short URL' });
    }
}



async function handleRedirectToUrl(req, res){
     const shortID = req.params.shortID;
    
    try {
        const cachedUrl = await redisClient.get(`url:${shortID}`);
        
        if (cachedUrl) {
            console.log("Redirecting from cache:", shortID);
            return res.redirect(cachedUrl);
        }
        
        const entry = await URL.findOne({ shortID });
        
        if (!entry) {
            return res.status(404).json({ error: 'Short URL not found' });
        }
        
        // Cache the result
        await redisClient.set(`url:${shortID}`, entry.redirectUrl, {
            EX: 86400 // 24 hours
        });
        
        console.log("Redirecting from DB and cached:", shortID);
        return res.redirect(entry.redirectUrl);
        
    } catch (error) {
        console.error('Error in redirect:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }
};  



module.exports = {
    handleGenerateNewShortUrl,
    handleRedirectToUrl
};

