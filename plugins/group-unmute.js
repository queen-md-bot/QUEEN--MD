const config = require('../config')
const { cmd } = require('../inconnuboy')

async function checkAdminStatus(conn, chatId, senderId) {
    try {
        const metadata = await conn.groupMetadata(chatId);
        const participants = metadata.participants || [];
        const botId = conn.user?.id || '';
        const botLid = conn.user?.lid || '';
        const botNumber = botId.split(':')[0].split('@')[0];
        const senderNumber = (senderId || '').split(':')[0].split('@')[0];
        let isBotAdmin = false;
        let isSenderAdmin = false;
        for (let p of participants) {
            if (p.admin === "admin" || p.admin === "superadmin") {
                const ids = [p.id, p.lid, p.phoneNumber].filter(Boolean).map(x => x.split(':')[0].split('@')[0]);
                if (ids.includes(botNumber) || ids.includes(botLid.split(':')[0].split('@')[0])) isBotAdmin = true;
                if (ids.includes(senderNumber)) isSenderAdmin = true;
            }
        }
        return { isBotAdmin, isSenderAdmin };
    } catch (err) {
        console.error('❌ Error checking admin status:', err);
        return { isBotAdmin: false, isSenderAdmin: false };
    }
}

// --- Unmute Command ---
cmd({
    pattern: "unmute",
    alias: ["groupunmute", "open"],
    react: "🔓",
    desc: "Unmute the group (Allow everyone to send messages).",
    category: "group",
    filename: __filename
},           
async (conn, mek, m, { from, isGroup, reply }) => {
    try {
        if (!isGroup) return reply("❌ This command can only be used in groups.");
        const senderId = mek.key.participant || mek.key.remoteJid || (mek.key.fromMe ? conn.user?.id : null);
        if (!senderId) return reply("❌ Could not identify sender.");
        const { isBotAdmin, isSenderAdmin } = await checkAdminStatus(conn, from, senderId);
        if (!isSenderAdmin) return reply("❌ Only group admins can use this command.");
        if (!isBotAdmin) return reply("❌ I need to be an admin to unmute the group.");
        await conn.groupSettingUpdate(from, "not_announcement");
        await conn.sendMessage(from, { 
            text: `*🔓 Group Unmuted Successfully*\n\nNow all participants can send messages in this group.\n\n*© Powered By 👑 CHOUDHARY XMD*`
        }, { quoted: mek });
    } catch (e) {
        console.error("Error unmuting group:", e);
        reply("❌ Failed to unmute the group. Please check my permissions.\n\n> © Powered by 👑 CHOUDHARY XMD");
    }
});
