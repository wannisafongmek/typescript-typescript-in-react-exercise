import { Link } from 'react-router-dom'

// TODO 1: กำหนด Type สำหรับ Prop name
type HomeProps = {
  name: string
}

function Home({ name }: HomeProps) {
  return (
    <div>
      <h1>Welcome, {name}!</h1>
      <Link to="/users">Go to Users List</Link>
    </div>
  )
}

export default Home

