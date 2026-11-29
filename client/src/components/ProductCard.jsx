
function ProductCard({ product, addToCart }) {
    return (
        <div className="product-card">

            <div className="product-image">
                🛍️
            </div>

            <div className="product-info">
                <span className="category">
                    {product.category_name}
                </span>

                <h3>{product.product_name}</h3>

                <p>{product.description}</p>

                <h3 className="price">
                    ₹{Number(product.price).toLocaleString("en-IN")}
                </h3>

                <p className="stock">
                    {product.stock_quantity} in stock
                </p>

                <button
                    disabled={product.stock_quantity <= 0}
                    onClick={() => addToCart(product)}
                >
                    Add to Cart
                </button>
            </div>

        </div>
    );
}

export default ProductCard;

