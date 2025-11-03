import { createContext, useState, useEffect } from "react";
// createContext-to create context(the shared "noteBook" analogy)
// useState- to hold and update our task list state
// useEffect- to run code when the component loads or state changes (for syncing with local storage)

export const TaskContext = createContext();
//What is this?
// This line creates the context object.Think of it as your shared notebook that React components will use to read or write tasks.

// Why export it ?
// So other components can import this and access the context. 
export const NoteContext = createContext();