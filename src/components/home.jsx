// components/Home.jsx
import React, { useEffect, useState } from 'react';


const Home = () => {
    const [tasks, setTasks] = useState([]);

    const [notes, setNotes] = useState([]);


    useEffect(() => {
        const storedNotes = JSON.parse(localStorage.getItem('notes')) || [];
        setNotes(storedNotes);
        console.log(storedNotes);
    }, []);

    useEffect(() => {
        const storedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
        console.log(storedTasks);
        setTasks(storedTasks);
    }, []);

    function deleteTask(id) {
        const updatedTasks = tasks.filter(task => task.id !== id);
        setTasks(updatedTasks);
        localStorage.setItem('tasks', JSON.stringify(updatedTasks));
    }

    function deleteNote(id) {
        const updatedNotes = notes.filter(note => note.id !== id);
        setNotes(updatedNotes);
        localStorage.setItem('notes', JSON.stringify(updatedNotes));
    }

    return (
        <div className="p-4 flex-1 grid grid-cols-2 gap-4">
            <div className="text-black dark:text-white">
                <h2 className="text-xl font-bold mb-4">My Notes</h2>
                {notes.length === 0 ? (
                    <p>No Notes found.</p>
                ) : (
                    <ul className="space-y-4">
                        {notes.map((note) => (
                            <li key={note.id} className="p-4 border rounded dark:border-white">
                                <div>
                                    <h3 className="font-semibold">{note.title}</h3>
                                    <p>{note.description}</p>
                                    <p className="text-sm text-gray-500 dark:text-gray-300">
                                        {note.date}
                                    </p>
                                </div>
                                <button
                                    onClick={() => deleteNote(note.id)}
                                    className="ml-4 text-red-600 hover:text-red-800"
                                    aria-label={`Delete note titled ${note.title}`}
                                >
                                    Delete
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <div className="text-black dark:text-white">
                <h2 className="text-xl font-bold mb-4">My Tasks</h2>
                {tasks.length === 0 ? (
                    <p>No tasks found.</p>
                ) : (
                    <ul className="space-y-4">
                        {tasks.map((task) => (
                            <li key={task.id} className="p-4 border rounded bg-white dark:border-white dark:bg-slate-800">
                                <div>
                                    <h3 className="font-semibold">{task.title}</h3>
                                    <p>{task.description}</p>
                                    <p className="text-sm text-gray-500 dark:text-gray-300">
                                        {task.date} | Priority: {task.priority} | Status: {task.status}
                                    </p>
                                </div>
                                <button
                                    onClick={() => deleteTask(task.id)}
                                    className="ml-4 text-red-600 hover:text-red-800"
                                    aria-label={`Delete note titled ${task.title}`}
                                >
                                    Delete
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default Home;
