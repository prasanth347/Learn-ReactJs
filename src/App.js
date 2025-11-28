import { useCallback, useState } from 'react';
import './App.css';
import Input from './component/Input';

const App = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const onHandleUsername = useCallback((txt) => {
    setUsername(txt.target.value);
  }, []);

  const onHandlePassword = useCallback((txt) => {
    setPassword(txt.target.value);
  }, []);

  return (
    <div className="App">
      
        <h1>Learn React Js</h1>

        <Input
          name="username" 
          placeholder='Enter username'
          value={username}
          onChange={onHandleUsername}
        />

        <Input
          name="password"
          placeholder='Enter password' 
          type="password"
          value={password}
          onChange={onHandlePassword}
        />
    </div>
  );
}

export default App;
