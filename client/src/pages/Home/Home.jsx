import Navbar from "../../components/Navbar/Navbar";
import SearchBar from "../../components/SearchBar/SearchBar";
import CategoryFilter from "../../components/CategoryFilter/CategoryFilter";
import ProductCard from "../../components/ProductCard/ProductCard";

import "./Home.css";

export default function Home(){

const products=[

{
id:1,
name:"Nike Shoes",
category:"Shoes",
price:3500,
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
},

{
id:2,
name:"iPhone 16",
category:"Electronics",
price:85000,
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"
},

{
id:3,
name:"Office Chair",
category:"Furniture",
price:9000,
image:"https://images.unsplash.com/photo-1505843513577-22bb7d21e455?w=400"
}

];

return(

<>

<Navbar/>

<SearchBar/>

<CategoryFilter/>

<div className="product-grid">

{
products.map(product=>(
<ProductCard
key={product.id}
product={product}
/>
))
}

</div>

</>

)

}