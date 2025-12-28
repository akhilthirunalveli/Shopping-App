import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';

const SettingsContext = createContext();

export const useSettings = () => {
    return useContext(SettingsContext);
};

export const SettingsProvider = ({ children }) => {
    const [settings, setSettings] = useState({
        storeName: 'My Shop',
        welcomeText: 'Welcome to our shop!',
        bannerUrl: '',
        logoUrl: '',
        logoUrl: '',
        primaryColor: '#FF9324',
        bannerColor: '#0f172a',
    });
    const [loading, setLoading] = useState(true);

    const getContrastYIQ = (hexcolor) => {
        if (!hexcolor) return '#ffffff';
        hexcolor = hexcolor.replace('#', '');
        var r = parseInt(hexcolor.substr(0, 2), 16);
        var g = parseInt(hexcolor.substr(2, 2), 16);
        var b = parseInt(hexcolor.substr(4, 2), 16);
        var yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
        return (yiq >= 128) ? '#000000' : '#ffffff';
    }

    const applyTheme = (color) => {
        if (color) {
            const contrast = getContrastYIQ(color);
            document.documentElement.style.setProperty('--color-primary', color);
            document.documentElement.style.setProperty('--color-primary-foreground', contrast);
        }
    };

    const fetchSettings = async () => {
        try {
            const res = await api.get('/settings');
            if (res.data) {
                setSettings(res.data);
                applyTheme(res.data.primaryColor);
            }
        } catch (err) {
            console.error('Failed to fetch settings');
        } finally {
            setLoading(false);
        }
    };

    const updateSettings = async (newSettings) => {
        // Optimistic update
        setSettings(newSettings);
        applyTheme(newSettings.primaryColor);

        try {
            const res = await api.put('/settings', newSettings);
            setSettings(res.data); // Confirm with server data
            applyTheme(res.data.primaryColor);
            return res.data;
        } catch (err) {
            // Revert on failure (optional, but good practice)
            console.error("Update failed", err);
            fetchSettings(); // Re-fetch to sync
            throw err;
        }
    };

    useEffect(() => {
        fetchSettings();
    }, []);

    return (
        <SettingsContext.Provider value={{ settings, updateSettings, loading }}>
            {children}
        </SettingsContext.Provider>
    );
};
