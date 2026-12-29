// 👑 CHOUDHARY MD - Group Welcome / Goodbye
const config = require('../config');

const getContextInfo = (jid, dpUrl, title, body) => {
    return {
        mentionedJid: [jid],
        externalAdReply: {
            title: title,
            body: body,
            thumbnailUrl: dpUrl,
            mediaType: 1,
            renderLargerThumbnail: true,
            showAdAttribution: true
        }
    };
};

async function groupEvents(conn, update) {
    try {
        const metadata = await conn.groupMetadata(update.id);
        const groupName = metadata.subject;

        for (const jid of update.participants) {
            const number = jid.split('@')[0];
            const mentionTag = `@${number}`;

            let dpUrl;
            try {
                dpUrl = await conn.profilePictureUrl(jid, 'image');
            } catch {
                dpUrl = 'https://i.ibb.co/3Fh9V6p/user.png';
            }

            let userName = number;
            try {
                const contact = metadata.participants.find(p => p.id === jid);
                if (contact && contact.name) userName = contact.name;
            } catch {}

            if (update.action === 'add' && String(config.WELCOME_ENABLE) === 'true') {
                const text = `╭───〔 *WELCOME* 〕───⬣
❀ Hey ${mentionTag}

🏷️ *Name:* ${userName}
🏰 *Group:* ${groupName}

⚠️ Please read group rules!
╰────────────────⬣

> © Powered by 👑 CHOUDHARY MD`;

                await conn.sendMessage(update.id, {
                    text: text,
                    contextInfo: getContextInfo(jid, dpUrl, userName, "New Member Joined The Group")
                });
            }

            if (update.action === 'remove' && String(config.GOODBYE_ENABLE) === 'true') {
                const text = `╭───〔 *GOODBYE* 〕───⬣
😔 ${mentionTag} left the group

🏷️ *Name:* ${userName}
📢 Hope to see you again!
╰────────────────⬣

> © Powered by 👑 CHOUDHARY MD`;

                await conn.sendMessage(update.id, {
                    text: text,
                    contextInfo: getContextInfo(jid, dpUrl, userName, "Member Left The Group")
                });
            }
        }

    } catch (err) {
        console.log("GroupEvents Error:", err);
    }
}

module.exports = { groupEvents };
