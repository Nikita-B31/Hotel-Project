
import './App.css';
import Navbar from './components/Navbar';
import {BrowserRouter,Routes, Route} from 'react-router-dom';
import Homescreen from './screen/Homescreen';
import Bookingscreen from './screen/Bookingscreen';
import Registerscreen from './screen/Registerscreen';
import Loginscreen from './screen/Loginscreen';
function App() {
  return (
     <BrowserRouter>
      <div className="App">
        <Navbar/>
        <Routes>
          <Route path="/home" element={<Homescreen/>}/>
          <Route path ="/book/:roomid" element={<Bookingscreen/>}/>
          <Route path="/register" element={<Registerscreen/>}/>
          <Route path="/login" element={<Loginscreen/>}/>
        </Routes>  
      </div>
     </BrowserRouter>
  );
}
export default App;
