// 👑 CHOUDHARY XMD - Fetch
const axios = require('axios');
const { cmd, commands } = require('../inconnuboy');
const config = require('../config');
const FOOT = `\n\n> © Powered by 👑 CHOUDHARY XMD`;

cmd({
    pattern: "fetch",
    alias: ["get", "api"],
    desc: "Fetch data from a provided URL or API",
    category: "main",
    react: "🌐",
    filename: __filename
},
async (conn, mek, m, { from, quoted, body, args, reply }) => {
    try {
        const q = args.join(' ').trim();
        if (!q) return reply('❌ Please provide a valid URL or query.\nExample: `.fetch https://example.com`' + FOOT);
        if (!/^https?:\/\//.test(q)) return reply('❌ URL must start with http:// or https://.' + FOOT);

        const response = await axios({
            method: 'get',
            url: q,
            responseType: 'arraybuffer',
            timeout: 30000
        });

        const contentType = response.headers['content-type'] || '';
        
        if (contentType.includes('application/json')) {
            const jsonData = JSON.parse(response.data.toString());
            const jsonString = JSON.stringify(jsonData, null, 2);
            if (jsonString.length > 2000) {
                await conn.sendMessage(from, {
                    document: Buffer.from(jsonString),
                    mimetype: 'application/json',
                    fileName: 'CHOUDHARY XMD - response.json',
                    caption: `📄 *JSON Response*\nSize: ${jsonString.length} characters` + FOOT
                }, { quoted: mek });
            } else {
                await conn.sendMessage(from, {
                    text: `🔍 *Fetched JSON Data*:\n\`\`\`${jsonString}\`\`\`` + FOOT
                }, { quoted: mek });
            }
        }
        else if (contentType.includes('image/')) {
            await conn.sendMessage(from, {
                image: Buffer.from(response.data),
                caption: `🖼️ *Image Response*\nContent-Type: ${contentType}` + FOOT
            }, { quoted: mek });
        }
        else if (contentType.includes('video/')) {
            await conn.sendMessage(from, {
                video: Buffer.from(response.data),
                caption: `🎥 *Video Response*\nContent-Type: ${contentType}` + FOOT
            }, { quoted: mek });
        }
        else if (contentType.includes('audio/')) {
            await conn.sendMessage(from, {
                audio: Buffer.from(response.data),
                mimetype: contentType
            }, { quoted: mek });
        }
        else if (contentType.includes('text/')) {
            const textData = response.data.toString();
            if (textData.length > 2000) {
                await conn.sendMessage(from, {
                    document: Buffer.from(textData),
                    mimetype: 'text/plain',
                    fileName: 'CHOUDHARY XMD - response.txt',
                    caption: `📄 *Text Response*\nSize: ${textData.length} characters` + FOOT
                }, { quoted: mek });
            } else {
                await conn.sendMessage(from, {
                    text: `📝 *Text Response*:\n${textData}` + FOOT
                }, { quoted: mek });
            }
        }
        else {
            const buffer = Buffer.from(response.data);
            const ext = (contentType.split('/')[1] || 'bin').split(';')[0];
            await conn.sendMessage(from, {
                document: buffer,
                mimetype: contentType,
                fileName: `CHOUDHARY XMD - response.${ext}`,
                caption: `📁 *Response*\nContent-Type: ${contentType}\nSize: ${buffer.length} bytes` + FOOT
            }, { quoted: mek });
        }

    } catch (e) {
        console.error("Error in fetch command:", e);
        let errorMessage = `❌ An error occurred:\n`;
        if (e.response) {
            errorMessage += `Status: ${e.response.status}\nMessage: ${e.response.statusText || e.message}`;
        } else if (e.request) {
            errorMessage += `No response received from server\nError: ${e.message}`;
        } else {
            errorMessage += e.message;
        }
        reply(errorMessage + FOOT);
    }
});
