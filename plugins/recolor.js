// 👑 CHOUDHARY MD
const { sleep } = require('../lib/functions');
const { cmd, commands } = require('../inconnuboy')

const F = "\n\n> © Powered by 👑 CHOUDHARY MD";

cmd({
    pattern: "rcolor",
    desc: "Generate a random color with name and code.",
    category: "utility",
    filename: __filename,
}, 
async (conn, mek, m, { reply }) => {
    try {
        const colorNames = ["Red","Green","Blue","Yellow","Orange","Purple","Pink","Brown","Black","White","Gray","Cyan","Magenta","Violet","Indigo","Teal","Lavender","Turquoise"];
        const randomColorHex = "#" + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
        const randomColorName = colorNames[Math.floor(Math.random() * colorNames.length)];
        reply(`🎨 *Random Color:* \nName: ${randomColorName}\nCode: ${randomColorHex}` + F);
    } catch (e) {
        reply("❌ An error occurred while generating the random color." + F);
    }
});

cmd({
    pattern: "binary",
    desc: "Convert text into binary format.",
    category: "utility",
    filename: __filename,
}, 
async (conn, mek, m, { args, reply }) => {
    try {
        if (!args.length) return reply("❌ Please provide the text to convert to binary.");
        const binaryText = args.join(" ").split('').map(char => `00000000${char.charCodeAt(0).toString(2)}`.slice(-8)).join(' ');
        reply(`🔑 *Binary Representation:* \n${binaryText}` + F);
    } catch (e) {
        reply("❌ An error occurred while converting to binary." + F);
    }
});

cmd({
    pattern: "dbinary",
    desc: "Decode binary string into text.",
    category: "utility",
    filename: __filename,
}, 
async (conn, mek, m, { args, reply }) => {
    try {
        if (!args.length) return reply("❌ Please provide the binary string to decode.");
        const textDecoded = args.join(" ").split(' ').map(bin => String.fromCharCode(parseInt(bin, 2))).join('');
        reply(`🔓 *Decoded Text:* \n${textDecoded}` + F);
    } catch (e) {
        reply("❌ An error occurred while decoding the binary string." + F);
    }
});

cmd({
    pattern: "base64",
    desc: "Encode text into Base64 format.",
    category: "utility",
    filename: __filename,
}, 
async (conn, mek, m, { args, reply }) => {
    try {
        if (!args.length) return reply("❌ Please provide the text to encode into Base64.");
        const encodedText = Buffer.from(args.join(" ")).toString('base64');
        reply(`🔑 *Encoded Base64 Text:* \n${encodedText}` + F);
    } catch (e) {
        reply("❌ An error occurred while encoding the text into Base64." + F);
    }
});

cmd({
    pattern: "unbase64",
    desc: "Decode Base64 encoded text.",
    category: "utility",
    filename: __filename,
}, 
async (conn, mek, m, { args, reply }) => {
    try {
        if (!args.length) return reply("❌ Please provide the Base64 encoded text to decode.");
        const decodedText = Buffer.from(args.join(" "), 'base64').toString('utf-8');
        reply(`🔓 *Decoded Text:* \n${decodedText}` + F);
    } catch (e) {
        reply("❌ An error occurred while decoding the Base64 text." + F);
    }
});

cmd({
    pattern: "urlencode",
    desc: "Encode text into URL encoding.",
    category: "utility",
    filename: __filename,
}, 
async (conn, mek, m, { args, reply }) => {
    try {
        if (!args.length) return reply("❌ Please provide the text to encode into URL encoding.");
        reply(`🔑 *Encoded URL Text:* \n${encodeURIComponent(args.join(" "))}` + F);
    } catch (e) {
        reply("❌ An error occurred while encoding the text." + F);
    }
});

cmd({
    pattern: "urldecode",
    desc: "Decode URL encoded text.",
    category: "utility",
    filename: __filename,
}, 
async (conn, mek, m, { args, reply }) => {
    try {
        if (!args.length) return reply("❌ Please provide the URL encoded text to decode.");
        reply(`🔓 *Decoded Text:* \n${decodeURIComponent(args.join(" "))}` + F);
    } catch (e) {
        reply("❌ An error occurred while decoding the URL encoded text." + F);
    }
});

cmd({
    pattern: "roll",
    desc: "Roll a dice (1-6).",
    category: "fun",
    filename: __filename,
}, 
async (conn, mek, m, { reply }) => {
    try {
        const result = Math.floor(Math.random() * 6) + 1;
        reply(`🎲 You rolled: *${result}*` + F);
    } catch (e) {
        reply("❌ An error occurred while rolling the dice." + F);
    }
}); 

cmd({
    pattern: "coinflip",
    desc: "Flip a coin and get Heads or Tails.",
    category: "fun",
    filename: __filename,
}, 
async (conn, mek, m, { reply }) => {
    try {
        const result = Math.random() < 0.5 ? "Heads" : "Tails";
        reply(`🪙 Coin Flip Result: *${result}*` + F);
    } catch (e) {
        reply("❌ An error occurred while flipping the coin." + F);
    }
});

cmd({
    pattern: "flip",
    desc: "Flip the text you provide.",
    category: "fun",
    filename: __filename,
}, 
async (conn, mek, m, { args, reply }) => {
    try {
        if (!args.length) return reply("❌ Please provide the text to flip.");
        const flippedText = args.join(" ").split('').reverse().join('');
        reply(`🔄 Flipped Text: *${flippedText}*` + F);
    } catch (e) {
        reply("❌ An error occurred while flipping the text." + F);
    }
});

cmd({
    pattern: "pick",
    desc: "Pick between two choices.",
    category: "fun",
    filename: __filename,
}, 
async (conn, mek, m, { args, reply }) => {
    try {
        if (args.length < 2) return reply("❌ Please provide two choices to pick from. Example: `.pick Ice Cream, Pizza`");
        const options = args.join(" ").split(',').map(x => x.trim()).filter(Boolean);
        const option = options[Math.floor(Math.random() * options.length)];
        reply(`🎉 Bot picks: *${option}*` + F);
    } catch (e) {
        reply("❌ An error occurred while processing your request." + F);
    }
});

cmd({
    pattern: "timenow",
    desc: "Check the current local time.",
    category: "utility",
    filename: __filename,
}, 
async (conn, mek, m, { reply }) => {
    try {
        const localTime = new Date().toLocaleTimeString("en-US", { 
            hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true,
            timeZone: "Asia/Karachi"
        });
        reply(`🕒 Current Local Time in Pakistan: ${localTime}` + F);
    } catch (e) {
        reply("❌ An error occurred. Please try again later." + F);
    }
});

cmd({
    pattern: "date",
    desc: "Check the current date.",
    category: "utility",
    filename: __filename,
}, 
async (conn, mek, m, { reply }) => {
    try {
        const currentDate = new Date().toLocaleDateString("en-US", {
            weekday: "long", year: "numeric", month: "long", day: "numeric",
            timeZone: "Asia/Karachi"
        });
        reply(`📅 Current Date: ${currentDate}` + F);
    } catch (e) {
        reply("❌ An error occurred. Please try again later." + F);
    }
});

cmd({
    pattern: "shapar",
    desc: "Send shapar ASCII art with mentions.",
    category: "fun",
    filename: __filename,
}, 
async (conn, mek, m, { from, isGroup, reply }) => {
    try {
        if (!isGroup) return reply("This command can only be used in groups.");
        const mentionedUser = m.message.extendedTextMessage?.contextInfo?.mentionedJid?.[0];
        if (!mentionedUser) return reply("Please mention a user to send the ASCII art to.");
        const asciiArt = `
          _______
       .-'       '-.
      /           /|
     /           / |
    /___________/  |
    |   _______ |  |
    |  |  \\ \\  ||  |
    |  |   \\ \\ ||  |
    |  |____\\ \\||  |
    |  '._  _.'||  |
    |    .' '.  ||  |
    |   '.___.' ||  |
    |___________||  |
    '------------'  |
     \\_____________\\|
`;
        const message = `😂 @${mentionedUser.split("@")[0]}!\n😂 that for you:\n\n${asciiArt}` + F;
        await conn.sendMessage(from, { text: message, mentions: [mentionedUser] }, { quoted: m });
    } catch (e) {
        reply("An error occurred while processing the command. Please try again." + F);
    }
});

cmd({
    pattern: "rate",
    desc: "Rate someone out of 10.",
    category: "fun",
    filename: __filename,
}, 
async (conn, mek, m, { from, isGroup, reply }) => {
    try {
        if (!isGroup) return reply("This command can only be used in groups.");
        const mentionedUser = m.message.extendedTextMessage?.contextInfo?.mentionedJid?.[0];
        if (!mentionedUser) return reply("Please mention someone to rate.");
        const randomRating = Math.floor(Math.random() * 10) + 1;
        const message = `@${mentionedUser.split("@")[0]} is rated ${randomRating}/10.` + F;
        await conn.sendMessage(from, { text: message, mentions: [mentionedUser] }, { quoted: m });
    } catch (e) {
        reply("An error occurred. Please try again." + F);
    }
});

cmd({
    pattern: "countx
