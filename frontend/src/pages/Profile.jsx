import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText, CheckCircle, Clock } from 'lucide-react';
import './Profile.css';

const Profile = () => {
  const navigate = useNavigate();

  // Dummy data for user's documents
  const documents = [
    { id: 1, name: 'Contract_Agreement.pdf', status: 'verified', date: '2023-10-15' },
    { id: 2, name: 'NDA_Signature.png', status: 'verified', date: '2023-10-12' },
    { id: 3, name: 'Vendor_Form_Fake.jpg', status: 'rejected', date: '2023-10-10' },
    { id: 4, name: 'Employee_Onboarding.pdf', status: 'pending', date: '2023-10-18' },
  ];

  const stats = {
    total: documents.length,
    verified: documents.filter(d => d.status === 'verified').length
  };

  return (
    <div className="profile-container min-h-screen">
      <nav className="profile-nav glass-panel">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/dashboard')} className="btn-icon">
            <ArrowLeft size={20} />
          </button>
          <h1 className="title text-gradient" style={{ marginBottom: 0, fontSize: '1.5rem' }}>User Profile</h1>
        </div>
        <div className="user-avatar">
          <span>JD</span>
        </div>
      </nav>

      <div className="profile-content">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="stats-panel glass-panel"
        >
          <div className="stat-card">
            <div className="stat-icon-wrapper bg-blue-500/20">
              <FileText className="text-blue-400" size={32} />
            </div>
            <div>
              <p className="stat-label">Total Submitted</p>
              <h2 className="stat-value">{stats.total}</h2>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-wrapper bg-green-500/20">
              <CheckCircle className="text-green-400" size={32} />
            </div>
            <div>
              <p className="stat-label">Successfully Verified</p>
              <h2 className="stat-value">{stats.verified}</h2>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="documents-panel glass-panel"
        >
          <h2 className="section-title">Document History</h2>
          
          <div className="documents-list">
            {documents.map((doc, index) => (
              <motion.div 
                key={doc.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + (index * 0.1) }}
                className="document-item"
              >
                <div className="doc-info">
                  <FileText className="text-gray-400" size={24} />
                  <div>
                    <h4 className="doc-name">{doc.name}</h4>
                    <p className="doc-date">{doc.date}</p>
                  </div>
                </div>
                
                <div className={`status-badge ${doc.status}`}>
                  {doc.status === 'verified' && <CheckCircle size={16} />}
                  {doc.status === 'pending' && <Clock size={16} />}
                  <span className="capitalize">{doc.status}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
