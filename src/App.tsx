import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LoanProvider } from './context/LoanContext';
import Dashboard from './pages/Dashboard';
import AddLoan from './pages/AddLoan';
import MyLoans from './pages/MyLoans';
import LoanDetails from './pages/LoanDetails';
import Simulator from './pages/Simulator';
import Layout from './components/layout/Layout';
import './styles/global.css';

const App: React.FC = () => {
  return (
    <LoanProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add-loan" element={<AddLoan />} />
            <Route path="/loans" element={<MyLoans />} />
            <Route path="/loan/:id" element={<LoanDetails />} />
            <Route path="/simulator" element={<Simulator />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </LoanProvider>
  );
};

export default App;
