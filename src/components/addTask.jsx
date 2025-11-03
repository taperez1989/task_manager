import React from 'react';
import { v4 as uuidv4 } from 'uuid'
// import Datetime from 'react-datetime';
import { useState } from 'react';

function AddTask({ task }) {

    // function renderDay(props, currentDate) {
    //     const isSameMonth = currentDate.month() === new Date().getMonth();

    //     return (
    //         <td
    //             {...props}
    //             style={isSameMonth ? {} : { color: '#ccc', pointerEvents: 'none' }}
    //         >
    //             {currentDate.date()}
    //         </td>
    //     );
    // };


    const [formData, setFormData] = useState({
        title: "",
        description: "",
        date: "",
        status: "",
        priority: "high",

    })

    const handleChange = (e) => {

        setFormData({ ...formData, [e.target.name]: e.target.value });

    };

    function handleSubmit(e) {
        e.preventDefault();

        const taskId = { ...formData, id: uuidv4() };

        console.log("Submitting", formData);

        // get existing tasks from local storage
        const existingTasks = JSON.parse(localStorage.getItem('tasks')) || []

        // add the new task
        const updatedTasks = [...existingTasks, taskId];

        // save back to local storage
        localStorage.setItem('tasks', JSON.stringify(updatedTasks));

        // resets the form
        setFormData({
            title: "",
            description: "",
            date: "",
            status: "",
            priority: "high",
        });
    };

    return (
        <div className="bg-white dark:bg-slate-800 shadow-lg rounded-xl p-6 mb-80 max-w-2xl mx-auto mt-10">
            <h2 className="text-2xl font-semibold text-slate-800 dark:text-slate-400 mb-4">
                {task ? "Edit Task" : "Create New Task"}
            </h2>

            <form method="post" onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm text-slate-800 dark:text-slate-400 font-medium">
                        Name <input name="title" placeholder={task?.title || "New Task"} value={formData.title} onChange={handleChange} className="border px-3 py-2 rounded w-full" />
                    </label>
                </div>

                <div>
                    <label className="block text-sm text-slate-800 dark:text-slate-400 font-medium">
                        Description <input name="description" placeholder={task?.description || "New Description"} value={formData.description} onChange={handleChange} className="border px-3 py-8 rounded w-full" />
                    </label>
                </div>

                {/* <div>
                <Datetime

                    timeFormat={false}
                    renderDay={renderDay}
                />
                <label className="block text-sm font-medium">
                    Due Date <input name="due" placeholder={task?.due || "Due Date"} className="border px-3 py-2 rounded w-full" />
                </label>
            </div> */}

                <div>
                    <label className="block text-sm text-slate-800 dark:text-slate-400 font-medium">
                        Created At <input name="date" placeholder={task?.date || "Created At"} value={formData.date} onChange={handleChange} className="border px-3 py-2 rounded w-full" />
                    </label>
                </div>

                <div>
                    <label className="block text-sm text-slate-800 dark:text-slate-400 font-medium">
                        Status:
                        <select name="priority" value={formData.priority} onChange={handleChange} className="border px-3 py-2 rounded w-full">
                            <option value="pending">Pending</option>
                            <option value="Completed">Completed</option>
                        </select>
                    </label>
                    {/* <label className="block text-sm font-medium">
                    Status <input name="status" placeholder={task?.status || "Status"} value={formData.status} onChange={handleChange} className="border px-3 py-2 rounded w-full" />
                </label> */}
                </div>

                <div>
                    <label className="block text-sm text-slate-800 dark:text-slate-400 font-medium">
                        Priority:
                        <select name="priority" value={formData.priority} onChange={handleChange} className="border px-3 py-2 rounded w-full">
                            <option value="high">High</option>
                            <option value="medium">Medium</option>
                            <option value="low">Low</option>
                        </select>
                    </label>
                </div>

                <button className="add-task-button  text-white rounded-lg mb-8">Submit</button>
            </form>
        </div>
    )
}

export default AddTask;