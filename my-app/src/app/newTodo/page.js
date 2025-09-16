'use client'

import { Router } from 'next/navigation';
import React, { useEffect, useState } from 'react'

const NewTodo = () => {

  const [todos, usetodos] = useState([]);
  const [title, usetitle] = useState('');

  const handleSubmit = (t)=>{
    e.preventDefault();

    try{
      usetitle(t.target.value);
      fetch('http://localhost:4000/todos',{
        method : POST,
        body : [
          {title} = title
        ],
      });
    } catch (error) {
      console.log('오류', error);
    }

    Router.push('/todolist');
  };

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
      <div onClick={()=>console.log(todos)}>newTodo</div>
      
      <form onSubmit={()=>{handleSubmit}}>
        <input className='border-1'/>
        <button>추가</button>
      </form>
    </>
  )
}

export default NewTodo