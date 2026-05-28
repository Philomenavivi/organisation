import Link from "next/link";
import Image from "next/image";
import SofaImage from "../../public/image/sofa.jpg";

export default function Components() {
    const myLinks = [
        { name: "Furn", href: "/" },
        { name: "Home", href: "/" },
        { name: "Shop", href: "/" },
        { name: "About Us", href: "/" },
        { name: "Services", href: "/" },
        { name: "Blog", href: "/" },
        { name: "Contact Us", href: "/" },
    ];

    return (
        <div className="min-h-screen bg-[#2f5d50] text-white">
            
    
            <nav className="hidden lg:flex items-center justify-between px-10 py-6">
                <h1 className="text-3xl font-bold">
                    Furn<span className="text-yellow-400">.</span>
                </h1>

                <div className="flex gap-8">
                    {myLinks.map((item, index) => (
                        <Link
                            key={index}
                            href={item.href}
                            className="hover:text-yellow-300 transition font-medium"
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>
            </nav>
            <section className="flex flex-col lg:flex-row items-center justify-between px-10 py-16 gap-10">
                
    
                <div className="max-w-xl space-y-6">
                    <h1 className="text-5xl font-bold leading-tight capitalize">
                        Modern Interior <br /> Design Studio
                    </h1>

                    <h3 className="text-gray-200 leading-7">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Fugiat, qui? Tempora distinctio nulla ipsum sequi nobis
                        pariatur. Beatae nesciunt, quidem magnam unde quibusdam
                        velit nihil amet numquam molestias, odio ut.
                    </h3>

                    <div className="flex gap-4">
                        <button className="bg-yellow-400 text-black px-6 py-3 rounded-full font-semibold hover:bg-yellow-300 transition">
                            Shop Now
                        </button>

                        <button className="border border-white px-6 py-3 rounded-full hover:bg-white hover:text-black transition">
                            Explore
                        </button>
                    </div>
                </div>

                
                <div>
                    <Image
                        src={SofaImage}
                        alt="sofa"
                        width={600}
                        height={600}
                        className="object-contain"
                    />
                </div>
            </section>


        </div>
    );
}