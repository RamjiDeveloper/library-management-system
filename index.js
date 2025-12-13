const express = require("express");
// const { log } = require("node:console");

const app = express();

const port = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        Message: "Home Page )"
    })
})
// app.get('*', (req, res) => {
//     res.status(500).json({
//         Message: 'Note Build Yet'
//     })
// })

app.listen(port, () => {
    console.log(`Server is up running http://localhost:${port}`);
    
})
