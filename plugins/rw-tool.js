const { cmd } = require('../inconnuboy');
const baileys = require('@whiskeysockets/baileys');
const converter = require('../data/converter'); 
const crypto = require('crypto');

/**
 * 👑 CHOUDHARY MD: Fixed Universal Group Status V2 Relay
 */
async function relayStatus(conn, jid, content, type) {
    const messageSecret = crypto.randomBytes(32);
    let msgContent = {};

    if (type === 'image') {
        msgContent = { image: content.buffer, caption: content.caption };
    } else if (type === 'video') {
        msgContent = { video: content.buffer, caption: content.caption };
    } else if (type === 'audio') {
        msgContent = { 
            audio: content.buffer, 
            mimetype: 'audio/ogg; codecs=opus', 
            ptt: true 
        };
    } else {
        msgContent = { text: content.text };
    }

    const msg = await baileys.generateWAMessage(jid, msgContent, {
        userJid: conn.user.id,
        upload: conn.waUploadToServer
    });

    const relayMsg = {
        groupStatusMessageV2: {
            message: msg.message,
            messageContextInfo: { messageSecret }
        }
    };

    await conn.relayMessage(jid, relayMsg, { messageId: msg.key.id });
    return msg;
}

cmd({
    pattern: "gcstatus",
    alias: ["groupstatus", "statusrelay"],
    react: "🌟",
    desc: "Relay Text/Photo/Video/Voice as Group Status.",
    category: "tools",
    use: ".gcstatus (reply to any media or type text)",
    filename: __filename
}, async (conn, mek, m, { from, reply, text, isAdmins, isOwner }) => {
    try {
        if (!isAdmins && !isOwner) return reply("❌ *👑 CHOUDHARY MD:* Admins only.");

        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || '';
        
        if (/image/.test(mime)) {
            await reply("⏳ *Uploading Photo Status...*");
            const buffer = await q.download();
            await relayStatus(conn, from, { buffer, caption: text || '' }, 'image');
            return reply("✅ *Photo Status Shared!*\n\n> © Powered by 👑 CHOUDHARY MD");
        }

        if (/video/.test(mime)) {
            await reply("⏳ *Uploading Video Status...*");
            const buffer = await q.download();
            await relayStatus(conn, from, { buffer, caption: text || '' }, 'video');
            return reply("✅ *Video Status Shared!*\n\n> © Powered by 👑 CHOUDHARY MD");
        }

        if (/audio/.test(mime)) {
            await reply("⏳ *Processing Voice Status...*");
            let buffer = await q.download();
            const ext = mime.split('/')[1] || 'mp3';
            try {
                buffer = await converter.toPTT(buffer, ext);
            } catch (convErr) {
                console.log("Conversion failed, trying direct upload...");
            }
            await relayStatus(conn, from, { buffer }, 'audio');
            return reply("✅ *Voice Status Shared!*\n\n> © Powered by 👑 CHOUDHARY MD");
        }

        if (!text && !m.quoted) return reply("❌ Please reply to media or provide text.");
        
        const statusText = text || (m.quoted ? m.quoted.text : '');
        await reply("⏳ *Sending Text Status...*");
        await relayStatus(conn, from, { text: statusText }, 'text');
        return reply("✅ *Text Status Shared!*\n\n> © Powered by 👑 CHOUDHARY MD");

    } catch (err) {
        console.error(err);
        reply(`❌ *👑 CHOUDHARY MD Error:* ${err.message}`);
    }
});
