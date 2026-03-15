import React, { useState } from 'react'
// import { channelConfig } from 'simple-peer'
// import { X } from 'lucide-react';

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])
  
  const submitHandler = (e)=>{
    e.preventDefault()
    // console.log(title,details);

    const copyTask = [...task];

    copyTask.push({title,details})

    setTask(copyTask)
    console.log(task);

  //string ko empty krne ke lye
     setTitle('')  
     setDetails('')
  }

  const deleteNote = (idx)=>{
    // console.log('note deleted')
    const copyTask = [...task];
    // console.log(copyTask[idx]);

    copyTask.splice(idx,1)

    setTask(copyTask)
  }

  return (
    <div className='h-screen lg:flex bg-black text-white '>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className=' flex-col lg:w-1/2 p-10 flex items-start gap-4 '>

      <h1 className='text-4xl font-bold'>Add Notes</h1>

      {/* //pehla input for heading// */}
         <input
         type="text"
         placeholder='Enter Notes Heading' 
         className='px-5 w-full font-medium py-2 border-2  outline-none rounded'
         value={title}
         onChange={(e)=>{
          setTitle(e.target.value);

         }}
         />

      {/* //detailed wala input// */}
      <textarea
      type="text"
      className='px-5 w-full h-32 font-medium py-2 border-2 outline-none rounded'
      placeholder='write Details here'
      value={details}
      onChange={(e)=>{
        setDetails(e.target.value);
      }}
      />

      <button 
      className='bg-white w-full  font-medium outline-none text-black px-5 h-20 py-2  rounded active:scale-95'>
      Add Note
      </button>
      <img className='rotate-y-180 h-52' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnjG_0GyDV8sKyAcbmO4EVVjVx44iUWjVV6g&s" alt="" />

      </form>

      <div className='lg:w-1/2   p-10 lg:border-l-2'>
      <h1 className='text-4xl font-bold'>Recent Notes</h1>
       <div className='flex flex-wrap items-start justify-start gap-5 mt-5 h-[90%] overflow-auto'>
       {task.map(function(elem,idx){

        return <div key={idx} className=' flex justify-between flex-col items-start relative h-52 w-40 rounded-xl bg-cover text-black px-4 py-8 pb-4 bg-[url(https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png)]'>
          {/* <h2 className='absolute top-5 right-5 bg-red-500 p-1 rounded-full text-xs'>
           <X size={16} strokeWidth={2.75} />
            </h2> */}

            <div>
                <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3>
                <p className='mt-2 leading-tight text-sm font-medium text-gray-500'>{elem.details}</p>
            </div>
            <button onClick={()=>{
              deleteNote(idx)
            }}
             className='w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white '>Delete </button>
      
        </div>
       })}
       </div>
      </div>

    </div>
  )
}

export default App
