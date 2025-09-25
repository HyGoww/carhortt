const Articles = () => {

    return (
        <div className="bg-stone-100 h-full w-full px-4 pt-6 pb-14" id="products">
            <h1 className="text-xl font-semibold mt-6 mb-4">Products</h1>
            <div className="flex gap-2 grid lg:grid-cols-4 sm:grid-cols-2 gap-12">
                <div className="flex flex-col items-start justify-center group">
                    <div className="relative">
                        <img src="pant1.png" alt="" className="mb-2 group-hover:opacity-0 transition-opacity duration-300"/>
                        <img src="pant2.png" alt="" className="mb-2 absolute top-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"/>
                    </div>
                    <h1 className="font-bold">Cool Pant</h1>
                    <h2 className="font-bold text-stone-600">Green / Brown, rigid</h2>
                    <h2 className="font-bold text-stone-600">199,99€</h2>
                </div>
                
                <div className="flex flex-col items-start justify-center group">
                    <div className="relative">
                        <img src="pull1.png" alt="" className="mb-2 group-hover:opacity-0 transition-opacity duration-300"/>
                        <img src="habi.png" alt="" className="mb-2 absolute top-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"/>
                    </div>
                    <h1 className="font-bold">Cool Jacket</h1>
                    <h2 className="font-bold text-stone-600">Black / White, coton</h2>
                    <h2 className="font-bold text-stone-600">69,99€</h2>
                </div>

                <div className="flex flex-col items-start justify-center group">
                    <div className="relative">
                        <img src="lin1.png" alt="" className="mb-2 group-hover:opacity-0 transition-opacity duration-300"/>
                        <img src="lin2.png" alt="" className="mb-2 absolute top-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"/>
                    </div>
                    <h1 className="font-bold">Cool Jogging</h1>
                    <h2 className="font-bold text-stone-600">White</h2>
                    <h2 className="font-bold text-stone-600">159,99€</h2>
                </div>

                <div className="flex flex-col items-start justify-center group">
                    <div className="relative">
                        <img src="jack1.png" alt="" className="mb-2 group-hover:opacity-0 transition-opacity duration-300"/>
                        <img src="jack2.png" alt="" className="mb-2 absolute top-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"/>
                    </div>
                    <h1 className="font-bold">Cool Pull</h1>
                    <h2 className="font-bold text-stone-600">Gray</h2>
                    <h2 className="font-bold text-stone-600">79,99€</h2>
                </div>
            </div>
        </div>
    )

}
export default Articles;