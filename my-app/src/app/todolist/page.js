'use client'

import React, { useEffect, useState } from 'react'

const Todolist = () => {

  const [todos, usetodos] = useState([]);

  useEffect(() => {
    const list =  async ()=>{
      const res = await fetch('http://localhost:4000/todos');
      const data = res.json();
      return data;
    };
    usetodos(list);
  }, []);

  return (
    <>
      <div onClick={()=>console.log(todos)}>todolist</div>
      
      <ul>
      {/* {todos.map(data => {
        <li key={data.id}>
          <h1>{data.title}</h1>
        </li>
      })} */}
      </ul>
    </>
  )
}

export default Todolist