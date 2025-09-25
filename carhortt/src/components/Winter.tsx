const Winter = () => {


    return(
        <div>
            <div className="w-full h-full relative" id="collection">   
                <img src="winter.jpg" alt="" className="w-full h-full"/>
                <div className="">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/70"></div>
                </div>
                {/* le texte */}
                <div className="absolute inset-0 flex justify-center items-end mb-14 xl:mb-26">
                    <div className="flex flex-col justify-center items-center scale-80 md:scale-110 lg:scale-140 xl:scale-180">
                        <h1 className="text-stone-200 font-bold text-6xl text-shadow-lg">Winter is Coming</h1>
                        <h2 className="text-stone-200 text-xl">Checkout our new collection right now</h2>
                        <div className="flex mt-6 text-stone-200 gap-10 font-bold">
                            <a href="#">Shop Men ⮕</a>
                            <a href="#">Shop Women ⮕</a>
                        </div>
                    </div>
                    
                </div>
            </div>
            
        </div>
    )
}
export default Winter;