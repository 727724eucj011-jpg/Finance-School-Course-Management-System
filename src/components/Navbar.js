import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav>
      <Link to="/">Home</Link> |{" "}
      <Link to="/add">Add Course</Link> |{" "}
      <Link to="/list">Course List</Link>
    </nav>
  );
};

export default Navbar;
