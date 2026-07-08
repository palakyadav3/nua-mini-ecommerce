import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import styles from "./CartDrawer.module.scss";

function CartDrawer({ isOpen, onClose }) {
    const {
        cartItems,
        increaseQuantity,
        decreaseQuantity,
        removeItem,
    } = useContext(CartContext);

    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <div
            className={`${styles.overlay} ${
                isOpen ? styles.show : ""
            }`}
        >
            <div className={styles.drawer}>

                <div className={styles.header}>
                    <h2>Shopping Cart</h2>

                    <button onClick={onClose}>✕</button>
                </div>

                {cartItems.length === 0 ? (
                    <>
                        <p>Your cart is empty.</p>
                        <p>Start adding some products!</p>
                    </>
                ) : (
                    <>
                        {cartItems.map((item) => (
                            <div
                                key={item.id}
                                className={styles.cartItem}
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                />

                                <div className={styles.info}>
                                    <h4>{item.title}</h4>

                                    <p>₹ {item.price}</p>

                                    <div className={styles.quantity}>

                                        <button
                                            onClick={() =>
                                                decreaseQuantity(item.id)
                                            }
                                        >
                                            −
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button
                                            onClick={() =>
                                                increaseQuantity(item.id)
                                            }
                                        >
                                            +
                                        </button>

                                    </div>

                                    <button
                                        className={styles.remove}
                                        onClick={() =>
                                            removeItem(item.id)
                                        }
                                    >
                                        Remove
                                    </button>

                                </div>
                            </div>
                        ))}

                        <div className={styles.footer}>
                            <h3>
                                Total: ₹ {total.toFixed(2)}
                            </h3>
                        </div>
                    </>
                )}

            </div>
        </div>
    );
}

export default CartDrawer;