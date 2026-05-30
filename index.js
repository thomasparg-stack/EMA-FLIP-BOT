const express = require('express')
const fetch = require('node-fetch')

const app = express()
app.use(express.json())

const TELEGRAM_TOKEN = process.env.TELEGRAM_TOKEN
const CHAT_ID = process.env.CHAT_ID

async function sendTelegram(message) {
  await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: CHAT_ID, text: message, parse_mode: 'HTML' })
  })
}

app.post('/ema', async (req, res) => {
  try {
    const { symbol, price, timeframe, direction } = req.body
    const dir = parseFloat(direction)
    const isBull = dir === 1
    const emoji = isBull ? '🟢' : '🔴'
    const label = isBull ? 'BULL FLIP' : 'BEAR FLIP'
    const message = `${emoji} <b>${label}</b> — ${symbol}\nPrice: $${parseFloat(price).toFixed(4)}\nTimeframe: ${timeframe}`
    await sendTelegram(message)
    res.sendStatus(200)
  } catch (err) {
    console.error(err)
    res.sendStatus(500)
  }
})

app.get('/', (req, res) => res.send('EMA Flip Bot running'))

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))