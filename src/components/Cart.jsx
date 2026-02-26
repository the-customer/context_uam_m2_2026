import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Cart() {
    const { items, getTotal, updateQuantity,  removeItem } = useCart();
  return (
    <div className="bg-white rounded-lg shadow-md p-4">
            <h2 className="text-xl font-bold mb-4">Shopping Cart</h2>
            <div className="space-y-4">
                {items.map(item => (
                    <div className="flex items-center justify-between border-b pb-2">
                        <div>
                            <h3 className="font-semibold">{item.name}</h3>
                            <p className="text-gray-600">${item.price.toFixed(2)}</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => updateQuantity(item.id,item.quantity-1)}
                                className="p-1 hover:bg-gray-100 rounded"
                            >
                                <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-8 text-center">{item.quantity}</span>
                            <button
                                onClick={() => updateQuantity(item.id,item.quantity+1)}
                                className="p-1 hover:bg-gray-100 rounded"
                            >
                                <Plus className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => removeItem(item.id)}
                                className="p-1 text-red-500 hover:bg-red-50 rounded"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                ))
                }
            </div>
            <div className="mt-4 text-right">
                <p className="text-lg font-bold">
                    Total: ${getTotal()}
                </p>
            </div>
        </div>
  )
}
