
import './App.css';
import { useState } from 'react';
import {Button, Card, Mina, UserInfo} from './m';
function App() {
  function Salom(props) {
    return<h1>Salom, {props.name}</h1>
  }
  function Counter() {
    const [son, setson] = useState(0);
    return (
      <div>
        <h1>
          {son}
        </h1>
        <button onClick={() => setson(son + 1)}>+</button>
      </div>
    )
  }
  return (
     
    <div className="App">
    <Mina />
    <Card />
    <Button />
    <UserInfo />

    <Salom name="Ali" />
    <Salom name="Vali" />
    <Counter />
      </div>
  );
}
export default App;

