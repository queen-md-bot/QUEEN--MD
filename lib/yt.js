// 👑 CHOUDHARY MD - YouTube Search
const yts = require('yt-search');
const { getBuffer } = require('./util');

const YT_RE = /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i;

function videoIdOf(text) {
    const m = String(text || '').match(YT_RE);
    return m ? m[1] : null;
}

async function findVideo(query) {
    const id = videoIdOf(query);
    if (id) {
        const v = await yts({ videoId: id });
        if (v && v.title) return v;
        return { videoId: id, url: `https://youtu.be/${id}`, title: 'YouTube Video' };
    }
    const r = await yts(query);
    if (!r || !r.videos || !r.videos.length) return null;
    return r.videos[0];
}

async function sendRemote(conn, from, type, url, extra, quoted) {
    try {
        return await conn.sendMessage(from, { [type]: { url }, ...extra }, { quoted });
    } catch (_) {
        const buffer = await getBuffer(url);
        return conn.sendMessage(from, { [type]: buffer, ...extra }, { quoted });
    }
}

module.exports = { yts, findVideo, videoIdOf, sendRemote };
