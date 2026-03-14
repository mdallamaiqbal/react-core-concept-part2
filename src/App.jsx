import { Suspense } from 'react'
import './App.css'
import Batsman from './Batsman'
import Counter from './Counter'
import User from './User'
import Friends from './Friends'
import Todos from './Todos'

const fetchUsers = fetch('https://jsonplaceholder.typicode.com/users')
.then(res => res.json());

const friendFetch= async()=>{
  const res = await fetch('https://jsonplaceholder.typicode.com/users')
  return res.json();
}
const todoFetch = async()=>{
   const res = await fetch('https://jsonplaceholder.typicode.com/todos');
   return res.json()
}

function App() {
 const friendsPromise =friendFetch();
 const todosPromise =todoFetch()
 function handleClick(){
  alert('I am click')
 }
 const handleClick3=()=>{
  alert('click 3')
 }
 const handleAdd =(num)=>{
   const newNum=num+5;
   alert(newNum)
 }
  return (
    <>
     <h3>hello react</h3>
     <Suspense fallback={<h3>Todos Are Loading...</h3>}>
        <Todos todosPromise={todosPromise}></Todos>
     </Suspense>
     <Suspense fallback={<h3>Loading...</h3>}>
      <User fetchUsers={fetchUsers}></User>
     </Suspense>
     <Suspense fallback={<h3>Friends are coming...</h3>}>
       <Friends friendsPromise={friendsPromise}></Friends>
     </Suspense>
     <Batsman></Batsman>
     <Counter></Counter>
     <button className='btn' onClick={handleClick}>Click me</button>  
     <button className='btn' onClick={function handleClick2(){alert('click 2')}}>Click me2</button>  
     <button className='btn' onClick={handleClick3}>Click me3</button>
     <button className='btn' onClick={()=>alert('click 4')}>Click me4</button>
     <button className='btn' onClick={()=> handleAdd(5)}>Click add</button>
    </>
  )
}

export default App
