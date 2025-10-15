import {useNavigate} from "react-router-dom"
export default function Landing(){
const navigate = useNavigate()
    return(
        <div className="flex justify-center">
            <div className="pt-8 max-w-screen-lg">
                 <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="flex justify-center">
                        <img className="max-w-96" src="/chess_board.jpg" alt="" />
                    </div>

                <div className="pt-16">      
                   <div className=" flex justify-center">
                        <h1 className="text-4xl font-bold text-white">
                        Play chess online on the #2 Site
                       </h1>
                   </div>

                    <div className="mt-4 flex justify-center">
                        <button onClick={()=>{
                            navigate("/game")
                        }} className=" bg-green-500 text-2xl rounded-4xl hover:bg-green-700 text-white font-bold py-4 px-8">
                            Play Online
                        </button>
                      </div> 
                    </div>
                </div>
            </div> 
        </div>
    )
} 