// ✅ CHOUDHARY XMD - Drama Downloader

const { cmd } = require('../inconnuboy');
const yts = require('yt-search');
const axios = require('axios');
const config = require('../config');

cmd({
    pattern: "drama",
    alias: ["ep", "episode"],
    desc: "Download YouTube videos as document",
    category: "download",
    react: "📺",
    filename: __filename
}, async (conn, mek, m, { from, q, reply }) => {
    try {
        if (!q) return await reply("🎥 Please provide a YouTube video name or URL!\n\nExample: `.drama kabhi main kabhi tum ep5`\n\n> © Powered by 👑 CHOUDHARY XMD");

        let url = q;
        let videoInfo = null;

        function getVideoId(url) {
            const match = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
            return match ? match[1] : null;
        }

        if (q.startsWith('http://') || q.startsWith('https://')) {
            if (!q.includes("youtube.com") && !q.includes("youtu.be")) {
                return await reply("❌ Please provide a valid YouTube URL!\n\n> © Powered by 👑 CHOUDHARY XMD");
            }
            const videoId = getVideoId(q);
            if (!videoId) return await reply("❌ Invalid YouTube URL!");
            videoInfo = await yts({ videoId });
        } else {
            const search = await yts(q);
            videoInfo = search.videos[0];
            if (!videoInfo) return await reply("❌ No video results found!");
            url = videoInfo.url;
        }

        await conn.sendMessage(from, {
            image: { url: videoInfo.thumbnail },
            caption: `*🎬 DRAMA DOWNLOADER*\n\n🎞️ *Title:* ${videoInfo.title}\n📺 *Channel:* ${videoInfo.author.name}\n🕒 *Duration:* ${videoInfo.timestamp}\n\n*Status:* Download Drama...\n\n*© Powered By 👑 CHOUDHARY XMD*\nChannel: ${config.CHANNEL_LINK}`
        }, { quoted: mek });

        const apiUrl = `https://jawad-tech.vercel.app/download/ytdl?url=${encodeURIComponent(url)}`;
        const { data } = await axios.get(apiUrl);

        if (!data?.status || !data?.result?.mp4) {
            return await reply("❌ Failed to fetch download link! Please try again later.\n\n> © Powered by 👑 CHOUDHARY XMD");
        }

        const vid = data.result;

        await conn.sendMessage(from, {
            document: { url: vid.mp4 },
            fileName: `${vid.title}.mp4`,
            mimetype: 'video/mp4',
            caption: `🎬 *${vid.title}*\n\n*© Powered By 👑 CHOUDHARY XMD*\nChannel: ${config.CHANNEL_LINK}`
        }, { quoted: mek });

        await conn.sendMessage(from, { react: { text: '✅', key: m.key } });

    } catch (e) {
        console.error("❌ Error in .drama command:", e);
        await reply("⚠️ Something went wrong! Try again later.\n\n> © Powered by 👑 CHOUDHARY XMD");
        await conn.sendMessage(from, { react: { text: '❌', key: m.key } });
    }
});
