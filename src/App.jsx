import React from 'react';
import './App.css'
import { useState } from 'react';
import { useEffect } from 'react';
import useLocalStorage from './localStorage';
import Clock from './Clock';
// const App = () => {
//   return (
//     <div>
//       <h1>My App</h1>
//       <Clock />
//     </div>
//   );
// };
// function App() {
//   return React.createElement("div" ,{id:"parent"},React.createElement("div",{id:"child"},"Hello World"));
// }

const App = () => {
const [name, setName] =useLocalStorage("username", "");
  return (
     <>
    <input value={name} onChange={e =>setName(e.target.value)} />
    <p>{name}</p>
   </>
  );
};

export default App;