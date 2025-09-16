import React, { useState, useEffect } from 'react';
import API from '../api/axios';
import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';

export default function Todos() {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState('');

  const fetchTasks = async () => {
    try {
      const res = await API.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      setError('Could not fetch tasks');
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const createTask = async (content) => {
    try {
      const res = await API.post('/tasks', { content });
      setTasks(prev => [res.data, ...prev]);
    } catch (err) {
      setError('Could not create task');
    }
  };

  const updateTask = async (id, updates) => {
    try {
      const res = await API.put(`/tasks/${id}`, updates);
      setTasks(prev => prev.map(t => (t._id === id ? res.data : t)));
    } catch (err) {
      setError('Could not update task');
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      setTasks(prev => prev.filter(t => t._id !== id));
    } catch (err) {
      setError('Could not delete task');
    }
  };

  return (
    <div style={{ padding: 20 }} className='container card'>
      <h2>Your Tasks</h2>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <TaskForm onCreate={createTask} />
      <div>
        {tasks.length === 0 ? <div>No tasks yet</div> : tasks.map(t => (
          <TaskItem key={t._id} task={t} onUpdate={updateTask} onDelete={deleteTask} />
        ))}
      </div>
    </div>
  );
}
