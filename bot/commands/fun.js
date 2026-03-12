const axios = require("axios")

async function fun(sock,msg,text,from){

const command = text.split(" ")[0]

if(command === ".fun"){

return sock.sendMessage(from,{
text:`
🎉 FUN MENU

.joke
.meme
.quote

contoh:
.joke
`
})

}

if(command === ".joke"){

try{

const res = await axios.get("https://official-joke-api.appspot.com/random_joke")

const joke = `${res.data.setup}\n\n${res.data.punchline}`

await sock.sendMessage(from,{text:joke})

}catch{

sock.sendMessage(from,{text:"gagal mengambil joke"})
}

}

if(command === ".quote"){

try{

const res = await axios.get("https://api.quotable.io/random")

const quote = `"${res.data.content}"\n\n- ${res.data.author}`

await sock.sendMessage(from,{text:quote})

}catch{

sock.sendMessage(from,{text:"gagal mengambil quote"})
}

}

}

module.exports = fun