import { useState, useEffect } from 'react';
import { useSettings } from '../context/SettingsContext';
import Input from '../components/Input';
import { Wand2 } from 'lucide-react';

const COLOR_PALETTES = [
    { name: 'Midnight Blue', primary: '#3b82f6', banner: '#0f172a' },
    { name: 'Forest Green', primary: '#22c55e', banner: '#052e16' },
    { name: 'Sunset Orange', primary: '#f97316', banner: '#431407' },
    { name: 'Berry Pink', primary: '#ec4899', banner: '#500724' },
    { name: 'Royal Purple', primary: '#a855f7', banner: '#3b0764' },
    { name: 'Ocean Cyan', primary: '#06b6d4', banner: '#083344' },
    { name: 'Charcoal Gold', primary: '#facc15', banner: '#18181b' },
    { name: 'Crimson Red', primary: '#ef4444', banner: '#450a0a' },
];

function AdminSettings() {
    const { settings: globalSettings, updateSettings } = useSettings();
    const [settings, setSettings] = useState({
        storeName: '',
        bannerUrl: '',
        logoUrl: '',
        welcomeText: '',
        primaryColor: '',
        bannerColor: '',
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (globalSettings) {
            setSettings(globalSettings);
        }
    }, [globalSettings]);

    const handleUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await updateSettings(settings); // Updates context and sends API request
            setMessage('Settings updated successfully!');
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            console.error('Update failed');
            setMessage(err.message || 'Failed to update settings');
        } finally {
            setLoading(false);
        }
    };

    const suggestPalette = () => {
        const randomPalette = COLOR_PALETTES[Math.floor(Math.random() * COLOR_PALETTES.length)];
        setSettings({
            ...settings,
            primaryColor: randomPalette.primary,
            bannerColor: randomPalette.banner,
        });
        setMessage(`Applied ${randomPalette.name} palette!`);
        setTimeout(() => setMessage(''), 3000);
    };

    return (
        <div className="max-w-3xl mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-slate-900">Store Settings</h1>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
                <form onSubmit={handleUpdate} className="flex flex-col gap-6">
                    <Input
                        label="Store Name"
                        value={settings.storeName}
                        onChange={(e) => setSettings({ ...settings, storeName: e.target.value })}
                        placeholder="e.g. My Amazing Shop"
                    />

                    <Input
                        label="Welcome Text"
                        value={settings.welcomeText}
                        onChange={(e) => setSettings({ ...settings, welcomeText: e.target.value })}
                        placeholder="e.g. Welcome to our premium store"
                    />

                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-slate-800">Theme Colors</h3>
                        <button
                            type="button"
                            onClick={suggestPalette}
                            className="text-sm flex items-center gap-2 text-slate-700 font-bold bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-lg transition-colors border border-slate-200"
                        >
                            <Wand2 size={16} /> Suggest Combination
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-slate-700">Primary Theme Color</label>
                            <div className="flex items-center gap-3">
                                <input
                                    type="color"
                                    value={settings.primaryColor || '#FF9324'}
                                    onChange={(e) => setSettings({ ...settings, primaryColor: e.target.value })}
                                    className="w-12 h-12 p-1 rounded-lg border border-slate-200 cursor-pointer"
                                />
                                <span className="text-sm text-slate-500 font-mono">{settings.primaryColor || '#FF9324'}</span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-slate-700">Banner Background Color</label>
                            <div className="flex items-center gap-3">
                                <input
                                    type="color"
                                    value={settings.bannerColor || '#0f172a'}
                                    onChange={(e) => setSettings({ ...settings, bannerColor: e.target.value })}
                                    className="w-12 h-12 p-1 rounded-lg border border-slate-200 cursor-pointer"
                                />
                                <span className="text-sm text-slate-500 font-mono">{settings.bannerColor || '#0f172a'}</span>
                            </div>
                        </div>
                    </div>

                    <Input
                        label="Banner Image URL"
                        value={settings.bannerUrl || ''}
                        onChange={(e) => setSettings({ ...settings, bannerUrl: e.target.value })}
                        placeholder="https://example.com/banner.jpg"
                    />
                    <p className="text-xs text-slate-400 mt-[-1rem]">Optional: Leave empty to use background color</p>

                    <Input
                        label="Logo Image URL"
                        value={settings.logoUrl || ''}
                        onChange={(e) => setSettings({ ...settings, logoUrl: e.target.value })}
                        placeholder="https://example.com/logo.png"
                    />
                    <p className="text-xs text-slate-400 mt-[-1rem]">Optional: Leave empty for default icon</p>

                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-black text-white px-6 py-3 rounded-xl font-bold transition-all disabled:opacity-50"
                        >
                            {loading ? 'Saving...' : 'Save Changes'}
                        </button>
                        {message && (
                            <span className="ml-4 text-sm font-medium text-green-600">
                                {message}
                            </span>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AdminSettings;
