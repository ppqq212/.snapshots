import React, { useState } from 'react';
import { ShoppingCart, X, Search, Heart, Package, TrendingUp, Users, DollarSign, Star } from 'lucide-react';

export default function EcommercePlatform() {
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [currentFilter, setCurrentFilter] = useState('all');
  const [showCart, setShowCart] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [adminTab, setAdminTab] = useState('products');
  const [orderHistory, setOrderHistory] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [customerInfo, setCustomerInfo] = useState({
    name: '', phone: '', email: '', address: '', city: '', zipCode: ''
  });

  const [products, setProducts] = useState([
    { 
      id: 1, 
      name: 'SP2 空彈殼 透明款 1.0-1.8ml', 
      brand: 'SP2', 
      costPrice: 165, 
      sellPrice: 255, 
      stock: 150, 
      sold: 234, 
      alibaba1688: 'https://detail.1688.com/offer/944026827518.html', 
      rating: 4.8, 
      reviews: 45, 
      badge: '熱銷',
      image: 'https://images.unsplash.com/photo-1590508144888-b54b8e2b1d46?w=400&h=400&fit=crop'
    },
    { 
      id: 2, 
      name: '悅刻五代霧化芯套組 陶瓷芯', 
      brand: '悅刻', 
      costPrice: 165, 
      sellPrice: 270, 
      stock: 120, 
      sold: 189, 
      alibaba1688: 'https://detail.1688.com/offer/example1.html', 
      rating: 4.9, 
      reviews: 67, 
      badge: '新品',
      image: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=400&h=400&fit=crop'
    },
    { 
      id: 3, 
      name: '通用空彈殼 五代六代通用', 
      brand: '通用', 
      costPrice: 135, 
      sellPrice: 225, 
      stock: 200, 
      sold: 456, 
      alibaba1688: 'https://detail.1688.com/offer/example2.html', 
      rating: 4.7, 
      reviews: 123,
      image: 'https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?w=400&h=400&fit=crop'
    },
    { 
      id: 4, 
      name: 'SP2 跨境塑膠配件 五六代', 
      brand: 'SP2', 
      costPrice: 135, 
      sellPrice: 210, 
      stock: 180, 
      sold: 312, 
      alibaba1688: 'https://detail.1688.com/offer/example3.html', 
      rating: 4.6, 
      reviews: 89,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop'
    },
    { 
      id: 5, 
      name: '悅刻通用 1.8-3.0ML 陶瓷霧化', 
      brand: '悅刻', 
      costPrice: 135, 
      sellPrice: 240, 
      stock: 95, 
      sold: 267, 
      alibaba1688: 'https://detail.1688.com/offer/example4.html', 
      rating: 4.9, 
      reviews: 78, 
      badge: '推薦',
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop'
    },
    { 
      id: 6, 
      name: '五金塑膠配件 五代六代核芯', 
      brand: '通用', 
      costPrice: 105, 
      sellPrice: 180, 
      stock: 250, 
      sold: 523, 
      alibaba1688: 'https://detail.1688.com/offer/example5.html', 
      rating: 4.5, 
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop'
    },
    { 
      id: 7, 
      name: 'SP2 塑膠殼 古代套桿配件', 
      brand: 'SP2', 
      costPrice: 105, 
      sellPrice: 195, 
      stock: 140, 
      sold: 198, 
      alibaba1688: 'https://detail.1688.com/offer/example6.html', 
      rating: 4.4, 
      reviews: 45,
      image: 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=400&h=400&fit=crop'
    },
    { 
      id: 8, 
      name: '悅刻六代核芯 霧化配件套組', 
      brand: '悅刻', 
      costPrice: 105, 
      sellPrice: 195, 
      stock: 110, 
      sold: 234, 
      alibaba1688: 'https://detail.1688.com/offer/example7.html', 
      rating: 4.7, 
      reviews: 92,
      image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=400&fit=crop'
    },
    { 
      id: 9, 
      name: '通用五六代套桿 56套桿霧化', 
      brand: '通用', 
      costPrice: 105, 
      sellPrice: 180, 
      stock: 300, 
      sold: 678, 
      alibaba1688: 'https://detail.1688.com/offer/example8.html', 
      rating: 4.6, 
      reviews: 201,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop'
    },
    { 
      id: 10, 
      name: 'SP2 五代空彈 外殼塑膠配件', 
      brand: 'SP2', 
      costPrice: 105, 
      sellPrice: 195, 
      stock: 160, 
      sold: 345, 
      alibaba1688: 'https://detail.1688.com/offer/example9.html', 
      rating: 4.5, 
      reviews: 67,
      image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400&h=400&fit=crop'
    },
    { 
      id: 11, 
      name: '悅刻四代五代通用霧化芯', 
      brand: '悅刻', 
      costPrice: 120, 
      sellPrice: 210, 
      stock: 180, 
      sold: 412, 
      alibaba1688: 'https://detail.1688.com/offer/example10.html', 
      rating: 4.8, 
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&h=400&fit=crop'
    },
    { 
      id: 12, 
      name: 'SP2 Pro 增強版空彈殼', 
      brand: 'SP2', 
      costPrice: 150, 
      sellPrice: 255, 
      stock: 95, 
      sold: 289, 
      alibaba1688: 'https://detail.1688.com/offer/example11.html', 
      rating: 4.9, 
      reviews: 98,
      badge: '新品',
      image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&h=400&fit=crop'
    }
  ]);

  const stats = {
    totalRevenue: orderHistory.reduce((sum, order) => sum + order.totalSell, 0),
    totalProfit: orderHistory.reduce((sum, order) => sum + order.profit, 0),
    totalOrders: orderHistory.length,
    totalCustomers: customers.length
  };

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? {...item, quantity: item.quantity + 1} : item));
    } else {
      setCart([...cart, {...product, quantity: 1}]);
    }
  };

  const updateQuantity = (id, change) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + change;
        return newQty > 0 ? {...item, quantity: newQty} : null;
      }
      return item;
    }).filter(Boolean));
  };

  const filteredProducts = products.filter(p => {
    const matchFilter = currentFilter === 'all' || p.brand === currentFilter;
    const matchSearch = searchTerm === '' || p.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchFilter && matchSearch;
  });

  const processCheckout = () => {
    if (cart.length === 0) return alert('購物袋是空的');
    const totalSell = cart.reduce((sum, item) => sum + (item.sellPrice * item.quantity), 0);
    const totalCost = cart.reduce((sum, item) => sum + (item.costPrice * item.quantity), 0);
    const order = {
      orderId: 'ORD' + Date.now(),
      date: new Date().toLocaleString('zh-TW'),
      items: cart,
      totalSell,
      totalCost,
      profit: totalSell - totalCost,
      status: 'pending',
      customer: customerInfo
    };
    setOrderHistory([order, ...orderHistory]);
    if (!customers.find(c => c.email === customerInfo.email)) {
      setCustomers([...customers, {...customerInfo, id: 'CUST' + Date.now(), joinDate: new Date().toLocaleDateString('zh-TW'), totalOrders: 1, totalSpent: totalSell}]);
    }
    cart.forEach((item, index) => {
      setTimeout(() => window.open(item.alibaba1688, '_blank'), index * 500);
    });
    alert('✅ 訂單已建立！\n訂單編號: ' + order.orderId + '\n總金額: NT$ ' + totalSell.toLocaleString() + '\n預估利潤: NT$ ' + order.profit.toLocaleString() + '\n\n請在開啟的1688頁面完成採購');
    setCart([]);
    setShowCart(false);
    setCheckoutStep(1);
  };

  const updateProduct = (id, field, value) => {
    setProducts(products.map(p => p.id === id ? {...p, [field]: parseFloat(value) || value} : p));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.sellPrice * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-lg z-50 border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-light tracking-widest">煙鬼 SMOKE GHOST</h1>
          <div className="flex items-center gap-4">
            <div className="hidden md:block relative">
              <input type="text" placeholder="搜尋商品..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-black" />
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            </div>
            <button onClick={() => setShowCart(true)} className="relative p-2 hover:bg-gray-100 rounded-lg">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && <span className="absolute -top-1 -right-1 bg-black text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">{cartCount}</span>}
            </button>
            <button onClick={() => setShowAdmin(true)} className="hidden md:block px-4 py-2 bg-black text-white text-xs tracking-wider hover:bg-gray-800 rounded-lg">後台管理</button>
          </div>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-6 text-center bg-gradient-to-b from-gray-100 to-white">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm tracking-widest text-gray-500 mb-6">PROFESSIONAL VAPE ACCESSORIES</p>
          <h2 className="text-6xl md:text-7xl font-light tracking-wider mb-8">煙鬼</h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-12">專業電子煙具配件供應商<br />SP2 · 悅刻 · 通用款 · 精品配件</p>
          <a href="#products" className="inline-block px-12 py-4 border border-black text-sm tracking-widest hover:bg-black hover:text-white transition-all duration-300">探索商品</a>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-sm tracking-widest text-gray-400 mb-8">COMPATIBLE BRANDS 兼容品牌</p>
          <div className="flex justify-center flex-wrap gap-8">
            {['SP2', '悅刻 RELX', '通用款', '五代/六代'].map(brand => (
              <div key={brand} className="px-8 py-4 border border-gray-200 hover:border-black transition-all hover:-translate-y-1">
                <span className="text-lg tracking-widest">{brand}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="products" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-light tracking-wider mb-4">精選商品</h3>
            <p className="text-sm tracking-widest text-gray-400">FEATURED PRODUCTS</p>
          </div>
          <div className="flex justify-center gap-4 mb-12 flex-wrap">
            {['all', 'SP2', '悅刻', '通用'].map(filter => (
              <button key={filter} onClick={() => setCurrentFilter(filter)} className={`px-6 py-3 text-sm tracking-wider transition ${currentFilter === filter ? 'bg-black text-white' : 'border border-gray-300 hover:border-black'}`}>
                {filter === 'all' ? '全部' : filter}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map(product => (
              <div key={product.id} className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="relative h-64 overflow-hidden bg-gray-100">
                  {product.badge && <div className="absolute top-4 left-4 bg-black text-white px-3 py-1 text-xs tracking-wider z-10">{product.badge}</div>}
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs tracking-widest text-gray-400 mb-2">{product.brand}</p>
                  <h4 className="text-sm mb-3 h-12 overflow-hidden leading-relaxed">{product.name}</h4>
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm">{product.rating}</span>
                    <span className="text-gray-300">|</span>
                    <span className="text-sm text-gray-500">已售 {product.sold}</span>
                  </div>
                  <div className="mb-4">
                    <span className="text-lg font-medium">NT$ {product.sellPrice}</span>
                    <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-1 rounded">賺 NT$ {product.sellPrice - product.costPrice}</span>
                  </div>
                  <button onClick={() => addToCart(product)} className="w-full py-3 border border-black text-sm tracking-wider hover:bg-black hover:text-white transition-all">加入購物袋</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {showCart && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowCart(false)} />
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-center mb-8 pb-6 border-b">
                <h3 className="text-xl tracking-wider">購物袋</h3>
                <button onClick={() => setShowCart(false)} className="hover:bg-gray-100 p-2 rounded-lg"><X className="w-6 h-6" /></button>
              </div>
              {cart.length === 0 ? (
                <div className="text-center py-20 text-gray-400">
                  <ShoppingCart className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p>購物袋是空的</p>
                </div>
              ) : (
                <>
                  <div className="space-y-6 mb-8">
                    {cart.map(item => (
                      <div key={item.id} className="flex gap-4 pb-6 border-b">
                        <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
                        <div className="flex-1">
                          <p className="text-xs text-gray-400 mb-1">{item.brand}</p>
                          <p className="text-sm mb-2">{item.name}</p>
                          <p className="text-sm font-medium mb-3">NT$ {item.sellPrice}</p>
                          <div className="flex items-center gap-4">
                            <button onClick={() => updateQuantity(item.id, -1)} className="w-8 h-8 border border-black hover:bg-black hover:text-white">-</button>
                            <span className="w-8 text-center">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)} className="w-8 h-8 border border-black hover:bg-black hover:text-white">+</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="border-t pt-6 mb-6">
                    <div className="flex justify-between text-lg mb-6">
                      <span>總計</span>
                      <span className="font-medium">NT$ {cartTotal.toLocaleString()}</span>
                    </div>
                    {checkoutStep === 1 && <button onClick={() => setCheckoutStep(2)} className="w-full py-4 bg-black text-white text-sm tracking-widest hover:bg-gray-800">前往結帳</button>}
                    {checkoutStep === 2 && (
                      <div className="space-y-4">
                        <input type="text" placeholder="姓名" value={customerInfo.name} onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})} className="w-full px-4 py-3 border rounded-lg text-sm focus:outline-none focus:border-black" />
                        <input type="tel" placeholder="電話" value={customerInfo.phone} onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})} className="w-full px-4 py-3 border rounded-lg text-sm focus:outline-none focus:border-black" />
                        <input type="email" placeholder="Email" value={customerInfo.email} onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})} className="w-full px-4 py-3 border rounded-lg text-sm focus:outline-none focus:border-black" />
                        <input type="text" placeholder="地址" value={customerInfo.address} onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})} className="w-full px-4 py-3 border rounded-lg text-sm focus:outline-none focus:border-black" />
                        <button onClick={processCheckout} className="w-full py-4 bg-black text-white text-sm tracking-widest hover:bg-gray-800">確認訂單並前往1688採購</button>
                        <button onClick={() => setCheckoutStep(1)} className="w-full py-3 text-sm text-gray-600 hover:text-black">返回</button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {showAdmin && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="absolute inset-0 bg-black/70" onClick={() => setShowAdmin(false)} />
          <div className="relative min-h-screen flex items-center justify-center p-6">
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-7xl max-h-[90vh] overflow-hidden flex flex-col">
              <div className="p-8 border-b flex justify-between items-center">
                <h3 className="text-2xl font-light tracking-wider">後台管理系統</h3>
                <button onClick={() => setShowAdmin(false)} className="hover:bg-gray-100 p-2 rounded-lg"><X className="w-6 h-6" /></button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-8 bg-gray-50">
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                  <DollarSign className="w-8 h-8 text-green-600 mb-2" />
                  <p className="text-2xl font-semibold mb-1">NT$ {stats.totalRevenue.toLocaleString()}</p>
                  <p className="text-sm text-gray-500">總營收</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                  <TrendingUp className="w-8 h-8 text-blue-600 mb-2" />
                  <p className="text-2xl font-semibold mb-1">NT$ {stats.totalProfit.toLocaleString()}</p>
                  <p className="text-sm text-gray-500">總利潤</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                  <Package className="w-8 h-8 text-purple-600 mb-2" />
                  <p className="text-2xl font-semibold mb-1">{stats.totalOrders}</p>
                  <p className="text-sm text-gray-500">訂單數</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                  <Users className="w-8 h-8 text-orange-600 mb-2" />
                  <p className="text-2xl font-semibold mb-1">{stats.totalCustomers}</p>
                  <p className="text-sm text-gray-500">客戶數</p>
                </div>
              </div>
              <div className="flex gap-2 px-8 border-b">
                <button onClick={() => setAdminTab('products')} className={`px-6 py-3 text-sm border-b-2 ${adminTab === 'products' ? 'border-black' : 'border-transparent'}`}>商品管理</button>
                <button onClick={() => setAdminTab('orders')} className={`px-6 py-3 text-sm border-b-2 ${adminTab === 'orders' ? 'border-black' : 'border-transparent'}`}>訂單管理</button>
              </div>
              <div className="flex-1 overflow-y-auto p-8">
                {adminTab === 'products' && (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-4 px-2 text-sm">商品圖片</th>
                          <th className="text-left py-4 px-2 text-sm">商品名稱</th>
                          <th className="text-left py-4 px-2 text-sm">品牌</th>
                          <th className="text-left py-4 px-2 text-sm">成本</th>
                          <th className="text-left py-4 px-2 text-sm">售價</th>
                          <th className="text-left py-4 px-2 text-sm">利潤</th>
                          <th className="text-left py-4 px-2 text-sm">庫存</th>
                        </tr>
                      </thead>
                      <tbody>
                        {products.map(product => (
                          <tr key={product.id} className="border-b hover:bg-gray-50">
                            <td className="py-4 px-2">
                              <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded" />
                            </td>
                            <td className="py-4 px-2 text-sm">{product.name}</td>
                            <td className="py-4 px-2 text-sm">{product.brand}</td>
                            <td className="py-4 px-2"><input type="number" value={product.costPrice} onChange={(e) => updateProduct(product.id, 'costPrice', e.target.value)} className="w-24 px-2 py-1 border rounded text-sm" /></td>
                            <td className="py-4 px-2"><input type="number" value={product.sellPrice} onChange={(e) => updateProduct(product.id, 'sellPrice', e.target.value)} className="w-24 px-2 py-1 border rounded text-sm" /></td>
                            <td className="py-4 px-2 text-sm text-green-600 font-medium">NT$ {product.sellPrice - product.costPrice}</td>
                            <td className="py-4 px-2"><input type="number" value={product.stock} onChange={(e) => updateProduct(product.id, 'stock', e.target.value)} className="w-20 px-2 py-1 border rounded text-sm" /></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {adminTab === 'orders' && (
                  <div>
                    {orderHistory.length === 0 ? (
                      <div className="text-center py-20 text-gray-400"><Package className="w-16 h-16 mx-auto mb-4 opacity-50" /><p>暫無訂單</p></div>
                    ) : (
                      <div className="space-y-4">
                        {orderHistory.map(order => (
                          <div key={order.orderId} className="border rounded-lg p-6 bg-white">
                            <div className="flex justify-between mb-4">
                              <div>
                                <p className="font-medium">{order.orderId}</p>
                                <p className="text-sm text-gray-500">{order.date}</p>
                              </div>
                              <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs rounded">待處理</span>
                            </div>
                            <div className="grid grid-cols-3 gap-4 text