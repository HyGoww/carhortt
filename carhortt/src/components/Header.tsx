const Header = () => {
    return (
        <div className="">
            {/* Image */}
            <div className="relative pt-20">
                <img src="public/wallpaper.jpg" alt="" className="w-full h-full"/>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50"></div>
                <div className="absolute inset-0 px-8 flex flex-col justify-center items-center text-stone-100">
                    <h1 className="text-8xl font-extrabold mb-2 text-shadow-lg">Carhortt</h1>
                    <h2 className="text-2xl text-shadow-lg">Wear <span className="italic">different</span></h2>
                </div>
                
            </div>
            
        </div>
    )
}

export default Header;