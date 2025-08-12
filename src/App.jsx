// src/App.jsx
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import MouseFollower from './components/MouseFollower';

function App() {
  return (
    <div style={{fontFamily: 'Arial, sans-serif' }}>
    <MouseFollower />
      
      {/* রাউট কনফিগারেশন */}
      <Routes>
        <Route path="/" element ={<Home></Home>} />
        <Route path="/test" element={<h1>Test Successful! 🎉</h1>} />
      </Routes>
    </div>
  );
}

export default App;