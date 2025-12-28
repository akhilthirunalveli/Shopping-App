import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import AdminSettings from './pages/AdminSettings';
import Navbar from './components/Navbar';
import { SettingsProvider } from './context/SettingsContext';

function App() {
    return (
        <SettingsProvider>
            <BrowserRouter>
                <div className="">
                    <Navbar />
                    <div className="pt-16">
                        <Routes>
                            <Route path="/" element={<Shop />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                            <Route path="/cart" element={<Cart />} />
                            <Route path="/settings" element={<AdminSettings />} />
                        </Routes>
                    </div>
                </div>
            </BrowserRouter>
        </SettingsProvider>
    );
}

export default App;
