import React, { useEffect, useRef, useState } from "react";
import ToDoList from "./ToDoList";
import toDoIcon from "./assets/todo_icon.png"

const ToDo = () => {

  const inputRef = useRef(null);
  // check for tasks in localstorage, if it is parse it.
  const [taskList,setTaskList] = useState(localStorage.getItem("tasks") && JSON.parse(localStorage.getItem("tasks")));

  const addInputText = () => {
    const inputTask = inputRef.current.value.trim();

    if (inputTask === "") return null;

    const newTask = {
      id : Date.now(),
      task : inputTask,
      isCompleted : false
    }

    setTaskList((prev) => [...prev, newTask]);
    inputRef.current.value = "";  
  }

  const toggleTask = (id) => {
    setTaskList((prev) => {
      return prev.map((task) => {
        if (task.id === id) {
          // setting the isCompleted opposite to the current isCompleted
          return {...task, isCompleted : !task.isCompleted}
        }
        return task;
      })
    })
  }

  const deleteTask = (id) => {
    setTaskList((prev) => {
      return prev.filter((task) => task.id !== id);
    })
  }

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(taskList));
  });


  return (
    // Add task
    <div className="w-4/12 bg-white p-8 rounded-xl flex flex-col">
      <div className="flex items-center text-2xl gap-3">
        <img className="h-10" src={toDoIcon} alt="" />
        <h1 className="text-2xl font-medium">Do-List</h1>
      </div>

      <div id="input-box" className="w-full mt-6 flex gap-6 bg-gray-200 rounded-4xl">
        <input ref={inputRef} type="text" placeholder="Add your task" className="flex-3 p-4 border-0 outline-0" />
        <button onClick={addInputText} className="bg-orange-500 flex-1 text-white flex items-center justify-center rounded-4xl text-md font-bold" id="add-btn">Add +</button>
      </div>

      <div>
        <ToDoList tasks={taskList} onDelete={deleteTask} onToggle={toggleTask}/>
      </div>
    </div>
  );
};

export default ToDo;
