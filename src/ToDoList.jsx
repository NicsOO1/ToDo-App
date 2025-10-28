import React from "react";
import notTick from "./assets/not_tick.png";
import tick from "./assets/tick.png";
import deleteBtn from "./assets/delete.png";

const ToDoList = ({ tasks, onDelete, onToggle }) => {
  return (
    <div className="mt-8 flex flex-col gap-4">
      <ul className="space-y-4">
        {tasks.map((task) => {
          return (
            <li key={task.id} onClick={() => onToggle(task.id)} className=" cursor-pointer w-full">
              <div className="flex gap-3 items-center justify-between">
                <div className="flex gap-3">
                  <img className="h-6" src={task.isCompleted === false ? notTick : tick} alt="" />
                  <p className={task.isCompleted && "line-through text-gray-400"}>{task.task}</p>
                </div>
                <img onClick={() => onDelete(task.id)} className="h-5 cursor-pointer" src={deleteBtn} alt="" />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ToDoList;
