
import { WebSocketServer } from "ws";
import   express from "express"
import { gameManager } from "./GameManager";

const app = express();
app.listen(3000,()=>{
    console.log("App is listining on port 3000")
})

const  wss = new WebSocketServer({port:8080});


wss.on('connection',function connection(ws){
    ws.on('error', console.error);
    gameManager.addUser(ws)
   
    ws.on('message',(data,)=>{
        console.log("Received message " +data);
    })
    ws.on('close',function(){
        gameManager.removeUser(ws)
    })
    ws.send('something')
})