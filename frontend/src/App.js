import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import AnalysisPage from './pages/AnalysisPage';
import ComparePage from './pages/ComparePage';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FiSun, FiMoon } from 'react-icons/fi';

function App() {
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);

    return (
        <Router>
            <div className={`min-h-screen transition-all duration-300 ${darkMode ? 'dark' : ''}`}>
                {/* Animated gradient background */}
                <div className="fixed inset-0 bg-gradient-to-br from-purple-600 via-blue-500 to-indigo-700 dark:from-gray-900 dark:to-gray-800 -z-10"></div>
                
                {/* Navbar */}
                <nav className="glass shadow-xl sticky top-0 z-50">
                    <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                        <Link to="/" className="text-2xl font-bold text-white flex items-center gap-2">
                            <span className="text-3xl">⚖️</span>
                            <span className="bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">Legal Analyzer</span>
                        </Link>
                        <div className="flex items-center gap-6">
                            <Link to="/" className="text-white/80 hover:text-white transition font-medium">Dashboard</Link>
                            <Link to="/compare" className="text-white/80 hover:text-white transition font-medium">Compare</Link>
                            <button
                                onClick={() => setDarkMode(!darkMode)}
                                className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition text-white"
                            >
                                {darkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
                            </button>
                        </div>
                    </div>
                </nav>

                <main className="max-w-7xl mx-auto px-4 py-10 relative z-10">
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/analysis/:fileId" element={<AnalysisPage />} />
                        <Route path="/compare" element={<ComparePage />} />
                    </Routes>
                </main>
                <ToastContainer position="top-right" autoClose={3000} theme={darkMode ? "dark" : "light"} />
            </div>
        </Router>
    );
}

export default App;