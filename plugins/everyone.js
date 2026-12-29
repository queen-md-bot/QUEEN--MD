// 👑 CHOUDHARY XMD

const config = require('../config')
const { cmd, commands } = require('../inconnuboy')
const { getBuffer, getGroupAdmins, getRandom, h2k, isUrl, Json, runtime, sleep, fetchJson } = require('../lib/functions')

cmd({
    pattern: "everyone",
    react: "🔊",
    alias: ["all"],
    desc: "To mention all group members with new @all format",
    category: "group",
    use: '.everyone [message]',
    filename: __filename
},
async (conn, mek, m, { from, participants, reply, isGroup, isAdmins, isCreator, prefix, command, args, body }) => {
    try {
        await conn.sendPresenceUpdate('composing', from);
        
        if (!isGroup) {
            await conn.sendMessage(from, { react: { text: '❌', key: m.key } });
            return reply("❌ This command can only be used in groups.\n\n> © Powered by 👑 CHOUDHARY XMD");
        }

        if (!isAdmins && !isCreator) {
            await conn.sendMessage(from, { react: { text: '❌', key: m.key } });
            return reply("❌ Only group admins or the bot owner can use this command.\n\n> © Powered by 👑 CHOUDHARY XMD");
        }

        let groupInfo = await conn.groupMetadata(from).catch(() => null);
        if (!groupInfo) return reply("❌ Failed to fetch group information.");

        let message = body.slice(body.indexOf(command) + command.length).trim();
        if (!message) message = "Attention Everyone";

        let teks = `@all ${message}\n\n> © Powered by 👑 CHOUDHARY XMD`;

        await conn.sendMessage(from, { 
            text: teks,
            contextInfo: {
                nonJidMentions: 1,
                mentionedJid: [],
                groupMentions: []
            }
        }, { quoted: mek });

    } catch (e) {
        console.error("Everyone Command Error:", e);
        reply(`❌ *Error Occurred !!*\n\n${e.message || e}\n\n> © Powered by 👑 CHOUDHARY XMD`);
    }
});
