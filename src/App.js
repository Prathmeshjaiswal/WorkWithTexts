// import logo from './logo.svg';
// import './App.css';
import Navbar from './components/Navbar.js';
import TextForm from './components/TextForm.js';
import react,{useState} from 'react';
import { BrowserRouter,Route,Routes,Link} from 'react-router-dom';
import About from './components/About.js';
import Contact from './components/Contact.js';
// import { BrowserRouter } from 'react-router-dom';

function App(){
    const[mode,setMode] = useState("light");
    const changeTheme=()=>{
      if(mode==="light"){
        setMode("dark");
        document.body.style.backgroundColor="#091f3e";
        // document.mybox.style.backgroundColor="grey";
      }
      else{
        setMode("light");
        document.body.style.backgroundColor="white";
      }
    }

  return(
    <BrowserRouter>
    <Navbar mode = {mode} changeMode={changeTheme}/>
    <Routes>
          <Route path="/" element={<TextForm mode={mode}/>}>
            
          </Route>
          <Route path="/about" element={<About />}>
          </Route>
          <Route path="/contact" element={<Contact />}>
          </Route>
        </Routes>
    </BrowserRouter>
  );
}

export default App;
