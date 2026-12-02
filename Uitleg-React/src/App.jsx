import { useEffect, useState } from 'react'
import './App.css'
import Movie from './components/Movie'
import Navbar from './components/Navbar'
import ProductList from './components/ProductList'

function App() {

  const[count, setCount] = useState(0)
  

useEffect(()=> {
  setCount(count + 1);
}, []);


  return (
    <>
   <Navbar/> 
 <h1>Hello world</h1>

 <h2>{count}</h2>
 <Movie/>
 <ProductList/>
    </>
  )
}

export default App
