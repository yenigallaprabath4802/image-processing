import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Mail, Lock, User, CheckCircle } from 'lucide-react';
import './Auth.css';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ fullName: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('verified') === 'true') {
      setMessage('Email successfully verified! You can now log in.');
      setIsLogin(true);
    } else if (params.get('verified') === 'already') {
      setMessage('Email is already verified. Please log in.');
      setIsLogin(true);
    }
  }, [location]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.5 } }
  };

  const formVariants = {
    initial: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      rotate: direction > 0 ? 10 : -10
    }),
    animate: {
      x: 0,
      opacity: 1,
      rotate: 0,
      transition: { type: 'spring', stiffness: 70, damping: 15 }
    },
    exit: (direction) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      rotate: direction < 0 ? 10 : -10,
      transition: { ease: 'easeInOut', duration: 0.5 }
    })
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setMessage('');
    setError('');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

    const endpoint = isLogin ? 'http://localhost:8000/login' : 'http://localhost:8000/register';
    const payload = isLogin 
      ? { email: formData.email, password: formData.password }
      : { fullName: formData.fullName, email: formData.email, password: formData.password };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      const data = await response.json();

      if (response.ok) {
        if (isLogin) {
          navigate('/dashboard'); // Successful login
        } else {
          setMessage(data.message); // Registration success message
          setFormData({ fullName: '', email: '', password: '' });
        }
      } else {
        setError(data.detail || 'An error occurred');
      }
    } catch (err) {
      setError('Could not connect to the server. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      className="auth-container min-h-screen flex-center"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div 
        animate={{ 
          rotate: 360,
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="auth-bg-circle"
      />
      
      <button 
        onClick={() => navigate('/')} 
        className="btn-back flex-center gap-2"
      >
        <ArrowLeft size={20} /> Back to Home
      </button>

      <div className="auth-wrapper flex-center">
        
        <AnimatePresence custom={isLogin ? 1 : -1} mode="wait">
          {isLogin ? (
            <motion.div 
              key="login"
              custom={1}
              variants={formVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="form-wrapper"
            >
              <div className="parallelogram-container glass-panel auth-panel login-panel">
                <div className="unslant-content"> 
                  <h2 className="title text-gradient">Welcome Back</h2>
                  
                  {message && <p className="text-green-400 mb-4 text-center">{message}</p>}
                  {error && <p className="text-red-400 mb-4 text-center">{error}</p>}

                  <form onSubmit={handleSubmit} className="input-group">
                    <div className="input-wrapper">
                      <Mail className="input-icon" />
                      <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="Email Address" className="input-field with-icon" />
                    </div>
                    <div className="input-wrapper">
                      <Lock className="input-icon" />
                      <input type="password" name="password" value={formData.password} onChange={handleChange} required placeholder="Password" className="input-field with-icon" />
                    </div>
                    <button type="submit" disabled={loading} className="btn-primary auth-submit">
                      {loading ? 'Processing...' : 'Sign In'}
                    </button>
                  </form>

                  <p className="auth-switch-text">
                    Don't have an account?{' '}
                    <button type="button" onClick={toggleMode} className="btn-switch">
                      Create one
                    </button>
                  </p>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="register"
              custom={-1}
              variants={formVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="form-wrapper"
            >
              <div className="rhombus-container glass-panel auth-panel register-panel">
                <div className="unslant-content">
                  <h2 className="title text-gradient">Join Us</h2>
                  
                  {message && <p className="text-green-400 mb-4 text-center">{message}</p>}
                  {error && <p className="text-red-400 mb-4 text-center">{error}</p>}

                  <form onSubmit={handleSubmit} className="input-group">
                    <div className="input-wrapper">
                      <User className="input-icon" />
                      <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required placeholder="Full Name" className="input-field with-icon" />
                    </div>
                    <div className="input-wrapper">
                      <Mail className="input-icon" />
                      <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="Email Address" className="input-field with-icon" />
                    </div>
                    <div className="input-wrapper">
                      <Lock className="input-icon" />
                      <input type="password" name="password" value={formData.password} onChange={handleChange} required placeholder="Password" className="input-field with-icon" />
                    </div>
                    <button type="submit" disabled={loading} className="btn-primary auth-submit register-submit">
                      {loading ? 'Processing...' : 'Register'}
                    </button>
                  </form>

                  <p className="auth-switch-text">
                    Already have an account?{' '}
                    <button type="button" onClick={toggleMode} className="btn-switch register-switch">
                      Sign In
                    </button>
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.div>
  );
};

export default Auth;
