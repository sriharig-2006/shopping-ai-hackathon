import "./CategoryFilter.css";

export default function CategoryFilter() {

    const categories=[
        "All",
        "Electronics",
        "Fashion",
        "Shoes",
        "Furniture"
    ];

    return(

        <div className="categories">

            {
                categories.map((item,index)=>(
                    <button key={index}>
                        {item}
                    </button>
                ))
            }

        </div>

    )

}