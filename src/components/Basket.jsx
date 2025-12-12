import { useSelector, useDispatch } from 'react-redux'
import products from '../../client_utils/sample_json/products_sample.json'
import { updateQuantity, removeAll } from '../store/basketSlice'
import { useState } from 'react'

export default function Basket({ onContinueShopping }) {
  const items = useSelector(state => state.basket.items)
  const dispatch = useDispatch()
  const [cardNumber, setCardNumber] = useState('')

  const totalPrice = items.reduce((sum, i) => {
    const p = products.find(prod => prod.sku === i.sku)
    return sum + i.quantity * p.price
  }, 0).toFixed(2)

  const handleQtyChange = (sku, value) => {
    dispatch(updateQuantity({ sku, quantity: Number(value) }))
  }

  const validCard = /^\d{16}$/.test(cardNumber)

  const handleCheckout = () => {
    alert("Checkout successful!"); // o un console.log
  };

  return (
    <div className="basket-container">
        <header className="header">
            Basket Items: {items.reduce((sum, i) => sum + i.quantity, 0)}
        </header>

        {items.map(i => {
            const p = products.find(prod => prod.sku === i.sku);
            return (
            <div key={i.sku} className="basket-item">
                <div>
                    <div className="product-name">{p.name}</div>
                    <div className="product-price">Unit Price: ${p.price.toFixed(2)}</div>
                    <div>Total: ${(i.quantity * p.price).toFixed(2)}</div>
                </div>

                <div>
                    <select
                        value={i.quantity}
                        onChange={e => handleQtyChange(i.sku, e.target.value)}
                    >
                        {Array.from({ length: p.basketLimit }, (_, idx) => idx + 1).map(n => (
                            <option key={n} value={n}>{n}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <button
                        className="remove-button"
                        onClick={() => dispatch(removeAll(i.sku))}
                    >
                        Remove All
                    </button>
                </div>
            </div>
            );
        })}

        <div className="basket-total">Total Price: ${totalPrice}</div>

        <div className="credit-card-container">
            <label className="credit-card-label">Credit Card Number:</label>
            <input
                className="credit-card-input"
                value={cardNumber}
                onChange={e => setCardNumber(e.target.value)}
            />
            {!validCard && cardNumber.length > 0 && (
                <span className="credit-card-error">Invalid card</span>
            )}
        </div>


        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button
                className="add-button"
                disabled={!validCard || items.length === 0}
                onClick={handleCheckout}>
                Checkout
            </button>
            <button className="remove-button" onClick={onContinueShopping}>
                Continue Shopping
            </button>
        </div>
    </div>

  )
}
