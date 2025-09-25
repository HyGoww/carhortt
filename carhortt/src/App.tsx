
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/Homepage'
import Product from './pages/Product'

function App() {

  return (
    <BrowserRouter>
      <div>
        <div className="fixed top-22 left-4 bg-black text-white p-2 rounded z-50">
          <p className="block sm:hidden">XS (Mobile)</p>
          <p className="hidden sm:block md:hidden">SM (Tablette petite)</p>
          <p className="hidden md:block lg:hidden">MD (Tablette)</p>
          <p className="hidden lg:block xl:hidden">LG (Desktop petit)</p>
          <p className="hidden xl:block 2xl:hidden">XL (Desktop)</p>
          <p className="hidden 2xl:block">2XL (Très grand écran)</p>
        </div>
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product" element={<Product />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
