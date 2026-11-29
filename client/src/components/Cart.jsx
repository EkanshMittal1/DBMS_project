
import { useEffect, useState } from "react";
import axios from "axios";

function Cart({
    cart,
    updateQuantity,
    removeFromCart,
    clearCart
}) {
    const [customers, setCustomers] = useState([]);
    const [customerId, setCustomerId] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const total = cart.reduce(
        (sum, item) => sum + Number(item.price) * item.quantity,
        0
    );

    // Fetch existing customers
    useEffect(() => {
        axios.get("http://localhost:5000/api/customers")
            .then(response => {
                setCustomers(response.data);

                if (response.data.length > 0) {
                    setCustomerId(
                        String(response.data[0].customer_id)
                    );
                }
            })
            .catch(error => {
                console.error("Customer loading error:", error);
                setMessage("Could not load customers.");
            });
    }, []);

    // Place order
    const checkout = async () => {
        if (!customerId) {
            setMessage("Please select a customer.");
            return;
        }

        if (cart.length === 0) {
            setMessage("Your cart is empty.");
            return;
        }

        try {
            setLoading(true);
            setMessage("");

            const response = await axios.post(
                "http://localhost:5000/api/orders/checkout",
                {
                    customer_id: Number(customerId),
                    cart: cart.map(item => ({
                        product_id: item.product_id,
                        quantity: item.quantity
                    }))
                }
            );

            setMessage(
                `Order #${response.data.order_id} placed successfully! Total: ₹${response.data.total_amount}`
            );

            clearCart();

            // Refresh stock displayed on product cards
            window.dispatchEvent(new Event("orderPlaced"));

        }  catch (error) {
        console.error("Checkout error:", error);

    setMessage(
        error.response?.data?.message ||
        error.message ||
        "Checkout failed. Please try again."
             );
            }
         finally {
            setLoading(false);
        }
    };

    return (
        <section className="cart-section" id="cart">
            <h2>Shopping Cart</h2>

            {cart.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <>
                    {cart.map(item => (
                        <div className="cart-item" key={item.product_id}>
                            <div>
                                <h3>{item.product_name}</h3>
                                <p>
                                    ₹{Number(item.price).toLocaleString("en-IN")}
                                </p>
                            </div>

                            <div className="cart-controls">
                                <button onClick={() =>
                                    updateQuantity(item.product_id, -1)
                                }>−</button>

                                <span>{item.quantity}</span>

                                <button onClick={() =>
                                    updateQuantity(item.product_id, 1)
                                }>+</button>

                                <button onClick={() =>
                                    removeFromCart(item.product_id)
                                }>
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}

                    <h3>
                        Total: ₹{total.toLocaleString("en-IN")}
                    </h3>

                    <div className="checkout-box">
                        <label htmlFor="customer">
                            Select Customer
                        </label>

                        <select
                            id="customer"
                            value={customerId}
                            onChange={e => setCustomerId(e.target.value)}
                        >
                            <option value="">Choose customer</option>

                            {customers.map(customer => (
                                <option
                                    key={customer.customer_id}
                                    value={customer.customer_id}
                                >
                                    {customer.name} ({customer.email})
                                </option>
                            ))}
                        </select>

                        <button
                            onClick={checkout}
                            disabled={loading || customers.length === 0}
                        >
                            {loading ? "Processing..." : "Place Order"}
                        </button>
                    </div>
                </>
            )}

            {message && (
                <p className="checkout-message">{message}</p>
            )}
        </section>
    );
}

export default Cart;
