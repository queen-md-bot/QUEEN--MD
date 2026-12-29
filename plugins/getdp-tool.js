// 👑 CHOUDHARY XMD
const { cmd } = require("../inconnuboy");
const { lidToPhone, cleanPN } = require("../lib/functions");

cmd({
    pattern: "getpp",
    alias: ["profile", "getdp"],
    react: "🚀",
    desc: "Sends the profile picture of a user by phone number, mention, or reply (now available to everyone)",
    category: "other",
    use: ".getpp <phone number> OR reply to a message OR mention someone",
    filename: __filename
},
async (conn, mek, m, { from, reply, sender, args }) => {
    try {
        let targetJid = null;

        if ((!args || args.length === 0 || !args.join(" ").trim()) &&
            (!m.mentionedJid || m.mentionedJid.length === 0) &&
            !m.quoted) {
            return reply(`ℹ️ *Usage:*\n• .getpp <phone number> (e.g., .getpp 923xxxxxxxx)\n• Reply to someone's message\n• Mention someone (@user) in a group\n\n> © Powered by 👑 CHOUDHARY XMD`);
        }

        const argText = args.join(" ").trim();
        if (argText && argText.match(/[0-9]/)) {
            let phone = argText.replace(/[^0-9]/g, "");
            if (phone.length >= 8 && phone.length <= 15) {
                targetJid = phone + "@s.whatsapp.net";
            } else {
                return reply("❌ Invalid phone number format. Please provide a valid number (8-15 digits).");
            }
        }
        else if (m.mentionedJid && m.mentionedJid.length > 0) {
            targetJid = m.mentionedJid[0];
        }
        else if (m.quoted) {
            targetJid = m.quoted.sender;
        }

        if (!targetJid) {
            return reply(`ℹ️ *Usage:*\n• .getpp <phone number> (e.g., .getpp 923xxxxxx)\n• Reply to someone's message\n• Mention someone (@user) in a group\n\n> © Powered by 👑 CHOUDHARY XMD`);
        }

        if (targetJid.includes('@lid')) {
            try {
                let phoneNumber = await lidToPhone(conn, targetJid);
                if (phoneNumber && phoneNumber !== targetJid.split("@")[0]) {
                    targetJid = phoneNumber + "@s.whatsapp.net";
                }
            } catch (lidError) {
                console.log("LID conversion error:", lidError);
            }
        }

        if (!targetJid.includes('@')) {
            targetJid = targetJid + "@s.whatsapp.net";
        }

        let ppUrl;
        let userName = "User";
        
        try {
            ppUrl = await conn.profilePictureUrl(targetJid, "image");
            try {
                const contact = await conn.getContact?.(targetJid) || 
                               { notify: targetJid.split("@")[0], name: targetJid.split("@")[0] };
                userName = contact.notify || contact.vname || contact.name || targetJid.split("@")[0];
            } catch (contactError) {
                userName = targetJid.split("@")[0];
            }

            await conn.sendMessage(from, { 
                image: { url: ppUrl }, 
                caption: `> *Profile Pic Downloaded Successfully* ✅\n*User:* ${userName}\n\n> © Powered by 👑 CHOUDHARY XMD`
            }, { quoted: mek });

            await conn.sendMessage(from, { 
                react: { text: "✅", key: mek.key } 
            });

        } catch (fetchError) {
            if (fetchError.message?.includes("404") || fetchError.message?.includes("not found")) {
                return reply(`❌ Profile picture not found for ${targetJid.split("@")[0]}\n\nPossible reasons:\n• No profile picture set\n• Privacy settings hide it from you\n• Number not on WhatsApp\n\n> © Powered by 👑 CHOUDHARY XMD`);
            } else if (fetchError.message?.includes("401") || fetchError.message?.includes("unauthorized")) {
                return reply(`🔒 Profile picture is private for ${targetJid.split("@")[0]}\n(Their privacy settings don't allow you to see it)`);
            } else {
                console.error("getpp fetch error:", fetchError);
                return reply(`❌ Error fetching profile picture:\n${fetchError.message || "Unknown error"}`);
            }
        }

    } catch (e) {
        console.error("getpp command error:", e);
        reply("❌ An error occurred while processing the command. Please try again later.\n\n> © Powered by 👑 CHOUDHARY XMD");
    }
});
