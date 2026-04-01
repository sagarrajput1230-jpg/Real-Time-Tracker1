const express = require("express");
const app = express();
const http = require("http");
const socketio = require("socket.io");
const path = require("path");

const server = http.createServer(app);
const io = socketio(server);

// view engine
app.set("view engine", "ejs");

// static files
app.use(express.static(path.join(__dirname, "public")));

// socket connection
io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    
    socket.on("send-location", (data) => {
        io.emit("receive-location", {
            id: socket.id,
            ...data
        });
    });

    socket.on("disconnect", () => {
        io.emit("user-disconnected", socket.id);
    });
});


app.get("/", (req, res) => {
    res.render("index");
});


server.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});