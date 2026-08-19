const express = require("express");
const app = express();

app.use(express.json());

let history = [];

app.post("/save", (req, res) => {
    history.push(req.body);
    res.send("Saved");
});

app.get("/history", (req, res) => {
    res.json(history);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});