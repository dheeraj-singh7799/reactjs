// import React from 'react'

// const App = () => {

//   // function inputChanging(val){
//   //   console.log(val);
//   // }

//     // const pageScrolling = (elem) => {
//     //   // console.log('page scrolling... at speed',elem);
//     //   if(elem > 0){
//     //   console.log('seedha scrolling');
//     //   }
//     //   else{
//     //     console.log('ulta scrolling');
//     //   }
//     // }



//   return (
//     // <div
    
//     // onWheel={(elem)=>{
//     //   // console.log();

//     //   pageScrolling(elem.deltaY)
//     // }}

//      {/* <input onChange={function(elem){
//         inputChanging(elem.target.value)
//       // console.log(elem.target.value)
//      }}
//        type="text" placeholder='Enter your name' /> */}

//       {/* <div onMouseMove={(elem)=>{
//         console.log(elem.clientY);
//       }} className='box'>
//       </div> */}

//         {/* <div className='page1'></div>
//         <div className='page2'></div>
//         <div className='page3'></div> */}

//     // </div>

//     <div>

//     </div>
//   )
// }

// export default App


import React from 'react'

const App = () => {
  function btnclicked(){
    console.log('hello');
  }

  return (
    <div>
      <button onClick={btnclicked}>Clicked</button>
    </div>
  )
}

export default App
