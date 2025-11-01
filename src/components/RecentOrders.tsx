export default function RecentOrders() {
  const orders = [
    {
      id: 1,
      product: 'Taste of the Wild Formula Finder',
      customer: '2,072',
      productId: '$28,672.36',
      quantity: 'X1',
      price: '$28,672.36',
      status: 'Delivered',
      image: 'https://images.unsplash.com/photo-1589652717521-10c0d092dea9?w=100&h=100&fit=crop'
    },
    {
      id: 2,
      product: 'Prodon Plaqueoff Dental Bites Dog, 150 G',
      customer: '2,072',
      productId: '$28,672.36',
      quantity: 'X2',
      price: '$28,672.36',
      status: 'Delivered',
      image: 'https://images.unsplash.com/photo-1560807707-8cc77767d783?w=100&h=100&fit=crop'
    },
    {
      id: 3,
      product: "Zuke's Lil' Links Healthy Little Sausage Links for Dogs...",
      customer: '2,072',
      productId: '$28,672.36',
      quantity: 'X1',
      price: '$28,672.36',
      status: 'Delivered',
      image: 'https://images.unsplash.com/photo-1585664811087-47f65abbad64?w=100&h=100&fit=crop'
    },
    {
      id: 4,
      product: 'Rachael Ray Nutrish Grain Free Chicken Drumstick...',
      customer: '2,072',
      productId: '$28,672.36',
      quantity: 'X3',
      price: '$28,672.36',
      status: 'Delivered',
      image: 'https://images.unsplash.com/photo-1563291074-2bf8677ac0e5?w=100&h=100&fit=crop'
    },
    {
      id: 5,
      product: 'Fruitables Dog Treats Sweet Potato & Pecan Flavor',
      customer: '2,072',
      productId: '$28,672.36',
      quantity: 'X2',
      price: '$28,672.36',
      status: 'Delivered',
      image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=100&h=100&fit=crop'
    }
  ];

  return (
    <div className="bg-[#1a1f2e] border border-gray-800 rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-white font-semibold text-lg">Recent orders</h3>
        <button className="text-blue-400 hover:text-blue-300 text-sm">
          View all →
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-800">
              <th className="text-left text-gray-400 text-xs font-medium uppercase pb-4">Product</th>
              <th className="text-left text-gray-400 text-xs font-medium uppercase pb-4">Customer</th>
              <th className="text-left text-gray-400 text-xs font-medium uppercase pb-4">Product ID</th>
              <th className="text-left text-gray-400 text-xs font-medium uppercase pb-4">Quantity</th>
              <th className="text-left text-gray-400 text-xs font-medium uppercase pb-4">Price</th>
              <th className="text-left text-gray-400 text-xs font-medium uppercase pb-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-gray-800/50 hover:bg-[#252d3f] transition-colors">
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={order.image}
                      alt={order.product}
                      className="w-10 h-10 rounded-lg object-cover"
                    />
                    <span className="text-gray-300 text-sm max-w-xs truncate">{order.product}</span>
                  </div>
                </td>
                <td className="py-4 text-gray-300 text-sm">{order.customer}</td>
                <td className="py-4 text-gray-300 text-sm">{order.productId}</td>
                <td className="py-4 text-gray-300 text-sm">{order.quantity}</td>
                <td className="py-4 text-gray-300 text-sm">{order.price}</td>
                <td className="py-4">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
