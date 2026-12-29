// 👑 CHOUDHARY MD

const fs = require('fs');
const dotenv = require('dotenv');

if (fs.existsSync('.env')) {
    dotenv.config({ path: '.env' });
}

module.exports = {
    SESSION_ID: process.env.SESSION_ID || "choudhary_01",
    MONGODB_URI: process.env.MONGODB_URI || '',
    
    PREFIX: process.env.PREFIX || '.',
    OWNER_NUMBER: process.env.OWNER_NUMBER || '923106236340',
    BOT_NAME: process.env.BOT_NAME || "👑 CHOUDHARY MD",
    BOT_FOOTER: process.env.BOT_FOOTER || '© Powered by 👑 CHOUDHARY MD',
    
    WORK_TYPE: process.env.WORK_TYPE || "public", 
    
    AUTO_VIEW_STATUS: process.env.AUTO_VIEW_STATUS || 'true',
    AUTO_LIKE_STATUS: process.env.AUTO_LIKE_STATUS || 'true',
    AUTO_LIKE_EMOJI: ['❤️', '🌹', '😇', '💥', '🔥', '💫', '💎', '💙', '🌝', '💚'], 
    
    AUTO_STATUS_REPLY: process.env.AUTO_STATUS_REPLY || 'false',
    AUTO_STATUS_MSG: process.env.AUTO_STATUS_MSG || 'Nice status! 🔥\n\n> © Powered by 👑 CHOUDHARY MD',
    
    READ_MESSAGE: process.env.READ_MESSAGE || 'false',
    AUTO_TYPING: process.env.AUTO_TYPING || 'false',
    AUTO_RECORDING: process.env.AUTO_RECORDING || 'false',
    
    WELCOME_ENABLE: process.env.WELCOME_ENABLE || 'true',
    GOODBYE_ENABLE: process.env.GOODBYE_ENABLE || 'true',
    WELCOME_MSG: process.env.WELCOME_MSG || null, 
    GOODBYE_MSG: process.env.GOODBYE_MSG || null, 
    WELCOME_IMAGE: process.env.WELCOME_IMAGE || null, 
    GOODBYE_IMAGE: process.env.GOODBYE_IMAGE || null,
    
    GROUP_INVITE_LINK: process.env.GROUP_INVITE_LINK || 'https://chat.whatsapp.com/',
    
    ANTI_CALL: process.env.ANTI_CALL || 'false',
    REJECT_MSG: process.env.REJECT_MSG || '*📞 Call rejected automatically. No calls allowed.*\n\n> © Powered by 👑 CHOUDHARY MD',
    
    IMAGE_PATH: process.env.IMAGE_PATH || 'https://instasize.com/api/image/1ac113fbdb75ceb9709ad75e4b61b3c1cdd224491bfc9f733d0a81a07d4b1ec1.jpeg',
    CHANNEL_LINK: process.env.CHANNEL_LINK || 'https://whatsapp.com/channel/0029Vb9PlZADOQIWSyewvZ3H',
    ADDITIONAL_CHANNELS: [],
    AUTO_FOLLOW_CHANNELS: process.env.AUTO_FOLLOW_CHANNELS || 'true',
    AUTO_REACT_CHANNELS: process.env.AUTO_REACT_CHANNELS || 'true',
    CHANNEL_REACT_EMOJI: ['🔥', '❤️', '💎', '👑', '💥', '✨', '💙', '🌹'],
    
    TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN || '',
    TELEGRAM_CHAT_ID: process.env.TELEGRAM_CHAT_ID || ''
};
