const { cmd } = require('../inconnuboy');

async function animate(conn, from, start, frames, delay = 1000) {
    const msg = await conn.sendMessage(from, { text: start });
    for (const line of frames) {
        await new Promise(r => setTimeout(r, delay));
        await conn.relayMessage(from, {
            protocolMessage: {
                key: msg.key,
                type: 14,
                editedMessage: { conversation: line }
            }
        }, {});
    }
}

const fun = (pattern, react, start, frames, delay) => cmd({
    pattern, desc: "Displays a dynamic edit msg for fun.", category: "fun", react, filename: __filename
}, async (conn, mek, m, { from, reply }) => {
    try { await animate(conn, from, start, frames, delay); }
    catch (e) { console.log(e); reply(`❌ *Error!* ${e.message}\n\n> © Powered by 👑 CHOUDHARY XMD`); }
});

fun("happy", "😂", "😂", ["😃","😄","😁","😊","😎","🥳","😸","😹","🌞","🌈","😃","😄","😁","😊","😎","🥳","😸","😹","🌞","🌈","😃","😄","😁","😊"]);
fun("heart", "❤️", "🖤", ["💖","💗","💕","🩷","💛","💚","🩵","💙","💜","🖤","🩶","🤍","🤎","❤️‍🔥","💞","💓","💘","💝","♥️","💟","❤️‍🩹","❤️"]);
fun("angry", "🤡", "👽", ["😡","😠","🤬","😤","😾","😡","😠","🤬","😤","😾"]);
fun("sad", "😶", "😔", ["🥺","😟","😕","😖","😫","🙁","😩","😥","😓","😪","😢","😔","😞","😭","💔","😭","😿"]);
fun("shy", "🧐", "🧐", ["😳","😊","😶","🙈","🙊","😳","😊","😶","🙈","🙊"]);
fun("moon", "🌚", "🌝", ["🌗","🌘","🌑","🌒","🌓","🌔","🌕","🌖","🌗","🌘","🌑","🌒","🌓","🌔","🌕","🌖","🌗","🌘","🌑","🌒","🌓","🌔","🌕","🌖","🌗","🌘","🌑","🌒","🌓","🌔","🌕","🌖","🌝🌚"]);
fun("confused", "🤔", "🤔", ["😕","😟","😵","🤔","😖","😲","😦","🤷","🤷‍♂️","🤷‍♀️"]);
fun("hot", "💋", "💋", ["🥵","❤️","💋","😫","🤤","😋","🥵","🥶","🙊","😻","🙈","💋","🫂","🫀","👅","👄","💋"]);

cmd({
    pattern: "nikal",
    desc: "Displays a dynamic edit msg for fun.",
    category: "fun",
    react: "🗿",
    filename: __filename
}, async (conn, mek, m, { from, reply }) => {
    try {
        const art = (word) => `   ⣠⣶⡾⠏⠉⠙⠳⢦⡀   ⢠⠞⠉⠙⠲⡀ \n  ⣴⠿⠏          ⢳⡀ ⡏         ⢷\n⢠⣟⣋⡀⢀⣀⣀⡀ ⣀⡀   ⣧ ⢸          ⡇\n⢸⣯⡭⠁⠸⣛⣟⠆⡴⣻⡲     ⣿  ⣸   ${word}   ⡇\n ⣟⣿⡭     ⢱        ⣿  ⢹           ⡇\n  ⠙⢿⣯⠄   __        ⡿  ⡇        ⡼\n   ⠹⣶⠆     ⡴⠃    ⠘⠤⣄⣠⠞ \n    ⢸⣷⡦⢤⡤⢤⣞⣁          \n ⢀⣤⣴⣿⣏⠁  ⠸⣏⢯⣷⣖⣦⡀      \n⢀⣾⣽⣿⣿⣿⣿⠛⢲⣶⣾⢉⡷⣿⣿⠵⣿      \n⣼⣿⠍⠉⣿⡭⠉⠙⢺⣇⣼⡏    ⣄⢸      `;
        await animate(conn, from, '👑 CHOUDHARY XMD 🗿',
            ["Nikal", "Lavde", "Pehli", "Fursat", "Meeee", "Nikal"].map(art), 500);
    } catch (e) {
        console.log(e);
        reply(`❌ *Error!* ${e.message}\n\n> © Powered by 👑 CHOUDHARY XMD`);
    }
});
