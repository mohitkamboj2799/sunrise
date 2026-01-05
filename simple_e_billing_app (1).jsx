import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SunriseTechEBilling() {
  const [customer, setCustomer] = useState("");
  const [gstin, setGstin] = useState("");
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [qty, setQty] = useState(1);

  const addItem = () => {
    if (!name || !price || qty <= 0) return;
    setItems([...items, { name, price: Number(price), qty }]);
    setName("");
    setPrice("");
    setQty(1);
  };

  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const cgst = subtotal * 0.09;
  const sgst = subtotal * 0.09;
  const total = subtotal + cgst + sgst;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-2">Sunrise Tech</h1>
      <p className="text-center text-gray-600 mb-6">
        Solar Installation & Services | GST Invoice
      </p>

      <Card className="mb-6">
        <CardContent className="p-4 space-y-3">
          <input
            className="border p-2 w-full"
            placeholder="Customer Name"
            value={customer}
            onChange={(e) => setCustomer(e.target.value)}
          />
          <input
            className="border p-2 w-full"
            placeholder="Customer GSTIN (optional)"
            value={gstin}
            onChange={(e) => setGstin(e.target.value)}
          />
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardContent className="p-4 space-y-3">
          <h2 className="font-semibold text-lg">Add Service / Item</h2>
          <input
            className="border p-2 w-full"
            placeholder="Service / Item name (e.g. Solar Panel Installation)"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className="border p-2 w-full"
            placeholder="Rate"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <input
            className="border p-2 w-full"
            placeholder="Quantity"
            type="number"
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
          />
          <Button onClick={addItem}>Add Item</Button>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <h2 className="text-xl font-semibold mb-3">GST Invoice</h2>

          {items.length === 0 && (
            <p className="text-gray-500">No items added</p>
          )}

          {items.map((item, idx) => (
            <div key={idx} className="flex justify-between items-center mb-2">
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-gray-600">
                  ₹{item.price} × {item.qty}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span>₹{item.price * item.qty}</span>
                <button
                  className="text-red-500 text-sm"
                  onClick={() => removeItem(idx)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <hr className="my-3" />

          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>CGST (9%)</span>
            <span>₹{cgst.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>SGST (9%)</span>
            <span>₹{sgst.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-bold text-lg mt-2">
            <span>Total Amount</span>
            <span>₹{total.toFixed(2)}</span>
          </div>

          <p className="text-sm text-gray-600 mt-4">
            This is a computer generated GST invoice.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
