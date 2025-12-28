import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { useCart } from '../context/CartContext';
import { useSettings } from '../context/SettingsContext';
import Modal from './Modal';
import { LogOut, ShoppingBag, User, ShoppingCart, Settings, HelpCircle } from 'lucide-react';


const Navbar = () => {
    const { logout, user } = useAuth();
    const { cartCount } = useCart();
    const { settings } = useSettings();
    const navigate = useNavigate();
    const [showInstructions, setShowInstructions] = useState(false);

    // Fallback store name if context is loading or empty
    const storeName = settings?.storeName || 'My Shop';

    const onLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <>
            <nav className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-xl border-b border-slate-100 z-50 transition-all duration-300">
                <div className="w-full px-10">
                    <div className="flex justify-between items-center h-16">
                        {/* Brand */}
                        <Link to="/" className="flex items-center gap-2 group">
                            <div className="p-2 bg-black text-white rounded-lg cursor-pointer transition-colors">
                                <ShoppingBag size={20} className="stroke-2" />
                            </div>
                            <span className="text-xl font-bold text-slate-900 tracking-tight cursor-pointer transition-colors">
                                {storeName}
                            </span>
                        </Link>

                        {/* Actions */}
                        <div className="flex items-center gap-4">
                            {user?.role === 'admin' && (
                                <>
                                    <button
                                        onClick={() => setShowInstructions(true)}
                                        className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-full transition-all duration-200"
                                        title="Admin Instructions"
                                    >
                                        <HelpCircle size={20} className="stroke-[1.5]" />
                                    </button>
                                    <Link to="/settings" className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-full transition-all duration-200" title="Settings">
                                        <Settings size={20} className="stroke-[1.5]" />
                                    </Link>
                                </>
                            )}

                            <Link to="/cart" className="relative p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-full transition-all duration-200">
                                <ShoppingCart size={20} className="stroke-[1.5]" />
                                {cartCount > 0 && (
                                    <span className="absolute top-0 right-0 w-4 h-4 bg-primary text-[10px] font-bold text-primary-foreground flex items-center justify-center rounded-full shadow-sm">
                                        {cartCount}
                                    </span>
                                )}
                            </Link>

                            {user ? (
                                <div className="flex items-center ">
                                    <button
                                        onClick={onLogout}
                                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-full cursor-pointer transition-all duration-200"
                                        title="Logout"
                                    >
                                        <LogOut size={20} className="stroke-[1.5]" />
                                    </button>
                                </div>
                            ) : (
                                <Link
                                    to="/login"
                                    className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-full transition-all duration-200"
                                    title="Login"
                                >
                                    <User size={20} className="stroke-[1.5]" />
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            {/* Admin Instructions Modal */}
            <Modal
                isOpen={showInstructions}
                onClose={() => setShowInstructions(false)}
                title="Admin Guide: How to Customize"
            >
                <div className="p-6 space-y-6 text-slate-600">
                    <section>
                        <h4 className="flex items-center gap-2 font-bold text-slate-900 mb-2">
                            <Settings size={18} className="text-black" />
                            Store Settings
                        </h4>
                        <p className="text-sm leading-relaxed">
                            Click the <strong>Settings (Gear) icon</strong> in the navbar to access the admin dashboard.
                            Here you can modify the <strong>Store Name</strong>, <strong>Welcome Text</strong>, and upload a custom <strong>Banner</strong> or <strong>Logo</strong>.
                        </p>
                    </section>

                    <section>
                        <h4 className="flex items-center gap-2 font-bold text-slate-900 mb-2">
                            Colors & Themes
                        </h4>
                        <p className="text-sm leading-relaxed">
                            In the Settings page, explore different looks by picking a <strong>Primary Color</strong> (for buttons/highlights) and a <strong>Banner Background Color</strong>.
                            <br />
                            <span className="inline-block mt-2 text-xs px-2 py-1 rounded">
                                Tip: Use the <strong>"Suggest Combination"</strong> wand to instantly try a professionally curated theme!
                            </span>
                        </p>
                    </section>

                    <section>
                        <h4 className="flex items-center gap-2 font-bold text-slate-900 mb-2">
                            <ShoppingBag size={18} className="text-black" />
                            Managing Products
                        </h4>
                        <p className="text-sm leading-relaxed">
                            Go to the <strong>Shop (Home) page</strong>. As an admin, you'll see an <strong>"Add New Product"</strong> button on the banner.
                            Click it to add items with details like price, category, stock, and images.
                        </p>
                    </section>
                </div>
            </Modal>
        </>
    );
};

export default Navbar;
