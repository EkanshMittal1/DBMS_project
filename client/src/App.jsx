
import { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import Cart from "./components/Cart";

import "./App.css";

function App() {
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:5000/api/products")
            .then(response => {
                setProducts(response.data);
            })
            .catch(error => {
                console.error("Product loading error:", error);
            });
    }, []);

    const addToCart = (product) => {
        setCart(previousCart => {
            const existing = previousCart.find(
                item => item.product_id === product.product_id
            );

            if (existing) {
                return previousCart.map(item =>
                    item.product_id === product.product_id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...previousCart, {
                ...product,
                quantity: 1
            }];
        });
    };

    // Update product quantity
    const updateQuantity = (productId, change) => {
        setCart(previousCart =>
            previousCart.map(item =>
                item.product_id === productId
                    ? {
                        ...item,
                        quantity: Math.max(1, item.quantity + change)
                    }
                    : item
            )
        );
    };

    // Remove product from cart
    const removeFromCart = (productId) => {
        setCart(previousCart =>
            previousCart.filter(
                item => item.product_id !== productId
            )
        );
    };

    // Calculate total cart items
    const cartCount = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    return (
        <div className="app">

            <Navbar cartCount={cartCount} />

            <section className="hero">
                <h1>Welcome to ShopSync</h1>
                <p>Your one-stop destination for smart shopping.</p>
                <a href="#products">Explore Products</a>
            </section>

            <section className="products-section" id="products">

                <h2>Our Products</h2>
                <p>Explore our latest collection.</p>

                <div className="product-grid">
                    {products.map(product => (
                        <ProductCard
                            key={product.product_id}
                            product={product}
                            addToCart={addToCart}
                        />
                    ))}
                </div>

            </section>

            <Cart
              cart={cart}
              updateQuantity={updateQuantity}
              removeFromCart={removeFromCart}
              clearCart={() => setCart([])}
            />

        </div>
    );
}

export default App;
