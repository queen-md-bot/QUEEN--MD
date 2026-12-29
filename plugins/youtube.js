// 👑 CHOUDHARY MD - YouTube + Spotify Search
const { cmd } = require('../inconnuboy');
const { findVideo, yts } = require('../lib/yt');
const { getJson } = require('../lib/util');

const footer = "© Powered by 👑 CHOUDHARY MD";

async function infoCard(conn, from, mek, v, label) {
    const caption =
        `╭━━〔 ${label} 〕━━━╮\n` +
        `┃ 🎧 *Title:* ${v.title}\n` +
        `┃ ⏱️ *Duration:* ${v.timestamp || '-'}\n` +
        `┃ 👁️ *Views:* ${(v.views || 0).toLocaleString()}\n` +
        `┃ 🔗 ${v.url}\n╰━━━━━━━━━━━━━━━╯\n\n> ${footer}`;
    const thumb = v.thumbnail || v.image;
    if (thumb) await conn.sendMessage(from, { image: { url: thumb }, caption }, { quoted: mek }).catch(() => conn.sendMessage(from, { text: caption }, { quoted: mek }));
    else await conn.sendMessage(from, { text: caption }, { quoted: mek });
}

async function searchFlow(conn, mek, from, q, reply, label) {
    const v = await findVideo(q);
    if (!v) return reply('❌ Kuch nahi mila. Naam ya link check karo.\n\n> ' + footer);
    await infoCard(conn, from, mek, v, label);
    await conn.sendMessage(from, { react: { text: '✅', key: mek.key } });
}

cmd({ pattern: 'song', alias: ['play', 'audio'], desc: 'YouTube par gana search', category: 'search', react: '🎧', filename: __filename },
    async (conn, mek, m, { from, q, reply, prefix, command }) => {
        if (!q) return reply(`❌ Gane ka naam do.\nExample: *${prefix}${command} tum hi ho*\n\n> ${footer}`);
        try { await searchFlow(conn, mek, from, q, reply, '🎵 MUSIC FOUND'); }
        catch (e) { reply('❌ Error: ' + e.message + '\n\n> ' + footer); }
    });

cmd({ pattern: 'video', alias: ['vdl', 'ytv', 'video2'], desc: 'YouTube par video search', category: 'search', react: '🎬', filename: __filename },
    async (conn, mek, m, { from, q, reply, prefix, command }) => {
        if (!q) return reply(`❌ Video ka naam do.\nExample: *${prefix}${command} perfect ed sheeran*\n\n> ${footer}`);
        try { await searchFlow(conn, mek, from, q, reply, '🎬 VIDEO FOUND'); }
        catch (e) { reply('❌ Error: ' + e.message + '\n\n> ' + footer); }
    });

cmd({ pattern: 'play2', desc: 'YouTube search', category: 'search', react: '▶️', filename: __filename },
    async (conn, mek, m, { from, q, reply, prefix }) => {
        if (!q) return reply(`❌ Naam do.\nExample: *${prefix}play2 ya ali*\n\n> ${footer}`);
        try { await searchFlow(conn, mek, from, q, reply, '▶️ PLAY'); }
        catch (e) { reply('❌ Error: ' + e.message + '\n\n> ' + footer); }
    });

cmd({ pattern: 'drama', alias: ['ep', 'episode', 'darama'], desc: 'Drama episode search (YouTube)', category: 'search', react: '🎭', filename: __filename },
    async (conn, mek, m, { from, q, reply, prefix }) => {
        if (!q) return reply(`❌ Drama ka naam likho.\nExample: *${prefix}drama kabhi main kabhi tum episode 1*\n\n> ${footer}`);
        try { await searchFlow(conn, mek, from, q, reply, '🎭 DRAMA'); }
        catch (e) { reply('❌ Error: ' + e.message + '\n\n> ' + footer); }
    });

cmd({ pattern: 'yts', alias: ['ytsearch'], desc: 'YouTube search', category: 'search', react: '🔎', filename: __filename },
    async (conn, mek, m, { from, q, reply, prefix }) => {
        if (!q) return reply(`❌ Search ka naam likho.\nExample: *${prefix}yts arijit singh*\n\n> ${footer}`);
        try {
            const r = await yts(q);
            const list = (r.videos || []).slice(0, 10);
            if (!list.length) return reply('❌ Kuch nahi mila.\n\n> ' + footer);
            let t = `🔎 *YouTube Search:* ${q}\n\n`;
            list.forEach((v, i) => { t += `*${i + 1}. ${v.title}*\n⏱️ ${v.timestamp}  👁️ ${(v.views || 0).toLocaleString()}\n🔗 ${v.url}\n\n`; });
            t += `> ${footer}`;
            await conn.sendMessage(from, { text: t }, { quoted: mek });
        } catch (e) { reply('❌ Error: ' + e.message + '\n\n> ' + footer); }
    });

cmd({ pattern: 'spotify', desc: 'Spotify gana search', category: 'search', react: '🟢', filename: __filename },
    async (conn, mek, m, { from, q, reply, prefix }) => {
        if (!q) return reply(`❌ Spotify link ya gane ka naam do.\nExample: *${prefix}spotify blinding lights*\n\n> ${footer}`);
        try {
            let query = q;
            if (/open\.spotify\.com/i.test(q)) {
                const o = await getJson(`https://open.spotify.com/oembed?url=${encodeURIComponent(q)}`);
                if (o && o.title) query = o.title;
            }
            await searchFlow(conn, mek, from, query, reply, '🟢 SPOTIFY');
        } catch (e) { reply('❌ Gana nahi mila: ' + e.message + '\n\n> ' + footer); }
    });
