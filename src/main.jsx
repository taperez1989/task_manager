import { StrictMode } from 'react'
import React from 'react';
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { TaskProvider } from './context/taskProvider.jsx';
import { NoteProvider } from './context/noteProvider.jsx';
import './index.css'
import App from './App.jsx'
import AddTask from './components/addTask.jsx'
import Notes from './components/notes.jsx'
import Home from './components/home.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "app/addTask",
        element: <AddTask />
      },
      {
        path: "app/notes",
        element: <Notes />
      }
    ]
  }
])



createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <NoteProvider>
      <TaskProvider>
        <RouterProvider router={router} />
      </TaskProvider>
    </NoteProvider>
  </React.StrictMode>
)
