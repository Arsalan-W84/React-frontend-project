import { useState } from 'react'
import './App.css'
import { Sidebar } from './Components/Sidebar'


function App() {
  
  function toggletheme() {
     document.documentElement.classList.toggle("dark");
  }
  return (
    <div  className='flex'>
      <Sidebar />
      <div className='h-full w-full bg-red-100 dark:bg-red-500 dark:text-white'>
        <Home />
        <div >
          <button onClick={toggletheme}>Dark Mode</button>
        </div>
       
      </div>
      
    </div>
  )
}


const Home = () => {
    return (
      <>
        <div className='h-40 bg-black hidden md:block'></div>
        <div className='grid grid-cols-12 gap-3'>

          <div className=' ml-14 h-86  col-span-12 md:col-span-3 bg-white -translate-y-8 rounded-3xl shadow-lg'>

          </div>

          <div className='mt-40 h-96 col-span-12 md:col-span-6 bg-white rounded-3xl shadow-lg'>

          </div>

          <div className=' mt-40 mr-6 h-66 col-span-12 md:col-span-3 bg-white rounded-3xl shadow-lg'>

          </div>
        </div>
      </>
    );
}
export default App
