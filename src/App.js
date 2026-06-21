import React from 'react'
import useStore from './store'
import NameForm from './NameForm'
import './App.css'

function App() {
  const names = useStore((state) => state.names)

  return (
    <div className="app-container">
      <h1>Список имён</h1>
      
      <NameForm />

      <ul className="names-list">
        {names.map((name, index) => (
          <li key={index}>{name}</li>
        ))}
      </ul>
    </div>
  )
}

export default App