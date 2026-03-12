async function menu(sock,from){

const text = `
╔════════════════════════════╗
        🤖 MYBOT-WORK
     AI Productivity Bot
╚════════════════════════════╝

Halo 👋
Selamat datang di *MYBOT-WORK*

Bot ini dibuat untuk membantu
aktivitas harian seperti:

• AI Assistant
• Catatan Kuliah
• Scanner PDF
• Converter File
• Reminder Schedule
• OCR
• Tools
• Fun Commands


━━━━━━━━━━━━━━━━━━
🧠 AI ASSISTANT
━━━━━━━━━━━━━━━━━━

.ask <pertanyaan>

Gunakan fitur ini untuk bertanya
apa saja kepada AI.

Contoh:

.ask jelaskan apa itu REST API
.ask bagaimana cara kerja machine learning
.ask buatkan ide project AI


━━━━━━━━━━━━━━━━━━
🎵 MUSIC DOWNLOADER
━━━━━━━━━━━━━━━━━━

.play <judul lagu>

Bot akan mencari lagu di YouTube
dan memberikan link download.

Contoh:

.play joji slow dancing
.play dmasiv cinta ini membunuhku


━━━━━━━━━━━━━━━━━━
📚 CATATAN KULIAH
━━━━━━━━━━━━━━━━━━

.note add <catatan>
menyimpan catatan baru

.note list
melihat semua catatan

.note today
melihat catatan hari ini

.note search <kata>
mencari catatan tertentu

.note delete <id>
menghapus catatan

Contoh:

.note add belajar neural network


━━━━━━━━━━━━━━━━━━
📄 FILE CONVERTER
━━━━━━━━━━━━━━━━━━

.word2pdf

Mengubah file Word menjadi PDF.

Cara menggunakan:

1️⃣ Kirim file Word (.doc / .docx)
2️⃣ Reply file tersebut
3️⃣ Ketik:

.word2pdf


━━━━━━━━━━━━━━━━━━
📷 IMAGE SCANNER → PDF
━━━━━━━━━━━━━━━━━━

.scan start
.scan done

Fitur ini digunakan untuk
menggabungkan banyak gambar
menjadi 1 file PDF.

Cara menggunakan:

1️⃣ ketik
.scan start

2️⃣ kirim foto satu per satu

3️⃣ jika sudah selesai ketik
.scan done

Bot akan membuat PDF dari
semua gambar yang dikirim.


━━━━━━━━━━━━━━━━━━
🔎 OCR (IMAGE → TEXT)
━━━━━━━━━━━━━━━━━━

.ocr

Fitur ini membaca teks
yang ada di dalam gambar.

Cara menggunakan:

1️⃣ kirim gambar
2️⃣ reply gambar tersebut
3️⃣ ketik

.ocr


━━━━━━━━━━━━━━━━━━
⏰ SCHEDULE REMINDER
━━━━━━━━━━━━━━━━━━

.schedule add <jam> <kegiatan>

Contoh:

.schedule add 20:00 belajar AI

Perintah lain:

.schedule list
melihat semua schedule

.schedule today
melihat schedule hari ini

.schedule delete <id>
menghapus schedule

Saat waktunya tiba bot akan
mengirim reminder terus-menerus
sampai kamu mengetik:

.done


━━━━━━━━━━━━━━━━━━
🛠 UTILITY TOOLS
━━━━━━━━━━━━━━━━━━

.tools

Menampilkan berbagai tools
tambahan seperti:

• Calculator
• QR Generator
• dll


━━━━━━━━━━━━━━━━━━
🎉 FUN COMMAND
━━━━━━━━━━━━━━━━━━

.fun

Berisi hiburan seperti:

.joke
.quote


━━━━━━━━━━━━━━━━━━
📌 TIPS PENGGUNAAN
━━━━━━━━━━━━━━━━━━

Semua command harus diawali
dengan tanda titik:

.

Contoh:

.ask apa itu docker
.play joji slow dancing
.note add belajar AI


━━━━━━━━━━━━━━━━━━
🤖 MYBOT-WORK
AI + Productivity Assistant

© Credit
AfrizaCode
`

await sock.sendMessage(from,{text})

}

module.exports = menu