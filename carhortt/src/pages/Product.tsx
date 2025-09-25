import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const Product = () => {

    return (
        <div>
            <Navbar />
            <div className="bg-stone-200 h-auto pt-20">

                <div className="grid grid-cols-2 gap-4 p-4">
                    <div className="flex flex-col items-center">
                        <img src="jack1.png" alt="" />
                        <img src="jack2.png" alt="" />
                    </div>
                    <div className="flex flex-col pt-10 pl-10">
                        <h1 className="text-stone-900 text-3xl font-bold pb-2">Cool Jacket</h1>
                        <h2 className="font-semibold text-stone-700">Black / White</h2>
                        <h2 className="font-semibold text-stone-700">99,95€</h2>
                        {/* buttons */}
                        <div className="pt-4 flex gap-2 flex-wrap text-stone-800">
                            <button className="px-8 py-2 rounded bg-stone-300">XS</button>
                            <button className="px-8 py-2 rounded bg-stone-300">S</button>
                            <button className="px-8 py-2 rounded bg-stone-300">M</button>
                            <button className="px-8 py-2 rounded bg-stone-300">L</button>
                            <button className="px-8 py-2 rounded bg-stone-300">XL</button>
                            <button className="px-8 py-2 rounded bg-stone-300">XXL</button>
                            <button className="px-8 py-2 rounded bg-stone-300">FAT OMG</button>
                        </div>
                        <div className="pt-4 text-stone-800">
                            <h2>Need help for sizing ? <span className="underline">Find my size</span></h2>
                        </div>
                        <div className="flex justify-center text-stone-700 font-semibold">
                            <button className="mt-4 w-full px-8 py-2 rounded-xs bg-stone-300">Choose your size</button>
                        </div>
                        {/* Infos */}
                        <div className="flex flex-col gap-2 mt-12">
                            <p>✓ Delivery in 7 days</p>
                            <p>✓ High premium quality</p>
                            <p>✓ Minimum price for shiping : 20€</p>
                            <p>✓ Comeback is free under 20 days</p>
                        </div>
                    </div>
                </div>
                
            </div>
            <Footer />
        </div>

    )

}

export default Product;