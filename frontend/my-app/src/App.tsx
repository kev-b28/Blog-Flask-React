import React, { ReactEventHandler } from 'react';
import { useState } from 'react';
import axios from "axios";
import logo from './logo.svg';
import { Button, TextInput } from '@mantine/core';
import './App.css';

const baseUrl : string = "http://localhost:5000"

function App() {

  let [text, setText] = useState("")

  function onSendClicked() {
    axios.post(`${baseUrl}/create_post`, {data : text}).then((response) => {
      console.log(response.data)
    })
  }

  function onTextChanged(event : React.ChangeEvent<HTMLInputElement>) {
    setText(event.target.value)
  }

  return (
    <div className="App">
        <Button variant="filled" onClick={onSendClicked}>Send</Button>
        <TextInput onBlur={onTextChanged} />
    </div>
  );
}

export default App;
