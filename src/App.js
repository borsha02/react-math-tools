import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Calculator from './pages/Calculator';
import Scientific from './pages/Scientific';
import Home from './pages/Home';
import Converter from './pages/Converter';
import BMICalculator from './pages/BMICalculator';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/calculator" element={<Calculator />} />
         <Route path="/Scientific" element={<Scientific />} />
         <Route path="/Converter" element={<Converter/>}/>
         <Route path="/bmi" element={<BMICalculator/>}/>
      </Routes>
    </BrowserRouter>
  );
}
export default App;
