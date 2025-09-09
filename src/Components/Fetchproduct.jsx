import React, { useEffect, useState } from 'react';
function Fetchingdata() {
    const [data, setFetchData] = useState([]);
    const [addtocart, setaddtocart] = useState([])
    useEffect(() => {
        fetch('https://fakestoreapiserver.reactbd.org/api/products')
            .then(res => res.json())
            .then(getdata => setFetchData(getdata.data))
            .catch(err => console.error('Fetch error:', err));

    }, []);



    return (
        <>
            <div className="p-6 bg-gray-100">
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {data.map((product, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl shadow-md overflow-hidden transition transform hover:-translate-y-2 hover:shadow-xl"
                        >
                            {/* Image */}
                            <div className="h-48 flex justify-center items-center bg-gray-50">
                                <img
                                    className="h-full object-contain p-4"
                                    src={product.image}
                                    alt={product.title}
                                />
                            </div>

                            {/* Content */}
                            <div className="p-4 space-y-2">
                                <h3 className="text-sm text-gray-500 font-medium">{product.brand}</h3>
                                <h2 className="text-base font-semibold text-gray-900 line-clamp-2">
                                    {product.title}
                                </h2>

                                {/* Price & Action */}
                                <div className="flex justify-between items-center mt-3">
                                    <span className="text-lg font-bold text-blue-600">
                                        ${product.price}
                                    </span>
                                    <button onClick={() => setaddtocart([...addtocart, [{ id: product._id }]])} className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </>
    )
}




export default Fetchingdata;