const { cmd } = require('../inconnuboy');

async function checkAdminStatus(conn, chatId, senderId) {
    try {
        const metadata = await conn.groupMetadata(chatId);
        const participants = metadata.participants || [];
        const botId = conn.user?.id || '';
        const botLid = conn.user?.lid || '';
        const botNumber = botId.includes(':') ? botId.split(':')[0] : (botId.includes('@') ? botId.split('@')[0] : botId);
        const senderNumber = senderId.includes(':') ? senderId.split(':')[0] : (senderId.includes('@') ? senderId.split('@')[0] : senderId);
        const senderIdWithoutSuffix = senderId.split('@')[0];
        let isBotAdmin = false;
        let isSenderAdmin = false;
        for (let p of participants) {
            if (p.admin === "admin" || p.admin === "superadmin") {
                const pId = p.id ? p.id.split('@')[0] : '';
                const pLid = p.lid ? p.lid.split('@')[0] : '';
                const pPhoneNumber = p.phoneNumber ? p.phoneNumber.split('@')[0] : '';
                if (botId.includes(pId) || botLid === pLid || botNumber === pPhoneNumber) isBotAdmin = true;
                if (senderId.includes(pId) || senderIdWithoutSuffix === pLid || senderNumber === pPhoneNumber) isSenderAdmin = true;
            }
        }
        return { isBotAdmin, isSenderAdmin };
    } catch (err) {
        return { isBotAdmin: false, isSenderAdmin: false };
    }
}

cmd({
    pattern: "end",
    alias: ["byeall", "kickall", "endgc"],
    desc: "Removes all members from the group except whitelisted numbers (LID Support)",
    category: "owner",
    react: "⚠️",
    filename: __filename
},
async (conn, mek, m, { from, isGroup, reply, groupMetadata, isCreator, sender }) => {
    try {
        if (!isGroup) return reply("❌ This command only works in groups.");
        if (!isCreator) return reply("❌ Only the *Owner* can use this command.");

        const { isBotAdmin, isSenderAdmin } = await checkAdminStatus(conn, from, sender);
        if (!isBotAdmin) return reply("❌ I need to be an *Admin* to clean this group.");

        // Whitelist: yahan apne safe numbers poore likho
        const ignoreList = [
            sender.split('@')[0].split(':')[0]
        ];

        const botIdPrefix = conn.user.id.split(':')[0].split('@')[0];
        const botLidPrefix = conn.user.lid ? conn.user.lid.split('@')[0] : null;
        const participants = groupMetadata.participants || [];
        
        const targets = participants.filter(p => {
            const pNumber = p.id.split('@')[0];
            const pLid = p.lid ? p.lid.split('@')[0] : null;
            const pPhone = p.phoneNumber ? p.phoneNumber.split('@')[0] : null;
            const isWhitelisted = ignoreList.some(num => pNumber === num || pPhone === num || (pLid && pLid === num));
            const isBot = pNumber === botIdPrefix || pPhone === botIdPrefix || (botLidPrefix && pLid === botLidPrefix);
            return !isWhitelisted && !isBot;
        });

        const jids = targets.map(p => p.id);
        if (jids.length === 0) return reply("✅ No members to remove. Everyone is either whitelisted or it's just me.");

        await reply(`⏳ *Cleaning Group...*\nRemoving ${jids.length} members.\nLID-Protection: Enabled ✅`);

        await conn.groupParticipantsUpdate(from, jids, "remove");

        await conn.sendMessage(from, { 
            text: `*🚨 GROUP ENDED SUCCESSFULLY*\n\n*Removed:* ${jids.length} members\n*Safe:* Owner + Bot\n\n*© Powered By 👑 CHOUDHARY XMD*`
        }, { quoted: mek });

    } catch (error) {
        console.error("End command error:", error);
        reply("❌ Error: " + error.message + "\n\n> © Powered by 👑 CHOUDHARY XMD");
    }
});
