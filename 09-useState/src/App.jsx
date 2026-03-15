// import React, { useState } from 'react'

// const App = () => {

//   const [num, setNum] = useState(11);
//   const [username, setUsername] = useState('dheeraj')
//   const [users, setUsers] = useState([10,20,30])

// function changeNum(){
//   setNum(30)
//   setUsername('dheeraj kumar')  
//   setUsers([40,50,60])
// }

//   return (
//     <div>
//       <h1>Value of num is {num} <br /> {users} <br />value of user is {username} </h1>
//       <button onClick={changeNum}>Click</button>
//     </div>
//   )
// }

// export default App


import React, { useState } from 'react'

const App = () => {

  const [num, setNum] = useState(2)

  function increaseNum(){
    setNum(num + 1)
    console.log('increasing');
  }

  
  function decreaseNum(){
    setNum(num - 1)
    console.log('decreasing');
  }

   
  function jump5Num(){
    setNum(num + 5)
    console.log('increasing 5');
  }

  return (
    <div>
      <h1>{num}</h1>
      <button onClick={increaseNum}>increase</button>
      <button onClick={decreaseNum}>decrease</button>
      <button onClick={jump5Num}>increase 5</button>
    </div>
  )
}

export default App
