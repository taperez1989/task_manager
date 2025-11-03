import React from 'react';
import { TaskContext } from './TaskContext';
import { useState, useEffect } from "react";


export const TaskProvider = ({ children }) => {
    // What is this?
    // This defines a React component called TaskProvider.It will wrap your app(or parts of it) to provide the shared task data.

    // children is a special prop — it represents all the nested components inside this provider.

    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem('tasks')) || [];
        setTasks(stored);
    }, []);

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    return (
        <TaskContext.Provider value={{ tasks, setTasks }}>
            {children}
        </TaskContext.Provider>
      );
}