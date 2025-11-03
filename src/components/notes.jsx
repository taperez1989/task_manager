import React, { useContext } from 'react';
import { useState } from 'react';
import { NoteContext } from '../context/TaskContext';
import { v4 as uuidv4 } from 'uuid';

function Notes(note) {

 const { notes, setNotes} = useContext(NoteContext)

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        date: "",
    });

    const handelChange = (e) => {

        // [e.target.name] refers to the name attribute within the input tag in the return. This one line is dynamic so it updates the correct field based on that atrribute.

        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    function handleSubmit(e) {
        
        e.preventDefault();

        const noteId = { ...formData, id: uuidv4() };


        console.log("Submitting", formData);


        setNotes(prevNotes => [...prevNotes, noteId]);
        // const existingNotes = JSON.parse(localStorage.getItem('notes')) || [];

        // const updatedNotes = [...existingNotes, formData];

        // localStorage.setItem('notes', JSON.stringify(updatedNotes));

        setFormData({
            title: "",
            description: "",
            date: "",
        });
    }

    return (
        <div className="bg-white dark:bg-slate-800 shadow-lg rounded-xl p-6 mb-96 max-w-2xl mx-auto mt-10">
            <h2 className="text-2xl font-semibold text-slate-800 dark:text-slate-400 mb-4">
                {note ? "Create New Note" : "Edit Note"}
            </h2>

            <form method="post" onSubmit={handleSubmit} className='space-y-4'>
          <div>
              <label className="block text-sm text-slate-800 dark:text-slate-400 font-medium">
                  Name <input name="title" placeholder={note?.title || "New Note"}
                      value={formData.title} onChange={handelChange} className="border px-3 py-2 rounded w-full" />
              </label>
          </div>

          <div>
              <label className="block text-sm text-slate-800 dark:text-slate-400 font-medium">
                  Description <input name="description" placeholder={note?.description || "New Description"} value={formData.description} onChange={handelChange} className="border px-3 py-8 rounded w-full" />
              </label>
          </div>

          <div>
              <label className="block text-sm text-slate-800 dark:text-slate-400 font-medium">
                  Date<input name="date" placeholder={note?.title || "Date"}
                      value={formData.date} onChange={handelChange} className="border px-3 py-2 rounded w-full" />
              </label>
          </div>

          <button className="add-task-button  text-white rounded-lg mb-8">Submit</button>
            </form>
        </div>
  )
}

export default Notes;