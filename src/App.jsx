import './App.css'
import Batsman from './Batsman'
import Counter from './Counter'


function App() {
 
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
