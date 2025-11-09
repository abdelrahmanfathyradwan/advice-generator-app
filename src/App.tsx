import { useEffect, useState } from "react";

function App() {
  const [data,setData] = useState("");
  const [id,setId] = useState(0);
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState("");

  const url = "https://api.adviceslip.com/advice";
  
  async function fetchData (){
      try {
        setLoading(true);
        const response = await fetch(url);
        const data = await response.json() 
        setData(data.slip.advice);
        setId(data.slip.id);
      } catch (error) {
        setError((error instanceof Error ? error.message : "There is an Error"));
      } finally{
        setLoading(false);
      }
  }

  useEffect(()=>{
    fetchData()
  },[])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative">
      <div className="bg-[hsl(217,19%,24%)] rounded-md flex flex-col w-full max-w-[500px] min-h-[280px] md:p-5 p-3 md:min-h-[300px] gap-4">
        <h3 className="text-[hsl(150,100%,66%)] flex items-center justify-center text-center mt-12">ADVICE #{loading?"...":id}</h3>
        {error?<h1 className="text-red-500 text-center">{error}</h1>: loading?<h1 className="text-green-500 text-center ">Loading...</h1>:<p className="text-white flex justify-center mb-5 text-center p-3">{data}</p>}
        <img src="/pattern-divider-desktop.svg" alt="divider" className="px-10 md:block hidden"/>
        <img src="/pattern-divider-mobile.svg" alt="divider" className="px-10 md:hidden block"/>
      </div>
      <button onClick={fetchData} className="flex justify-center items-center cursor-pointer hover:bg-[hsl(150,100%,66%,0.7)] bg-[hsl(150,100%,66%)] text-white p-3 w-[70px] h-[70px] rounded-full absolute mt-[300px]">
        <img src="/icon-dice.svg" alt="icon-dice" className="w-7 h-7"/>
      </button>
    </div>
  )
}

export default App
