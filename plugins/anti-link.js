const { cmd, commands } = require('../inconnuboy');
const config = require('../config');
async function isUserAdmin(conn, chatId, userId) {
    try {
        const metadata = await conn.groupMetadata(chatId);
        const normalizeId = (id) => id ? id.replace(/:[0-9]+/g, '').replace(/@(lid|s\.whatsapp\.net|c\.us|g\.us)/g, '').replace(/[^\d]/g, '') : '';
        const uid = normalizeId(userId);
        for (let p of metadata.participants || []) {
            for (let pid of [p.id, p.lid, p.phoneNumber, p.jid].filter(Boolean)) {
                if (normalizeId(pid) === uid) return p.admin === "admin" || p.admin === "superadmin";
            }
        }
        return false;
    } catch (err) { return false; }
}
async function isBotAdmin(conn, chatId) {
    try {
        const metadata = await conn.groupMetadata(chatId);
        const normalizeId = (id) => id ? id.replace(/:[0-9]+/g, '').replace(/@(lid|s\.whatsapp\.net|c\.us|g\.us)/g, '').replace(/[^\d]/g, '') : '';
        const botId = normalizeId(conn.user?.id || ''), botLid = normalizeId(conn.user?.lid || '');
        for (let p of metadata.participants || []) {
            if (p.admin === "admin" || p.admin === "superadmin") {
                for (let pid of [p.id, p.lid, p.phoneNumber].filter(Boolean)) {
                    const n = normalizeId(pid);
                    if (n === botId || n === botLid) return true;
                }
            }
        }
        return false;
    } catch (err) { return false; }
}
cmd({
    pattern: "antilink",
    desc: "Anti-link system ko on ya off karein.",
    category: "admin",
    use: ".antilink on/off",
    filename: __filename
}, async (conn, m, store, { from, args, reply, isGroup, sender }) => {
    try {
        if (!isGroup) return reply("❌ Ye command sirf groups mein use kiya ja sakta hai.");
        if (!await isUserAdmin(conn, from, sender)) return reply("❌ Sirf group admins hi ise ON/OFF kar sakte hain.");
        if (!args[0]) return reply("Usage: `.antilink on` ya `.antilink off`.");
        if (args[0].toLowerCase() === 'on') {
            config.ANTI_LINK = 'true';
            return reply("✅ *Anti-link Protection active ho gayi hai.*\n\n> © Powered by 👑 CHOUDHARY XMD");
        } else if (args[0].toLowerCase() === 'off') {
            config.ANTI_LINK = 'false';
            return reply("❌ *Anti-link Protection band kar di gayi hai.*\n\n> © Powered by 👑 CHOUDHARY XMD");
        } else return reply("Invalid option! Use 'on' or 'off'.");
    } catch (e) { console.error(e); }
});
cmd({ 'on': "body" }, async (conn, m, store, { from, body, sender, isGroup }) => {
    try {
        if (config.ANTI_LINK === 'false' || !config.ANTI_LINK || config.ANTI_LINK === false) return;
        if (!isGroup) return;
        let cleanBody = body.replace(/[\s\u200b-\u200d\uFEFF]/g, '').toLowerCase();
        const urlRegex = /(?:https?:\/\/)?(?:www\.)?[a-z0-9-]+\.(?:com|org|net|co|pk|biz|id|info|xyz|online|site|website|tech|shop|store|blog|app|dev|io|ai|gov|edu|mil|me)(?:\/[^\s]*)?|whatsapp\.com\/channel\/|wa\.me\//gi;
        if (urlRegex.test(cleanBody)) {
            if (await isUserAdmin(conn, from, sender)) return;
            if (!await isBotAdmin(conn, from)) return;
            const userNumber = sender.split('@')[0] || 'User';
            if (config.ANTI_LINK === 'true' || config.ANTI_LINK === true) {
                try { await conn.sendMessage(from, { 'delete': m.key }); } catch (e) {}
                await conn.sendMessage(from, {
                    'text': `🚫 *ANTI-LINK PROTECTION*\n\n@${userNumber} ko link bhejne ki wajah se remove kar diya gaya hai.\n\n> © Powered by 👑 CHOUDHARY XMD`,
                    'mentions': [sender]
                });
                await conn.groupParticipantsUpdate(from, [sender], "remove");
            }
        }
    } catch (error) { console.error("Anti-link system error:", error); }
});
