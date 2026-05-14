import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        if (userInfo) {
            setUser(userInfo);
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        const normalizedEmail = email.toLowerCase().trim();
        console.log('Frontend: Login request payload:', { email: normalizedEmail, password: '********' });
        try {
            const { data } = await api.post('/auth/login', { email: normalizedEmail, password });
            console.log('Frontend: Login response data:', data);
            localStorage.setItem('userInfo', JSON.stringify(data));
            setUser(data);
            return data;
        } catch (error) {
            console.error('Frontend: Login error details:', error.response?.data || error.message);
            throw error;
        }
    };

    const register = async (name, email, password, role) => {
        const normalizedEmail = email.toLowerCase().trim();
        const { data } = await api.post('/auth/register', { name, email: normalizedEmail, password, role });
        localStorage.setItem('userInfo', JSON.stringify(data));
        setUser(data);
        return data;
    };

    const logout = () => {
        localStorage.removeItem('userInfo');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
