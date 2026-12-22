import Gallery from './Gallery.js'
import Homepage from './Homepage.js'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/gallery" element={<Gallery />}/>
        <Route path="/" element={<Homepage />}/>
      </Routes>
    </Router>
  );
}

export default App;
