import React from 'react'

const App = () => {

  const submitHandler=(e)=>{
    e.preventDefault()
    console.log('Form Submitted');
  }

  return (
    <div>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }}>
        <input type="text" placeholder='Enter your name'/>
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App
App















// function ProfileCard({ avatarUrl, username, bio, onFollow }) {
//   return (
//     <div className="max-w-sm mx-auto bg-white rounded-lg shadow-md p-6">
//       <img
//         src={avatarUrl}
//         alt="User avatar"
//         className="w-24 h-24 rounded-full mx-auto mb-4"
//       />
//       <h2 className="text-xl font-bold text-gray-800 mb-1">{username}</h2>
//       <p className="text-gray-600 mb-4">{bio}</p>
//       <button
//         onClick={onFollow}
//         className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
//       >
//         Follow
//       </button>
//     </div>
//   );
// }

// export default ProfileCard;