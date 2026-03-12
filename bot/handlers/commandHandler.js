const menu = require("../commands/menu")
const music = require("../commands/music")
const play = require("../commands/play")
const ai = require("../commands/ai")
const study = require("../commands/study")
const tools = require("../commands/tools")
const fun = require("../commands/fun")
const note = require("../commands/note")
const ocr = require("../commands/ocr")
const word2pdf = require("../commands/word2pdf")
const scan = require("../commands/scan")
const schedule = require("../commands/schedule")
const done = require("../commands/done")

async function handleCommand(sock,msg,text,from){

const command = text.split(" ")[0].toLowerCase()

switch(command){

case ".menu":
return menu(sock,from)

case ".music":
return music(sock,from)

case ".play":
return play(sock,msg,text,from)

case ".ai":
case ".ask":
return ai(sock,msg,text,from)

case ".study":
return study(sock,from)

case ".tools":
return tools(sock,from)

case ".note":
return note(sock,msg,text,from)

case ".ocr":
return ocr(sock,msg,from)

case ".word2pdf":
return word2pdf(sock,msg,from)

case ".scan":
return scan(sock,msg,text,from)

case ".schedule":
return schedule(sock,msg,text,from)

case ".done":
return done(sock,from)

case ".fun":
case ".joke":
case ".quote":
return fun(sock,msg,text,from)

default:
return sock.sendMessage(from,{
text:"Command tidak dikenali.\nketik *.menu*"
})

}

}

module.exports = handleCommand