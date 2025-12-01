const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.send("<h1>Hello World!</h1>");
});

app.get("/about", (req, res) => {
    res.send("<h2>This is a sample Node.js web application.</h2>");
});

module.exports = app;
