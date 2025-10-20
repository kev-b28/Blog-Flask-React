import React from 'react';
import { useState } from 'react';
import axios from "axios";
import { Button, TextInput } from '@mantine/core';
import HomePage from './Components/Pages/Home/HomePage';
import ProfilePage from './Components/Pages/Profile/ProfilePage';
import Navbar from './Components/Navbar/Navbar';
import { BrowserRouter, Routes, Route} from 'react-router-dom';
import './App.css'
import PostPage from './Components/Pages/Post/PostPage';
import LoginPage from './Components/Pages/Login/LoginPage';


const baseUrl : string = "http://localhost:5000"

function App() {
  return (
    <div className='App'>
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path='/' element={<HomePage/>}/>
          <Route path='/profile/:username' element={<ProfilePage/>}/>
          <Route path='/post/:id' element={<PostPage/>}/>
          <Route path='/login' element={<LoginPage/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
