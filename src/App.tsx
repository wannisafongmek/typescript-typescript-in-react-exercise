import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './Home'
import UsersList from './UsersList'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* TODO 3: เพิ่ม Route ไป <Home> ให้สมบูรณ์ */}
        <Route path="/" element={<Home name="Aim" />} />

        {/* TODO 3: เพิ่ม Route ไป <UsersList> ให้สมบูรณ์ */}
        <Route path="/users" element={<UsersList />} />
      </Routes>
    </BrowserRouter>
import './App.css'
import TodoApp from './TodoApp'
import Greeting from './Greeting'

function App() {
  return (
    <>
      <TodoApp />
      <Greeting name="Aim" />
    </>
  )
}

export default App
