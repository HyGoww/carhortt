const Footer = () => {

    return(

        <div>
            <div className="bg-stone-900 h-full w-full text-stone-100">
                <div className="grid grid-cols-3 p-4 gap-4">
                    <img src="Carhartt-logo.png" alt=""  className="invert"/>
                    <div className="flex flex-col items-end justify-center">
                        <h1 className="text-2xl font-bold mb-2">About Us</h1>
                        <p className="text-right text-md leading-relaxed">
                            Carhortt is an American workwear company founded in 1889, known for its durable and rugged clothing designed for hardworking people. From construction sites to farms, Carhartt has been the trusted choice for quality workwear that stands the test of time.
                        </p>
                    </div>
                    <div className="flex flex-col items-start justify-center">
                        <h1 className="text-2xl font-bold mb-4">Infos</h1>
                        <p>FAQ</p>
                        <p>Jobs</p>
                        <p>Contact</p>
                        <p>Backs</p>
                        <p>Backs</p>
                    </div>
                </div>
                <div className="text-stone-300 text-xl py-2 px-4">
                    <p>© Copyright Carhortt 2025 - All rights reserved</p>
                </div>
            </div>
        </div>
    )
}

export default Footer;