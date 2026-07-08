import { useContext } from "react";
import { CartContext } from "../../context/CartContext";


function Cart() {
    const { cartItems, increaseQuantity, decreaseQuantity, removeItem } = useContext(CartContext);
    const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    return (
        <div>
            <h1>ShoppingCart</h1>
            {
                cartItems.map((item) => (
                    <div key={item.id}>
                        <img src={item.image} alt={item.title} width="100"
                        />

                        <h3>{item.title}</h3>
                        <p>Price: ₹ {item.price}</p>
                        <div>
                            <button onClick={() => decreaseQuantity(item.id)}>−</button>

                            <span>{item.quantity}</span>

                            <button onClick={() => increaseQuantity(item.id)}>+</button>
                        </div>
                    </div>

                )
                )
            }
            <h2>Total: ₹ {totalPrice.toFixed(2)}</h2>
        </div>
    )

}

export default Cart;