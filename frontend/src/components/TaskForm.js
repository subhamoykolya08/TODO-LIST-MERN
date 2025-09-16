import React, { useState } from 'react';

export default function TaskForm({ onCreate }) {
  const [content, setContent] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    await onCreate(content);
    setContent('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ margin: '10px 0' }}>
      <input
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Add new task"
        style={{ padding: 8, width: '70%' }}
      />
      <button type="submit" style={{ padding: 8, marginLeft: 8 }}>Add</button>
    </form>
  );
}
