import { useState, useEffect } from 'react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);


    useEffect(() => {
        // s'effectue après un scroll de 50px
        const handleScroll = () => {
            const scrollTop = window.scrollY;
            setIsScrolled(scrollTop > 50);
        };

        window.addEventListener('scroll', handleScroll);

        // clear levent listener
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <div className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled
            ? 'bg-white/90 backdrop-blur-md shadow-lg'
            : 'bg-black'
            }`}>
            <div className="p-4 text-2xl font-semibold">
                <nav className="flex gap-6 items-center justify-start">
                    <a href="/">
                        <img src="Carhartt-logo.png" alt="" className={`h-12 w-22 transition-all duration-300 ${isScrolled ? '' : 'invert'
                        }`} />
                    </a>

                    <div className="flex justify-between w-full">
                        <ul className='flex gap-4 items-center'>
                            <li>
                                <a href="/#presentation" className={`transition-colors duration-400 ${isScrolled
                                    ? 'text-stone-900 hover:text-stone-600'
                                    : 'text-white hover:text-stone-300'
                                    }`}>Presentation</a>
                            </li>
                            <li>
                                <a href="/#products" className={`transition-colors duration-400 ${isScrolled
                                    ? 'text-stone-900 hover:text-stone-600'
                                    : 'text-white hover:text-stone-300'
                                    }`}>Products</a>
                            </li>
                            <li>
                                <a href="/#collection" className={`transition-colors duration-400 ${isScrolled
                                    ? 'text-stone-900 hover:text-stone-600'
                                    : 'text-white hover:text-stone-300'
                                    }`}>New Collection</a>
                            </li>
                        </ul>
                        <div className='flex gap-4'>
                            <input placeholder='Search...' className={`px-4 py-2 rounded-lg border transition-all duration-300 ${isScrolled
                                ? 'border-gray-300 bg-white'
                                : 'border-white/50 bg-white/20 text-white placeholder-white/70'
                                }`} />
                                <a href=""><img src="account.png" alt="" className='w-14 h-14 invert' /></a>
                            
                        </div>

                    </div>
                </nav>
            </div>
        </div>
    )
}
export default Navbar;