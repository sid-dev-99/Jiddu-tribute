import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Teachings from './pages/Teachings';
import Quotes from './pages/Quotes';
import Books from './pages/Books';
import Videos from './pages/Videos';
import Gallery from './pages/Gallery';
import Visit from './pages/Visit';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/teachings" element={<Teachings />} />
          <Route path="/quotes" element={<Quotes />} />
          <Route path="/books" element={<Books />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/visit" element={<Visit />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
