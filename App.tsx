import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import VenueDetails from './pages/VenueDetails';
import Feedback from './pages/Feedback';
import Alerts from './pages/Alerts';
import About from './pages/About';
import Contact from './pages/Contact';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/venues" element={<VenueDetails />} />
          <Route path="/venues/:id" element={<VenueDetails />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </Router>
  );
}
