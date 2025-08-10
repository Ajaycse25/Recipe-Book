import { Link } from 'react-router-dom';

const Navbar = () => (
  <nav className="ml-12 mr-12 mt-7 bg-gray-900 p-4 text-white shadow m-5 rounded">
    <div className="container mx-auto">
      <Link to="/" className="text-xl font-bold tracking-wide">🍽 Recipe Book</Link>
    </div>
  </nav>
);

export default Navbar;