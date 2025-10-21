import { WebSocket } from "ws";
import { Chess } from "chess.js";
import { GAME_OVER, INIT_GAME, MOVE } from "./messages";

export class Game{
    player1:WebSocket;
    player2:WebSocket;
    board:Chess;
    private startTime:Date
    private countMove=0;

    constructor(player1:WebSocket, player2:WebSocket){
        this.player1 = player1;
        this.player2 = player2;
        this.board=new Chess();
        this.startTime= new Date();
        this.player1.send(JSON.stringify({
            type:INIT_GAME,
            payload:{
                color:"white"
            }
        }));
          this.player2.send(JSON.stringify({
            type:INIT_GAME,
            payload:{
                color:"black"
            }
        }));
    }

    makeMove(socket:WebSocket, move:{
        from:string;
        to:string;
    }){
        //Validate the type of move using zod
        if(this.countMove%2 === 0 && socket !== this.player1){
            console.log("Inside 1")
            // console.log(this.player1==socket)
            // console.log(this.countMove)
            // console.log("Inside 1")
            return
        }
         if(this.countMove %2 ===1 && socket !== this.player2){
            console.log("inside 2")
            return
        }

        try {
            this.board.move(move)
        } catch (error) {
            console.log(error)
            return
        }

        if(this.board.isGameOver()){
            // Send the game over to both player
            this.player1.send(JSON.stringify({
                type:GAME_OVER,
                payload:{
                    winner: this.board.turn() ==='w'?"black":"white"
                }
            }))
              this.player2.send(JSON.stringify({
                type:GAME_OVER,
                payload:{
                    winner: this.board.turn() ==='w'?"black":"white"
                }
            }))
            return;
        }

         // Send the updated board to both player
        if(this.countMove %2==0){
            this.player2.send(JSON.stringify({
                type:MOVE,
                payload:move
            }))
        }
        else{
             this.player1.send(JSON.stringify({
                type:MOVE,
                payload:move
            }))
        }

       this.countMove+=1;
    }
}