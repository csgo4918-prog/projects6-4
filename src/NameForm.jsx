import React, { useState } from 'react'
import useStore from './store'

const NameForm = () => {
  const addName = useStore((state) => state.addName)
  const [inputValue, setInputValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    addName(inputValue)
    setInputValue('')
  }

  return (
    <form onSubmit={handleSubmit} className="name-form">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Введите имя..."
      />
      <button type="submit">Добавить</button>
    </form>
  )
}

export default NameForm