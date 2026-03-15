import React, { useState } from 'react'

const App = () => {

  // const [num, setNum] = useState(10)
  // const [num, setNum] = useState({user:'dheeraj',age:21})

    // const btnClicked = ()=>{
    //   setNum(num)
    //   // setNum(num+5)
    //   console.log(num);
    //   // console.log('button clicked');
    // }

    // const [num, setNum] = useState({user:'rishi',age:21})


    // const btnClicked = ()=>{
    //   // setNum({...num,age:22})
    //   // console.log(num.user,num.age);
    //   // const newNum = {...num};
    //   // newNum.user = 'aman'
    //   // newNum.age = 25
    //   // setNum(newNum)
    //   // console.log(newNum) 

    //   // const newNum = [...num]
    //   // newNum.push(99)
    //   // setNum(newNum)

    //   // console.log(newNum);
    //     setNum(prev=>({...prev,age:50}))
    
    // }
    

      const [num, setNum] = useState(10)

      const btnClicked = ()=>{
        // console.log('hello')
        setNum(prev=>(prev+1))
        setNum(prev=>(prev+1))
        setNum(prev=>(prev+1))
        setNum(prev=>(prev+1))
        
        
      }

  return (
    <div>
      {/* <h1>{num}</h1>
       */}

      {/* <h1>{num.user},{num.age}</h1> */}


        {/* <h1>{num.user},{num.age}</h1> */}

        <h1>{num}</h1>
      <button onClick={btnClicked}>Click</button>
    </div>
  )
}

export default App
