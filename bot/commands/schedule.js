const fs = require("fs")

const dbPath = "./database/schedules.json"

function loadSchedules(){
if(!fs.existsSync(dbPath)){
fs.writeFileSync(dbPath,"[]")
}
return JSON.parse(fs.readFileSync(dbPath))
}

function saveSchedules(data){
fs.writeFileSync(dbPath,JSON.stringify(data,null,2))
}

async function schedule(sock,msg,text,from){

const args = text.split(" ").slice(1)
const action = args[0]

let schedules = loadSchedules()

// =================
// ADD SCHEDULE
// =================

if(action === "add"){

const time = args[1]
const task = args.slice(2).join(" ")

if(!time || !task){
return sock.sendMessage(from,{
text:`contoh:
.schedule add 20:00 belajar machine learning`
})
}

const newSchedule = {
id: Date.now(),
user: from,
time: time,
task: task,
done:false,
active:false
}

schedules.push(newSchedule)
saveSchedules(schedules)

return sock.sendMessage(from,{
text:`📅 Schedule ditambahkan

⏰ ${time}
📝 ${task}`
})

}

// =================
// LIST
// =================

if(action === "list"){

const userSchedules = schedules.filter(s => s.user === from)

if(userSchedules.length === 0){
return sock.sendMessage(from,{
text:"belum ada schedule"
})
}

let message = "📅 Schedule List\n\n"

userSchedules.forEach(s=>{
message += `ID: ${s.id}
⏰ ${s.time}
📝 ${s.task}

`
})

return sock.sendMessage(from,{text:message})

}

// =================
// DELETE
// =================

if(action === "delete"){

const id = args[1]

if(!id){
return sock.sendMessage(from,{
text:"contoh:\n.schedule delete 123456"
})
}

schedules = schedules.filter(s => !(s.id == id && s.user === from))

saveSchedules(schedules)

return sock.sendMessage(from,{
text:"schedule dihapus"
})

}

// =================
// TODAY
// =================

if(action === "today"){

const userSchedules = schedules.filter(s => s.user === from)

if(userSchedules.length === 0){
return sock.sendMessage(from,{
text:"tidak ada jadwal hari ini"
})
}

let message = "📅 Jadwal Hari Ini\n\n"

userSchedules.forEach(s=>{
message += `⏰ ${s.time} - ${s.task}\n`
})

return sock.sendMessage(from,{text:message})

}

// =================
// MENU
// =================

return sock.sendMessage(from,{
text:`
📅 SCHEDULE MENU

.schedule add <jam> <task>
.schedule list
.schedule today
.schedule delete <id>

contoh:
.schedule add 20:00 belajar AI
`
})

}

module.exports = schedule