const fs = require("fs")
const dayjs = require("dayjs")

const dbPath = "./database/notes.json"

function loadNotes(){
if(!fs.existsSync(dbPath)){
fs.writeFileSync(dbPath,"[]")
}
return JSON.parse(fs.readFileSync(dbPath))
}

function saveNotes(notes){
fs.writeFileSync(dbPath,JSON.stringify(notes,null,2))
}

async function note(sock,msg,text,from){

const args = text.split(" ").slice(1)
const action = args[0]

let notes = loadNotes()

// ========================
// ADD NOTE
// ========================

if(action === "add"){

const content = args.slice(1).join(" ")

if(!content){
return sock.sendMessage(from,{
text:"contoh:\n.note add hari ini belajar neural network"
})
}

const newNote = {
id: Date.now(),
date: dayjs().format("YYYY-MM-DD"),
text: content
}

notes.push(newNote)
saveNotes(notes)

return sock.sendMessage(from,{
text:`📚 Catatan tersimpan!\n\n${content}`
})

}

// ========================
// LIST NOTES
// ========================

if(action === "list"){

if(notes.length === 0){
return sock.sendMessage(from,{text:"belum ada catatan"})
}

let message = "📚 Catatan Kuliah\n\n"

notes.forEach(n=>{
message += `ID: ${n.id}\n${n.date}\n${n.text}\n\n`
})

return sock.sendMessage(from,{text:message})

}

// ========================
// TODAY NOTES
// ========================

if(action === "today"){

const today = dayjs().format("YYYY-MM-DD")

const todayNotes = notes.filter(n=>n.date === today)

if(todayNotes.length === 0){
return sock.sendMessage(from,{text:"tidak ada catatan hari ini"})
}

let message = "📚 Catatan Hari Ini\n\n"

todayNotes.forEach(n=>{
message += `${n.text}\n\n`
})

return sock.sendMessage(from,{text:message})

}

// ========================
// SEARCH NOTES
// ========================

if(action === "search"){

const keyword = args.slice(1).join(" ").toLowerCase()

if(!keyword){
return sock.sendMessage(from,{
text:"contoh:\n.note search neural"
})
}

const results = notes.filter(n =>
n.text.toLowerCase().includes(keyword)
)

if(results.length === 0){
return sock.sendMessage(from,{
text:"❌ catatan tidak ditemukan"
})
}

let message = `🔎 Hasil pencarian: ${keyword}\n\n`

results.forEach(n=>{
message += `ID: ${n.id}\n${n.date}\n${n.text}\n\n`
})

return sock.sendMessage(from,{text:message})

}

// ========================
// DELETE NOTE
// ========================

if(action === "delete"){

const id = args[1]

if(!id){
return sock.sendMessage(from,{
text:"contoh:\n.note delete 123456"
})
}

notes = notes.filter(n=>n.id != id)
saveNotes(notes)

return sock.sendMessage(from,{
text:"catatan dihapus"
})

}

// ========================
// MENU
// ========================

return sock.sendMessage(from,{
text:`
📚 NOTE MENU

.note add <catatan>
.note list
.note today
.note search <kata>
.note delete <id>

contoh:
.note add belajar neural network
.note search neural
`
})

}

module.exports = note