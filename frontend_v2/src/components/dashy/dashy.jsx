import React, { useEffect, useState } from 'react'
import { 
    Bell, 
    Search, 
    Menu, 
    Package, 
    TrendingUp, 
    Clock, 
    XCircle, 
    DollarSign,
    BarChart3,
    Activity,
    Users,
    Calendar,
    MapPin,
    Star,
    ChevronDown,
    Plus,
    Filter,
    Download,
    Eye,
    MoreHorizontal,
    ArrowLeft
} from 'lucide-react'

const Dashy = () => {
    const [current, setCurrent] = useState('')
    const [cancel, setCancel] = useState('')
    const [table, setTable] = useState([])
    const [name, setName] = useState('')
    const [stream, setStream] = useState("");
    const [sidebarOpen, setSidebarOpen] = useState(false)

    useEffect(() => {
        const fetchCountDelivery = async () => {
            try {
                const response = await fetch('/api/v1/countDelivery', {
                    method: 'GET'
                });
                const data = await response.json();
                setCurrent(data.count);
            } catch (error) {
                console.error('Error fetching countDelivery:', error);
            }
        };

        const fetchGetCount = async () => {
            try {
                const response = await fetch('/api/v1/get-count', {
                    method: 'GET'
                });
                const data = await response.json();
                if (data.getSave && data.getSave[0]) {
                    setCancel(data.getSave[0].cancelCounter);
                }
            } catch (error) {
                console.error('Error fetching get-count:', error);
            }
        };

        const fetchMyOrder = async () => {
            try {
                const response = await fetch('/api/v1/myorder', {
                    method: 'GET'
                });
                const data = await response.json();
                setTable(data.order);
            } catch (error) {
                console.error('Error fetching myorder:', error);
            }
        };

        fetchCountDelivery();
        fetchGetCount();
        fetchMyOrder();
    }, []);

    useEffect(() => {
        fetch('/api/v1/userProfile')
            .then(res => res.json())
            .then(data => setName(data.user.name))
            .catch(err => console.error(err))
    }, []);

    useEffect(() => {
        const curryear = new Date().getFullYear();
        fetch(`/api/v1/getMonthWise/${curryear}/month-wise`, {
            method: "GET"
        })
            .then(res => res.json())
            .then(res => {
                if (res && res.length > 0) {
                    setStream(res);
                }
            })
            .catch(e => console.log(e));
    }, []);

    const totalPriceTable = table.reduce((acc, curr) => acc + curr.totalPrice, 0)

    const handleGoBack = () => {
        window.history.go(-1);
    };

    const total = current + cancel

    // Mock chart data for demonstration
    const chartData = Object.keys(stream).map((key) => ({
        month: stream[key].month || key,
        orders: stream[key].count || 0
    }))

    const StatCard = ({ title, value, icon: Icon, trend, color, bgGradient }) => (
        <div className={`relative overflow-hidden rounded-3xl ${bgGradient} p-6 shadow-xl border border-white/20 backdrop-blur-sm`}>
            <div className="flex items-start justify-between">
                <div className="space-y-2">
                    <p className="text-white/80 text-sm font-medium">{title}</p>
                    <p className="text-4xl font-bold text-white">{value || '0'}</p>
                    {trend && (
                        <div className="flex items-center space-x-1 text-white/90 text-xs">
                            <TrendingUp className="w-3 h-3" />
                            <span>{trend}</span>
                        </div>
                    )}
                </div>
                <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm">
                    <Icon className="w-6 h-6 text-white" />
                </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
        </div>
    );

    const MiniChart = ({ data, color }) => (
        <div className="flex items-end space-x-1 h-16">
            {data.slice(-8).map((point, index) => (
                <div
                    key={index}
                    className={`${color} rounded-t-sm transition-all duration-300 hover:opacity-80`}
                    style={{
                        height: `${Math.max((point.orders / Math.max(...data.map(d => d.orders))) * 100, 10)}%`,
                        width: '20px'
                    }}
                ></div>
            ))}
        </div>
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
            {/* Animated background */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
            </div>

            {/* Navigation */}
            <nav className="relative z-10 bg-white/5 backdrop-blur-xl border-b border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center space-x-4">
                            <button 
                                onClick={handleGoBack}
                                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors group"
                                title="Go Back"
                            >
                                <ArrowLeft className="w-5 h-5 group-hover:transform group-hover:-translate-x-1 transition-transform" />
                            </button>
                            <button 
                                onClick={() => setSidebarOpen(!sidebarOpen)}
                                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
                            >
                                <Menu className="w-5 h-5" />
                            </button>
                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl">
                                    <Package className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-xl font-bold">RJ Courier</h1>
                                    <p className="text-xs text-gray-300">Dashboard</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center space-x-4">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search orders..."
                                    className="pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
                                />
                            </div>
                            <button className="p-2 bg-white/10 rounded-xl hover:bg-white/20 transition-colors relative">
                                <Bell className="w-5 h-5" />
                                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
                            </button>
                            <div className="flex items-center space-x-3 bg-white/10 rounded-xl px-4 py-2">
                                <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                                    <span className="text-sm font-bold">{name.charAt(0) || 'U'}</span>
                                </div>
                                <span className="text-sm font-medium">{name || 'User'}</span>
                                <ChevronDown className="w-4 h-4" />
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Welcome Section */}
                <div className="mb-8">
                    <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                        Welcome back, {name}!
                    </h2>
                    <p className="text-gray-300 mt-2">Here's what's happening with your deliveries today.</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <StatCard
                        title="Total Orders"
                        value={total}
                        icon={Package}
                        trend="+12% this month"
                        bgGradient="bg-gradient-to-br from-blue-500 to-cyan-600"
                    />
                    <StatCard
                        title="Active Orders"
                        value={current}
                        icon={Clock}
                        trend="+5% today"
                        bgGradient="bg-gradient-to-br from-emerald-500 to-teal-600"
                    />
                    <StatCard
                        title="Cancelled Orders"
                        value={cancel}
                        icon={XCircle}
                        trend="-2% this week"
                        bgGradient="bg-gradient-to-br from-red-500 to-pink-600"
                    />
                    <StatCard
                        title="Total Revenue"
                        value={`₹${totalPriceTable.toLocaleString()}`}
                        icon={DollarSign}
                        trend="+18% this month"
                        bgGradient="bg-gradient-to-br from-purple-500 to-indigo-600"
                    />
                </div>

                {/* Charts and Analytics */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                    {/* Main Chart */}
                    <div className="lg:col-span-2 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-6">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h3 className="text-xl font-bold text-white">Monthly Performance</h3>
                                <p className="text-gray-400 text-sm">Orders trend over the year</p>
                            </div>
                            <div className="flex items-center space-x-2">
                                <button className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                                    <Filter className="w-4 h-4" />
                                </button>
                                <button className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                                    <Download className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                        
                        <div className="h-64 flex items-end justify-center space-x-4">
                            {chartData.length > 0 ? chartData.map((point, index) => (
                                <div key={index} className="flex flex-col items-center space-y-2 group">
                                    <div className="text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 px-2 py-1 rounded">
                                        {point.orders} orders
                                    </div>
                                    <div
                                        className="bg-gradient-to-t from-blue-500 to-cyan-400 rounded-t-lg w-8 hover:from-blue-400 hover:to-cyan-300 transition-all duration-300 cursor-pointer"
                                        style={{
                                            height: `${Math.max((point.orders / Math.max(...chartData.map(d => d.orders))) * 200, 10)}px`
                                        }}
                                    ></div>
                                    <span className="text-xs text-gray-400 rotate-45 origin-bottom-left">
                                        {point.month?.slice(0, 3) || `M${index + 1}`}
                                    </span>
                                </div>
                            )) : (
                                <div className="text-center text-gray-400">
                                    <BarChart3 className="w-12 h-12 mx-auto mb-2" />
                                    <p>No data available</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="space-y-6">
                        <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-semibold text-white">Quick Actions</h3>
                                <Plus className="w-5 h-5 text-gray-400" />
                            </div>
                            <div className="space-y-3">
                                <button className="w-full flex items-center space-x-3 p-3 bg-blue-500/20 hover:bg-blue-500/30 rounded-xl transition-colors">
                                    <Package className="w-5 h-5 text-blue-400" />
                                    <span className="text-white font-medium">New Order</span>
                                </button>
                                <button className="w-full flex items-center space-x-3 p-3 bg-emerald-500/20 hover:bg-emerald-500/30 rounded-xl transition-colors">
                                    <Eye className="w-5 h-5 text-emerald-400" />
                                    <span className="text-white font-medium">Track Package</span>
                                </button>
                                <button className="w-full flex items-center space-x-3 p-3 bg-purple-500/20 hover:bg-purple-500/30 rounded-xl transition-colors">
                                    <Users className="w-5 h-5 text-purple-400" />
                                    <span className="text-white font-medium">Manage Profile</span>
                                </button>
                            </div>
                        </div>

                        <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-6">
                            <h3 className="text-lg font-semibold text-white mb-4">Performance Score</h3>
                            <div className="text-center">
                                <div className="relative w-24 h-24 mx-auto mb-4">
                                    <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                                        <circle
                                            cx="50"
                                            cy="50"
                                            r="40"
                                            stroke="currentColor"
                                            strokeWidth="8"
                                            fill="none"
                                            className="text-gray-600"
                                        />
                                        <circle
                                            cx="50"
                                            cy="50"
                                            r="40"
                                            stroke="url(#gradient)"
                                            strokeWidth="8"
                                            fill="none"
                                            strokeDasharray={`${2 * Math.PI * 40}`}
                                            strokeDashoffset={`${2 * Math.PI * 40 * (1 - 0.87)}`}
                                            className="transition-all duration-1000"
                                        />
                                        <defs>
                                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                                <stop offset="0%" stopColor="#06b6d4" />
                                                <stop offset="100%" stopColor="#3b82f6" />
                                            </linearGradient>
                                        </defs>
                                    </svg>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="text-2xl font-bold text-white">87%</span>
                                    </div>
                                </div>
                                <div className="flex items-center justify-center space-x-1">
                                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                    <span className="text-sm text-gray-300">Excellent Rating</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Orders Table */}
                <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden">
                    <div className="p-6 border-b border-white/10">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-xl font-bold text-white">Recent Orders</h3>
                                <p className="text-gray-400 text-sm">Track and manage your shipments</p>
                            </div>
                            <div className="flex items-center space-x-3">
                                <button className="flex items-center space-x-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl transition-colors">
                                    <Filter className="w-4 h-4" />
                                    <span className="text-sm">Filter</span>
                                </button>
                                <button className="flex items-center space-x-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-xl transition-colors">
                                    <Plus className="w-4 h-4" />
                                    <span className="text-sm">New Order</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-white/5">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                                        Order ID
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                                        Recipient
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                                        Destination
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                                        Amount
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/10">
                                {table.length > 0 ? table.slice(0, 5).map((order, index) => (
                                    <tr key={index} className="hover:bg-white/5 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center space-x-2">
                                                <Package className="w-4 h-4 text-blue-400" />
                                                <span className="text-sm font-medium text-white">
                                                    #{order.id || `ORD${1000 + index}`}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div>
                                                <p className="text-sm font-medium text-white">{order.receiverName || 'N/A'}</p>
                                                <p className="text-xs text-gray-400">{order.receiverMob || 'No phone'}</p>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center space-x-2">
                                                <MapPin className="w-4 h-4 text-gray-400" />
                                                <span className="text-sm text-gray-300">
                                                    {order.dropLocation?.slice(0, 30) || 'Address not available'}...
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                                                <Activity className="w-3 h-3 mr-1" />
                                                In Transit
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="text-sm font-bold text-white">₹{order.totalPrice || 0}</span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                                                <MoreHorizontal className="w-4 h-4 text-gray-400" />
                                            </button>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="6" className="px-6 py-12 text-center">
                                            <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                                            <p className="text-gray-400">No orders found</p>
                                            <button className="mt-4 px-6 py-2 bg-blue-500 hover:bg-blue-600 rounded-xl transition-colors">
                                                Create Your First Order
                                            </button>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Bottom Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="text-lg font-semibold text-white">Delivery Success Rate</h4>
                            <TrendingUp className="w-5 h-5 text-emerald-400" />
                        </div>
                        <div className="text-3xl font-bold text-emerald-400 mb-2">98.5%</div>
                        <p className="text-xs text-gray-400">+2.1% from last month</p>
                        <div className="mt-4 h-2 bg-gray-700 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-emerald-500 to-green-400 rounded-full w-[98.5%]"></div>
                        </div>
                    </div>

                    <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="text-lg font-semibold text-white">Average Delivery Time</h4>
                            <Clock className="w-5 h-5 text-blue-400" />
                        </div>
                        <div className="text-3xl font-bold text-blue-400 mb-2">2.3 days</div>
                        <p className="text-xs text-gray-400">-0.5 days improvement</p>
                        <MiniChart data={chartData} color="bg-gradient-to-t from-blue-500 to-cyan-400" />
                    </div>

                    <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="text-lg font-semibold text-white">Customer Satisfaction</h4>
                            <Star className="w-5 h-5 text-yellow-400" />
                        </div>
                        <div className="flex items-center space-x-2 mb-2">
                            <span className="text-3xl font-bold text-yellow-400">4.8</span>
                            <div className="flex space-x-1">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                                ))}
                            </div>
                        </div>
                        <p className="text-xs text-gray-400">Based on 1,247 reviews</p>
                        <MiniChart data={chartData} color="bg-gradient-to-t from-yellow-500 to-orange-400" />
                    </div>
                </div>
            </div>

            {/* Floating Action Button */}
            <button className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 z-20">
                <Plus className="w-6 h-6 text-white" />
            </button>

            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden" onClick={() => setSidebarOpen(false)}>
                    <div className="fixed left-0 top-0 h-full w-80 bg-white/10 backdrop-blur-xl border-r border-white/20 p-6">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-xl font-bold text-white">Navigation</h2>
                            <button onClick={() => setSidebarOpen(false)}>
                                <XCircle className="w-6 h-6 text-gray-400" />
                            </button>
                        </div>
                        <nav className="space-y-2">
                            {[
                                { name: 'Dashboard', icon: BarChart3, active: true },
                                { name: 'Orders', icon: Package },
                                { name: 'Analytics', icon: Activity },
                                { name: 'Calendar', icon: Calendar },
                                { name: 'Profile', icon: Users },
                            ].map((item) => (
                                <button
                                    key={item.name}
                                    className={`w-full flex items-center space-x-3 p-3 rounded-xl transition-colors ${
                                        item.active 
                                            ? 'bg-blue-500/30 text-blue-300' 
                                            : 'text-gray-300 hover:bg-white/10'
                                    }`}
                                >
                                    <item.icon className="w-5 h-5" />
                                    <span>{item.name}</span>
                                </button>
                            ))}
                        </nav>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Dashy