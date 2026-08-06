import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./ProductDetails.css";

export default function ProductDetails() {

    const product = {
        name: "Nike Air Jordan",
        category: "Shoes",
        price: 4500,
        stock: 20,
        rating: "★★★★★",
        description:
            "Premium sports shoes with lightweight design and excellent comfort for daily wear.",
        image: "https://picsum.photos/500"
    };

    return (
        <>

            <Navbar />

            <div className="product-details">

                <div className="left">

                    <img
                        src={product.image}
                        alt={product.name}
                    />

                </div>

                <div className="right">

                    <h1>{product.name}</h1>

                    <h3>{product.category}</h3>

                    <h2>₹ {product.price}</h2>

                    <p className="rating">{product.rating}</p>

                    <p>{product.description}</p>

                    <h4>Stock : {product.stock}</h4>

                    <div className="buttons">

                        <button className="cart">
                            Add To Cart
                        </button>

                        <button className="buy">
                            Buy Now
                        </button>

                    </div>

                </div>

            </div>

            <Footer />

        </>
    );
}