import { useState, type ChangeEvent, type FormEvent } from 'react'

function TodoApp() {
  // TODO 1: กำหนด Type ให้ state
  const [text, setText] = useState<string>('')
  const [todos, setTodos] = useState<string[]>([])

  // TODO 2: ใส่ Type ให้ event ของ handleChange
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value)
  }

  // TODO 3: ใส่ Type ให้ event ของ handleSubmit
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return

    setTodos((prev) => [...prev, trimmed])
    setText('')
  }

  return (
    <div>
      <h2>Todo App</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={text}
          onChange={handleChange}
          placeholder="Add a todo..."
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {todos.map((item, index) => (
          <li key={`${item}-${index}`}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export default TodoApp
