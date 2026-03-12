const yts = require("yt-search")
const axios = require("axios")

async function play(sock,msg,text,from){

try{

const query = text.replace(".play ","").trim()

if(!query){

return sock.sendMessage(from,{
text:"contoh penggunaan:\n.play ceria"
})

}

await sock.sendMessage(from,{
text:`🔎 Searching: ${query}`
})

const search = await yts(query)

if(!search.videos.length){

return sock.sendMessage(from,{
text:"❌ lagu tidak ditemukan"
})

}

const video = search.videos[0]

await sock.sendMessage(from,{
text:`🎵 Downloading: ${video.title}`
})

// API downloader
const api = `https://api.vevioz.com/api/button/mp3/${video.videoId}`

await sock.sendMessage(from,{
text:`🎧 ${video.title}

🔗 ${video.url}

Download MP3:
${api}`
})

}catch(err){

console.log("PLAY ERROR:",err)

sock.sendMessage(from,{
text:"❌ gagal download lagu"
})

}

}

module.exports = play