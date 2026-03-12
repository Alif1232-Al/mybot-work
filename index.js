require("dotenv").config()

const { 
default: makeWASocket,
useMultiFileAuthState,
DisconnectReason,
fetchLatestBaileysVersion
} = require("@whiskeysockets/baileys")

const pino = require("pino")
const qrcode = require("qrcode-terminal")

const handleCommand = require("./bot/handlers/commandHandler")
const scan = require("./bot/commands/scan")

const fs = require("fs")
const dayjs = require("dayjs")

let sock

async function startBot(){

const { state, saveCreds } = await useMultiFileAuthState("session")

const { version } = await fetchLatestBaileysVersion()

sock = makeWASocket({
version,
logger: pino({ level: "silent" }),
auth: state
})

sock.ev.on("creds.update", saveCreds)

sock.ev.on("connection.update", (update) => {

const { connection, qr, lastDisconnect } = update

if(qr){
console.log("📱 Scan QR ini di WhatsApp:")
qrcode.generate(qr,{small:true})
}

if(connection === "open"){
console.log("✅ Bot berhasil terhubung ke WhatsApp")
}

if(connection === "close"){

const shouldReconnect =
lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut

console.log("❌ Koneksi terputus")

if(shouldReconnect){
console.log("🔄 Reconnecting...")
startBot()
}

}

})

// ======================
// MESSAGE LISTENER
// ======================

sock.ev.on("messages.upsert", async ({ messages }) => {

try{

const msg = messages[0]
if(!msg.message) return

const from = msg.key.remoteJid

const text =
msg.message.conversation ||
msg.message.extendedTextMessage?.text ||
""

console.log("📩 Message:", text || "MEDIA")

// =================
// COMMAND HANDLER
// =================

if(text && text.startsWith(".")){
await handleCommand(sock,msg,text,from)
}

// =================
// IMAGE LISTENER
// =================

if(msg.message?.imageMessage){
await scan(sock,msg,"scan_image",from)
}

}catch(err){
console.log("Error:", err)
}

})

}

startBot()

// ========================
// REMINDER SPAM SYSTEM
// ========================

setInterval(async () => {

try{

if(!sock) return

let schedules = JSON.parse(fs.readFileSync("./database/schedules.json"))

const now = dayjs().format("HH:mm")

for(const s of schedules){

if(!s.done && s.time === now && !s.active){

s.active = true

fs.writeFileSync("./database/schedules.json",JSON.stringify(schedules,null,2))

const spam = setInterval(async () => {

let data = JSON.parse(fs.readFileSync("./database/schedules.json"))

const target = data.find(x => x.id === s.id)

if(!target || target.done){
clearInterval(spam)
return
}

await sock.sendMessage(s.user,{
text:`⏰ REMINDER

${s.time}
${s.task}

ketik:
.done
untuk menghentikan`
})

},3000)

}

}

}catch(err){

console.log("Reminder error:",err)

}

},60000)