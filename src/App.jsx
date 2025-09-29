import './App.css'
import Login from './components/Login'
import Register from './components/Register'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
     // Router 是一个路由容器，包裹整个应用
    <Router> 
      <div className="App">
        <Routes>
          // Route 定义路由规则
          <Route path="/login" element={<Login />} />  
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Login />} /> {/* 默认路由 */}
        </Routes>
      </div>
    </Router>
  )
}

export default App
