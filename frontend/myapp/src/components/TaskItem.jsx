import React, { useState } from 'react'

function TaskItem({ task, onToggle, onDelete, onUpdate, isEditing, onStartEdit }) {
  const [editTitle, setEditTitle] = useState(task.title)

  function handleUpdate(){
    if(editTitle.trim()){
      onUpdate(task.id, editTitle.trim())
    }
  }

  if(isEditing){
    return (
      <li className="task-item editing">
        <input 
          type="text" 
          value={editTitle} 
          onChange={(e) => setEditTitle(e.target.value)}
        />
        <button className="save-btn" onClick={handleUpdate}>Save</button>
        <button className="cancel-btn" onClick={() => onStartEdit(null)}>Cancel</button>
      </li>
    )
  }

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
        <input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} />
        <span>{task.title}</span>
        <button className="edit-btn" onClick={() => onStartEdit(task)}>Edit</button>
        <button className="delete-btn" onClick={() => onDelete(task.id)}>Delete</button>
    </li>
  )
}

export default TaskItem
