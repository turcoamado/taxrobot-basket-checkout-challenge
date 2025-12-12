import { useSelector, useDispatch } from 'react-redux'
import products from '../../client_utils/sample_json/products_sample.json'
import { addItem, removeItem } from '../store/basketSlice'

export default function ProductList({ onCheckoutClick }) {
  const items = useSelector(state => state.basket.items)
  const dispatch = useDispatch()

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0)
  const totalPrice = items.reduce((sum, i) => {
    const p = products.find(prod => prod.sku === i.sku)
    return sum + i.quantity * p.price
  }, 0).toFixed(2)

  return (
    <div className="basket-container">
        <header className="header flex justify-between mb-4">
            <div onClick={onCheckoutClick} style={{ cursor: 'pointer' }}>
            Basket Items: {totalItems}
            </div>
            <div onClick={onCheckoutClick} style={{ cursor: 'pointer' }}>
            Total Price: ${totalPrice}
            </div>
        </header>

        <div className="product-list-container">
            {products.map(p => {
            const basketItem = items.find(i => i.sku === p.sku);
            const qty = basketItem ? basketItem.quantity : 0;
            return (
                <div key={p.sku} className="basket-item">
                <div>
                    <div className="product-name">{p.name}</div>
                    <div className="product-description">{p.description}</div>
                    <div className="product-price">${p.price.toFixed(2)}</div>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                    className="add-button"
                    onClick={() => dispatch(addItem(p.sku))}
                    disabled={qty >= p.basketLimit}
                    >
                    Add
                    </button>
                    <button
                    className="remove-button"
                    onClick={() => dispatch(removeItem(p.sku))}
                    disabled={qty <= 0}
                    >
                    Remove
                    </button>
                </div>
                </div>
            );
            })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
            <button className="add-button" onClick={onCheckoutClick}>
            Proceed to Checkout
            </button>
        </div>
    </div>

  )
}
