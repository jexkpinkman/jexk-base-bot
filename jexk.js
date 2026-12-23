
         //﹌﹌﹌﹌﹌﹌﹌﹌﹌﹌﹌﹌//
       //    </>  𝐂𝐫𝐞𝐝𝐢𝐭𝐬  </>      //
     //   𝐂𝐫𝐞𝐚𝐭𝐨𝐫: 𝐣𝐞𝐱𝐤𝐩𝐢𝐧𝐤𝐦𝐚𝐧      //
   //   𝐆𝐢𝐭𝐡𝐮𝐛: 𝐣𝐞𝐱𝐤𝐩𝐢𝐧𝐤𝐦𝐚𝐧      //
 //   𝐖𝐡𝐚𝐭𝐬𝐀𝐩𝐩: 𝟔𝟐𝟖𝟓𝟐𝟏𝟐𝟔𝟒𝟓𝟑𝟗𝟓   //
//   𝐓𝐞𝐥𝐞𝐠𝐫𝐚𝐦: 𝐭.𝐦𝐞/𝐉𝐚𝐜𝐤_𝐩𝐢𝐧𝐤𝐦𝐚𝐧  //
//﹌﹌﹌﹌﹌﹌﹌﹌﹌﹌﹌﹌﹌//

require('./control/settings');
const fs = require('fs');
const sharp = require ('sharp');
const util = require("util");
const { spawn, exec, execSync } = require('child_process');

const {
default: baileys, proto, generateWAMessage, generateWAMessageFromContent, getContentType, prepareWAMessageMedia, downloadContentFromMessage
} = require("@whiskeysockets/baileys");

module.exports = sock = async (sock, m, chatUpdate, store) => {
try {
const body = (
m.mtype === "conversation" ? m.message.conversation :
m.mtype === "imageMessage" ? m.message.imageMessage.caption :
m.mtype === "videoMessage" ? m.message.videoMessage.caption :
m.mtype === "extendedTextMessage" ? m.message.extendedTextMessage.text :
m.mtype === "buttonsResponseMessage" ? m.message.buttonsResponseMessage.selectedButtonId :
m.mtype === "listResponseMessage" ? m.message.listResponseMessage.singleSelectReply?.selectedRowId :
m.mtype === "templateButtonReplyMessage" ? m.message.templateButtonReplyMessage.selectedId :
m.mtype === "interactiveResponseMessage" ? JSON.parse(m.msg?.nativeFlowResponseMessage?.paramsJson || '{}').id :
m.mtype === "templateButtonReplyMessage" ? m.msg.selectedId :
m.mtype === "messageContextInfo" ? m.message.buttonsResponseMessage?.selectedButtonId || m.message.listResponseMessage?.singleSelectReply?.selectedRowId || m.text : ""
) || "";

const premium = JSON.parse(fs.readFileSync("./lib/database/premium.json"))
const OWNER_PATH = "./lib/database/owner.json"
const isPremium = premium.includes(m.sender);
const sender = m.key.fromMe
? sock.user.id.split(":")[0] || sock.user.id
: m.key.participant || m.key.remoteJid;
const senderNumber = sender.split('@')[0];
const budy = (typeof m.text === 'string' ? m.text : '');
const prefa = ["#", "!", ".", ",", "@", "/"];
const prefix = '.';
const from = m.key.remoteJid;
const isGroup = from.endsWith("@g.us");
const isChannel = from.endsWith("@newsletter");
const botNumber = await sock.decodeJid(sock.user.id);
const normalizeJid = jid => sock.decodeJid(String(jid || '')).replace(/:\d+(?=@)/, '');
const jidUser = jid => normalizeJid(jid).split('@')[0].replace(/[^0-9]/g, '');
const asUserJid = value => {
const clean = normalizeJid(value);
if (!clean) return '';
if (clean.includes('@')) return clean;
const number = clean.replace(/[^0-9]/g, '');
return number ? number + '@s.whatsapp.net' : '';
        }
const ownerbot = JSON.parse(fs.readFileSync(OWNER_PATH))
const isOwner = ownerbot.includes(m.sender)
const isCreator = [botNumber, ...global.owner].map(v => v.replace(/[^0-9]/g, '') + '@s.whatsapp.net').includes(m.sender);
const bodyTrim = body.trim();
const prefixMatch = bodyTrim.startsWith(prefix) ? prefix : null;
let command = '';
let args = [];
if (prefixMatch) {
    const withoutPrefix = bodyTrim.slice(prefixMatch.length).trim();
    const parts = withoutPrefix.split(/ +/);
    command = parts.shift().toLowerCase() || '';
    args = parts;
} else {
    command = '';
    args = [];
}
const pushname = m.pushName || "no name";
const text = q = args.join(" ");
const quoted = m.quoted ? m.quoted : m;
const mime = (quoted.msg || quoted).mimetype || '';
const qmsg = (quoted.msg || quoted);
const isMedia = /image|video|sticker|audio/.test(mime);
const groupMetadata = isGroup ? await sock.groupMetadata(m.chat).catch((e) => {}) : "";
const groupOwner = isGroup ? groupMetadata.owner : "";
const groupName = m.isGroup ? groupMetadata.subject : "";
const participants = isGroup ? await groupMetadata.participants : "";
const groupAdmins = isGroup ? await participants.filter((v) => v.admin !== null).map((v) => v.id) : "";
const groupMembers = isGroup ? groupMetadata.participants : "";
const isGroupAdmins = isGroup ? groupAdmins.includes(m.sender) : false;
const isBotGroupAdmins = isGroup ? groupAdmins.includes(botNumber) : false;
const isBotAdmins = isGroup ? groupAdmins.includes(botNumber) : false;
const isAdmins = isGroup ? groupAdmins.includes(m.sender) : false;

const { 
smsg, sendGmail, formatSize, isUrl, generateMessageTag, getBuffer, getSizeMedia, runtime, fetchJson, sleep, processTime, getTime, tanggal, parseMention
} = require('./lib/myfunc');

const reply = (teks) => {
    return sock.sendMessage(m.chat, { text: teks }, { quoted: m });
};

if (!sock.public && !isCreator) return;

const lowerBody = (body || '').toLowerCase();
const triggerWords = ['bail', 'baileys', 'npm', 'bails'];
const isTrigger = triggerWords.some(word => lowerBody.includes(word));

if (isTrigger && !body.startsWith(prefix)) {
    try {
        const anu = `> 📢 *haloo ${pushname}, saya ada rekomendasi library baileys bot WhatsApp* [ *npm:jexkcode@latest ]* 📢`
        const msg = `
\`"npm:jexkcode@latest"\`

📍*cara penggunaan*📍

\`\`\`"@whiskeysockets/baileys": "npm:jexkcode@latest",

{
  "dependencies": {
    "@whiskeysockets/baileys": "npm:jexkcode@latest",
    "@hapi/boom": "^10.0.1",
    "pino": "^8.17.2",
    "jimp": "^1.6.1",
    "sharp": "0.34.1",
    "fflate": "^0.8.2",
  }
}\`\`\`

- Support AiRich 
- Support html
- Support table A2UI
- No logout sender 
- Update Proto terbaru 
- Support all type button 
- Support custom pairing 
- Support script type cjs & esm
- dll 

📦*packages*📦
https://www.npmjs.com/package/jexkcode
`;

        const interactiveMsg = {
            body: { text: anu },
            footer: { text: msg },
            header: { 
                hasMediaAttachment: false 
            },
            nativeFlowMessage: {
                buttons: [
                    {
                        name: "cta_copy",
                        buttonParamsJson: JSON.stringify({
                            display_text: "Copy baileys",
                            id: "copy_baileys",
                            copy_code: '"@whiskeysockets/baileys": "npm:jexkcode"'
                        })
                    },
                    {
                        name: "cta_copy",
                        buttonParamsJson: JSON.stringify({
                            display_text: "Copy fflate",
                            id: "copy_fflate",
                            copy_code: '"fflate": "^0.8.2"'
                        })
                    },
                    {
                        name: "cta_copy",
                        buttonParamsJson: JSON.stringify({
                            display_text: "Copy jimp",
                            id: "copy_jimp",
                            copy_code: '"jimp": "^1.6.1"'
                        })
                    },
                    {
                        name: "cta_url",
                        buttonParamsJson: JSON.stringify({
                            display_text: "Information",
                            url: "https://wa.me/6285212645395",
                            merchant_url: "https://www.google.com"
                        })
                    }
                ],
                messageParamsJson: "{}"
            }
        };

        const generatedMsg = generateWAMessageFromContent(from, {
            viewOnceMessage: {
                message: {
                    messageContextInfo: {
                        deviceListMetadata: {},
                        deviceListMetadataVersion: 2
                    },
                    interactiveMessage: interactiveMsg
                }
            }
        }, { userJid: from, upload: sock.waUploadToServer });

        return await sock.relayMessage(from, generatedMsg.message, {
            messageId: generatedMsg.key.id
        });

    } catch (e) {
        console.log(e);
        return reply(`❌ Gagal kirim info baileys: ${e.message}`);
    }
}

function formatSubs(count) {
    if (!count || count === 0) return '0';
    if (count >= 1_000_000) return (count / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
    if (count >= 1_000) return (count / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
    return String(count);
}

function formatDate(timestamp) {
    if (!timestamp) return '—';
    const d = new Date(typeof timestamp === 'number' && timestamp < 1e12 ? timestamp * 1000 : timestamp);
    const pad = n => String(n).padStart(2, '0');
    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

const date = tanggal(Date.now());

// THUMBNAIL
const thumb = await sharp('./lib/media/thumb.jpg')
        .resize(300, 300)
        .jpeg({ quality: 80 })
        .toBuffer()

//======={ case button location }=======//
switch (command) {
case "menu": {
const msg = `*haloo ${pushname}*`

const anu = `
╭─〔 *INFORMATION BOT* 〕
│ Creator ☇ *jexkpinkman*
│ Telegram ☇ *t.me/Jack_pinkman*
│ Bot Name ☇ *jexkcode base*
│ Baileys ☇ *npm:jexkcode*
│ Type ☇ *CommonJs* 
│ Status User ☇ ${isCreator ? "*👑 Owner*" : isPremium ? "*💎 Premium*" : "*🫪 User Free*"}
│ Mode Bot ☇ ${sock.public ? '*🌐Public*' : '*🔒Self*'}
│ Run Time ☇ ${runtime(process.uptime())}
╰──────────────

─〔 \`MENU\` 〕
│  • ${prefix}addowner
│  • ${prefix}delowner  
│  • ${prefix}addprem
│  • ${prefix}delprem  
│  • ${prefix}hd — HD foto/video
│  • ${prefix}public  
│  • ${prefix}self
╰━━━━━━━━━━━━
`;

try {
    const media = await prepareWAMessageMedia(
        { image: thumb, mimetype: 'image/jpeg' },
        { upload: sock.waUploadToServer }
    );

    const interactiveMsg = {
        body: { text: msg },
        footer: { text: anu },
        header: {
            hasMediaAttachment: true,
            imageMessage: media.imageMessage
        },
        nativeFlowMessage: {
            buttons: [
                {
                    name: "single_select",
                    buttonParamsJson: JSON.stringify({
                        title: "Pilih Menu",
                        sections: [
                            {
                                title: "jexkcode base",
                                highlight_label: "🔥",
                                rows: [
                                    {
                                        header: "",
                                        title: "Menu",
                                        description: "back",
                                        id: "/menu"
                                    }
                                ]
                            }
                        ]
                    })
                },
                {
                    name: "cta_url",
                    buttonParamsJson: JSON.stringify({
                        display_text: "⌕ script",
                        url: "https://github.com/jexkpinkman",
                        merchant_url: "https://www.google.com"
                    })
                }
            ],
            messageParamsJson: "{}"
        }
    };

    const generatedMsg = generateWAMessageFromContent(from, {
        viewOnceMessage: {
            message: {
                messageContextInfo: {
                    deviceListMetadata: {},
                    deviceListMetadataVersion: 2
                },
                interactiveMessage: interactiveMsg
            }
        }
    }, { userJid: from, upload: sock.waUploadToServer });

    return await sock.relayMessage(from, generatedMsg.message, {
        messageId: generatedMsg.key.id
    });
} catch (e) {
    console.log(e);
    reply(`❌ Gagal kirim menu: ${e.message}`);
}
}
break

//=============={ case Owner }==============//
case "addowner":
case "addown": {
    if (!isCreator) return reply(`*khusus owner!*`)
    if (!args[0]) return reply(`*example: ${prefix}addowner 628xxx*`)

    let ownerPath = "./lib/database/owner.json"
    let ownerbot = JSON.parse(fs.readFileSync(ownerPath))

    let target = q.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
    let ceknya = await sock.onWhatsApp(target)
    if (ceknya.length == 0) return reply(`*Masukkan Nomor Yang Valid Dan Terdaftar Di WhatsApp!!!*`)

    if (ownerbot.includes(target)) return reply(`*${target} sudah jadi owner*`)

    ownerbot.push(target)
    fs.writeFileSync(ownerPath, JSON.stringify(ownerbot, null, 2))
    reply(`*✅ ${target} TELAH MENJADI OWNER*`)
}
break

case "delowner":
case "delown": {
    if (!isCreator) return reply(`*khusus owner!!*`)
    if (!args[0]) return reply(`*example: ${prefix}delowner 628xxx*`)

    let ownerPath = "./lib/database/owner.json"
    let ownerbot = JSON.parse(fs.readFileSync(ownerPath))

    let target = q.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
    let unp = ownerbot.indexOf(target)
    if (unp === -1) return reply(`*${target} BUKAN OWNER*`)

    ownerbot.splice(unp, 1)
    fs.writeFileSync(ownerPath, JSON.stringify(ownerbot, null, 2))
    reply(`*✅ ${target} SUDAH BUKAN OWNER*`)
}
break

case "addprem": {
    if (!isCreator) return reply("*❗ AKSES DI TOLAK!!*")
    if (!args[0]) return reply(`❌ BUKAN GITU \n*GINI CARA NYA ✅*\n example: ${prefix}addprem 628xxx`)

    let premPath = "./lib/database/premium.json"
    let premium = JSON.parse(fs.readFileSync(premPath))

    let target = q.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
    let ceknya = await sock.onWhatsApp(target)
    if (ceknya.length == 0) return reply(`*Masukkan Nomor Yang Valid Dan Terdaftar Di WhatsApp!!!*`)

    if (premium.includes(target)) return reply(`*${target} sudah premium*`)

    premium.push(target)
    fs.writeFileSync(premPath, JSON.stringify(premium, null, 2))
    reply(`*✅ ${target} TELAH MENJADI PREMIUM*`)
}
break

case "delprem": {
    if (!isCreator) return reply("*❗ AKSES DI TOLAK!!*")
    if (!args[0]) return reply(`❌ BUKAN GITU \n*GINI CARA NYA ✅*\n ${prefix}delprem 628xxx`)

    let premPath = "./lib/database/premium.json"
    let premium = JSON.parse(fs.readFileSync(premPath))

    let target = q.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
    let unp = premium.indexOf(target)
    if (unp === -1) return reply(`*${target} BUKAN PREMIUM*`)

    premium.splice(unp, 1)
    fs.writeFileSync(premPath, JSON.stringify(premium, null, 2))
    reply(`*✅ ${target} SUDAH BUKAN PREMIUM*`)
}
break

case 'public': { 
if (!isCreator) return reply("*Khusus Owner*");
if (sock.public === true) return reply("Success To Public Mode");
sock.public = true
reply("Success To Public Mode");
}
break

case 'self': {
if (!isCreator) return reply("*Khusus Owner*");
if (sock.public === false) return reply("Success To Self Mode");
sock.public = false
reply("Success To Self Mode");
}
break

case "sc":
case "script": 
case "getsc": {
const sc = `
> *halo ${pushname}, apakah kamu ingin base script ini?*`

const anu = `
jika kamu menginginkan base script ini silahkan klik tombol di bawah ini

\`rulles\`
- dilarang keras menghapus credits minimal taro di tqto
- dilarang memperjual belikan base ini karena 100% free
- boleh di jual dengan syarat sudah di tambah fitur
- dilarang mengklaim script ini 100%
`.trim()
    try {
        const media = await prepareWAMessageMedia(
            { image: thumb, mimetype: 'image/jpeg' },
            { upload: sock.waUploadToServer }
        );
        const interactiveMsg = {
            body: { text: sc },
            footer: { text: anu },
            header: {
                hasMediaAttachment: true,
                imageMessage: media.imageMessage
            },
            nativeFlowMessage: {
                buttons: [
                    {
                        name: "cta_url",
                        buttonParamsJson: JSON.stringify({
                            display_text: "get sc",
                            url: "https://github.com/jexkpinkman",
                            merchant_url: "https://www.google.com"
                        })
                    }
                ],
                messageParamsJson: "{}"
            }
        };

        const generatedMsg = generateWAMessageFromContent(from, {
            viewOnceMessage: {
                message: {
                    messageContextInfo: {
                        deviceListMetadata: {},
                        deviceListMetadataVersion: 2
                    },
                    interactiveMessage: interactiveMsg
                }
            }
        }, { userJid: from, upload: sock.waUploadToServer });

        return await sock.relayMessage(from, generatedMsg.message, {
            messageId: generatedMsg.key.id
        });
    } catch (e) {
        console.log(e);
        reply(`❌ Gagal kirim pesan: ${e.message}`);
    }
}
break


//=============={ case Wink HD }==============//
case 'hd':
case 'wink': {
    // Wink HD (vesdk.meitu.com) - enhance foto/video yg di-reply, level 1-4 (default 1)
    const isImg = /image/.test(mime);
    const isVid = /video/.test(mime);
    if (!isImg && !isVid) return reply(`❌ Reply foto/video dulu!\nContoh: reply media nya dengan *${prefix}hd* atau *${prefix}hd 2*`)
    let level = parseInt(args[0]) || 1;
    if (level < 1 || level > 4) return reply(`❌ Level harus 1-4\nContoh: ${prefix}hd 2`)
    if (isVid && qmsg.seconds && qmsg.seconds > 90) return reply(`❌ Video kepanjangan, maks 90 detik biar nggak kelamaan processing`)
    global.winkHdBusy = global.winkHdBusy || 0;
    if (global.winkHdBusy >= 2) return reply(`⏳ Server lagi sibuk, coba lagi bentar lagi yaa`)
    let renderHd;
    try { ({ render: renderHd } = require('wink-hd')); } catch (e) { return reply(`❌ Fitur HD belum terinstall, jalankan dulu: npm install`); }
    const os = require('os'), path = require('path'), crypto = require('crypto');
    const id = Date.now() + crypto.randomBytes(3).toString('hex');
    const ext = isImg ? (mime.includes('png') ? 'png' : 'jpg') : 'mp4';
    const inFile = path.join(os.tmpdir(), `winkhd-in-${id}.${ext}`);
    const outFile = path.join(os.tmpdir(), `winkhd-out-${id}.${ext}`);
    global.winkHdBusy++;
    try {
        const stream = await downloadContentFromMessage(qmsg, isImg ? 'image' : 'video');
        const chunks = [];
        for await (const chunk of stream) chunks.push(chunk);
        const buffer = Buffer.concat(chunks);
        if (!buffer.length) return reply(`❌ Gagal download media nya`)
        if (buffer.length > (isVid ? 50 : 20) * 1024 * 1024) return reply(`❌ File kegedean! maks ${isVid ? 50 : 20}MB`)
        fs.writeFileSync(inFile, buffer);
        await reply(`⏳ *Processing HD level ${level}...*\nJangan spam ya, foto/video bisa beberapa menit`);
        let throttled = false;
        await renderHd(inFile, {
            video: isVid,
            operations: [{ kind: 'quality', level }],
            output: { download: true, file: outFile },
            poll_ms: isVid ? 5000 : 4000,
            onProgress: (p) => { if (p?.phase === 'delivery-retry' && !throttled) { throttled = true; reply(`⏳ Server Wink lagi rame, bot nyoba lagi otomatis...`); } }
        });
        if (!fs.existsSync(outFile)) return reply(`❌ Hasil HD nggak ketemu, coba lagi nanti yaa`);
        const hasil = fs.readFileSync(outFile);
        if (isImg) await sock.sendMessage(from, { image: hasil, caption: `✅ *HD level ${level} selesai*\nPowered by Wink HD (vesdk.meitu.com)` }, { quoted: m });
        else await sock.sendMessage(from, { video: hasil, mimetype: 'video/mp4', caption: `✅ *HD level ${level} selesai*\nPowered by Wink HD (vesdk.meitu.com)` }, { quoted: m });
    } catch (e) {
        console.log(e);
        reply(`❌ Gagal HD: ${String(e.message || e).slice(0, 200)}`)
    } finally {
        global.winkHdBusy--;
        try { fs.unlinkSync(inFile) } catch {}
        try { fs.unlinkSync(outFile) } catch {}
    }
}
break

default:
if (budy.startsWith('=>')) {
if (!isCreator) return reply("*khusus owner*");
try {
let evaled = await eval(budy.slice(2));
if (typeof evaled !== 'string') evaled = require('util').inspect(evaled);
reply(evaled);
} catch (err) {
reply(String(err));
}
}

if (budy.startsWith('$')) {
if (!isCreator) return reply("*khusus owner*");
exec(q, (err, stdout) => {
if (err) return reply(err)
if (stdout) return reply(stdout)
})
}
}
} catch (err) {
console.log(require("util").format(err));
}
};

let file = require.resolve(__filename);
require('fs').watchFile(file, () => {
require('fs').unwatchFile(file);
console.log('\x1b[0;32m' + __filename + ' \x1b[1;32mupdated!\x1b[0m');
delete require.cache[file];
require(file);
});
