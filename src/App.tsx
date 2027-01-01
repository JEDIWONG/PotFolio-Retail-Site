import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router';
import Home from './page/Home';

import ShopPage from './page/ShopPage';
import ProductDetailsPage from './page/ProductDetailsPage';
import CartPage from './page/CartPage';
import LoginPage from './page/LoginPage';
import Layout from './component/layout/Layout';
import AuthLayout from './component/layout/AuthLayout';
import RegisterPage from './page/RegisterPage';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<Home />} />
                    
                    <Route path="/shop" element={<ShopPage />} />
                    <Route
                        path="/shop/product/:id"
                        element={<ProductDetailsPage />}
                    />
                    <Route
                        path="/cart"
                        element={<CartPage/>}
                    />
                </Route>

                <Route element={<AuthLayout/>}>
                    <Route
                        path="/auth/login" element={<LoginPage/>}
                    />

                    <Route
                        path="/auth/register" element={<RegisterPage/>}
                    />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default App;