const { cmd, commands } = require('../inconnuboy');
const config = require('../config');

// 👑 CHOUDHARY MD
cmd({
    pattern: "repo",
    alias: ["sc", "script", "source"],
    desc: "Get bot source code and repository link",
    category: "main",
    react: "📁",
    filename: __filename
}, async (conn, mek, m, { from, reply }) => {
    try {
        let repoText = `*╭────⬡ 👑 CHOUDHARY MD ⬡────⭓*
*├▢ 📂 Repository:* 👑 CHOUDHARY MD
*├▢ 👨‍💻 Owner:* CHOUDHARY
*├▢ 📞 Number:* 923106236340
*├▢ 🏷️ Version:* 1.0
*╰─────────────────⭓*

*╭────⬡ LINK ⬡────*
*├▢ 🌐 Web:* ${config.APP_URL || ''}
*╰────────────────*

> *© Powered by 👑 CHOUDHARY MD*`;

        await conn.sendMessage(from, {
            image: { url: config.MENU_IMAGE_URL || 'https://up6.cc/2026/06/178265938722861.jpg' },
            caption: repoText,
            contextInfo: {
                mentionedJid: [m.sender]
            }
        }, { quoted: mek });

    } catch (e) {
        console.log(e);
        reply(`❌ Error: ${e.message}\n\n> © Powered by 👑 CHOUDHARY MD`);
    }
});
