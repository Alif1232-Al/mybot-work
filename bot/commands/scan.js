const fs = require("fs")
const PDFDocument = require("pdfkit")
const { downloadContentFromMessage } = require("@whiskeysockets/baileys")

let scanSessions = {}

async function scan(sock,msg,text,from){

// =================
// START
// =================

if(text === ".scan start"){

scanSessions[from] = []

return sock.sendMessage(from,{
text:`📄 Scan mode aktif

kirim gambar sebanyak yang kamu mau

ketik:
.scan done

jika sudah selesai`
})

}

// =================
// DONE
// =================

if(text === ".scan done"){

const images = scanSessions[from]

if(!images || images.length === 0){

return sock.sendMessage(from,{
text:"❌ tidak ada gambar yang discan"
})

}

await sock.sendMessage(from,{
text:`📄 Membuat PDF dari ${images.length} gambar...`
})

const tempPdf = `scan-${Date.now()}.pdf`

const doc = new PDFDocument()

const stream = fs.createWriteStream(tempPdf)

doc.pipe(stream)

for(let i=0;i<images.length;i++){

const tempImg = `img-${Date.now()}-${i}.jpg`

fs.writeFileSync(tempImg,images[i])

doc.addPage().image(tempImg,{
fit:[500,700],
align:"center"
})

fs.unlinkSync(tempImg)

}

doc.end()

stream.on("finish", async ()=>{

await sock.sendMessage(from,{
document: fs.readFileSync(tempPdf),
mimetype:"application/pdf",
fileName:"scan.pdf"
})

fs.unlinkSync(tempPdf)

})

delete scanSessions[from]

return

}

// =================
// SAVE IMAGE
// =================

if(scanSessions[from] && msg.message?.imageMessage){

const media = await downloadContentFromMessage(msg.message.imageMessage,"image")

let buffer = Buffer.from([])

for await(const chunk of media){
buffer = Buffer.concat([buffer,chunk])
}

scanSessions[from].push(buffer)

return sock.sendMessage(from,{
text:`✅ gambar tersimpan (${scanSessions[from].length})`
})

}

}

module.exports = scan