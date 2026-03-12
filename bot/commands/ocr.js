const fs = require("fs")
const Tesseract = require("tesseract.js")
const { downloadContentFromMessage } = require("@whiskeysockets/baileys")

async function ocr(sock,msg,from){

try{

const message = msg.message

const image =
message.imageMessage ||
message.extendedTextMessage?.contextInfo?.quotedMessage?.imageMessage

if(!image){

return sock.sendMessage(from,{
text:`Cara menggunakan OCR:

1️⃣ Kirim gambar
2️⃣ Reply gambar tersebut
3️⃣ Ketik .ocr`
})

}

await sock.sendMessage(from,{
text:"🔎 Membaca teks dari gambar..."
})

// download gambar
const stream = await downloadContentFromMessage(image,"image")

let buffer = Buffer.from([])

for await(const chunk of stream){
buffer = Buffer.concat([buffer,chunk])
}

const tempFile = `ocr-${Date.now()}.jpg`

fs.writeFileSync(tempFile,buffer)

// OCR process
const result = await Tesseract.recognize(
tempFile,
"eng+ind"
)

const text = result.data.text

fs.unlinkSync(tempFile)

if(!text.trim()){

return sock.sendMessage(from,{
text:"❌ tidak ada teks terdeteksi"
})

}

await sock.sendMessage(from,{
text:`📄 Hasil OCR:

${text}`
})

}catch(err){

console.log("OCR ERROR:",err)

sock.sendMessage(from,{
text:"❌ gagal membaca gambar"
})

}

}

module.exports = ocr