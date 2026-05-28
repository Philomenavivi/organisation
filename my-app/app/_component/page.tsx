import Image from "next/image";
import chairimage from "../../public/image/chair.png";

export default function Products() {
    const products = [
        {
            id: 1,
            name: "Nordic Chair",
            price: "$50.00",
        },
        {
            id: 2,
            name: "Kruzo Aero Chair",
            price: "$78.00",
        },
        {
            id: 3,
            name: "Ergonomic Chair",
            price: "$43.00",
        },
    ];

    return (
        <section className="bg-gray-200 py-20 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-10 items-center">
                

                <div>
                    <h1 className="text-4xl font-bold text-gray-800 leading-tight">
                        Crafted with excellent material.
                    </h1>

                    <p className="text-gray-500 mt-6 leading-7">
                        Donec vitae odio quis nisl dapibus malesuada.
                        Nullam ac aliquet velit. Aliquam vulputate velit
                        imperdiet dolor tempor tristique.
                    </p>

                    <button className="mt-8 bg-black text-white px-7 py-3 rounded-full hover:bg-gray-800 transition">
                        Explore
                    </button>
                </div>

            
                {products.map((product) => (
                    <div
                        key={product.id}
                        className="text-center group"
                    >
                        <div className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition duration-300">
                            
                            
                            <div className="flex justify-center">
                                <Image
                                    src={chairimage}
                                    alt={product.name}
                                    width={220}
                                    height={220}
                                    className="object-contain group-hover:scale-105 transition duration-300"
                                />
                            </div>

                
                            <h2 className="mt-6 text-lg font-semibold text-gray-800">
                                {product.name}
                            </h2>

                        
                            <p className="mt-2 text-2xl font-bold text-gray-900">
                                {product.price}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}