import React, { useState } from 'react'

function TaskForm({ onAdd }) {
    const[title, setTitle] = useState('')
function handleSubmit(e){
        e.preventDefault()
        if(!title.trim()) return
        onAdd(title.trim())
        setTitle('')
    }
  return (
    <div className='task-form-wrapper'>
        <h1 className='task-form-heading'>Add Task</h1>
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter task title"
            />
            <button type="submit">Add Task</button>
        </form>
    </div>
  )
}

export default TaskForm
