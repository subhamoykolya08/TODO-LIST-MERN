import React, { useState } from 'react';

export default function TaskItem({ task, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(task.content);

  const toggleComplete = () => {
    onUpdate(task._id, { completed: !task.completed });
  };

  const saveEdit = () => {
    if (text.trim() && text !== task.content) {
      onUpdate(task._id, { content: text });
    }
    setEditing(false);
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
      <input type="checkbox" checked={task.completed} onChange={toggleComplete} />
      {editing ? (
        <>
          <input value={text} onChange={e => setText(e.target.value)} style={{ flex: 1, marginLeft: 8, padding: 6 }} />
          <button onClick={saveEdit} style={{ marginLeft: 8 }}>Save</button>
          <button onClick={() => setEditing(false)} style={{ marginLeft: 6 }}>Cancel</button>
        </>
      ) : (
        <>
          <div style={{ marginLeft: 8, flex: 1, textDecoration: task.completed ? 'line-through' : 'none' }}>{task.content}</div>
          <button onClick={() => setEditing(true)} style={{ marginLeft: 8 }}>Edit</button>
          <button onClick={() => onDelete(task._id)} style={{ marginLeft: 6 }}>Delete</button>
        </>
      )}
    </div>
  );
}
