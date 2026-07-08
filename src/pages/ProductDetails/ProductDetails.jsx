import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../../services/api";
import styles from "./ProductDetails.module.scss";
import { FaStar, FaRegStar } from "react-icons/fa";
import { CartContext } from "../../context/CartContext.jsx";


function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useContext(CartContext);
  const colors = ["Black", "Blue", "Red"];

  const sizes = [
    { name: "S", stock: 5 },
    { name: "M", stock: 2 },
    { name: "L", stock: 0 },
  ];

  const [selectedColor, setSelectedColor] = useState("Black");
  const [selectedSize, setSelectedSize] = useState("S");
  const [quantity, setQuantity] = useState(1);

  const fetchProduct = async () => {
    try {
      setLoading(true);

      const data = await getProductById(id);

      setProduct(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  if (loading) {
    return <h2>Loading Product Details...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }
  const selectedVariant = sizes.find(
    (size) => size.name === selectedSize
  );

  return (
    <div className={styles.container}>

      <div className={styles.imageSection}>
        <img src={product.image} alt={product.title} className={styles.productImage} />
      </div>

      <div className={styles.detailsSection}>
        <h2 className={styles.title}>{product.title}</h2>
        <p>
          <strong>Brand:</strong> Nua Collection
        </p>
        <div>
          <FaStar color="gold" />
          <FaStar color="gold" />
          <FaStar color="gold" />
          <FaStar color="gold" />
          <FaRegStar color="gold" />

          <span>
            {product.rating.rate} ({product.rating.count} Reviews)
          </span>
        </div>
        <div className={styles.priceContainer}>
          <span className={styles.originalPrice}>
            ₹ {(product.price * 1.2).toFixed(2)}
          </span>

          <span className={styles.salePrice}>
            ₹ {product.price.toFixed(2)}
          </span>
        </div>
        <h4>Colors</h4>

        <div className={styles.colors}>
          {colors.map((color) => (
            <button
              key={color}
              className={selectedColor === color ? styles.activeColor : ""}
              onClick={() => setSelectedColor(color)}
            >
              {color}
            </button>
          ))}
        </div>
        <h4>Sizes</h4>

        <div className={styles.sizes}>
          {sizes.map((size) => (
            <button
              key={size.name}
              className={
                selectedSize === size.name ? styles.activeSize : ""
              }
              disabled={size.stock === 0}
              onClick={() => setSelectedSize(size.name)}
            >
              {size.name}

              {size.stock === 0 && " Sold Out"}

              {size.stock > 0 && size.stock <= 2 && " Low Stock"}
            </button>
          ))}
        </div>
        <p>Category: {product.category}</p>
        <p>{product.description}</p>
        <div className={styles.quantity}>

          <button
            onClick={() =>
              setQuantity(Math.max(1, quantity - 1))
            }
          >-
          </button>

          <span>{quantity}</span>

          <button
            onClick={() =>
              setQuantity(quantity + 1)
            }
          >
            +
          </button>

        </div>

        <button className={styles.button}
          disabled={selectedVariant.stock === 0}
          onClick={() =>
            addToCart({
              ...product,
              quantity,
              selectedColor,
              selectedSize,
            })
          }
        >
          {selectedVariant.stock === 0
            ? "Sold Out"
            : "Add to Cart"}
        </button>
      </div>

    </div>
  )
}

export default ProductDetails;