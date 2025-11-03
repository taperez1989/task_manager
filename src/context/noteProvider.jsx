import React from 'react';
import { NoteContext } from './TaskContext';
import { useState, useEffect } from "react";


export const NoteProvider = ({ children }) => {
    // What is this?
    // This defines a React component called TaskProvider.It will wrap your app(or parts of it) to provide the shared task data.

    // children is a special prop — it represents all the nested components inside this provider.

    const [notes, setNotes] = useState([]);

    useEffect(() => {
        const storedNotes = JSON.parse(localStorage.getItem('notes')) || [];
        setNotes(storedNotes);
    }, []);

    useEffect(() => {
        localStorage.setItem('notes', JSON.stringify(notes));
    }, [notes]);

    return (
        <NoteContext.Provider value={{ notes, setNotes }}>
            {children}
        </NoteContext.Provider>
      );
}