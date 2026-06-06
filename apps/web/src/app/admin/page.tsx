'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { mockOrders, mockProducts, mockCustomers, mockShippings, analyticsData, dashboardStats } from './data';

// Icons as SVG components
const Icons = {
  Dashboard: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
    </svg>
  ),
  ShoppingCart: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  ),
  Package: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  ),
  Truck: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
    </svg>
  ),
  Users: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  Chart: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  Menu: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  ),
  X: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
  ChevronDown: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  ),
  Search: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  ),
  Eye: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  ),
  Edit: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
  ),
  Check: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  ),
  ArrowUp: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
    </svg>
  ),
  ArrowDown: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
    </svg>
  ),
  Plus: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
    </svg>
  ),
  Filter: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
    </svg>
  ),
  Clock: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  MapPin: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
};

type Page = 'overview' | 'orders' | 'products' | 'shipping' | 'customers' | 'analytics';

const navItems = [
  { id: 'overview', label: 'Dashboard', icon: Icons.Dashboard },
  { id: 'orders', label: 'Orders', icon: Icons.ShoppingCart },
  { id: 'products', label: 'Products', icon: Icons.Package },
  { id: 'shipping', label: 'Shipping', icon: Icons.Truck },
  { id: 'customers', label: 'Customers', icon: Icons.Users },
  { id: 'analytics', label: 'Analytics', icon: Icons.Chart },
];

const statusColors: Record<string, string> = {
  pending: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  processing: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  shipped: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  delivered: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  cancelled: 'bg-red-500/20 text-red-400 border-red-500/30',
};

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function formatDateTime(dateStr: string): string {
  return new Date(dateStr).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export default function AdminDashboard() {
  const [currentPage, setCurrentPage] = useState<Page>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [orderFilter, setOrderFilter] = useState<string>('all');
  const [productView, setProductView] = useState<'grid' | 'list'>('grid');
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredOrders = orderFilter === 'all'
    ? mockOrders
    : mockOrders.filter(o => o.status === orderFilter);

  const filteredProducts = searchQuery
    ? mockProducts.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : mockProducts;

  const lowStockProducts = mockProducts.filter(p => p.stock < 20);

  // Close sidebar on route change for mobile
  useEffect(() => {
    setSidebarOpen(false);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'overview':
        return <OverviewPage
          onNavigate={setCurrentPage}
          stats={dashboardStats}
          orders={mockOrders.slice(0, 5)}
          lowStock={lowStockProducts}
        />;
      case 'orders':
        return (
          <OrdersPage
            orders={filteredOrders}
            filter={orderFilter}
            onFilterChange={setOrderFilter}
            onViewOrder={setSelectedOrder}
          />
        );
      case 'products':
        return (
          <ProductsPage
            products={filteredProducts}
            view={productView}
            onViewChange={setProductView}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        );
      case 'shipping':
        return <ShippingPage shippings={mockShippings} orders={mockOrders} />;
      case 'customers':
        return <CustomersPage customers={mockCustomers} orders={mockOrders} />;
      case 'analytics':
        return <AnalyticsPage data={analyticsData} stats={dashboardStats} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-charcoal">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-charcoal-dark border-b border-white/5 px-4 py-3 flex items-center justify-between">
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 text-alabaster/70 hover:text-alabaster transition-colors"
        >
          <Icons.Menu />
        </button>
        <h1 className="text-lg font-semibold text-alabaster font-display">AIRO Admin</h1>
        <div className="w-10" />
      </div>

      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 h-full w-64 bg-charcoal-dark border-r border-white/5 z-50
        transform transition-transform duration-300 ease-luxury-out
        lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-white/5">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-alabaster font-display tracking-tight">
                AIRO<span className="text-champagne-400"> Essentials</span>
              </h2>
              <button
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden p-1 text-alabaster/50 hover:text-alabaster transition-colors"
              >
                <Icons.X />
              </button>
            </div>
            <p className="text-xs text-alabaster/40 mt-1">Admin Dashboard</p>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id as Page)}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium
                  transition-all duration-300 ease-luxury-out
                  ${currentPage === item.id
                    ? 'bg-champagne-500/10 text-champagne-400 border border-champagne-500/20'
                    : 'text-alabaster/60 hover:text-alabaster hover:bg-white/5'
                  }
                `}
              >
                <item.icon />
                {item.label}
              </button>
            ))}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-white/5">
            <div className="bg-gradient-to-r from-champagne-500/10 to-champagne-600/10 rounded-xl p-4 border border-champagne-500/10">
              <p className="text-xs text-champagne-400 font-medium">Premium Plan</p>
              <p className="text-xs text-alabaster/40 mt-1">All features unlocked</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64 min-h-screen pt-16 lg:pt-0">
        <div className="p-4 lg:p-8">
          {renderPage()}
        </div>
      </main>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-charcoal-dark border border-white/10 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-alabaster font-display">Order Details</h3>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-2 text-alabaster/50 hover:text-alabaster transition-colors"
              >
                <Icons.X />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-alabaster/40 uppercase tracking-wider">Order ID</p>
                  <p className="text-alabaster font-medium mt-1">{selectedOrder.id}</p>
                </div>
                <div>
                  <p className="text-xs text-alabaster/40 uppercase tracking-wider">Status</p>
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border mt-1 ${statusColors[selectedOrder.status]}`}>
                    {selectedOrder.status.charAt(0).toUpperCase() + selectedOrder.status.slice(1)}
                  </span>
                </div>
                <div>
                  <p className="text-xs text-alabaster/40 uppercase tracking-wider">Customer</p>
                  <p className="text-alabaster font-medium mt-1">{selectedOrder.customerName}</p>
                </div>
                <div>
                  <p className="text-xs text-alabaster/40 uppercase tracking-wider">Date</p>
                  <p className="text-alabaster font-medium mt-1">{formatDate(selectedOrder.createdAt)}</p>
                </div>
              </div>

              <div>
                <p className="text-xs text-alabaster/40 uppercase tracking-wider mb-3">Items</p>
                <div className="space-y-3">
                  {selectedOrder.items.map((item: any, idx: number) => (
                    <div key={idx} className="flex items-center gap-4 bg-white/5 rounded-xl p-3">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-white/10">
                        <Image src={item.image} alt={item.name} width={48} height={48} className="object-cover" />
                      </div>
                      <div className="flex-1">
                        <p className="text-alabaster font-medium">{item.name}</p>
                        <p className="text-xs text-alabaster/50">Qty: {item.quantity} × {formatCurrency(item.price)}</p>
                      </div>
                      <p className="text-alabaster font-medium">{formatCurrency(item.quantity * item.price)}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/5 pt-4">
                <div className="flex justify-between items-center">
                  <p className="text-alabaster/60">Total</p>
                  <p className="text-xl font-semibold text-champagne-400">{formatCurrency(selectedOrder.total)}</p>
                </div>
              </div>

              <div>
                <p className="text-xs text-alabaster/40 uppercase tracking-wider mb-2">Shipping Address</p>
                <p className="text-alabaster/80">{selectedOrder.shippingAddress}</p>
              </div>

              <div className="flex gap-3">
                <button className="flex-1 bg-champagne-500 hover:bg-champagne-600 text-charcoal font-medium py-3 px-4 rounded-xl transition-colors">
                  Update Status
                </button>
                <button className="flex-1 bg-white/10 hover:bg-white/20 text-alabaster font-medium py-3 px-4 rounded-xl transition-colors">
                  Print Invoice
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Overview Page Component
function OverviewPage({ onNavigate, stats, orders, lowStock }: {
  onNavigate: (page: Page) => void;
  stats: any;
  orders: any[];
  lowStock: any[];
}) {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-alabaster font-display">Dashboard</h1>
          <p className="text-alabaster/50 mt-1">Welcome back! Here&apos;s your store overview.</p>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-alabaster/60">Live</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <StatCard
          title="Total Orders"
          value={stats.totalOrders.toLocaleString()}
          change="+12.5%"
          positive
          icon={<Icons.ShoppingCart />}
        />
        <StatCard
          title="Revenue"
          value={formatCurrency(stats.totalRevenue)}
          change="+8.2%"
          positive
          icon={<span className="text-champagne-400">₹</span>}
        />
        <StatCard
          title="Pending Orders"
          value={stats.pendingOrders}
          change="-3"
          positive={false}
          icon={<Icons.Clock />}
        />
        <StatCard
          title="Low Stock"
          value={stats.lowStockProducts}
          label="Products"
          onClick={() => onNavigate('products')}
          icon={<Icons.Package />}
        />
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-charcoal-dark rounded-2xl border border-white/5 overflow-hidden">
          <div className="p-5 border-b border-white/5 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-alabaster font-display">Recent Orders</h2>
            <button
              onClick={() => onNavigate('orders')}
              className="text-sm text-champagne-400 hover:text-champagne-300 transition-colors"
            >
              View All →
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-white/5">
                <tr>
                  <th className="text-left text-xs font-medium text-alabaster/40 uppercase tracking-wider px-5 py-3">Order</th>
                  <th className="text-left text-xs font-medium text-alabaster/40 uppercase tracking-wider px-5 py-3">Customer</th>
                  <th className="text-left text-xs font-medium text-alabaster/40 uppercase tracking-wider px-5 py-3">Status</th>
                  <th className="text-left text-xs font-medium text-alabaster/40 uppercase tracking-wider px-5 py-3">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-5 py-4">
                      <p className="text-alabaster font-medium">{order.id}</p>
                      <p className="text-xs text-alabaster/40 mt-0.5">{formatDate(order.createdAt)}</p>
                    </td>
                    <td className="px-5 py-4 text-alabaster/80">{order.customerName}</td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${statusColors[order.status]}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-champagne-400 font-medium">{formatCurrency(order.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock Alert */}
        <div className="bg-charcoal-dark rounded-2xl border border-white/5 overflow-hidden">
          <div className="p-5 border-b border-white/5 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-alabaster font-display">Low Stock Alert</h2>
            <span className="w-2 h-2 rounded-full bg-amber-500" />
          </div>
          <div className="p-5 space-y-4">
            {lowStock.map((product) => (
              <div key={product.id} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg overflow-hidden bg-white/10">
                  <Image src={product.image} alt={product.name} width={40} height={40} className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-alabaster text-sm font-medium truncate">{product.name}</p>
                  <p className="text-xs text-amber-400">{product.stock} left</p>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-white/5">
            <button
              onClick={() => onNavigate('products')}
              className="w-full text-center text-sm text-champagne-400 hover:text-champagne-300 transition-colors"
            >
              Manage Inventory →
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <QuickAction
          title="New Order"
          description="Process a new order"
          onClick={() => onNavigate('orders')}
          icon={<Icons.Plus />}
        />
        <QuickAction
          title="Add Product"
          description="Add new inventory"
          onClick={() => onNavigate('products')}
          icon={<Icons.Package />}
        />
        <QuickAction
          title="Track Shipment"
          description="View shipping status"
          onClick={() => onNavigate('shipping')}
          icon={<Icons.Truck />}
        />
        <QuickAction
          title="View Reports"
          description="Analytics & insights"
          onClick={() => onNavigate('analytics')}
          icon={<Icons.Chart />}
        />
      </div>
    </div>
  );
}

function StatCard({ title, value, change, positive, label, onClick, icon }: any) {
  return (
    <div
      className={`bg-charcoal-dark rounded-2xl border border-white/5 p-5 ${onClick ? 'cursor-pointer hover:border-champagne-500/30 transition-colors' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div className="text-alabaster/40">{icon}</div>
        {change && (
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${positive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
            {change}
          </span>
        )}
      </div>
      <p className="text-2xl lg:text-3xl font-semibold text-alabaster mt-4 font-display">{value}</p>
      <p className="text-sm text-alabaster/50 mt-1">{title}</p>
      {label && <p className="text-xs text-alabaster/30 mt-1">{label}</p>}
    </div>
  );
}

function QuickAction({ title, description, onClick, icon }: any) {
  return (
    <button
      onClick={onClick}
      className="bg-charcoal-dark rounded-2xl border border-white/5 p-5 text-left hover:border-champagne-500/30 hover:bg-white/5 transition-all group"
    >
      <div className="text-champagne-400 mb-3 group-hover:scale-110 transition-transform">{icon}</div>
      <p className="text-alabaster font-medium">{title}</p>
      <p className="text-xs text-alabaster/40 mt-1">{description}</p>
    </button>
  );
}

// Orders Page Component
function OrdersPage({ orders, filter, onFilterChange, onViewOrder }: any) {
  const filters = [
    { id: 'all', label: 'All Orders' },
    { id: 'pending', label: 'Pending' },
    { id: 'processing', label: 'Processing' },
    { id: 'shipped', label: 'Shipped' },
    { id: 'delivered', label: 'Delivered' },
    { id: 'cancelled', label: 'Cancelled' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-alabaster font-display">Orders</h1>
          <p className="text-alabaster/50 mt-1">Manage and track all customer orders</p>
        </div>
        <button className="flex items-center gap-2 bg-champagne-500 hover:bg-champagne-600 text-charcoal font-medium px-5 py-3 rounded-xl transition-colors">
          <Icons.Plus />
          New Order
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => onFilterChange(f.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              filter === f.id
                ? 'bg-champagne-500 text-charcoal'
                : 'bg-white/5 text-alabaster/60 hover:text-alabaster hover:bg-white/10'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Orders Table */}
      <div className="bg-charcoal-dark rounded-2xl border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/5">
              <tr>
                <th className="text-left text-xs font-medium text-alabaster/40 uppercase tracking-wider px-5 py-4">Order ID</th>
                <th className="text-left text-xs font-medium text-alabaster/40 uppercase tracking-wider px-5 py-4">Customer</th>
                <th className="text-left text-xs font-medium text-alabaster/40 uppercase tracking-wider px-5 py-4">Items</th>
                <th className="text-left text-xs font-medium text-alabaster/40 uppercase tracking-wider px-5 py-4">Total</th>
                <th className="text-left text-xs font-medium text-alabaster/40 uppercase tracking-wider px-5 py-4">Status</th>
                <th className="text-left text-xs font-medium text-alabaster/40 uppercase tracking-wider px-5 py-4">Date</th>
                <th className="text-left text-xs font-medium text-alabaster/40 uppercase tracking-wider px-5 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {orders.map((order: any) => (
                <tr key={order.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-5 py-4">
                    <p className="text-alabaster font-medium">{order.id}</p>
                    {order.trackingNumber && (
                      <p className="text-xs text-alabaster/40 mt-0.5">Tracking: {order.trackingNumber}</p>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-alabaster">{order.customerName}</p>
                    <p className="text-xs text-alabaster/40">{order.customerPhone}</p>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex -space-x-2">
                      {order.items.slice(0, 3).map((item: any, idx: number) => (
                        <div key={idx} className="w-8 h-8 rounded-full border-2 border-charcoal-dark overflow-hidden">
                          <Image src={item.image} alt={item.name} width={32} height={32} className="object-cover" />
                        </div>
                      ))}
                      {order.items.length > 3 && (
                        <div className="w-8 h-8 rounded-full bg-white/10 border-2 border-charcoal-dark flex items-center justify-center text-xs text-alabaster">
                          +{order.items.length - 3}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-4 text-champagne-400 font-medium">{formatCurrency(order.total)}</td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${statusColors[order.status]}`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-alabaster/60 text-sm">{formatDate(order.createdAt)}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onViewOrder(order)}
                        className="p-2 text-alabaster/50 hover:text-champagne-400 transition-colors"
                        title="View Details"
                      >
                        <Icons.Eye />
                      </button>
                      <button className="p-2 text-alabaster/50 hover:text-champagne-400 transition-colors" title="Edit">
                        <Icons.Edit />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Products Page Component
function ProductsPage({ products, view, onViewChange, searchQuery, onSearchChange }: any) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-alabaster font-display">Products</h1>
          <p className="text-alabaster/50 mt-1">Manage your product inventory</p>
        </div>
        <button className="flex items-center gap-2 bg-champagne-500 hover:bg-champagne-600 text-charcoal font-medium px-5 py-3 rounded-xl transition-colors">
          <Icons.Plus />
          Add Product
        </button>
      </div>

      {/* Search & View Toggle */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Icons.Search />
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-charcoal-dark border border-white/10 rounded-xl px-4 py-3 pl-12 text-alabaster placeholder:text-alabaster/30 focus:outline-none focus:border-champagne-500/50 transition-colors"
          />
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-alabaster/30">
            <Icons.Search />
          </div>
        </div>
        <div className="flex items-center gap-2 bg-charcoal-dark border border-white/10 rounded-xl p-1">
          <button
            onClick={() => onViewChange('grid')}
            className={`p-2 rounded-lg transition-colors ${view === 'grid' ? 'bg-champagne-500 text-charcoal' : 'text-alabaster/50 hover:text-alabaster'}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          </button>
          <button
            onClick={() => onViewChange('list')}
            className={`p-2 rounded-lg transition-colors ${view === 'list' ? 'bg-champagne-500 text-charcoal' : 'text-alabaster/50 hover:text-alabaster'}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Products Grid/List */}
      {view === 'grid' ? (
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
          {products.map((product: any) => (
            <div key={product.id} className="bg-charcoal-dark rounded-2xl border border-white/5 overflow-hidden hover:border-champagne-500/30 transition-all group">
              <div className="relative aspect-square">
                <Image src={product.image} alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                {product.stock < 20 && (
                  <div className="absolute top-3 left-3 bg-amber-500/90 text-charcoal text-xs font-medium px-2 py-1 rounded-full">
                    Low Stock
                  </div>
                )}
              </div>
              <div className="p-4">
                <p className="text-alabaster/50 text-xs">{product.category}</p>
                <h3 className="text-alabaster font-medium mt-1 line-clamp-1">{product.name}</h3>
                <div className="flex items-center justify-between mt-3">
                  <div>
                    <span className="text-champagne-400 font-semibold">{formatCurrency(product.price)}</span>
                    {product.originalPrice && (
                      <span className="text-alabaster/40 text-sm line-through ml-2">{formatCurrency(product.originalPrice)}</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
                  <span className={`text-xs ${product.inStock ? 'text-emerald-400' : 'text-red-400'}`}>
                    {product.inStock ? `${product.stock} in stock` : 'Out of stock'}
                  </span>
                  <div className="flex gap-1">
                    <button className="p-1.5 text-alabaster/50 hover:text-champagne-400 transition-colors">
                      <Icons.Edit />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-charcoal-dark rounded-2xl border border-white/5 overflow-hidden">
          <table className="w-full">
            <thead className="bg-white/5">
              <tr>
                <th className="text-left text-xs font-medium text-alabaster/40 uppercase tracking-wider px-5 py-4">Product</th>
                <th className="text-left text-xs font-medium text-alabaster/40 uppercase tracking-wider px-5 py-4">Category</th>
                <th className="text-left text-xs font-medium text-alabaster/40 uppercase tracking-wider px-5 py-4">Price</th>
                <th className="text-left text-xs font-medium text-alabaster/40 uppercase tracking-wider px-5 py-4">Stock</th>
                <th className="text-left text-xs font-medium text-alabaster/40 uppercase tracking-wider px-5 py-4">Sales</th>
                <th className="text-left text-xs font-medium text-alabaster/40 uppercase tracking-wider px-5 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {products.map((product: any) => (
                <tr key={product.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg overflow-hidden bg-white/10">
                        <Image src={product.image} alt={product.name} width={40} height={40} className="object-cover" />
                      </div>
                      <p className="text-alabaster font-medium">{product.name}</p>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-alabaster/60 text-sm">{product.category}</td>
                  <td className="px-5 py-4">
                    <span className="text-champagne-400 font-medium">{formatCurrency(product.price)}</span>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`text-sm ${product.stock < 20 ? 'text-amber-400' : 'text-emerald-400'}`}>
                      {product.stock} units
                    </span>
                  </td>
                  <td className="px-5 py-4 text-alabaster/60 text-sm">{product.sales} sold</td>
                  <td className="px-5 py-4">
                    <div className="flex gap-2">
                      <button className="p-2 text-alabaster/50 hover:text-champagne-400 transition-colors">
                        <Icons.Edit />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// Shipping Page Component
function ShippingPage({ shippings, orders }: any) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-alabaster font-display">Shipping</h1>
          <p className="text-alabaster/50 mt-1">Track and manage all shipments</p>
        </div>
      </div>

      {/* Shipments */}
      <div className="grid lg:grid-cols-2 gap-6">
        {shippings.map((shipment: any) => (
          <div key={shipment.id} className="bg-charcoal-dark rounded-2xl border border-white/5 overflow-hidden">
            <div className="p-5 border-b border-white/5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-alabaster/50 text-xs">Order</p>
                  <p className="text-alabaster font-medium mt-1">{shipment.orderId}</p>
                </div>
                <div className="text-right">
                  <p className="text-alabaster/50 text-xs">Carrier</p>
                  <p className="text-champagne-400 font-medium mt-1">{shipment.carrier}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <span className="text-alabaster/50 text-sm">Tracking:</span>
                <span className="text-alabaster font-mono text-sm">{shipment.trackingNumber}</span>
              </div>
            </div>

            <div className="p-5">
              <div className="flex items-center gap-2 mb-4">
                <Icons.MapPin />
                <span className="text-alabaster/60 text-sm">{shipment.currentLocation}</span>
              </div>

              {/* Status Progress */}
              <div className="relative">
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-champagne-500 transition-all duration-500"
                    style={{
                      width: shipment.status === 'delivered' ? '100%' :
                             shipment.status === 'out_for_delivery' ? '75%' :
                             shipment.status === 'in_transit' ? '50%' : '25%'
                    }}
                  />
                </div>
                <div className="flex justify-between mt-2 text-xs text-alabaster/40">
                  <span>Shipped</span>
                  <span>In Transit</span>
                  <span>Out for Delivery</span>
                  <span>Delivered</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-white/5">
                <p className="text-xs text-alabaster/40 mb-2">Timeline</p>
                <div className="space-y-2">
                  {shipment.events.slice(-2).map((event: any, idx: number) => (
                    <div key={idx} className="flex items-center gap-3 text-sm">
                      <div className={`w-2 h-2 rounded-full ${idx === 0 ? 'bg-champagne-400' : 'bg-white/20'}`} />
                      <span className={idx === 0 ? 'text-alabaster' : 'text-alabaster/50'}>{event.status}</span>
                      <span className="text-alabaster/30 ml-auto">{formatDate(event.timestamp)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Customers Page Component
function CustomersPage({ customers, orders }: any) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-alabaster font-display">Customers</h1>
          <p className="text-alabaster/50 mt-1">View and manage customer information</p>
        </div>
      </div>

      <div className="bg-charcoal-dark rounded-2xl border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/5">
              <tr>
                <th className="text-left text-xs font-medium text-alabaster/40 uppercase tracking-wider px-5 py-4">Customer</th>
                <th className="text-left text-xs font-medium text-alabaster/40 uppercase tracking-wider px-5 py-4">Contact</th>
                <th className="text-left text-xs font-medium text-alabaster/40 uppercase tracking-wider px-5 py-4">Orders</th>
                <th className="text-left text-xs font-medium text-alabaster/40 uppercase tracking-wider px-5 py-4">Total Spent</th>
                <th className="text-left text-xs font-medium text-alabaster/40 uppercase tracking-wider px-5 py-4">Last Order</th>
                <th className="text-left text-xs font-medium text-alabaster/40 uppercase tracking-wider px-5 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {customers.map((customer: any) => (
                <tr key={customer.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-champagne-500/10 flex items-center justify-center text-champagne-400 font-medium">
                        {customer.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-alabaster font-medium">{customer.name}</p>
                        <p className="text-xs text-alabaster/40">{customer.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-alabaster/80 text-sm">{customer.email}</p>
                    <p className="text-xs text-alabaster/40">{customer.phone}</p>
                  </td>
                  <td className="px-5 py-4 text-alabaster">{customer.totalOrders}</td>
                  <td className="px-5 py-4 text-champagne-400 font-medium">{formatCurrency(customer.totalSpent)}</td>
                  <td className="px-5 py-4 text-alabaster/60 text-sm">{formatDate(customer.lastOrder)}</td>
                  <td className="px-5 py-4">
                    <button className="p-2 text-alabaster/50 hover:text-champagne-400 transition-colors">
                      <Icons.Eye />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Analytics Page Component
function AnalyticsPage({ data, stats }: any) {
  const maxRevenue = Math.max(...data.revenue.map((d: any) => d.value));
  const maxOrders = Math.max(...data.orders.map((d: any) => d.value));

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl lg:text-3xl font-semibold text-alabaster font-display">Analytics</h1>
        <p className="text-alabaster/50 mt-1">Insights and performance metrics</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <div className="bg-charcoal-dark rounded-2xl border border-white/5 p-5">
          <p className="text-alabaster/40 text-sm">Total Revenue</p>
          <p className="text-2xl font-semibold text-alabaster mt-2 font-display">{formatCurrency(stats.totalRevenue)}</p>
          <p className="text-emerald-400 text-sm mt-2 flex items-center gap-1">
            <Icons.ArrowUp /> +12.5%
          </p>
        </div>
        <div className="bg-charcoal-dark rounded-2xl border border-white/5 p-5">
          <p className="text-alabaster/40 text-sm">Total Orders</p>
          <p className="text-2xl font-semibold text-alabaster mt-2 font-display">{stats.totalOrders}</p>
          <p className="text-emerald-400 text-sm mt-2 flex items-center gap-1">
            <Icons.ArrowUp /> +8.3%
          </p>
        </div>
        <div className="bg-charcoal-dark rounded-2xl border border-white/5 p-5">
          <p className="text-alabaster/40 text-sm">Avg Order Value</p>
          <p className="text-2xl font-semibold text-alabaster mt-2 font-display">{formatCurrency(Math.round(stats.totalRevenue / stats.totalOrders))}</p>
          <p className="text-emerald-400 text-sm mt-2 flex items-center gap-1">
            <Icons.ArrowUp /> +4.1%
          </p>
        </div>
        <div className="bg-charcoal-dark rounded-2xl border border-white/5 p-5">
          <p className="text-alabaster/40 text-sm">Customers</p>
          <p className="text-2xl font-semibold text-alabaster mt-2 font-display">{stats.totalCustomers}</p>
          <p className="text-emerald-400 text-sm mt-2 flex items-center gap-1">
            <Icons.ArrowUp /> +15.2%
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-charcoal-dark rounded-2xl border border-white/5 p-6">
          <h3 className="text-lg font-semibold text-alabaster font-display mb-6">Revenue Trend</h3>
          <div className="flex items-end gap-2 h-48">
            {data.revenue.map((item: any, idx: number) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-gradient-to-t from-champagne-500 to-champagne-400/30 rounded-t-lg transition-all hover:from-champagne-400 hover:to-champagne-300/50"
                  style={{ height: `${(item.value / maxRevenue) * 100}%` }}
                />
                <span className="text-xs text-alabaster/40">{item.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Orders Chart */}
        <div className="bg-charcoal-dark rounded-2xl border border-white/5 p-6">
          <h3 className="text-lg font-semibold text-alabaster font-display mb-6">Orders Trend</h3>
          <div className="flex items-end gap-2 h-48">
            {data.orders.map((item: any, idx: number) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-gradient-to-t from-olive-500 to-olive-400/30 rounded-t-lg transition-all hover:from-olive-400 hover:to-olive-300/50"
                  style={{ height: `${(item.value / maxOrders) * 100}%` }}
                />
                <span className="text-xs text-alabaster/40">{item.month}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Products & Categories */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <div className="bg-charcoal-dark rounded-2xl border border-white/5 overflow-hidden">
          <div className="p-5 border-b border-white/5">
            <h3 className="text-lg font-semibold text-alabaster font-display">Top Products</h3>
          </div>
          <div className="divide-y divide-white/5">
            {data.topProducts.map((product: any, idx: number) => (
              <div key={idx} className="p-4 flex items-center gap-4">
                <span className="text-champagne-400 font-mono text-sm w-6">{idx + 1}</span>
                <div className="flex-1">
                  <p className="text-alabaster font-medium">{product.name}</p>
                  <p className="text-xs text-alabaster/40">{product.sales} sales</p>
                </div>
                <span className="text-champagne-400 font-medium">{formatCurrency(product.revenue)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="bg-charcoal-dark rounded-2xl border border-white/5 p-6">
          <h3 className="text-lg font-semibold text-alabaster font-display mb-6">Category Breakdown</h3>
          <div className="space-y-4">
            {data.categoryBreakdown.map((cat: any, idx: number) => (
              <div key={idx}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-alabaster text-sm">{cat.name}</span>
                  <span className="text-alabaster/60 text-sm">{cat.percentage}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-champagne-500 to-champagne-400 rounded-full"
                    style={{ width: `${cat.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}