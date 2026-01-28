import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Pages (will create these next)
import LandingPage from './pages/LandingPage';
import SymptomCheckerPage from './pages/SymptomCheckerPage';
import HowItWorksPage from './pages/HowItWorksPage';
import SymptomsPage from './pages/SymptomsPage';
import HistoryPage from './pages/HistoryPage';
import AboutPage from './pages/AboutPage';

function App() {
    return (
        <Router>
            <div className="flex flex-col min-h-screen">
                <Navbar />
                <main className="flex-grow">
                    <Routes>
                        <Route path="/" element={<LandingPage />} />
                        <Route path="/checker" element={<SymptomCheckerPage />} />
                        <Route path="/how-it-works" element={<HowItWorksPage />} />
                        <Route path="/symptoms" element={<SymptomsPage />} />
                        <Route path="/history" element={<HistoryPage />} />
                        <Route path="/about" element={<AboutPage />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </Router>
    );
}

export default App;
