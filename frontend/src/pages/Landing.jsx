import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Fingerprint, ShieldCheck, FileSearch } from 'lucide-react';
import './Landing.css';

const Landing = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { type: 'spring', stiffness: 100 }
    }
  };

  return (
    <div className="landing-container flex-center">
      
      {/* Decorative background blobs */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="bg-blob blob-blue"
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.5, 1],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="bg-blob blob-purple"
      />

      <motion.div 
        className="glass-panel main-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="icon-wrapper">
          <div className="icon-bg">
            <Fingerprint size={48} />
          </div>
        </motion.div>

        <motion.h1 variants={itemVariants} className="title text-gradient">
          Digital Signature Extractor & Verifier
        </motion.h1>
        
        <motion.p variants={itemVariants} className="subtitle">
          Our advanced image processing tool precisely extracts digital signatures from your documents 
          and validates them against a secure database to ensure authenticity and prevent fraud.
        </motion.p>

        <motion.div variants={containerVariants} className="features-grid">
          <motion.div variants={itemVariants} className="feature-card">
            <FileSearch className="feature-icon text-blue" />
            <h3>1. Upload Document</h3>
            <p>Securely upload documents containing the signature you wish to verify.</p>
          </motion.div>
          <motion.div variants={itemVariants} className="feature-card">
            <Fingerprint className="feature-icon text-purple" />
            <h3>2. Extract Signature</h3>
            <p>Our computer vision model isolates and extracts the exact signature block.</p>
          </motion.div>
          <motion.div variants={itemVariants} className="feature-card">
            <ShieldCheck className="feature-icon text-green" />
            <h3>3. Verify Authenticity</h3>
            <p>The signature is cross-referenced with our ML database to detect fakes.</p>
          </motion.div>
        </motion.div>

        <motion.div variants={itemVariants} className="action-buttons">
          <button onClick={() => navigate('/auth')} className="btn-primary flex-center gap-2">
            Get Started
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </button>
          <button onClick={() => navigate('/dashboard')} className="btn-outline">
            View Demo
          </button>
        </motion.div>
      </motion.div>

    </div>
  );
};

export default Landing;
