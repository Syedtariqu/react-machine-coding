import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './index.css'
function Pagination() {
    const [products, setProducts] = useState([]);
    const [currentPage, setCurrentPage] = useState(1)
    const no_of_product_ia_a_page = 5;
    const fetchProdcuts = async () => {
        try {
            const result = await axios.get('https://dummyjson.com/products');
            setProducts(result.data.products)
        } catch (error) {
            console.log(error);
        }
    }
    useEffect(() => {
        fetchProdcuts();
    }, []);

    const totalPages = Math.ceil(products.length / no_of_product_ia_a_page);

    const gotoprev = () => {
        setCurrentPage((prev) => (prev > 1 ? prev - 1 : prev));
    };

    const gotonext = () => {
        setCurrentPage((prev) => (prev < totalPages ? prev + 1 : prev));
    };
    return (
        <>
            <div className="container">
                {products.slice(no_of_product_ia_a_page * (currentPage - 1), no_of_product_ia_a_page * currentPage).map((product) => (
                    <div className="product-card" key={product.id}>
                        <div className="product-image">
                            <img src={product?.thumbnail} alt="product-img" />
                        </div>
                        <div className="product-detail">
                            <p className="product-title">{product?.title}</p>
                            <p className="product-price">${product?.price}</p>
                        </div>
                    </div>
                ))}
            </div>
            <div className='page-numbers'>
                <button onClick={gotoprev} className={`${currentPage == 1 ? "" : "active"}`}>
                    Prev
                </button>
                {[...Array(totalPages).keys()].map((item) => (


                    <button key={item} onClick={() => setCurrentPage(item + 1)} className={`${currentPage == (item + 1) ? "active" : ""}`}>

                        <span>{item + 1}</span>
                    </button>
                ))}
                <button onClick={gotonext} className={`${currentPage == totalPages ? "" : "active"}`}>
                    Next
                </button>
            </div>



            {/* <div className="page-numbers">
  {Array.from(
    { length: Math.ceil(products.length / no_of_product_ia_a_page) },
    (_, index) => (
      <button key={index}>
        {index + 1}
      </button>
    )
  )}
</div> */}

        </>

    )
}

export default Pagination