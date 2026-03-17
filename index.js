const { Socket } = require('dgram');
const express = require('express');
const app = express();
const http = require('http');
const expressServer = http.createServer(app);

const {Server} = require('socket.io');
const io = new Server(expressServer);



io.on('connection', function(Socket){
    console.log("Connected a new user");

    // part 1 - send message to client after 10 seconds of connection
    // setTimeout(function(){
    //     Socket.send("Welcome to Socket.io Server to client");
    // }, 10000);

    // part 2 - send current time to client every 10 milliseconds
    // setInterval(function(){
    //     let d = new Date();
    //     let t = d.getTime();
    //     Socket.send(t);
    // }, 10);

    // part 3 - receive message from client and print it on console
    Socket.on('message', function(msg){
        console.log(msg);
    })

    Socket.on('disconnect', function(){
        console.log("User Disconnected");
    })
})



app.get('/', function(req, res){
    res.sendFile(__dirname+"/index.html");
})



expressServer.listen(3000, function () {
    console.log('Server is Running on port 3000');
});