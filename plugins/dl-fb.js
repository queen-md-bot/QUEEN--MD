//---------------------------------------------------------------------------
//           CHOUDHARY XMD - FACEBOOK VIDEO DOWNLOADER (FSAVER)
//---------------------------------------------------------------------------
//  🚀 HIGH-SPEED FB VIDEO DOWNLOADS (LID & NEWSLETTER SUPPORT)
//---------------------------------------------------------------------------

const { cmd } = require('../inconnuboy');
const axios = require('axios');
const cheerio = require('cheerio');
const config = require('../config');

const FSaver = {
    config: {
        base: 'https://fsaver.net',
        agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36'
    },
    download: async (videoUrl) => {
        try {
            const fetchUrl = `${FSaver.config.base}/download/?url=${encodeURIComponent(videoUrl)}`;
            const { data } = await axios.get(fetchUrl, {
                headers: {
                    "Upgrade-Insecure-Requests": "1",
                    "User-Agent": FSaver.config.agent,
                    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
                    "Referer": "https://fsaver.net/"
                },
                timeout: 15000
            });
            const $ = cheerio.load(data);
            const videoSrc = $('.video__item').attr('src');
            if (!videoSrc) return null;
            return videoSrc.startsWith('http') ? videoSrc : FSaver.config.base + videoSrc;
        } catch (err) {
            console.error("FSaver Error:", err.message);
            return null;
        }
    }
};

// --- COMMAND: FACEBOOK ---
cmd({
    pattern: "fb",
    alias: ["facebook", "fbdl"],
    desc: "Download videos from Facebook.",
    category: "download",
    react: "🎬",
    filename: __filename,
}, async (conn, mek, m, { from, text, reply }) => {
    if (!text) return reply("🎬 *Facebook Downloader*\n\nUsage: `.fb <video link>`\nExample: `.fb https://www.facebook.com/watch/?v=123...`\n\n> © Powered by 👑 CHOUDHARY XMD");

    try {
        await conn.sendMessage(from, { react: { text: "⏳", key: mek.key } });
        const videoUrl = await FSaver.download(text);
        if (!videoUrl) {
            return reply("❌ Video not found. Please make sure the link is public and correct.\n\n> © Powered by 👑 CHOUDHARY XMD");
        }
        const caption = `╭──〔 *🎬 FACEBOOK DOWNLOAD* 〕  
├─ 🔗 *Source:* Facebook
├─ 📂 *Format:* MP4 (HD/SD)
╰───────────────────🚀

*🚀 Powered by 👑 CHOUDHARY XMD*
Channel: ${config.CHANNEL_LINK}`;

        await conn.sendMessage(from, { 
            video: { url: videoUrl }, 
            caption: caption
        }, { quoted: mek });

        await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });
    } catch (e) {
        console.error("FB Command Error:", e);
        reply("❌ An error occurred while processing your request.\n\n> © Powered by 👑 CHOUDHARY XMD");
    }
});
