import { Link } from 'react-router-dom'

// TODO 2: กำหนด Type สำหรับ user ให้มีโครงสร้างเหมือนกับ Array users
type User = {
  id: number
  name: string
  email: string
}

const users: User[] = [
  { id: 1, name: 'Aim', email: 'aim@example.com' },
  { id: 2, name: 'Somchai', email: 'somchai@example.com' },
  { id: 3, name: 'Suda', email: 'suda@example.com' },
]

function UsersList() {
  return (
    <div>
      <h2>Users List</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} ({user.email})
          </li>
        ))}
      </ul>
      <Link to="/">Back to Home</Link>
    </div>
  )
}

export default UsersList
