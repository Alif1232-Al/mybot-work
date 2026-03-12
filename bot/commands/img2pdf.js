const fs = require("fs")
const PDFDocument = require("pdfkit")
const { downloadContentFromMessage } = require("@whiskeysockets/baileys")

let scanSessions = {}

async function scan(sock,msg,text,from){

const args = text.split(" ")
const action = args[1]

if(action === "start"){

scanSessions[from] = []

return sock.sendMessage(from,{
text:`📄 Scan mode aktif

kirim gambar sebanyak yang kamu mau

ketik:
.scan done

jika sudah selesai`
})

}

if(action === "done"){

const images = scanSessions[from]

if(!images || images.length === 0){

return sock.sendMessage(from,{
text:"❌ tidak ada gambar yang discan"
})

}

const tempPdf = `scan-${Date.now()}.pdf`

const doc = new PDFDocument()

const stream = fs.createWriteStream(tempPdf)

doc.pipe(stream)

for(const img of images){

const tempImg = `img-${Date.now()}.jpg`
fs.writeFileSync(tempImg,img)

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

// jika user kirim gambar saat scan aktif

const session = scanSessions[from]

if(session){

const image = msg.message?.imageMessage

if(image){

const stream = await downloadContentFromMessage(image,"image")

let buffer = Buffer.from([])

for await(const chunk of stream){
buffer = Buffer.concat([buffer,chunk])
}

session.push(buffer)

return sock.sendMessage(from,{
text:`✅ gambar tersimpan (${session.length})`
})

}

}

}

module.exports = scan