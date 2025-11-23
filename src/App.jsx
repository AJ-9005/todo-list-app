import { useState } from 'react'
import ToDoList from './to-do-list'
// import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <ToDoList />
  )
}
export default App