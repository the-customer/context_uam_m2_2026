import { useCart } from "../context/CartContext";

export default function Cart() {
    const products = [
        { id:1, name: "Laptop", price: 1900 },
        { id:2, name: "Airpods", price: 450.99 },
        { id:3, name: "Mouse", price: 5.89 },
    ];
    const { addItem } = useCart();
  return (
    <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
            {products.map(product => (
                <div key={product.id} className="bg-white p-4 rounded-lg shadow-md">
                    <h3 className="text-lg font-semibold">{product.name}</h3>
                    <p className="text-gray-600">${product.price.toFixed(2)}</p>
                    <button
                        onClick={() => addItem(product)}
                        className="mt-2 bg-red-400 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors"
                    >
                        Add to Cart
                    </button>
                </div>
            ))

            }

        </div>
  )
}
