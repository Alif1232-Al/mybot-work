const fs = require("fs")
const libre = require("libreoffice-convert")

libre.convertAsync = require("util").promisify(libre.convert)

async function word2pdf(sock,msg,from){

try{

const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage

if(!quoted || !quoted.documentMessage){

return sock.sendMessage(from,{
text:"reply file Word (.doc / .docx) dengan command .word2pdf"
})

}

const mime = quoted.documentMessage.mimetype

if(!mime.includes("word") && !mime.includes("document")){

return sock.sendMessage(from,{
text:"file harus berupa dokumen Word (.doc atau .docx)"
})

}

await sock.sendMessage(from,{
text:"📄 Mengconvert Word ke PDF..."
})

const buffer = await sock.downloadMediaMessage({
message:{
documentMessage: quoted.documentMessage
}
})

const pdfBuffer = await libre.convertAsync(buffer, ".pdf", undefined)

const tempFile = `converted-${Date.now()}.pdf`

fs.writeFileSync(tempFile,pdfBuffer)

await sock.sendMessage(from,{
document: fs.readFileSync(tempFile),
mimetype: "application/pdf",
fileName: "converted.pdf"
})

fs.unlinkSync(tempFile)

}catch(err){

console.log(err)

sock.sendMessage(from,{
text:"❌ gagal convert file"
})

}

}

module.exports = word2pdf