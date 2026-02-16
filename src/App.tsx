import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { NavBar } from './components/NavBar';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { SettingsPage } from './pages/SettingsPage';
import { SavedPage } from './pages/SavedPage';
import { DigestPage } from './pages/DigestPage';
import { ProofPage } from './pages/ProofPage';

import { TestChecklistPage } from './pages/TestChecklistPage';
import { ShipPage } from './pages/ShipPage';

function App() {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/saved" element={<SavedPage />} />
        <Route path="/digest" element={<DigestPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/proof" element={<ProofPage />} />
        <Route path="/jt/07-test" element={<TestChecklistPage />} />
        <Route path="/jt/08-ship" element={<ShipPage />} />
        <Route path="/jt/proof" element={<ProofPage />} />
      </Routes>
    </Router>
  );
}

export default App;

