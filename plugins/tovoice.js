// 👑 CHOUDHARY MD
const converter = require('../data/converter');
const { cmd } = require('../inconnuboy');

cmd({
pattern: 'tov',
alias: ['voice', 'tovoice'],
desc: 'Convert media to voice message',
category: 'audio',
react: '🎙️',
filename: __filename
}, async (client, m, message, { from, reply }) => {

if (!m.quoted) return reply("⚠️ Kisi *video* ya *audio* ko reply karke *.tov* likho.\n\n> © Powered by 👑 CHOUDHARY MD");

try {

const buffer = await m.quoted.download();
if (!buffer) return reply("❌ Media download nahi hua.\n\n> © Powered by 👑 CHOUDHARY MD");

const ext =
m.quoted.mtype === 'videoMessage' ? 'mp4' :
m.quoted.mtype === 'audioMessage' ? 'm4a' :
null;

if (!ext) return reply("⚠️ Sirf *video* ya *audio* ko voice bana sakta hun.\n\n> © Powered by 👑 CHOUDHARY MD");

if (m.quoted.seconds && m.quoted.seconds > 600) return reply("⚠️ 10 minute se lambi video/audio nahi chalegi.\n\n> © Powered by 👑 CHOUDHARY MD");

const ptt = await converter.toPTT(buffer, ext);

await client.sendMessage(from, {
audio: ptt,
mimetype: 'audio/ogg; codecs=opus',
ptt: true
}, { quoted: message });

await client.sendMessage(from, {
react: { text: "✅", key: message.key }
});

} catch (e) {
console.error('PTT Error:', e);
reply("❌ Voice banane mein error aa gaya.\n\n> © Powered by 👑 CHOUDHARY MD");
}

});
