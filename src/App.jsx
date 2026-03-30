import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Signup from './components/Signup';
import Dashboard from './components/Dashboard';
import { authService } from './services/authApi';
import './App.css';

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [currentUser, setCurrentUser] = useState(null);
    const [showLogin, setShowLogin] = useState(true);

    useEffect(() => {
        // Check if user is already logged in
        const user = localStorage.getItem('currentUser');
        if (user) {
            setCurrentUser(JSON.parse(user));
            setIsLoggedIn(true);
        }
    }, []);

    const handleLogin = (status) => {
        setIsLoggedIn(status);
        const user = localStorage.getItem('currentUser');
        if (user) {
            setCurrentUser(JSON.parse(user));
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('currentUser');
        setIsLoggedIn(false);
        setCurrentUser(null);
    };

    const handleTestConnection = async () => {
        try {
            const result = await authService.test();
            console.log('Backend connection test:', result);
        } catch (error) {
            console.error('Backend not reachable:', error);
        }
    };

    // Test connection on app start
    useEffect(() => {
        handleTestConnection();
    }, []);

    if (!isLoggedIn) {
        return showLogin ? (
            <Login 
                onLogin={handleLogin}
                onSwitchToSignup={() => setShowLogin(false)}
            />
        ) : (
            <Signup 
                onSwitchToLogin={() => setShowLogin(true)}
            />
        );
    }

    return (
        <Dashboard 
            user={currentUser} 
            onLogout={handleLogout}
        />
    );
}

export default App;