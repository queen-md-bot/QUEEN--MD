// 👑 OWNER commands: owner, block, unblock, fullpp, setpp, restart, shutdown, updatecmd
// 👑 CHOUDHARY MD
const { cmd, commands } = require('../inconnuboy');
const config = require('../config');
const fs = require('fs');
const path = require('path');
const { getMediaBuffer } = require('../lib/util');

const BOT_NAME = "👑 CHOUDHARY MD";
const OWNER_NAME = "CHOUDHARY";
const OWNER_NUMBER = "923106236340";
const BOT_FOOTER = "© Powered by 👑 CHOUDHARY MD";

const onlyOwner = (reply) => reply('❌ Ye command sirf *owner* ke liye hai.');

cmd({ pattern: 'owner', alias: ['creator', 'dev'], desc: 'Owner ka contact', category: 'owner', react: '👑', filename: __filename },
    async (conn, mek, m, { from, botNumber, userConfig: u }) => {
        const name = OWNER_NAME;
        const num = OWNER_NUMBER;
        const vcard = `BEGIN:VCARD\nVERSION:3.0\nFN:${name}\nORG:${BOT_NAME};\nTEL;type=CELL;type=VOICE;waid=${num}:+${num}\nEND:VCARD`;
        await conn.sendMessage(from, { contacts: { displayName: name, contacts: [{ vcard }] } }, { quoted: mek });
        await conn.sendMessage(from, { text: `👑 *Owner:* ${name}\n📞 wa.me/${num}\n\n> ${BOT_FOOTER}` }, { quoted: mek });
    });

async function targetJid(mek, m, args, from, isGroup) {
    const ctxInfo = (m.msg && m.msg.contextInfo) || {};
    if (ctxInfo.mentioned
