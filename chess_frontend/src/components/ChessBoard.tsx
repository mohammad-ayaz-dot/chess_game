
import {type Color , type PieceSymbol, type Square} from "chess.js"
import { useState } from "react";
import { MOVE } from "../screens/Game";


export default function ChessBoard({board,socket,setBoard,chess}:{
    chess :any;
    setBoard:any;
    board:({
        square: Square;
        type :PieceSymbol;
        color:Color
    }| null)[][],
    socket :WebSocket
}){

    const [from,setFrom] = useState<null |Square>(null);

    return(
        <div className="text-white-200">
            {board.map((row,i)=>{
                return <div key ={i} className="flex">
                    {row.map((square,j)=>{
                        const squareRepresentation = String.fromCharCode(97 + (j%8)) +"" + (8-i) as Square
                        return <div onClick={()=>{
                            if(!from){
                                setFrom(squareRepresentation)
                            }
                            else{
                                socket.send(JSON.stringify({
                                    type:MOVE,
                                    payload:{
                                        move:{
                                            from,
                                            to:squareRepresentation
                                        }
                                    }
                                }))
                                // console.log(from , squareRepresentation)
                                setFrom(null)
                               try{
                                 chess.move({
                                     from,
                                     to:squareRepresentation
                                })
                               }
                               catch(e){
                                console.log(e)
                               }
                                setBoard(chess.board())
                
                            }
                        }} key ={j} className={`w-14 h-14 ${(i+j)%2==0?"bg-white":"bg-green-300"}`}>
                            <div className="flex justify-center items-center w-full h-full">
                                {square? square.type :""}
                            </div>
                        </div>
                    })}
                </div>
            })}
        </div>
    )
}