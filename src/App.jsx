import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from 'react'
import ToDoList from './to-do-list'
import MainFrame from './main_frame'
// import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [lists, setlists] = useState([])
  function handleAddList(newList){
    if(!newList.title.trim() && newList.body.length == 0) return;
    setlists(prev => [...prev, {...newList, id:Date.now()}])
  }
  function handleUpdateList(updatedList){
    setlists(prev => prev.map(list => list.id === updatedList.id? updatedList:list))
  }
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainFrame lists={lists} />} />
        <Route path="/list/:id?" element={<ToDoList lists={lists} onSubmit={handleAddList} onUpdate={handleUpdateList} />}/>
      </Routes>
    </BrowserRouter>
  )
}
export default App