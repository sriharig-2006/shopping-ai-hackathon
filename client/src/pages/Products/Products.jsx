import Navbar from "../../components/Navbar/Navbar";
import SearchBar from "../../components/SearchBar/SearchBar";
import CategoryFilter from "../../components/CategoryFilter/CategoryFilter";
import ProductCard from "../../components/ProductCard/ProductCard";
import Footer from "../../components/Footer/Footer";
import "./Products.css";

export default function Products() {

    const products = [

        {
            id:1,
            name:"Nike Shoes",
            category:"Shoes",
            price:3500,
            image:"https://picsum.photos/300?1"
        },

        {
            id:2,
            name:"iPhone 16",
            category:"Electronics",
            price:85000,
            image:"https://picsum.photos/300?2"
        },

        {
            id:3,
            name:"Gaming Laptop",
            category:"Electronics",
            price:78000,
            image:"https://picsum.photos/300?3"
        },

        {
            id:4,
            name:"Office Chair",
            category:"Furniture",
            price:9000,
            image:"https://picsum.photos/300?4"
        },

        {
            id:5,
            name:"Shirt",
            category:"Fashion",
            price:1200,
            image:"https://picsum.photos/300?5"
        },

        {
            id:6,
            name:"Puma Shoes",
            category:"Shoes",
            price:4500,
            image:"https://picsum.photos/300?6"
        }

    ];

    return(

        <>

            <Navbar/>

            <SearchBar/>

            <CategoryFilter/>

            <div className="products-grid">

                {
                    products.map(product=>(
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))
                }

            </div>

            <Footer/>

        </>

    )

}