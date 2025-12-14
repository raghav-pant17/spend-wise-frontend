import { Link } from 'react-router-dom';
import '../assets/styles/welcome.css';
import Logo from '../components/utils/Logo';
import { motion } from 'framer-motion';

function Welcome() {
    return (
        <section className="hero-section">
            <motion.div 
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="hero-logo"
            >
                <Logo />
            </motion.div>

            <motion.h2 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.7 }}
            >
                Welcome to <span className="highlight">SpendWise</span> 💸
            </motion.h2>

            <motion.h3 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="subtext"
            >
                Your all-in-one expense tracker and planner —  
designed to help you spend with purpose and plan with confidence.
            </motion.h3>

            <motion.div 
                className="button-container"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.0, duration: 0.8 }}
            >
                <Link to='/auth/login'>
                    <button className="primary-btn">🚀 Log In</button>
                </Link>
                <Link to='/auth/register'>
                    <button className="secondary-btn">📝 Create Account</button>
                </Link>
            </motion.div>

            <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="footer-text"
            >
                💡 Tip: Start by adding your first transaction after signing up!
            </motion.p>
        </section>
    );
}

export default Welcome;
