async function study(sock,from){

const text = `
📚 STUDY MENU

.note <topik>

contoh:
.note machine learning

.flashcard <materi>

.quiz <topik>

.pdfsummary
upload pdf untuk diringkas

.research <topik>

contoh:
.research neural network
`

await sock.sendMessage(from,{text})

}

module.exports = study