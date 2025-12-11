const express = require('express')
const app = express()

app.use(express.json())
const PORT = process.env.PORT || 3001

app.get('/', (req, res) => {
    res.send("Server is running!!")
})

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})