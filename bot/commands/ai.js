const axios = require("axios")

async function ai(sock,msg,text,from){

const args = text.split(" ").slice(1).join(" ")

if(!args){

return sock.sendMessage(from,{
text:`
🧠 AI MENU

.ask <pertanyaan>

contoh:
.ask jelaskan apa itu REST API
.ask cara kerja machine learning
.ask perbedaan docker dan vm
`
})
}

// system prompt untuk Gemini
const systemPrompt = `
You are an AI assistant for a university student studying IT and programming.
Answer clearly and structured.

Rules:
- Prioritize technical explanations
- Use simple language but accurate concepts
- If explaining concepts, break into sections
- Provide examples if useful
`

await sock.sendMessage(from,{
text:"🤖 AI sedang berpikir..."
})

try{

const apiKey = process.env.GEMINI_API_KEY

const prompt = `${systemPrompt}

User Question:
${args}

Answer:
`

const response = await axios.post(
`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
{
contents: [
{
parts: [
{
text: prompt
}
]
}
]
}
)

const reply =
response.data?.candidates?.[0]?.content?.parts?.[0]?.text ||
"AI tidak memberikan respon."

await sock.sendMessage(from,{
text:`🤖 AI:\n\n${reply}`
})

}catch(err){

console.error(err.response?.data || err.message)

await sock.sendMessage(from,{
text:"❌ AI error. cek API key atau kuota."
})

}

}

module.exports = ai