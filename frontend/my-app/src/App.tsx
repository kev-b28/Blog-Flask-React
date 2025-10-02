import React from 'react';
import { useState } from 'react';
import axios from "axios";
import { Button, TextInput } from '@mantine/core';
import HomePage from './Components/Pages/Home/HomePage';
import ProfilePage from './Components/Pages/Profile/ProfilePage';
import Navbar from './Components/Navbar/Navbar';
import { BrowserRouter, Routes, Route} from 'react-router-dom';
import './App.css'


const baseUrl : string = "http://localhost:5000"

function App() {
  return (
    <div className='App'>
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path='/' element={<HomePage/>}/>
          <Route path='/profile/:username' element={<ProfilePage/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
