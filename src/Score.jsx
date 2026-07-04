import React,{ useState }  from "react";

function Score() {
 const [score, setScore] = useState(0);
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from indigo-500 via-purple-500 to-pink-500">

        <div className="bg-white p-10 rounded-2xl shadow-lg shadow-green-500 text-center w-[450px]">
      <h2 className="text-2xl font-bold text-grey-700 mb-2">
        Cricket Score</h2>

        <p className="hidden text-grey-500 ab-6">State Example Using <span className="font-bold">useState()</span>
        </p>
        <h1 className="text-7xl font-extrabold text-blue-600 mb-8">{score}</h1>

        <button className="bg-blue-400 px-8 py-3 text-white text-lg font-semibold rounded-xl hover:bg-blue-700 active:scale-95 transition-all duration-200 shadow-[0_0_10px_rgba(0,0,0,1)] mr-4" 
        onClick={()=>{setScore(score + 1)}}>Increment</button>
        
        <button className="bg-green-400 px-8 py-3 text-white text-lg font-semibold rounded-xl hover:bg-blue-700 active:scale-95 transition-all duration-200 shadow-[0_0_10px_rgba(0,0,0,1)] mb-4" 
        onClick={()=>{setScore(score > 0 ? score -1:0)}}>Decrement</button>

        <button className="bg-red-400 px-8 py-3 text-white text-lg font-semibold rounded-xl hover:bg-blue-700 active:scale-95 transition-all duration-200 shadow-[0_0_10px_rgba(0,0,0,1)] " 
        onClick={()=>{setScore(0)}}>Reset</button>
    </div>
    </div>
  );
}

export default Score;
