import Link from 'next/link'
import React from 'react'

const Header = () => {
  return (
    <div className='flex justify-between'>
      <div>Header</div>
      <nav className='flex gap-5'>
        <Link href='/todolist'>todolist</Link>
        <Link href='/newTodo'>newtodo</Link>
      </nav>
    </div>
  )
}

export default Header