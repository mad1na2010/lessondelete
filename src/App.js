
import './App.css';
import { useState } from 'react';

function App() {

  const [salom, alik] = useState([
    {title:"name:Farangiz, surname:Baxodirova, yosh:14 ", id:1},
    {title:"name:Komila, surname:Komilova, yosh:13 ", id:2},
    {title:"name:Shahnoza, surname:Qadamboyeva, yosh:13 ", id:3}
  ]);
  const deletee = (id) => {
    alik((pre) => {
      return pre.filter((event) => {
        return event.id !== id;
      })
    })
  }
  return (
    <div className="App">
      <div>
        {salom.map((sat) => {
          return(
            <div key={sat.id}>
              <h1>{sat.title}</h1>
              <button onClick={() => deletee(sat.id)}>ochir</button>
            </div>
          )
        })}
      </div>
    </div>
  );
}

export default App;
