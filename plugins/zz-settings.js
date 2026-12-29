// 👑 CHOUDHARY MD - SETTINGS + GUARDS
const { cmd } = require('../inconnuboy');
const config = require('../config');
const { setSetting, unsetSetting } = require('../lib/botSettings');
const { makeSticker } = require('../lib/sticker');
const { uploadCatbox, pick, getMediaBuffer, getBuffer } = require('../lib/util');
const converter = require('../lib/converter');

const FOOT = "> © Powered by 👑 CHOUDHARY MD";
const ownerOnly = (reply) => reply('❌ Ye command sirf *owner* ke liye hai.\n\n' + FOOT);

/* ---------------- ON / OFF ---------------- */
function toggle(pattern, alias, key, label, emoji, desc) {
    cmd({ pattern, alias, desc: desc || `${label} on/off`, category: 'settings', react: emoji, filename: __filename },
        async (conn, mek, m, ctx) => {
            const { reply, args, isOwner, number, userConfig, prefix, command } = ctx;
            if (!isOwner) return ownerOnly(reply);
            const a = (args[0] || '').toLowerCase();
            const cur = String(userConfig[key]) === 'true';
            if (!['on', 'off'].includes(a)) {
                return reply(`${emoji} *${label}*\nAbhi: ${cur ? 'ON ✅' : 'OFF ❌'}\n\nUse: *${prefix}${command} on* ya *${prefix}${command} off*\n\n${FOOT}`);
            }
            await setSetting(number, key, String(a === 'on'));
            reply(`${emoji} *${label}:* ${a === 'on' ? 'ON ✅' : 'OFF ❌'}\n\n${FOOT}`);
        });
}

toggle('autoreact', ['autoreaction'], 'AUTO_REACT', 'Auto React', '😍', 'Har message par auto react');
toggle('creact', ['customreact'], 'CUSTOM_REACT', 'Custom React (cemojis wale)', '🎭');
toggle('autoreply', ['autoresponse'], 'AUTO_REPLY', 'Auto Reply', '💬', 'Hi/Salam jaise msgs ka auto jawab');
toggle('autosticker', ['autostick'], 'AUTO_STICKER', 'Auto Sticker', '🖼️', 'Inbox me image/video ko khud sticker banana');
toggle('autotyping', ['autotype'], 'AUTO_TYPING', 'Auto Typing', '⌨️');
toggle('autorecording', ['autorecoding', 'autorecord', 'recording'], 'AUTO_RECORDING', 'Auto Recording', '🎙️');
toggle('autostatusview', ['autoviewstatus', 'autoview', 'autostatus'], 'AUTO_VIEW_STATUS', 'Auto Status View', '👁️');
toggle('autostatusreact', ['autolikestatus', 'statusreact'], 'AUTO_LIKE_STATUS', 'Auto Status React', '❤️');
toggle('autostatusreply', ['statusreply'], 'AUTO_STATUS_REPLY', 'Auto Status Reply', '📩');
toggle('alwaysonline', ['online'], 'ALWAYS_ONLINE', 'Always Online', '🟢');
toggle('welcome', ['welcomemsg'], 'WELCOME_ENABLE', 'Welcome Message', '👋', 'Group me naye member ka welcome');
toggle('goodbye', ['goodbyemsg', 'bye'], 'GOODBYE_ENABLE', 'Goodbye Message', '😔', 'Member ke jane par goodbye');
toggle('antilink', ['antilinks'], 'ANTI_LINK', 'Anti Link', '🔗', 'Group me links rokna (bot admin ho)');
toggle('antilinkkick', ['linkkick'], 'ANTI_LINK_KICK', 'Anti Link Kick', '🥾', 'Link bhejne wale ko remove karna');
toggle('deletelink', ['dellink'], 'DELETE_LINK', 'Delete Link', '🗑️', 'Link wale msgs delete karna');
toggle('antibad', ['antibadword', 'antiswear'], 'ANTI_BAD', 'Anti Bad Words', '🤬', 'Gaali wale msgs delete');
toggle('antibot', ['antibots'], 'ANTI_BOT', 'Anti Bot', '🤖', 'Group me dusre bots ko hatana');
toggle('anticall', ['antical', 'blockcall'], 'ANTI_CALL', 'Anti Call', '📵');
toggle('read-message', ['readmessage', 'autoread', 'bluetick'], 'READ_MESSAGE', 'Read Messages (blue tick)', '✅');
toggle('mention-reply', ['mentionreply'], 'MENTION_REPLY', 'Mention Reply', '📣', 'Bot ko mention karne par voice reply');
toggle('admin-action', ['adminaction'], 'ADMIN_ACTION', 'Admin Action', '🛡️', 'ON ho to antilink/antibad group admins par bhi lagu');

/* ---------------- VALUE commands ---------------- */
function valueCmd(pattern, alias, key, label, emoji, example, max) {
    cmd({ pattern, alias, desc: `${label} set karo`, category: 'settings', react: emoji, filename: __filename },
        async (conn, mek, m, { reply, q, isOwner, number, prefix }) => {
            if (!isOwner) return ownerOnly(reply);
            if (!q) return reply(`${emoji} Use: *${prefix}${pattern} ${example}*  (reset: *${prefix}${pattern} reset*)\n\n${FOOT}`);
            if (q.toLowerCase() === 'reset') { await unsetSetting(number, key); return reply(`✅ ${label} reset.\n\n${FOOT}`); }
            const v = max ? q.slice(0, max) : q;
            await setSetting(number, key, v);
            reply(`✅ ${label}: *${v}*\n\n${FOOT}`);
        });
}

cmd({ pattern: 'prefix', desc: 'Bot ka prefix badlo', category: 'settings', react: '🔣', filename: __filename },
    async (conn, mek, m, { reply, args, isOwner, number, prefix }) => {
        if (!isOwner) return ownerOnly(reply);
        const v = (args[0] || '').trim();
        if (!v) return reply(`🔣 Abhi prefix: *${prefix}*\n\nUse: *${prefix}prefix !*  (reset: *${prefix}prefix reset*)\n\n${FOOT}`);
        if (v.toLowerCase() === '
