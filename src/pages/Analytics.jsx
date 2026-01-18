import React, { useState } from "react";
import Sidebar from "../components/Sidebar";

const Analytics = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [timeRange, setTimeRange] = useState("monthly");

  // Mock data
  const analyticsData = {
    monthly: {
      revenue: "₹1,24,500",
      orders: 245,
      customers: 189,
      growth: "+12.5%"
    },
    weekly: {
      revenue: "₹28,750",
      orders: 58,
      customers: 42,
      growth: "+5.2%"
    },
    daily: {
      revenue: "₹4,125",
      orders: 8,
      customers: 6,
      growth: "+2.1%"
    }
  };

  const topProducts = [
    { name: "Wireless Headphones", sales: 45, revenue: "₹67,500" },
    { name: "Smart Watch", sales: 32, revenue: "₹48,000" },
    { name: "Laptop Stand", sales: 28, revenue: "₹22,400" },
    { name: "USB-C Hub", sales: 24, revenue: "₹19,200" },
    { name: "Bluetooth Speaker", sales: 21, revenue: "₹31,500" },
  ];

  const salesData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    values: [65, 78, 90, 82, 95, 110]
  };

  return (
    <div className="flex min-h-screen bg-zinc-50 text-zinc-800">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed lg:relative z-50 transform transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}>
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Main Content */}
      <main className="flex-1 p-4 lg:p-6">
        {/* Mobile Header */}
        <div className="flex items-center justify-between mb-6 lg:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-lg bg-zinc-100 hover:bg-zinc-200"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
          <h1 className="text-xl font-bold text-zinc-800">
            Analytics
          </h1>
          <div className="w-6"></div>
        </div>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-zinc-800">Analytics Dashboard</h1>
            <p className="text-zinc-600 text-sm mt-1">
              Overview of your store performance
            </p>
          </div>

          {/* Time Range Selector */}
          <div className="flex items-center gap-2 bg-white border border-zinc-300 rounded-lg p-1">
            {["daily", "weekly", "monthly"].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 rounded-md text-sm font-medium capitalize transition-colors ${timeRange === range ? "bg-blue-600 text-white" : "text-zinc-700 hover:bg-zinc-100"}`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            {
              title: "Total Revenue",
              value: analyticsData[timeRange].revenue,
              icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              ),
              color: "bg-blue-100 text-blue-600",
              change: analyticsData[timeRange].growth
            },
            {
              title: "Total Orders",
              value: analyticsData[timeRange].orders,
              icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                </svg>
              ),
              color: "bg-emerald-100 text-emerald-600",
              change: "+8.3%"
            },
            {
              title: "New Customers",
              value: analyticsData[timeRange].customers,
              icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0c-.828 0-1.5.672-1.5 1.5v3.5m1.5 0h-12"></path>
                </svg>
              ),
              color: "bg-purple-100 text-purple-600",
              change: "+15.7%"
            },
            {
              title: "Conversion Rate",
              value: "4.8%",
              icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                </svg>
              ),
              color: "bg-amber-100 text-amber-600",
              change: "+2.4%"
            }
          ].map((stat, index) => (
            <div key={index} className="bg-white rounded-xl border border-zinc-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg ${stat.color}`}>
                  {stat.icon}
                </div>
                <span className={`text-sm font-medium ${stat.change.startsWith('+') ? 'text-emerald-600' : 'text-red-600'}`}>
                  {stat.change}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-zinc-800 mb-1">{stat.value}</h3>
              <p className="text-sm text-zinc-600">{stat.title}</p>
            </div>
          ))}
        </div>

        {/* Charts and Tables Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sales Chart */}
          <div className="bg-white rounded-xl border border-zinc-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-zinc-800">Sales Overview</h3>
              <span className="text-sm text-zinc-600">Last 6 months</span>
            </div>
            
            {/* Simple Bar Chart */}
            <div className="space-y-2">
              {salesData.labels.map((label, index) => (
                <div key={label} className="flex items-center gap-4">
                  <span className="w-12 text-sm text-zinc-600">{label}</span>
                  <div className="flex-1">
                    <div className="h-8 bg-blue-100 rounded overflow-hidden">
                      <div 
                        className="h-full bg-blue-600 rounded"
                        style={{ width: `${(salesData.values[index] / 110) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  <span className="w-16 text-sm font-medium text-zinc-800 text-right">
                    ₹{salesData.values[index]},000
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Products */}
          <div className="bg-white rounded-xl border border-zinc-200 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-zinc-800 mb-6">Top Products</h3>
            
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-zinc-500">#{index + 1}</span>
                    <div>
                      <p className="text-sm font-medium text-zinc-800">{product.name}</p>
                      <p className="text-xs text-zinc-500">{product.sales} units sold</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-zinc-800">{product.revenue}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-6 bg-white rounded-xl border border-zinc-200 p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-zinc-800 mb-6">Recent Activity</h3>
          
          <div className="space-y-4">
            {[
              { action: "New order placed", user: "John Doe", time: "10 min ago", status: "success" },
              { action: "Product updated", user: "Admin", time: "25 min ago", status: "info" },
              { action: "Customer registered", user: "Sarah Wilson", time: "1 hour ago", status: "success" },
              { action: "Inventory low alert", user: "System", time: "2 hours ago", status: "warning" },
              { action: "Payment processed", user: "Payment Gateway", time: "3 hours ago", status: "success" },
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b border-zinc-100 last:border-0">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${activity.status === 'success' ? 'bg-emerald-500' : activity.status === 'warning' ? 'bg-amber-500' : 'bg-blue-500'}`}></div>
                  <div>
                    <p className="text-sm font-medium text-zinc-800">{activity.action}</p>
                    <p className="text-xs text-zinc-500">by {activity.user}</p>
                  </div>
                </div>
                <span className="text-xs text-zinc-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Analytics;