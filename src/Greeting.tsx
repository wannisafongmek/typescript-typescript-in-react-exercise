import { useState } from 'react'

// TODO 1: ประกาศ Type สำหรับ Prop
type GreetingProps = {
  name: string
}

// TODO 2: กำหนด Type ให้ props ของ Component Greeting
function Greeting({ name }: GreetingProps) {
  // TODO 3: กำหนด Type ให้ useState ให้สมบูรณ์
  const [count, setCount] = useState<number>(0)

  return (
    <div>
      <h1>Hello, {name}</h1>
      <button onClick={() => setCount((prev) => prev + 1)}>
        Clicked {count} times
      </button>
    </div>
  )
}

export default Greeting
