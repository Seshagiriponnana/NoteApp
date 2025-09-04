import React from 'react';
import store from './Redux-store/Store';
import './App.css';
import {useSelector} from 'react-redux'
import {createBrowserRouter, Route} from 'react-router-dom'
import { Home } from './components/Home';
import { Viewnote } from './components/Viewnote';
import { Navbar } from './components/Navbar';
import { Notfound } from './components/Notfound';
import { AllNotes } from './components/Allnotes';
const route=createBrowserRouter(
    [
      {
        path:'/',
        element:
        <div>
          
          <Home/>
        </div>
      },
      
     {
      path:'/singlenotes/:id',
      element:
      <div>
        <Navbar/>
        <Viewnote/>  
      </div>
     },
     {
      path:'/allnotes',
      element:
      <div>
        <Navbar/>
        <AllNotes/>
      </div>
     },
     {
      path:'*',
      element:
      <div>
        <Notfound/>
      </div>
     }
    ]
  )
function App() {
 
  return (
    <>
    <Home/>
    
    </>
  );
}
export {route};
export default App;
