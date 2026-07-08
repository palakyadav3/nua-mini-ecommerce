import { Link } from "react-router-dom";
import styles from "./ProductCard.module.scss";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext.jsx";

function ProductCard({ product }) {
    const { addToCart } = useContext(CartContext);
    return (
        <div className={styles.card}>
            <Link to={`/product/${product.id}`}>
                <img src={product.image} alt={product.title} className={styles.productImage} />
            </Link>
            <Link to={`/product/${product.id}`}>
                <h3 className={styles.title}>{product.title}</h3>
            </Link>
            <div>
                <p className={styles.price}>₹ {product.price.toFixed(2)}</p>
                <button className={styles.button} onClick={() => addToCart(product)}>Add to Cart</button>
            </div>
        </div>
    );

}

export default ProductCard;