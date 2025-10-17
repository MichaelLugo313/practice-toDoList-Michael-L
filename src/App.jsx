//import React from './components/'
import Header from './components/header';
import ToDoList from './components/todolist';
import './App.css'

function App() {

  return (
    <>
      <div className="app-container">
        <div className="header"><Header /></div>
        <div className="todo-list"><ToDoList /></div>
      </div>
    </>
  )
}

export default App