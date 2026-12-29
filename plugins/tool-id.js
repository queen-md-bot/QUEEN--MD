// 👑 CHOUDHARY MD
const { cmd } = require("../inconnuboy");

cmd({
  pattern: "cid",
  alias: ["newsletter", "id", "channelid"],
  react: "⏳",
  desc: "Get WhatsApp Channel info from link",
  category: "whatsapp",
  filename: __filename
}, async (conn, mek, m, {
  from,
  args,
  q,
  reply
}) => {
  try {
    if (!q) return reply("❎ Please provide a WhatsApp Channel link.\n\n*Example:* .cid https://whatsapp.com/channel/123456789\n\n> © Powered by 👑 CHOUDHARY MD");

    const match = q.match(/whatsapp\.com\/channel\/([\w-]+)/);
    if (!match) return reply("⚠️ *Invalid channel link format.*\n\nMake sure it looks like:\nhttps://whatsapp.com/channel/xxxxxxxxx\n\n> © Powered by 👑 CHOUDHARY MD");

    const inviteId = match[1];

    let metadata;
    try {
      metadata = await conn.newsletterMetadata("invite", inviteId);
    } catch (e) {
      return reply("❌ Failed to fetch channel metadata. Make sure the link is correct.\n\n> © Powered by 👑 CHOUDHARY MD");
    }

    if (!metadata || !metadata.id) return reply("❌ Channel not found or inaccessible.\n\n> © Powered by 👑 CHOUDHARY MD");

    const infoText = `\`📡 Channel Info\`\n\n` +
      `🛠️ *ID:* ${metadata.id}\n` +
      `📌 *Name:* ${metadata.name}\n` +
      `👥 *Followers:* ${metadata.subscribers?.toLocaleString() || "N/A"}\n` +
      `📅 *Created on:* ${metadata.creation_time ? new Date(metadata.creation_time * 1000).toLocaleString("id-ID") : "Unknown"}\n\n` +
      `> © Powered by 👑 CHOUDHARY MD`;

    if (metadata.preview) {
      await conn.sendMessage(from, {
        image: { url:
