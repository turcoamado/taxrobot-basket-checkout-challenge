import { createSlice } from '@reduxjs/toolkit'
import products from '../../client_utils/sample_json/products_sample.json'

const initialState = {
  items: [] // { sku, quantity }
}

const basketSlice = createSlice({
  name: 'basket',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const sku = action.payload
      const product = products.find(p => p.sku === sku)
      const item = state.items.find(i => i.sku === sku)
      if (item) {
        if (item.quantity < product.basketLimit) {
          item.quantity += 1
        }
      } else {
        state.items.push({ sku, quantity: 1 })
      }
    },
    removeItem: (state, action) => {
      const sku = action.payload
      const item = state.items.find(i => i.sku === sku)
      if (item) {
        item.quantity -= 1
        if (item.quantity <= 0) {
          state.items = state.items.filter(i => i.sku !== sku)
        }
      }
    },
    updateQuantity: (state, action) => {
      const { sku, quantity } = action.payload
      const product = products.find(p => p.sku === sku)
      const item = state.items.find(i => i.sku === sku)
      if (item && quantity >= 1 && quantity <= product.basketLimit) {
        item.quantity = quantity
      }
    },
    removeAll: (state, action) => {
      state.items = state.items.filter(i => i.sku !== action.payload)
    }
  }
})

export const { addItem, removeItem, updateQuantity, removeAll } = basketSlice.actions
export default basketSlice.reducer
