import { useState } from 'react';
import './App.css';
import Input from './component/Input';


const App = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="App">
      <header className="App-header">
        <h1>Learn React Js</h1>

        <Input
          name="username" 
          placeholder='Enter username' 
          value={username}
          onChange={(txt) => {
            setUsername(txt.target.value);
          }}
        />

        <Input
          name="password"
          placeholder='Enter password' 
          type="password"
          value={password}
          onChange={(txt) => {
            setPassword(txt.target.value);
          }}
        />

      </header>
    </div>
  );
}

export default App;
