import { useCallback, useEffect, useMemo, useState } from 'react'
import { products } from '../data/products'

const STORAGE_KEY = 'the-useless-cart-v1'
type Cart = Record<string, number>

function readCart(): Cart {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as Record<string, unknown>
    return Object.fromEntries(Object.entries(parsed).filter(([id, qty]) =>
      products.some((product) => product.id === id) && Number.isInteger(qty) && Number(qty) > 0,
    )) as Cart
  } catch {
    return {}
  }
}

export function useCart() {
  const [items, setItems] = useState<Cart>(readCart)
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // The cart still works for this visit when browser storage is unavailable.
    }
  }, [items])

  const count = useMemo(() => Object.values(items).reduce((sum, quantity) => sum + quantity, 0), [items])
  const subtotal = useMemo(() => products.reduce((sum, product) => sum + product.price * (items[product.id] ?? 0), 0), [items])
  const add = useCallback((id: string) => setItems((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 })), [])
  const decrease = useCallback((id: string) => setItems((current) => {
    const next = { ...current }
    if ((next[id] ?? 0) <= 1) delete next[id]
    else next[id] -= 1
    return next
  }), [])
  const remove = useCallback((id: string) => setItems((current) => {
    const next = { ...current }
    delete next[id]
    return next
  }), [])
  const clear = useCallback(() => setItems({}), [])
  return { items, count, subtotal, add, decrease, remove, clear }
}
