import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Placeholder components - will be built later
const Login = () => <div className="p-8 text-xl">Login Page</div>;
const Dashboard = () => <div className="p-8 text-xl">Dashboard Page</div>;
const Products = () => <div className="p-8 text-xl">Products Page</div>;
const Receipts = () => <div className="p-8 text-xl">Receipts Page</div>;
const Deliveries = () => <div className="p-8 text-xl">Deliveries Page</div>;
const Adjustments = () => <div className="p-8 text-xl">Adjustments Page</div>;
const History = () => <div className="p-8 text-xl">History Page</div>;

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#0A0F1E] text-slate-100 font-sans antialiased">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/receipts" element={<Receipts />} />
          <Route path="/deliveries" element={<Deliveries />} />
          <Route path="/adjustments" element={<Adjustments />} />
          <Route path="/history" element={<History />} />
          
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
