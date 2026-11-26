import React from 'react';
import {Routes,Route  } from "react-router-dom";
import Home from './pages/Home';
import Orders from './pages/Orders';
import Collection from './pages/Collection';
import Login from './pages/Login';
import Contact from './pages/Contact';
import Product from './pages/Product';
import Verify from './pages/Verify';
import PlaceOrder from './pages/PlaceOrder';
import Cart from './pages/Cart';
import About from './pages/About';
import Navbar from './Components/Navbar';

import Footer from './Components/Footer';
import SearchBar from './Components/SearchBar';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
const App = () => {
  return (
    <div className='px-4 sm:px-[5vw] md :px-[7vw] lg:px-[9vw]'>

      <ToastContainer />
     <Navbar />
     <SearchBar />

      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/orders'element={<Orders/>}/>
        <Route path='/cart'element={<Cart />}/>
        <Route path='/collection'element={<Collection/>}/> 
        <Route path='/place-order'element={<PlaceOrder />}/>
        <Route path='/login'element={<Login  />}/>
        <Route path='/contact'element={<Contact />}/>
        <Route path='/product/:productId'element={<Product  />}/>
        <Route path='/about'element={<About  />}/>
        <Route path='/verify'element={<Verify  />}/>

        
        

      </Routes>
      <Footer />
    
    </div>
  )
}

export default App

