async function music(sock,from){

const text = `
🎵 MUSIC MENU

.play <judul lagu>

contoh:
.play joji slow dancing

command lain:

.ytmp3 <link youtube>
.ytmp4 <link youtube>

.lyrics <judul lagu>

.trending
lagu trending youtube
`

await sock.sendMessage(from,{text})

}

module.exports = music