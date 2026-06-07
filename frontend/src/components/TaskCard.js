import { useState } from 'react';

const priorityColors = {
  high: '#ef4444',
  medium: '#f59e0b',
  low: '#10b981'
};

const TaskCard = ({ task, onToggle, onDelete, onEdit }) => {
  const [showConfirm, setShowConfirm] = useState(false);

  const handleDelete = () => {
    if (showConfirm) {
      onDelete(task._id);
    } else {
      setShowConfirm(true);
      setTimeout(() => setShowConfirm(false), 3000);
    }
  };

  return (
    <div className={`task-card ${task.status === 'completed' ? 'completed' : ''}`}>
      <div className="task-header">
        <div className="task-left">
          <button
            className={`toggle-btn ${task.status === 'completed' ? 'checked' : ''}`}
            onClick={() => onToggle(task._id)}
            title="Toggle status"
          >
            {task.status === 'completed' ? '✓' : ''}
          </button>
          <div>
            <h3 className="task-title">{task.title}</h3>
            {task.description && (
              <p className="task-description">{task.description}</p>
            )}
          </div>
        </div>
        <div className="task-actions">
          <span
            className="priority-badge"
            style={{ backgroundColor: priorityColors[task.priority] + '20', color: priorityColors[task.priority] }}
          >
            {task.priority}
          </span>
          <button className="icon-btn edit-btn" onClick={() => onEdit(task)} title="Edit">
            ✏️
          </button>
          <button
            className={`icon-btn delete-btn ${showConfirm ? 'confirm' : ''}`}
            onClick={handleDelete}
            title={showConfirm ? 'Click again to confirm' : 'Delete'}
          >
            {showConfirm ? '⚠️' : '🗑️'}
          </button>
        </div>
      </div>
      <div className="task-footer">
        <span className={`status-badge ${task.status}`}>{task.status}</span>
        <span className="task-date">
          {new Date(task.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
        </span>
      </div>
    </div>
  );
};

export default TaskCard;
