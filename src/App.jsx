import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'
import Dashboard from './Pages/Dashboard'
import Login from './Pages/Login'
import SSOLogin from './Pages/SSOLogin';

function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Dashboard />} />
          <Route path="/ssologin/:token" element={<SSOLogin />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
