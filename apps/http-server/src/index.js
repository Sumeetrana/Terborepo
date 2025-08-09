import express from "express";
const app = express();
app.get("/signup", (req, res) => {
    res.send("Hello World");
});
app.get("/signin", (req, res) => {
    res.send("Hello World");
});
app.get("/chat", (req, res) => {
    res.send("Hello World");
});
app.listen(8080, () => {
    console.log("Server is running on 8080");
});
