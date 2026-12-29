// 👑 CHOUDHARY MD

const { cmd } = require('../inconnuboy');
const config = require('../config');
const converter = require('../lib/converter');

const voiceClips = [
  'https://files.catbox.moe/pw4yuu.mp3',
  'https://files.catbox.moe/tuueyw.mp3',
  'https://files.catbox.moe/q56rza.mp3',
  'https://files.catbox.moe/ldrebe.mp3',
  'https://files.catbox.moe/cpjqjd.mp3',
  'https://files.catbox.moe/v5c4fd.mp3',
  'https://files.catbox.moe/naub62.mp3',
  'https://files.catbox.moe/ez7wvh.mp3',
  'https://files.catbox.moe/3ruryr.mp3',
  'https://files.catbox.moe/vxfry5.mp3',
  'https://files.catbox.moe/hk2fjw.mp3',
  'https://files.catbox.moe/pvymqf.mp3',
  'https://files.catbox.moe/md2jm5.mp3',
  'https://files.catbox.moe/ypx92a.mp3',
  'https://files.catbox.moe/7tv2do.mp3',
  'https://files.catbox.moe/sr8k3y.mp3'
];

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

cmd({
  on: "body"
}, async (conn, m, store, { isGroup, botNumber2 }) => {
  try {
    const mek = m.mek || m;
    if (mek.key?.fromMe) return;
    if (config.MENTION_REPLY !== 'true' || !isGroup || !botNumber2) return;
    const mentioned = m.mentionedJid || [];
    if (!mentioned.includes(botNumber2)) return;
    const chatId = m.chat;
    await conn.sendPresenceUpdate('recording', chatId);
    const randomClip = voiceClips[Math.floor(Math.random() * voiceClips.length)];
    const audioResponse = await fetch(randomClip);
    const arrayBuffer = await audioResponse.arrayBuffer();
    const audioBuffer = Buffer.from(arrayBuffer);
    await delay(3000);
    const pttAudio = await converter.toPTT(audioBuffer, 'mp3');
    await conn.sendMessage(chatId, {
      audio: pttAudio,
      mimetype: 'audio/ogg; codecs=opus',
      ptt: true
    }, { quoted: m });
  } catch (e) {
    console.error('Error in mention reply:', e);
  }
});

cmd({
  pattern: "mee",
  alias: ["me"],
  desc: "Send a random voice message",
  category: "other",
  react: "🎵",
  filename: __filename
}, async (conn, mek, m, { from, reply }) => {
  try {
    const chatId = from;
    await conn.sendPresenceUpdate('recording', chatId);
    const randomClip = voiceClips[Math.floor(Math.random() * voiceClips.length)];
    const audioResponse = await fetch(randomClip);
    const arrayBuffer = await audioResponse.arrayBuffer();
    const audioBuffer = Buffer.from(arrayBuffer);
    await delay(3000);
    const pttAudio = await converter.toPTT(audioBuffer, 'mp3');
    await conn.sendMessage(chatId, {
      audio: pttAudio,
      mimetype: 'audio/ogg; codecs=opus',
      ptt: true
    }, { quoted: m });
  } catch (e) {
    console.error('Error in mention command:', e);
    await reply(`❌ Error: ${e.message}\n\n> © Powered by 👑 CHOUDHARY MD`);
  }
});
