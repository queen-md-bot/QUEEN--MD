// 👑 CHOUDHARY MD - Database
const mongoose = require('mongoose');
const config = require('../config');
let dbReady = false;

const connectdb = async (retries = 5) => {
    if (mongoose.connection.readyState === 1) { dbReady = true; return true; }
    if (!config.MONGODB_URI) {
        console.error("❌ MONGODB_URI set nahi hai (config.js ya Heroku Config Vars me daalo)");
        return false;
    }
    mongoose.set('strictQuery', false);
    for (let i = 1; i <= retries; i++) {
        try {
            await mongoose.connect(config.MONGODB_URI, { maxPoolSize: 10, serverSelectionTimeoutMS: 15000, socketTimeoutMS: 45000 });
            dbReady = true;
            console.log("✅ [CHOUDHARY-MD] Database Connected Successfully");
            return true;
        } catch (e) {
            console.error(`❌ Database Connection Failed (${i}/${retries}):`, e.message);
            await new Promise(r => setTimeout(r, 4000 * i));
        }
    }
    return false;
};

const isDbReady = () => mongoose.connection.readyState === 1;
const clean = (n) => String(n).replace(/[^0-9]/g, '');

const defaultConfig = () => ({
    AUTO_RECORDING: 'false', AUTO_TYPING: 'false', ANTI_CALL: 'false',
    REJECT_MSG: '*🔕 ʏᴏᴜʀ ᴄᴀʟʟ ᴡᴀs ᴀᴜᴛᴏᴍᴀᴛɪᴄᴀʟʟʏ ʀᴇᴊᴇᴄᴛᴇᴅ..!*\n\n> © Powered by 👑 CHOUDHARY MD',
    READ_MESSAGE: 'false', AUTO_VIEW_STATUS: 'false', AUTO_LIKE_STATUS: 'false',
    AUTO_STATUS_REPLY: 'false', AUTO_STATUS_MSG: 'Hello from CHOUDHARY-MD 🔥',
    AUTO_LIKE_EMOJI: ['❤️', '👍', '😮', '😎'], ANTIDELETE: 'false'
});

const Session = mongoose.model('InconnuboySession', new mongoose.Schema({
    number: { type: String, required: true, unique: true, index: true },
    credentials: { type: Object, required: true },
    createdAt: { type: Date, default: Date.now }, updatedAt: { type: Date, default: Date.now }
}));

const UserConfig = mongoose.model('InconnuboyConfig', new mongoose.Schema({
    number: { type: String, required: true, unique: true, index: true },
    config: {
        AUTO_RECORDING: { type: String, default: 'false' }, AUTO_TYPING: { type: String, default: 'false' },
        ANTI_CALL: { type: String, default: 'false' },
        REJECT_MSG: { type: String, default: '*🔕 ʏᴏᴜʀ ᴄᴀʟʟ ᴡᴀs ᴀᴜᴛᴏᴍᴀᴛɪᴄᴀʟʟʏ ʀᴇᴊᴇᴄᴛᴇᴅ..!*\n\n> © Powered by 👑 CHOUDHARY MD' },
        READ_MESSAGE: { type: String, default: 'false' }, AUTO_VIEW_STATUS: { type: String, default: 'false' },
        AUTO_LIKE_STATUS: { type: String, default: 'false' }, AUTO_STATUS_REPLY: { type: String, default: 'false' },
        AUTO_STATUS_MSG: { type: String, default: 'Hello from CHOUDHARY-MD 🔥' },
        AUTO_LIKE_EMOJI: { type: Array, default: ['❤️', '👍', '😮', '😎'] },
        ANTIDELETE: { type: String, default: 'false' }
    },
    createdAt: { type: Date, default: Date.now }, updatedAt: { type: Date, default: Date.now }
}));

const OTP = mongoose.model('InconnuboyOTP', new mongoose.Schema({
    number: { type: String, required: true, index: true },
    otp: { type: String, required: true }, config: { type: Object, required: true },
    expiresAt: { type: Date, default: () => new Date(Date.now() + 5 * 60000), index: { expires: '5m' } },
    createdAt: { type: Date, default: Date.now }
}));

const ActiveNumber = mongoose.model('InconnuboyActiveNumber', new mongoose.Schema({
    number: { type: String, required: true, unique: true, index: true },
    lastConnected: { type: Date, default: Date.now }, isActive: { type: Boolean, default: true },
    connectionInfo: { ip: String, userAgent: String, timestamp: Date }
}));

const Stats = mongoose.model('InconnuboyStats', new mongoose.Schema({
    number: { type: String, required: true }, date: { type: String, required: true },
    commandsUsed: { type: Number, default: 0 }, messagesReceived: { type: Number, default: 0 },
    messagesSent: { type: Number, default: 0 }, groupsInteracted: { type: Number, default: 0 }
}));

async function saveSessionToMongoDB(number, credentials) {
    try {
        const n = clean(number);
        await Session.findOneAndUpdate({ number: n }, { credentials, updatedAt: new Date() }, { upsert: true, new: true });
        console.log(`📁 [CHOUDHARY-MD] Session saved for ${n}`); return true;
    } catch (e) { console.error('❌ Error saving session:', e); return false; }
}
async function getSessionFromMongoDB(number) {
    try { const s = await Session.findOne({ number: clean(number) }); return s ? s.credentials : null; }
    catch (e) { console.error('❌ Error getting session:', e); return null; }
}
async function deleteSessionFromMongoDB(number) {
    try {
        const n = clean(number);
        await Session.deleteOne({ number: n }); await ActiveNumber.deleteOne({ number: n });
        try { await require('./mongoAuth').clearMongoAuth(n); } catch (_) {}
        console.log(`🗑️ [CHOUDHARY-MD] Session deleted for ${n}`); return true;
    } catch (e) { console.error('❌ Error deleting session:', e); return false; }
}
async function getUserConfigFromMongoDB(number) {
    try {
        const n = clean(number);
        const found = await UserConfig.findOne({ number: n });
        if (found) return found.config;
        const cfg = defaultConfig();
        await UserConfig.create({ number: n, config: cfg }); return cfg;
    } catch (e) { console.error('❌ Error getting user config:', e); return {}; }
}
async function updateUserConfigInMongoDB(number, newConfig) {
    try {
        const n = clean(number);
        await UserConfig.findOneAndUpdate({ number: n }, { config: newConfig, updatedAt: new Date() }, { upsert: true, new: true });
        console.log(`⚙️ [CHOUDHARY-MD] Config updated for ${n}`); return true;
    } catch (e) { console.error('❌ Error updating user config:', e); return false; }
}
async function saveOTPToMongoDB(number, otp, config) {
    try { await OTP.create({ number: clean(number), otp, config }); return true; }
    catch (e) { console.error('❌ Error saving OTP:', e); return false; }
}
async function verifyOTPFromMongoDB(number, otp) {
    try {
        const r = await OTP.findOne({ number: clean(number), otp, expiresAt: { $gt: new Date() } });
        if (!r) return { valid: false, error: 'Invalid or expired OTP' };
        await OTP.deleteOne({ _id: r._id }); return { valid: true, config: r.config };
    } catch (e) { return { valid: false, error: 'Verification error' }; }
}
async function addNumberToMongoDB(number) {
    try { await ActiveNumber.findOneAndUpdate({ number: clean(number) }, { lastConnected: new Date(), isActive: true }, { upsert: true, new: true }); return true; }
    catch (e) { return false; }
}
async function removeNumberFromMongoDB(number) {
    try { await ActiveNumber.deleteOne({ number: clean(number) }); return true; } catch (e) { return false; }
}
async function getAllNumbersFromMongoDB() {
    try { return (await ActiveNumber.find({ isActive: true })).map(n => n.number); } catch (e) { return []; }
}
async function incrementStats(number, field) {
    try {
        const today = new Date().toISOString().split('T')[0];
        await Stats.findOneAndUpdate({ number: clean(number), date: today }, { $inc: { [field]: 1 } }, { upsert: true, new: true });
    } catch (e) { console.error('❌ Error updating stats:', e); }
}
async function getStatsForNumber(number) {
    try { return await Stats.find({ number: clean(number) }).sort({ date: -1 }).limit(30); } catch (e) { return []; }
}

module.exports = {
    connectdb, isDbReady, Session, UserConfig, OTP, ActiveNumber, Stats,
    saveSessionToMongoDB, getSessionFromMongoDB, deleteSessionFromMongoDB,
    getUserConfigFromMongoDB, updateUserConfigInMongoDB,
    saveOTPToMongoDB, verifyOTPFromMongoDB,
    addNumberToMongoDB, removeNumberFromMongoDB, getAllNumbersFromMongoDB,
    incrementStats, getStatsForNumber,
    getUserConfig: async (number) => (await getUserConfigFromMongoDB(number)) || {},
    updateUserConfig: updateUserConfigInMongoDB
};
