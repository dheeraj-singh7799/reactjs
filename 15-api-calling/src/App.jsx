// import { response } from 'express'
import axios from 'axios'
import React from 'react'
import { useState } from 'react'

const App = () => {

  //fetch//

  // async function getData(){
  //   // console.log('Data aa gya');
  //   const response = await fetch('https://jsonplaceholder.typicode.com/todos/1')
  //     // .then(response => response.json())
  //     // .then(json => console.log(json))

  //     console.log(response);
  // }


  //  const getData = async()=>{
  //   const response = await fetch('https://jsonplaceholder.typicode.com/todos/1')

  //  const data = await response.json()
  //  console.log(data);
  //   // console.log(response.json());
  //  }


  //Axios//

  // const getData = async ()=>{
  // const {data} = await axios.get('https://jsonplaceholder.typicode.com/users')
  // console.log(data);
  // }

  const [data, setData] = useState([])

  const getData = async ()=>{
   const response = await axios.get('https://picsum.photos/v2/list')
  //  console.log(response.data);
  setData(response.data);
  }

  return (
    <div>
      <button onClick={getData}>Get Data</button>
      <div>
          {data.map(function(elem,idx){

            return <h3>Hello, {elem.author} {idx}</h3>
          })}
      </div>

    </div>
  )
}

export default App
