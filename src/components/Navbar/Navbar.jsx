import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import styles from "./Navbar.module.scss";
import { Link } from "react-router-dom";

function Navbar({ onCartClick }) {
    const { cartItems } = useContext(CartContext);

    const totalItems = cartItems.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    return (
        <nav className={styles.navbar}>
            <Link to="/"> <h2 className={styles.logo}>Nua Store</h2> </Link>
            <button
                className={styles.cartButton}
                onClick={onCartClick}
            >
                🛒
                <span className={styles.badge}>
                    {totalItems}
                </span>
            </button>
        </nav>
    );
}

export default Navbar;