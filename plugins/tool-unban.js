// 👑 CHOUDHARY MD
const { cmd } = require('../inconnuboy');

const openings = [
"Dear WhatsApp Support,",
"To WhatsApp Support Team,",
"Hello WhatsApp Team,",
"Dear Support Team,",
"Respected WhatsApp Support,"
];

const reasons = [
"My account was recently banned. I believe this was a mistake as I use WhatsApp for personal communication only.",
"I may have accidentally violated the terms. This was unintentional and I will be more careful.",
"I believe an automated system mistakenly flagged my account. My usage is normal personal use.",
"This is my first violation. I apologize and have learned from this mistake.",
"I have reviewed the Terms of Service and will ensure full compliance.",
"My account is essential for daily communication with family and friends.",
"I use WhatsApp respectfully and follow all community guidelines.",
"Please manually review my account activity and reconsider the ban.",
"I request a detailed review of my case and restoration of access.",
"I assure you I will strictly follow all platform guidelines going forward."
];

function makeAppeal(n) {
    const opening = openings[n % openings.length];
    const reason = reasons[n % reasons.length];
    const reason2 = reasons[(n + 3) % reasons.length];

    return `${opening}

${reason}
${reason2}

Phone: [Your Phone Number]

Thank you,
[Your Name]

> © Powered by 👑 CHOUDHARY MD`;
}

for (let i = 1; i <= 50; i++) {
    cmd({
        pattern: i === 1 ? "unban" : `unban${i}`,
        alias: i === 1 ? ["unban1"] : [],
        desc: `Unban Appeal ${i}`,
        category: "other",
        react: "🦄",
        filename: __filename
    },
    async (conn, mek, m, { reply }) => {
        await reply(makeAppeal(i));
    });
}
