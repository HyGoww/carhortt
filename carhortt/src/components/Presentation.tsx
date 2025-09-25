const Presentation = () => {


    return(
        <div className="bg-black h-full w-full text-stone-100 p-4 flex-col" id="presentation">
            <h1 className="text-4xl font-semibold">Not only a mark</h1>
            <h2 className="italic mb-4">a place to be...</h2>
            {/* List image */}
            <div className="flex gap-4 w-full h-full items-center justify-between grid lg:grid-cols-4 grid-cols-2">
                <div className="overflow-hidden rounded">
                    <img src="m1.jpg" alt="" className="object-cover rounded hover:scale-110 transition-transform duration-300"/>
                </div>
                <div className="overflow-hidden rounded">
                    <img src="m2.jpg" alt="" className="object-cover rounded hover:scale-110 transition-transform duration-300"/>
                </div>
                <div className="overflow-hidden rounded">
                    <img src="m3.jpg" alt="" className="object-cover rounded hover:scale-110 transition-transform duration-300"/>
                </div>
                <div className="overflow-hidden rounded">
                    <img src="m4.jpg" alt="" className="object-cover rounded hover:scale-110 transition-transform duration-300"/>
                </div>
            </div>
            <div className="flex flex-col justify-end items-end mt-4">
                <h1 className="text-4xl font-semibold">The one you expect</h1>
                <h2 className="italic mb-4">and no one is like you!</h2>
            </div>
        </div>
    )
}
export default Presentation;