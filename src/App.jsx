import { useState } from 'react'
import ProductList from './components/ProductList'
import Basket from './components/Basket'
import './styles.css';

export default function App() {
  const [view, setView] = useState('products') // 'products' | 'basket'

  return (
    <div className="p-4 max-w-4xl mx-auto">
      {view === 'products' && <ProductList onCheckoutClick={() => setView('basket')} />}
      {view === 'basket' && <Basket onContinueShopping={() => setView('products')} />}
    </div>
  )
}

