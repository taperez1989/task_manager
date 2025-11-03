import React, { useState, useEffect } from 'react';
import { MdDarkMode } from 'react-icons/md';
import { Outlet } from 'react-router-dom';
import { Link } from 'react-router-dom';
import './App.css';
import './assets/storage.jsx';


const App = () => {

  const [DarkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (DarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [DarkMode]);




  return (
    <div>
      <div className="bg-white dark:bg-slate-900 shadow-md px-6 py-4 sticky top-0 z-10">
        <button onClick={() => setDarkMode(!DarkMode)} className='add-task-button px-8 py-2  bg-black text-white rounded-lg '>
          <MdDarkMode /></button>

        <h1 className="text-xl font-semibold text-gray-800 dark:text-white">
          Task Manager
        </h1>
      </div>

      <div className='flex flex-row py-8 bg-gray-100 dark:bg-slate-900 min-h-screen '>

        <nav className='bg-gray-100 dark:bg-slate-900 flex flex-col p-4 h-screen w-1/5 rounded-lg border-r border-blue-700'>
          <Link to="/">
            <button className='add-task-button  text-white rounded-lg mb-8'>Home</button>
          </Link>


          <Link to="/app/addTask">
            <button className='add-task-button  text-white rounded-lg my-10'>Add Task</button>
          </Link>

          <Link to="/app/notes">
            <button className='add-task-button  text-white rounded-lg my-5'> Notes</button>
          </Link>


          {/* <button className='add-task-button bg-black text-white rounded-lg '>Delete Task</button> */}
        </nav>

        <Outlet />

      </div>
    </div>
  )
}

export default App