// 👑 CHOUDHARY MD - YOUTUBE SEARCH
const { cmd } = require("../inconnuboy");
const yts = require("yt-search");

cmd(
  {
    pattern: "video",
    alias: ["ytsearch", "yts"],
    react: "🎥",
    desc: "Search videos on YouTube.",
    category: "search",
    filename: __filename,
  },
  async (conn, mek, m, { from, q, reply, prefix, command }) => {
    try {
      if (!q) return reply(`🎥 *YouTube Search*\n\nUsage: \`${prefix + command} <name>\`\nExample: \`${prefix + command} perfect ed sheeran\`\n\n> © Powered by 👑 CHOUDHARY MD`);

      await conn.sendMessage(from, { react: { text: "🔍", key: mek.key } });

      const searchResults = await yts(q);
      if (!searchResults.videos.length) return reply("❌ No videos found for your query!\n\n> © Powered by 👑 CHOUDHARY MD");

      const ytdata = searchResults.videos[0];

      const infoText = `
🎥 *YOUTUBE SEARCH* 🎥

📌 *Title:* ${ytdata.title}
🎬 *Channel:* ${ytdata.author?.name || 'Unknown'}
⏱️ *Duration:* ${ytdata.timestamp}
👁️ *Views:* ${ytdata.views.toLocaleString()}

🔗 *Watch:* ${ytdata.url}

> © Powered by 👑 CHOUDHARY MD`;

      await conn.sendMessage(from, { image: { url: ytdata.thumbnail || ytdata.image }, caption: infoText }, { quoted: mek });
      await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });

    } catch (e) {
      console.error("YT Search Error:", e);
      await conn.sendMessage(from, { react: { text: "❌", key: mek.key } });
      reply(`⚠️ *Error:* ${e.message || "Something went wrong."}\n\n> © Powered by 👑 CHOUDHARY MD`);
    }
  }
);
