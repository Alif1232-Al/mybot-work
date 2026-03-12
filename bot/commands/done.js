const fs = require("fs")

const dbPath = "./database/schedules.json"

async function done(sock,from){

let schedules = JSON.parse(fs.readFileSync(dbPath))

const active = schedules.find(s => s.user === from && !s.done)

if(active){
active.done = true
active.active = false
}

fs.writeFileSync(dbPath,JSON.stringify(schedules,null,2))

await sock.sendMessage(from,{
text:"✅ reminder dihentikan"
})

}

module.exports = done