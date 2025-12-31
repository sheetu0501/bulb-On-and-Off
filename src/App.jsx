// ===================video==============================
// import React from 'react'
// import { useState } from 'react'
// import Video from "./vid/99 .mp4"
// const App = ()=> {
//     let [play,setPlay]= useState(true)
//     let handleplay=()=>{
//         setPlay(!play)
//         let  max= document.getElementById("max")

//         if(play == true)
//         {
//             max.play()
//         }
//         else{
//             max.pause()
//         }
//     }
//   return (
//     <div>
//         <video  id='max' height={200} width={200} src={Video}></video>
//         <button onClick={handleplay}>Play/Pause</button>

//     </div>
//   )
// }
// export default App


// ======================javascript to react===================
// import React from "react";
// import { useState } from "react";

// const App  =()=>{
//     let [state, setState]= useState("Javascript")
//     let handlestate=()=>{
//         setState("react js")
//     }
//     return(
//         <div>
//             <h1>{state}</h1>
//             <button onClick={handlestate}>click</button>

//         </div>
//     )
// }
// export default App

// ===========================*******************=======================

// ==================================bulb============================
import React from "react";
import { useState } from "react";
import ON from "./vid/On.jpeg";
import OFF from "./vid/OFF.jpeg"

const App = ()=>{
let [state,setbulb]= useState(ON)
let handleOn=()=>{
    setbulb(ON);
}
let handleOff=()=>{
    setbulb(OFF);
}
return (
    <div>
        <img src={state} alt="" />
        <button onClick={handleOn}>On</button>
        <button onClick={handleOff}>OFF</button>
    </div>
   )
}
export default App;

// ===============================

// import React from "react";
// import { useState } from "react";

// const App  =()=>{
//     let [state, setState]= useState(0)

//     let handlecount=()=>{
//         setState(state + 1); 
//     }
//     return(
//         <div>
//             <h1>{state}</h1>
//             <button onClick={handlecount}>click</button>

//         </div>
//     )
// }
// export default App

//=====================