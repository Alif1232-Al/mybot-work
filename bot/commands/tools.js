async function tools(sock,from){

const text = `
🛠 TOOLS MENU

.calc <perhitungan>

contoh:
.calc 2+2*5

.timer <detik>

contoh:
.timer 60

.remind <waktu> <pesan>

contoh:
.remind 20:00 kerjain tugas AI

.todo add <task>

.todo list
`

await sock.sendMessage(from,{text})

}

module.exports = tools