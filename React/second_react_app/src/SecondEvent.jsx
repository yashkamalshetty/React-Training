// import { useState } from "react";


// function SecondEvent(){

//     const handleMouseEnter = () => {
//         console.log("Mouse Entered The Box :");
//     }

//     const handleMouseLeave = () => {
//         console.log("Mouse Left The Box :");
//     }


//     return(

//         <div onMouseEnter={handleMouseEnter}
//         onMouseLeave={handleMouseLeave}
//         style={{
//             width: "200px",
//             height: "200px",
//             backgroundColor: "lightblue",
//             textAlign: "center",
//             lineHeight: "200px"
//         }}>
//             Hover Over Me !
//         </div>
//     )
// }
// export default SecondEvent;

// function SecondEvent(){

//     const greet = (name) => {
//         alert(`Welcome ${name} to React Session`);
//     }

//     return(
//         <div>
//             <button onClick={() => greet("Ajay")}></button>
//         </div>
//     )
// }
// export default SecondEvent;

// function SecondEvent(){

//     const handleKeyDown = () =>{
//         alert(`Key Pressed : ${event.key}`)
//     }

//     return(
//         <div>
//             <h2>Type Something....</h2>
//             {/* <input type="text" onKeyDown={handleKeyDown} /> */}
//             <input type="text" onKeyUp={handleKeyDown} />
//         </div>
//     )
// }
//  export default SecondEvent;

//  function SecondEvent(){

//     const handleKeyDown = (event) =>{
//         if(event.key==`Enter`)
//         {
//             alert(`Welcome to React Session :`)
//         }
//     }

//     return(
//         <div>
//             <h2>Type Something....</h2>
//             {/* <input type="text" onKeyDown={handleKeyDown} /> */}
//             <input type="text" onKeyUp={handleKeyDown} />
//         </div>
//     )
// }
//  export default SecondEvent;