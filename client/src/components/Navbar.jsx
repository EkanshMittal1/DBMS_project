
import { FaShoppingCart, FaStore } from "react-icons/fa";

function Navbar({ cartCount }) {
    return (
        <nav className="navbar">
            <div className="logo">
                <FaStore />
                ShopSync
            </div>

            <div className="nav-links">
                <a href="/">Home</a>
                <a href="#products">Products</a>
            </div>

            <div className="cart">
                <FaShoppingCart />
                Cart ({cartCount})
            </div>
        </nav>
    );
}

export default Navbar;
