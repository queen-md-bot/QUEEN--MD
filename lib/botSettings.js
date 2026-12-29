// 👑 CHOUDHARY MD - Per-user extra settings
const mongoose = require('mongoose');
const { getUserConfigFromMongoDB } = require('./database');

const COLLECTION = 'bot_settings';
const cache = new Map();
const TTL = 8000;
const digits = (v) => String(v || '').replace(/[^0-9]/g, '');

async function getExtra(number) {
    const n = digits(number);
    try {
        const doc = await mongoose.connection.collection(COLLECTION).findOne({ number: n });
        return (doc && doc.settings) || {};
    } catch (_) { return {}; }
}

async function getMerged(number) {
    const n = digits(number);
    const hit = cache.get(n);
    if (hit && Date.now() - hit.at < TTL) return hit.value;
    let base = {};
    try { base = (await getUserConfigFromMongoDB(n)) || {}; } catch (_) {}
    if (base && typeof base.toObject === 'function') base = base.toObject();
    const value = { ...base, ...(await getExtra(n)) };

    if (!value.botname || /queen/i.test(value.botname)) value.botname = '👑 CHOUDHARY MD';
    if (value.AUTO_STATUS_MSG && /queen/i.test(value.AUTO_STATUS_MSG)) {
        value.AUTO_STATUS_MSG = 'Hello from CHOUDHARY-MD 🔥';
    }

    cache.set(n, { at: Date.now(), value });
    return value;
}

async function setSetting(number, key, val) {
    const n = digits(number);
    await mongoose.connection.collection(COLLECTION).updateOne(
        { number: n },
        { $set: { number: n, [`settings.${key}`]: val, updatedAt: new Date() } },
        { upsert: true }
    );
    cache.delete(n);
}

async function unsetSetting(number, key) {
    const n = digits(number);
    await mongoose.connection.collection(COLLECTION).updateOne({ number: n }, { $unset: { [`settings.${key}`]: '' } });
    cache.delete(n);
}

const dropCache = (number) => cache.delete(digits(number));

module.exports = { getMerged, setSetting, unsetSetting, dropCache, getExtra };
