import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import CountryList from './pages/CountryList';
import VisaForm from './pages/VisaForm';
import Dashboard from './pages/Dashboard';
import PaymentPage from './pages/PaymentPage';

function App() {
  return (
    <Router>

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/countries" element={<CountryList />} />
        <Route path="/apply/:visaId" element={<VisaForm />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/payment/:applicationId" element={<PaymentPage />} />
      </Routes>
      
    </Router>
  );
}

export default App;
