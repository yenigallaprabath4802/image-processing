import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { LogOut, UploadCloud, CheckCircle } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container min-h-screen">
      <nav className="dashboard-nav glass-panel">
        <h1 className="title text-gradient">DigiVerify</h1>
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/profile')} className="btn-outline flex-center gap-2" style={{ padding: '0.5rem 1rem' }}>
            User Profile
          </button>
          <button onClick={() => navigate('/')} className="btn-outline flex-center gap-2" style={{ padding: '0.5rem 1rem' }}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </nav>

      <div className="dashboard-content">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel dashboard-card"
        >
          <h2 className="card-title">Upload Document</h2>
          <div className="upload-area flex-center">
            <UploadCloud size={48} className="upload-icon" />
            <p>Drag & drop your file here</p>
            <p className="upload-subtitle">or click to browse</p>
          </div>
          <button className="btn-primary w-full mt-6">Process Document</button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-panel dashboard-card results-card"
        >
          <h2 className="card-title">Verification Results</h2>
          <div className="results-area flex-center">
            <div className="results-content">
              <CheckCircle size={64} className="result-icon success" />
              <h3 className="result-title success-text">Authentic</h3>
              <p className="result-desc">The signature matches our database records with 99.8% confidence.</p>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Dashboard;
