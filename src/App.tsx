import React from 'react'

const App = () => {
  return (

    <div>
      <h1 className='text-4xl font-bold text-green-400  text-center py-8' >Image Generator App</h1>

      <div className='w-full flex justify-center items-center ' >
        <form action="">
          <input className='  border-white-400 p-2 rounded-l-xl '  type="text" placeholder='Search Photos ...' required  />
          <button className='bg-blue-600 px-2 py-3 overflow-hidden rounded-r-xl ' >Search</button>
        </form>
      </div>

      <div className="images"></div>

    </div>
   

  )
}

export default App