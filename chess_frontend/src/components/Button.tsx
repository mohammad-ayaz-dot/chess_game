  

  export default function Button({onclick,children}:{onclick:()=>void, children:React.ReactNode}){

    return(
        <button onClick={onclick} className=" bg-green-500 text-2xl rounded-4xl hover:bg-green-700 text-white font-bold py-4 px-8">
            {children}
         </button>
    )
  }