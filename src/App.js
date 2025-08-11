import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css';
import Cricket from './Components/Cricket';
import LeetCode from './Components/Leetcode';

function App() {
  return (
   <>
    <Router>
      <Routes>
        <Route path="/" element={<Cricket />} />
        <Route path="/leetcode" element={<LeetCode />} />
      </Routes>
    </Router>
   </>
  );
}
export default App;
