import { useState, useEffect } from 'react';
import {
  ClipboardList,
  Pin,
  BrainCircuit,
  PlusCircle,
  Trash2,
  Activity,
  AlertTriangle
} from 'lucide-react';
import './App.css';

// --- THE NEW PREMIUM TASK CARD ---
const TaskCard = ({ task, onDelete, onUpdate, index }) => {
  const togglePin = () => onUpdate({ ...task, pinned: !task.pinned });
  const toggleRemember = () => onUpdate({ ...task, remembered: !task.remembered });

  return (
    <div
      className={`premium-task-card ${task.pinned ? 'pinned' : ''} ${task.remembered ? 'remembered' : ''}`}
      style={{ animationDelay: `${0.1 + (index * 0.05)}s` }}
    >
      <div className="task-content-wrapper">
        <div className="task-info">
          <span className="task-id-badge">#{task.id}</span>
          <p className="task-text">{task.content}</p>
        </div>
        <div className="task-badges">
          {task.pinned && <Pin size={16} className="accent-icon" />}
          {task.remembered && <BrainCircuit size={16} className="accent-icon" />}
        </div>
      </div>

      <div className="task-actions-overlay">
        <button className={`icon-btn ${task.remembered ? 'active' : ''}`} onClick={toggleRemember} title="Remember">
          <BrainCircuit size={18} />
        </button>
        <button className={`icon-btn ${task.pinned ? 'active' : ''}`} onClick={togglePin} title="Pin">
          <Pin size={18} />
        </button>
        <button className="icon-btn delete" onClick={() => onDelete(task.id)} title="Delete">
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

// --- MAIN APP COMPONENT ---
function App() {
  const [todos, setTodos] = useState([]);
  const [content, setContent] = useState('');
  const [id, setId] = useState('');
  const [serverError, setServerError] = useState(false);
  const [currentFilter, setCurrentFilter] = useState('all');

  const fetchTodos = async () => {
    try {
      const response = await fetch('http://localhost:8080/todos');
      if (!response.ok) throw new Error("Server error");
      const data = await response.json();
      setTodos(data);
      setServerError(false);
    } catch (error) {
      console.error("Error fetching todos:", error);
      setServerError(true);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content || !id) return;
    const newTodo = { id: parseInt(id), content: content, pinned: false, remembered: false };
    try {
      const response = await fetch('http://localhost:8080/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTodo),
      });
      if (response.ok) {
        setContent('');
        setId('');
        fetchTodos();
      }
    } catch (error) {
      console.error("Error creating todo:", error);
    }
  };

  const handleDelete = async (taskId) => {
    try {
      await fetch(`http://localhost:8080/todos/${taskId}`, { method: 'DELETE' });
      fetchTodos();
    } catch (error) { console.error("Error deleting:", error); }
  };

  const handleUpdate = async (updatedTask) => {
    try {
      await fetch(`http://localhost:8080/todos/${updatedTask.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedTask),
      });
      fetchTodos();
    } catch (error) { console.error("Error updating:", error); }
  };

  const filteredTodos = todos.filter(todo => {
    if (currentFilter === 'pinned') return todo.pinned;
    if (currentFilter === 'remembered') return todo.remembered;
    return true;
  });

  const activeCount = todos.length;
  const pinnedCount = todos.filter(t => t.pinned).length;

  return (
    <div className="app-container">
      <div className="main-layout">

        {/* SIDEBAR - Styled like the pricing columns in reference image */}
        <aside className="premium-sidebar">
          <div className="sidebar-header">
            <div className="logo-icon">
              <Activity size={24} color="white" />
            </div>
            <h2 className="sidebar-title">TaskOS</h2>
          </div>
          <nav className="sidebar-nav">
            <button className={`nav-item ${currentFilter === 'all' ? 'active' : ''}`} onClick={() => setCurrentFilter('all')}>
              <ClipboardList size={20} /> All Tasks
            </button>
            <button className={`nav-item ${currentFilter === 'pinned' ? 'active' : ''}`} onClick={() => setCurrentFilter('pinned')}>
              <Pin size={20} /> Pinned
            </button>
            <button className={`nav-item ${currentFilter === 'remembered' ? 'active' : ''}`} onClick={() => setCurrentFilter('remembered')}>
              <BrainCircuit size={20} /> Remembered
            </button>
          </nav>
          <div className="sidebar-footer">
             <p>Enterprise Edition</p>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <div className="dashboard-wrapper">

          {/* HEADER SECTION - Styled like top feature cards */}
          <div className="header-section">
              <div className="premium-card header-card">
                  <div>
                    <h1 className="greeting">Welcome back, Gautam</h1>
                    <p className="subtitle">Your workspace is ready.</p>
                  </div>
              </div>

              <div className="premium-card stats-card">
                  <div className="stats-icon-container">
                    <Activity size={32} className="accent-icon"/>
                  </div>
                  <div>
                      <span className="stats-number">{activeCount}</span>
                      <span className="stats-label">Total Active</span>
                  </div>
              </div>

               <div className="premium-card stats-card">
                  <div className="stats-icon-container">
                    <Pin size={32} className="accent-icon"/>
                  </div>
                  <div>
                      <span className="stats-number">{pinnedCount}</span>
                      <span className="stats-label">Pinned Focus</span>
                  </div>
              </div>
          </div>

          {/* ADD TASK WIDGET */}
          <div className="premium-card command-widget">
            <div className="widget-header">
                <div className="widget-icon-small"><PlusCircle size={20}/></div>
                <h3 className="widget-title">Quick Task Entry</h3>
            </div>
            <form onSubmit={handleSubmit} className="premium-form">
              <div className="input-group">
                <input
                  type="number" placeholder="ID" value={id} onChange={(e) => setId(e.target.value)}
                  className="premium-input id-input" required
                />
                <input
                  type="text" placeholder="Describe the task..." value={content} onChange={(e) => setContent(e.target.value)}
                  className="premium-input content-input" required
                />
              </div>
              <button type="submit" className="orange-gradient-button">
                Initialize Task
              </button>
            </form>
            {serverError && <div className="error-pulse"><AlertTriangle size={16}/> Backend Disconnected</div>}
          </div>

          {/* TASK FEED */}
          <div className="feed-section">
            <div className="feed-header">
              <h3 className="widget-title">{currentFilter.charAt(0).toUpperCase() + currentFilter.slice(1)} Tasks</h3>
            </div>

            <div className="task-feed">
              {filteredTodos.length === 0 ? (
                 <div className="empty-state">
                   <ClipboardList size={48} opacity={0.2} />
                   <p>No tasks found in this view.</p>
                 </div>
              ) : (
                filteredTodos.map((todo, index) => (
                  <TaskCard key={todo.id} task={todo} onDelete={handleDelete} onUpdate={handleUpdate} index={index} />
                ))
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;