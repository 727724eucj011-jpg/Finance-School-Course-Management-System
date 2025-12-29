import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import AddCourse from './components/AddCourse';
import CourseList from './components/CourseList';

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddCourse />} />
        <Route path="/list" element={<CourseList />} />
      </Routes>
    </div>
  );
}

export default App;
