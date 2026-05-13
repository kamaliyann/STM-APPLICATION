import React from 'react'
import TaskItem from './TaskItem'



function TaskList({ tasks, onToggle, onDelete, onUpdate, editingTask, onStartEdit }) {
  return (
    <ul className="task-list">
      {Array.isArray(tasks) && tasks.map((task) => (
        <TaskItem 
          key={task.id} 
          task={task} 
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
          isEditing={editingTask?.id === task.id}
          onStartEdit={onStartEdit}
        />
      ))}
    </ul>
  )
}

export default TaskList
