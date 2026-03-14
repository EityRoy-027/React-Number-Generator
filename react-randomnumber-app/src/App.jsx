import { useState } from "react"


function App() {

const [number, setNumber] = useState(0);
const [type, setType] =useState('');

function randomNumber(){
const numbers = Math.floor(Math.random()*100);
setNumber(numbers);

if(numbers%2==0){
setType('even');
}

else{
  
setType('odd');

}
}
  return (
    <>
      
    <div className="h-screen flex flex-col justify-center items-center gap-5">

<div className="h-[400px] w-[400px] border-4 border-pink-600 rounded-md flex flex-col justify-around items-center">

<div className="font-bold text-3xl text-blue-700 underline underline-blue-700 rounded-md" >
  Number Generator
</div>

<div className="w-[300px] h-[180px] gap-5 rounded-md bg-blue-300 flex flex-col justify-center items-center gap-2">

<div  className="font-bold text-4xl text-red-800">
{number}
</div>


<div className="text-xl font-bold text-pink-500">
{type}
</div>

<div>
  <button onClick={randomNumber} className="h-[45px] w-[160px] bg-fuchsia-400 rounded-md text-white">Generate Password</button>
</div>

</div>
</div>
</div>

    </>
  )
}

export default App
