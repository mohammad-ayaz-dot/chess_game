import { useEffect, useState } from "react"

export const useSocket =()=>{
const [socket, setSocket] = useState<WebSocket| null>()
const WS_URL ="ws://localhost:8080"
useEffect(()=>{

    const ws = new WebSocket(WS_URL);

    ws.onopen = ()=>{
        console.log("Connected")
        setSocket(ws)
    }
    ws.onclose =()=>{
        console.log("disconnect")
        setSocket(null)
    }

    return ()=>{
        ws.close();
    }
},[])
return socket;

}