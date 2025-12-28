import { useEffect, useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../auth/AuthContext';
import { useSettings } from '../context/SettingsContext';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import Modal from '../components/Modal';
import Input from '../components/Input';
import { useNavigate } from 'react-router-dom';
import { Plus, ShoppingBag, X } from 'lucide-react';


function Shop() {
    const { user } = useAuth();
    const { settings } = useSettings();
    const navigate = useNavigate();

    const [products, setProducts] = useState([]);

    // Settings are now from context, no local state needed for them

    const [openAddModal, setOpenAddModal] = useState(false);
    const [openLoginModal, setOpenLoginModal] = useState(false);
    const [newProduct, setNewProduct] = useState({
        name: '',
        category: '',
        price: '',
        quantity: '',
    });

    const triggerLogin = () => {
        setOpenLoginModal(true);
    };

    const fetchProducts = async () => {
        try {
            const res = await api.get('/products');
            setProducts(res.data);
        } catch (err) {
            console.error('Failed to fetch products');
        }
    };

    // Removed local fetchSettings

    const handleSearch = async (filters) => {
        try {
            const res = await api.get('/products/search', {
                params: filters,
            });
            setProducts(res.data);
        } catch (err) {
            console.error('Search failed');
        }
    };


    useEffect(() => {
        fetchProducts();
    }, []);

    const handleAddProduct = async (e) => {
        e.preventDefault();
        try {
            await api.post('/products', {
                name: newProduct.name,
                category: newProduct.category,
                price: Number(newProduct.price),
                quantity: Number(newProduct.quantity),
            });

            setNewProduct({
                name: '',
                category: '',
                price: '',
                quantity: '',
            });
            setOpenAddModal(false);
            fetchProducts();
        } catch (err) {
            alert(err.message);
        }
    };

    const bannerStyle = settings.bannerUrl
        ? { backgroundImage: `url(${settings.bannerUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }
        : {};

    return (
        <div className="pb-20">
            {/* Hero Section */}
            <div
                className={`text-white py-16 px-4 sm:px-6 lg:px-8 mb-8 relative overflow-hidden transition-all duration-500`}
                style={settings.bannerUrl ? { ...bannerStyle, height: '300px' } : { backgroundColor: settings.bannerColor || '#0f172a' }}
            >
                {/* Overlay if banner exists to make text readable */}
                {settings.bannerUrl && <div className="absolute inset-0 bg-black/50 z-0"></div>}

                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 relative z-10 h-full">
                    <div>
                        <h1 className="text-4xl font-bold tracking-tight mb-2">
                            <span className="text-primary">{settings.storeName || 'My Shop'}</span>
                        </h1>
                        <p className="text-slate-200 text-lg max-w-xl">
                            {settings.welcomeText || 'Welcome to our premium collection.'}
                        </p>
                    </div>
                    {user?.role === 'admin' && (
                        <button
                            onClick={() => setOpenAddModal(true)}
                            className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-bold transition-all flex items-center gap-2 cursor-pointer shadow-lg"
                        >
                            <Plus size={20} /> Add New Product
                        </button>
                    )}
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SearchBar onSearch={handleSearch} />

                {products.length === 0 ? (
                    <div className="text-center py-12 text-slate-400">
                        <span className="text-4xl block mb-2">📦</span>
                        <p className="text-lg font-medium">No products found.</p>
                        <p className="text-sm">Try adjusting your search filters.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {products.map((product) => (
                            <ProductCard
                                key={product._id}
                                product={product}
                                onAction={fetchProducts}
                                triggerLogin={triggerLogin}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* Add Product Modal */}
            {openAddModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-all duration-300">
                    <div
                        className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl relative animate-in fade-in zoom-in duration-200"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-slate-900">Add New Product</h2>
                            <button
                                onClick={() => setOpenAddModal(false)}
                                className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500 hover:text-slate-900"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleAddProduct} className="flex flex-col gap-5">
                            <div className="space-y-4">
                                <Input
                                    label="Product Name"
                                    placeholder="e.g. Chocolate Box"
                                    value={newProduct.name}
                                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                                />

                                <div className="grid grid-cols-3 gap-4">
                                    <Input
                                        label="Price (Rs)"
                                        type="number"
                                        placeholder="0"
                                        value={newProduct.price}
                                        onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                                    />
                                    <Input
                                        label="Stock"
                                        type="number"
                                        placeholder="0"
                                        value={newProduct.quantity}
                                        onChange={(e) => setNewProduct({ ...newProduct, quantity: e.target.value })}
                                    />
                                    <Input
                                        label="Category"
                                        placeholder="e.g. Sweets"
                                        value={newProduct.category}
                                        onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Input
                                        label="Image URL"
                                        placeholder="https://..."
                                        value={newProduct.image}
                                        onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                                    />
                                    {/* Image Preview */}
                                    {newProduct.image && (
                                        <div className="mt-2 relative h-32 w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                                            <img
                                                src={newProduct.image}
                                                alt="Preview"
                                                className="w-full h-full object-cover"
                                                onError={(e) => { e.target.style.display = 'none' }} // Hide on error
                                            />
                                            <div className="absolute inset-0 flex items-center justify-center text-slate-400 text-xs pointer-events-none" style={{ display: 'none' }}>Image not found</div>
                                        </div>
                                    )}
                                </div>

                                <div className="flex flex-col gap-1">
                                    <label className="text-sm font-medium text-slate-700">Description</label>
                                    <textarea
                                        placeholder="Describe your delicious product..."
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm transition-all min-h-[100px] resize-none"
                                        value={newProduct.description}
                                        onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                                    ></textarea>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="mt-2 w-full bg-black text-white py-3.5 rounded-xl font-bold text-base hover:bg-slate-900 transition-all shadow-lg hover:shadow-xl active:scale-95 flex items-center justify-center gap-2"
                            >
                                <Plus size={20} /> Create Product
                            </button>
                        </form>
                    </div>
                </div>
            )}

            <Modal isOpen={openLoginModal} onClose={() => setOpenLoginModal(false)} hideHeader>
                <div className="flex flex-col items-center pt-4 pb-2 px-4">
                    <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mt-6 mb-6">
                        <ShoppingBag className="text-white w-8 h-8" />
                    </div>

                    <h2 className="text-2xl font-bold text-slate-900 mb-2">Member Access</h2>
                    <p className="text-slate-500 text-sm text-center mb-8 px-4">
                        Please log in to add items to your cart and complete your purchase.
                    </p>

                    <div className="w-full flex flex-col gap-3">
                        <button
                            onClick={() => navigate('/login')}
                            className="btn-primary w-full h-11 shadow-lg shadow-black/5 flex items-center justify-center gap-2"
                        >
                            Log In to Continue
                        </button>
                        <button
                            onClick={() => setOpenLoginModal(false)}
                            className="w-full h-11 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
                        >
                            Cancel
                        </button>
                    </div>

                    <p className="mt-6 text-xs text-slate-400">
                        Don't have an account? <span onClick={() => navigate('/register')} className="text-slate-900 font-bold cursor-pointer hover:underline">Sign up</span>
                    </p>
                </div>
            </Modal>
        </div>
    );
}

export default Shop;
