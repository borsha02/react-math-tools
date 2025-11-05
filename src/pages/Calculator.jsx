import React, {useState} from "react";
import '../App.css';
import Layout1 from "../layouts/Layout2";

function App(){
  const [value, setValue] = useState('');

  const calculate = () => {
  try {
    setValue(new Function('return ' + value)().toString());
  } catch {
    setValue('Error');
  }
};


  return (
    <Layout1>
    <div> <h1 className="welcome-text">
        Welcome to My First-react project! <br></br>
        This is a cute calculator
      </h1>
    <div className = "container">     
      <div className="calculator">
        <form action ="">
          <div className="display1">
            <input type="text" value={value}/>
          </div>  
          <div>
            <input type="button" value="AC" onClick={e=> setValue('')}/>
            <input type="button" value="DE" onClick={e=> setValue(value.slice(0,-1))}/>
            <input type="button" value="." onClick={e=> setValue(value + e.target.value)}/>
            <input type="button" value="/" onClick={e=> setValue(value + e.target.value)}/>
          </div>
          <div>
            <input type="button" value="7" onClick={e=> setValue(value + e.target.value)}/>
            <input type="button" value="8" onClick={e=> setValue(value + e.target.value)}/>
            <input type="button" value="9" onClick={e=> setValue(value + e.target.value)}/>
            <input type="button" value="*" onClick={e=> setValue(value + e.target.value)}/>
          </div>
          <div>
            <input type="button" value="4" onClick={e=> setValue(value + e.target.value)}/>
            <input type="button" value="5" onClick={e=> setValue(value + e.target.value)}/>
            <input type="button" value="6" onClick={e=> setValue(value + e.target.value)}/>
            <input type="button" value="+" onClick={e=> setValue(value + e.target.value)}/>
          </div>
          <div>
            <input type="button" value="1" onClick={e=> setValue(value + e.target.value)}/>
            <input type="button" value="2" onClick={e=> setValue(value + e.target.value)}/>
            <input type="button" value="3" onClick={e=> setValue(value + e.target.value)}/>
            <input type="button" value="-" onClick={e=> setValue(value + e.target.value)}/>
          </div>
          <div>
            <input type="button" value="00" onClick={e=> setValue(value + e.target.value)}/>
            <input type="button" value="0" onClick={e=> setValue(value + e.target.value)}/>
            <input type="button" value="=" className="equal1" onClick={calculate}/>
          </div>
        </form>
      </div>
    </div>
    </div>
    </Layout1>
  )
}

export default App