const express = require('express')
const app = express()
const PORT = 3000

console.log("Running file:", __filename);

app.get('/', (req, res) => {
    res.send("Hello world!")
})

app.get('/status', (req, res) => {
    console.log("debug")
    res.json({
        status: "okay",
        message: "Server is running smoothly"
    })
    // res.send()
})

app.listen(PORT, () => {
    console.log("Listening on port 3000.")
})