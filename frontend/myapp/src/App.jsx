import React from 'react'
import TaskForm from './components/TaskForm'
import TaskItem from './components/TaskItem'
import TaskList from './components/TaskList'
import { useState } from 'react'
import './App.css'

let initialTasks = [
  {
    id: 1,
    title : 'study css',
    completed : true
  }
]

function App() {
  let [tasks, setTasks] = useState(initialTasks)
  let [editingTask, setEditingTask] = useState(null)

  function addTask(task){
    setTasks([...tasks, {id: Date.now(), title: task, completed: false}])
  }

  function toggleTask(id){
    setTasks(tasks.map(task => 
      task.id === id ? {...task, completed: !task.completed} : task
    ))
  }

  function deleteTask(id){
    setTasks(tasks.filter(task => task.id !== id))
  }

  function updateTask(id, newTitle){
    setTasks(tasks.map(task => 
      task.id === id ? {...task, title: newTitle} : task
    ))
    setEditingTask(null)
  }

  function startEditTask(task){
    setEditingTask(task)
  }

  return (
    <>
      <h1 className="heading">My Task Manager</h1>
      <TaskForm onAdd={addTask} />
      <TaskList 
        tasks={tasks} 
        onToggle={toggleTask} 
        onDelete={deleteTask}
        onUpdate={updateTask}
        editingTask={editingTask}
        onStartEdit={startEditTask}
      />
    </>
  )
}

export default App;
