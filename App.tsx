import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';

// Mock pages for now
import Dashboard from "./pages/Dashboard";
import SipCalculator from "./pages/SipCalculator";
import EmiCalculator from "./pages/EmiCalculator";
import TaxCalculator from "./pages/TaxCalculator";
import NetWorthTracker from "./pages/NetWorthTracker";
import FireCalculator from "./pages/FireCalculator";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/sip" element={<SipCalculator />} />
          <Route path="/emi" element={<EmiCalculator />} />
          <Route path="/tax" element={<TaxCalculator />} />
          <Route path="/net-worth" element={<NetWorthTracker />} />
          <Route path="/fire" element={<FireCalculator />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
};

export default App;
