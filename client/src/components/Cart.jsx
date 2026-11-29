function Cart({ cart, updateQuantity, removeFromCart }) {
    const total = cart.reduce(
        (sum, item) => sum + Number(item.price) * item.quantity,
        0
    );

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
                                <p>₹{Number(item.price).toLocaleString("en-IN")}</p>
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
                </>
            )}
        </section>
    );
}

export default Cart;