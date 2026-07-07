const mongoose = require('mongoose');

async function ConnectDB(url) {
    await mongoose.connect(url);
}

module.exports = { ConnectDB };
