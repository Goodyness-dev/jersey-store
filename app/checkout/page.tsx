"use client"
import { useCartStore } from "@/Store/cart-store"
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card"
import { Button } from "@/Components/ui/button"
import { CheckoutAction } from "./checkout-action"

export default function Checkout() {
  const { items, removeItem, addItem } = useCartStore()

  const total = items.reduce(
    (acc, item) => acc + Number(item.price) * item.quantity,
    0
  )

  if (total === 0 || items.length === 0) {
    return (
      <div>
        <h1>Your Cart is Empty</h1>
      </div>
    )
  }

  return (
    <div>
      <h1>Checkout</h1>
      <Card>
        <CardHeader>
          <CardTitle>Order Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <ul>
            {items.map((item, key) => (
              <li key={key} className="flex justify-between items-center py-2">
                <div>
                  <span>{item.name}</span>
                  <span className="ml-2">
                    ${(Number(item.price) * item.quantity / 100).toFixed(2)}
                  </span>
                </div>
                <div>
                  <Button variant="outline" onClick={() => removeItem(item.id)}>
                    -
                  </Button>
                  <span className="text-lg mx-2">{item.quantity}</span>
                  <Button
                    variant="outline"
                    onClick={() => addItem({ ...item, quantity: 1 })}
                  >
                    +
                  </Button>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t pt-2 text-lg font-semibold">
            Total: ${(total / 100).toFixed(2)}
          </div>
        </CardContent>
      </Card>

      <form action={CheckoutAction} className="max-w-md mx-auto mt-4">
        <input type="hidden" name="items" value={JSON.stringify(items)} />
        <Button type="submit" variant="default" className="w-full">
          Proceed to payment
        </Button>
      </form>

      <Button
        onClick={() => useCartStore.setState({ items: [] })}
        variant="default"
        className="w-full mt-2"
      >
        Clear Cart
      </Button>
    </div>
  )
}
