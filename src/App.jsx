// src/App.jsx
import { BrowserRouter as Router } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import UserTable from './components/UserTable';
import './index.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Toaster position="top-center" />
        <UserTable />
      </div>
    </Router>
  );
}

export default App;