import React from 'react';
import { Link } from 'react-router-dom';

const Nav: React.FC = () => {
  return (
    <nav style={{ padding: '10px', background: '#eee' }}>
      <Link to="/" style={{ marginRight: '10px' }}>Bài 1: Weather</Link>
      <Link to="/students" style={{ marginRight: '10px' }}>Bài 2: Students</Link>
      <Link to="/news">Bài 3: News</Link>
    </nav>
  );
};

export default Nav;
