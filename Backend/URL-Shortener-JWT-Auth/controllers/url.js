const shortid = require('shortid');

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
        
        return res.json({ id: shortID, user: req.user });
    } catch (error) {
        console.error('Error creating URL:', error);
        return res.status(500).json({ error: 'Failed to create short URL' });
    }
}



async function handleRedirectToUrl(req, res){
    const shortID = req.params.shortID;
    const entry = await URL.findOneAndUpdate(
        {shortID},
        {$push: {visitHistory: {timestamp: Date.now()}}},
    )
    if (!entry) {
    return res.status(404).json({ error: 'Short URL not found' });
    }
    console.log("Short ID : ",req.params.shortID);
    return res.redirect(entry.redirectUrl);
};  



module.exports = {
    handleGenerateNewShortUrl,
    handleRedirectToUrl
};

