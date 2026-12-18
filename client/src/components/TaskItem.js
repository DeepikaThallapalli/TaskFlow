import React, { useState } from 'react';
import { format, isPast } from 'date-fns';
import { useAuth } from '../context/AuthContext';
import taskService from '../services/taskService';

const TaskItem = ({ task, onUpdate, onDelete }) => {
  const [loading, setLoading] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return '#28a745';
      case 'in-progress': return '#007bff';
      default: return '#6c757d';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#dc3545';
      case 'medium': return '#ffc107';
      default: return '#28a745';
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setLoading(true);
      const token = localStorage.getItem('token');
      try {
        await taskService.deleteTask(task._id, token);
        onDelete();
      } catch (err) {
        alert('Failed to delete task');
      } finally {
        setLoading(false);
      }
    }
  };

  const toggleStatus = () => {
    const token = localStorage.getItem('token');
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    taskService.updateTask(task._id, { ...task, status: newStatus }, token)
      .then(() => onUpdate())
      .catch(err => alert('Failed to update task'));
  };

  const isOverdue = task.dueDate && isPast(new Date(task.dueDate)) && task.status !== 'completed';

  return (
    <div className={`task-item ${isOverdue ? 'overdue' : ''}`}>
      <div className="task-header">
        <h3>{task.title}</h3>
        <span
          className="status-badge"
          style={{ backgroundColor: getStatusColor(task.status) }}
        >
          {task.status.replace('-', ' ')}
        </span>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-meta">
        <span
          className="priority-badge"
          style={{ backgroundColor: getPriorityColor(task.priority) }}
        >
          {task.priority}
        </span>
        {task.dueDate && (
          <span className="due-date">
            Due: {format(new Date(task.dueDate), 'MMM d, yyyy')}
            {isOverdue && <span className="overdue-text"> (Overdue!)</span>}
          </span>
        )}
      </div>

      <div className="task-actions">
        <button onClick={toggleStatus} disabled={loading}>
          {task.status === 'completed' ? 'Mark Incomplete' : 'Mark Complete'}
        </button>
        <button onClick={handleDelete} disabled={loading}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;