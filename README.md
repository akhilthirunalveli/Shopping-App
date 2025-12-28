# 🛍️ Shopping App Template

A modern, fully customizable, and feature-rich **E-commerce Template**. 
Designed to be adaptable for any type of store—whether it's electronics, sweet shops, fashion, or groceries.

## ✨ Key Features

### 🎨 Fully Customizable & Dynamic
- **Dynamic Store Settings**: Change your Store Name, Welcome Text, Banner, and Logo directly from the Admin Dashboard.
- **Theme Customization**: Pick a **Primary Color** and **Banner Background Color** to match your brand identity.
- **Curated Palettes**: Use the **"Suggest Combination"** magic wand to instantly apply professional color themes.
- **Real-time Previews**: See your changes apply instantly across the entire app.

### 🛒 Robust E-commerce Functionality
- **Product Management**: Admins can easily Add, Edit (coming soon), and Manage products with images, prices, and stock levels.
- **Smart Cart**: Fully functional shopping cart with stock validation and dynamic totals.
- **Search & Filter**: Powerful search bar to find products by name or category.
- **Stock Management**: Prevents users from ordering more than available quantity.

### 🔐 Secure & Modern
- **Authentication**: Secure User Registration and Login using JWT (JSON Web Tokens).
- **Admin Roles**: Dedicated Admin privileges to access settings and inventory management.
- **Responsive Design**: Built with **Tailwind CSS** for a beautiful experience on Mobile, Tablet, and Desktop.
- **Clean UI**: Uses **Lucide React** icons and glassmorphism effects for a premium feel.

---

## 🛠️ Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, Lucide React, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Security**: JWT, Bcryptjs

---

## 🚀 Getting Started

Follow these steps to get your own copy running locally.

### 1. Backend Setup
Navigate to the server directory:
```bash
cd Backend
npm install
```

Create a `.env` file in the `Backend` folder:
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
PORT=3000
```

Start the server:
```bash
npm run dev
```

### 2. Frontend Setup
Open a new terminal and navigate to the client directory:
```bash
cd Frontend
npm install
```

Start the React application:
```bash
npm run dev
```

Open your browser and visit: `http://localhost:5173`

---

## ⚙️ How to Customize (Admin Guide)

1.  **Login as Admin**: Use your admin credentials (or create a user and manually set `role: "admin"` in your database).
2.  **Access Settings**: Click the **Settings (Gear) Icon** in the navbar.
3.  **Brand It**:
    -   Update **Store Name** and **Welcome Text**.
    -   Paste a URL for your **Banner Image** or **Logo**.
4.  **Theme It**:
    -   Select a **Primary Color** for buttons and highlights.
    -   Choose a **Banner Background Color**.
    -   **Tip**: Click **"Suggest Combination"** for instant inspiration!
5.  **Manage Products**: Go to the Shop page and click **"Add New Product"** to start filling your inventory.