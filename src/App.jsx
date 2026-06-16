import './App.css'
import Cart from './Cart'
import Navbar from './Navbar'
import Order from './Order'

function App() {
 

  return (
    <>
   <div className='p-16 '>
     <Navbar></Navbar>
     <div className='flex justify-around mr-24'>
      <Cart></Cart>
      <Order></Order>
     </div>
   </div>

    </>
  )
}

export default App
