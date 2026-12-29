const config = require('../config');
const { cmd, commands } = require('../inconnuboy');

// 👑 CHOUDHARY MD
cmd({
    pattern: "ping",
    alias: ["speed","pong"],
    use: '.ping',
    desc: "Check bot's response time.",
    category: "main",
    react: "⚡",
    filename: __filename
},
async (conn, mek, m, { from, quoted, sender, reply }) => {
    try {
        const start = new Date().getTime();
        const reactionEmojis = ['🔥', '⚡', '🚀', '💨', '🎯', '🎉', '🌟', '💥', '🕐', '🔹'];
        const textEmojis = ['💎', '🏆', '⚡️', '🚀', '🎶', '🌠', '🌀', '🔱', '🛡️', '✨'];
        const reactionEmoji = reactionEmojis[Math.floor(Math.random() * reactionEmojis.length)];
        let textEmoji = textEmojis[Math.floor(Math.random() * textEmojis.length)];
        while (textEmoji === reactionEmoji) {
            textEmoji = textEmojis[Math.floor(Math.random() * textEmojis.length)];
        }
        await conn.sendMessage(from, {
            react: { text: textEmoji, key: mek.key }
        });
        const end = new Date().getTime();
        const responseTime = end - start;
        const text = `> *👑 CHOUDHARY MD SPEED: ${responseTime}ms ${reactionEmoji}*`;
        await conn.sendMessage(from, {
            text,
            contextInfo: { mentionedJid: [sender] }
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in ping command:", e);
        reply(`An error occurred: ${e.message}\n\n> © Powered by 👑 CHOUDHARY MD`);
    }
});

// ping2 
cmd({
    pattern: "ping2",
    desc: "Check bot's response time.",
    category: "main",
    react: "🍂",
    filename: __filename
},
async (conn, mek, m, { from, reply }) => {
    try {
        const startTime = Date.now()
        const message = await conn.sendMessage(from, { text: '*PINGING...*' })
        const endTime = Date.now()
        const ping = endTime - startTime
        await conn.sendMessage(from, { text: `*🔥 👑 CHOUDHARY MD SPEED : ${ping}ms*` }, { quoted: message })
    } catch (e) {
        console.log(e)
        reply(`${e}\n\n> © Powered by 👑 CHOUDHARY MD`)
    }
});
