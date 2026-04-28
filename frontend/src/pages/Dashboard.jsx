import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout, reset, updateUserStatus } from '../store/authSlice';
import { useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    PhoneCall,
    History,
    Settings,
    LogOut,
    Menu,
    X,
    Bell,
    Search,
    User
} from 'lucide-react';
import classNames from 'classnames';
import LeadsManager from '../components/LeadsManager';
import Softphone from '../components/Softphone';
import DispositionModal from '../components/DispositionModal';

const Dashboard = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [activeTab, setActiveTab] = useState('Overview');
    const [showDisposition, setShowDisposition] = useState(false);

    const onLogout = () => {
        dispatch(logout());
        dispatch(reset());
        navigate('/login');
    };

    const handleCallEnd = () => {
        setShowDisposition(true);
    };

    const handleDispositionSubmit = ({ disposition, notes }) => {
        console.log('Saving Disposition:', disposition, notes);
        setShowDisposition(false);
    };

    const handleStatusChange = (e) => {
        dispatch(updateUserStatus(e.target.value));
    };

    const navItems = [
        { icon: LayoutDashboard, label: 'Overview' },
        { icon: User, label: 'Leads' },
        { icon: PhoneCall, label: 'Active Calls', count: 12 },
        { icon: Users, label: 'Agents', count: 8 },
        { icon: History, label: 'Call Logs' },
        { icon: Settings, label: 'Settings' },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'Overview':
                return (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                            {[
                                { label: 'Total Calls', value: '1,284', color: 'bg-blue-500' },
                                { label: 'Avg Wait Time', value: '0:45', color: 'bg-green-500' },
                                { label: 'Active Agents', value: '14', color: 'bg-purple-500' },
                                { label: 'Missed Calls', value: '3', color: 'bg-red-500' },
                            ].map((stat, i) => (
                                <div key={i} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 flex items-center">
                                    <div className={`p-3 rounded-lg ${stat.color} bg-opacity-20`}>
                                        <div className={`w-8 h-8 rounded-full ${stat.color}`}></div>
                                    </div>
                                    <div className="ml-4">
                                        <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                                        <h3 className="text-2xl font-bold dark:text-white">{stat.value}</h3>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
                                <h3 className="text-lg font-bold mb-4 dark:text-white">Live Queue</h3>
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead>
                                            <tr className="text-left text-sm text-gray-500 border-b border-gray-100 dark:border-gray-700">
                                                <th className="pb-3">Caller</th>
                                                <th className="pb-3">Queue</th>
                                                <th className="pb-3">Wait Time</th>
                                                <th className="pb-3">Status</th>
                                                <th className="pb-3">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr className="border-b border-gray-50 dark:border-gray-700 last:border-0">
                                                <td className="py-4 font-medium dark:text-gray-200">+1 (555) 012-3456</td>
                                                <td className="py-4 text-gray-500">Support</td>
                                                <td className="py-4 text-orange-500">02:14</td>
                                                <td className="py-4"><span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs">Waiting</span></td>
                                                <td className="py-4"><button className="text-blue-500 hover:text-blue-700 text-sm font-medium">Pick Up</button></td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
                                <h3 className="text-lg font-bold mb-4 dark:text-white">Recent Activity</h3>
                                <div className="space-y-4">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="flex items-start">
                                            <div className="w-2 h-2 mt-2 bg-blue-500 rounded-full"></div>
                                            <div className="ml-3">
                                                <p className="text-sm font-medium dark:text-gray-200">System Notification</p>
                                                <p className="text-xs text-gray-500">Agent Sarah logged in • 5m ago</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </>
                );

            case 'Leads':
                return <LeadsManager />;

            case 'Active Calls':
                return (
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold dark:text-white">Active Calls Monitor</h3>
                            <div className="relative">
                                <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
                                <input type="text" placeholder="Search agent or caller..." className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </div>
                        </div>
                        <table className="w-full">
                            <thead>
                                <tr className="text-left text-sm text-gray-500 border-b border-gray-100 dark:border-gray-700">
                                    <th className="pb-3">Agent</th>
                                    <th className="pb-3">Client</th>
                                    <th className="pb-3">Duration</th>
                                    <th className="pb-3">Queue</th>
                                    <th className="pb-3">Status</th>
                                    <th className="pb-3">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b border-gray-50 dark:border-gray-700">
                                    <td className="py-4 font-medium dark:text-gray-200">Agent Sarah (1001)</td>
                                    <td className="py-4 text-gray-500">+1 (212) 555-0199</td>
                                    <td className="py-4">05:23</td>
                                    <td className="py-4">Sales</td>
                                    <td className="py-4"><span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">Talking</span></td>
                                    <td className="py-4 flex space-x-2">
                                        <button className="text-gray-500 hover:text-blue-600" title="Listen"><PhoneCall size={18} /></button>
                                        <button className="text-red-500 hover:text-red-700" title="Hangup"><X size={18} /></button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                );

            case 'Agents':
                return (
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold dark:text-white">Agent Status</h3>
                            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Add Agent</button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {/* Mock Agents */}
                            {['Sarah', 'Mike', 'John', 'Emma', 'David', 'Lisa'].map((agent, i) => (
                                <div key={i} className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-bold">{agent[0]}</div>
                                        <div>
                                            <h4 className="font-semibold dark:text-gray-200">{agent}</h4>
                                            <span className="text-xs text-green-500">Available</span>
                                        </div>
                                    </div>
                                    <div className="text-right text-gray-500 text-sm">
                                        <p>Ext: 100{i}</p>
                                        <p>Calls: {12 + i}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                );

            case 'Call Logs':
                return (
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
                        <h3 className="text-xl font-bold dark:text-white mb-6">Call History (CDRs)</h3>
                        <table className="w-full">
                            <thead>
                                <tr className="text-left text-sm text-gray-500 border-b border-gray-100 dark:border-gray-700">
                                    <th className="pb-3">Date/Time</th>
                                    <th className="pb-3">Caller</th>
                                    <th className="pb-3">Agent</th>
                                    <th className="pb-3">Duration</th>
                                    <th className="pb-3">Disposition</th>
                                    <th className="pb-3">Recording</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[1, 2, 3, 4, 5].map(i => (
                                    <tr key={i} className="border-b border-gray-50 dark:border-gray-700">
                                        <td className="py-3 text-gray-600 dark:text-gray-300">2023-10-2{i} 14:30</td>
                                        <td className="py-3 text-gray-800 dark:text-gray-200">+1 (800) 555-010{i}</td>
                                        <td className="py-3 text-gray-500">Agent Sarah</td>
                                        <td className="py-3">03:12</td>
                                        <td className="py-3"><span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">Resolved</span></td>
                                        <td className="py-3 text-blue-500 cursor-pointer hover:underline">Play</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                );

            case 'Settings':
                return (
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-8 max-w-2xl">
                        <h3 className="text-xl font-bold dark:text-white mb-6">System Settings</h3>
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Queue Timeout (seconds)</label>
                                <input type="number" defaultValue={60} className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Theme</label>
                                <select className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                                    <option>Light</option>
                                    <option>Dark</option>
                                    <option>System</option>
                                </select>
                            </div>
                            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Save Changes</button>
                        </div>
                    </div>
                );

            default:
                return <div>Select a menu item</div>;
        }
    };

    return (
        <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
            {/* Sidebar */}
            <aside className={classNames("bg-gray-800 text-white transition-all duration-300 z-40 flex flex-col", {
                "w-64": sidebarOpen,
                "w-20": !sidebarOpen
            })}>
                <div className="h-16 flex items-center justify-between px-4 border-b border-gray-700">
                    {sidebarOpen && <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">CloudCenter</h1>}
                    <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1 hover:bg-gray-700 rounded">
                        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                <nav className="flex-1 py-6 space-y-2 px-2">
                    {navItems.map((item, idx) => (
                        <button
                            key={idx}
                            onClick={() => setActiveTab(item.label)}
                            className={classNames("w-full flex items-center px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-white rounded-lg transition-colors", {
                                "bg-gray-700 text-white": activeTab === item.label
                            })}>
                            <item.icon size={20} />
                            {sidebarOpen && <span className="ml-3 font-medium">{item.label}</span>}
                            {sidebarOpen && item.count && (
                                <span className="ml-auto bg-blue-600 text-xs px-2 py-0.5 rounded-full">{item.count}</span>
                            )}
                        </button>
                    ))}
                </nav>

                <div className="p-4 border-t border-gray-700">
                    <button onClick={onLogout} className="flex items-center text-red-400 hover:text-red-300 w-full px-2 py-2">
                        <LogOut size={20} />
                        {sidebarOpen && <span className="ml-3">Logout</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <header className="h-16 bg-white dark:bg-gray-800 shadow-sm flex items-center justify-between px-6 z-30">
                    <h2 className="text-xl font-semibold text-gray-800 dark:text-white">{activeTab}</h2>
                    <div className="flex items-center space-x-4">
                        <select
                            value={user?.status || 'offline'}
                            onChange={handleStatusChange}
                            className={classNames("text-sm font-medium p-1 rounded border-none focus:ring-0 cursor-pointer", {
                                "bg-green-100 text-green-700": user?.status === 'available',
                                "bg-red-100 text-red-700": user?.status === 'busy' || user?.status === 'offline',
                                "bg-yellow-100 text-yellow-700": user?.status === 'break'
                            })}
                        >
                            <option value="available">Available</option>
                            <option value="busy">Busy</option>
                            <option value="break">On Break</option>
                            <option value="offline">Offline</option>
                        </select>
                        <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full relative">
                            <Bell size={20} />
                            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                        </button>
                        <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                                {user ? user.name.charAt(0).toUpperCase() : 'A'}
                            </div>
                            <span className="text-sm font-medium dark:text-gray-200">{user ? user.name : 'Agent'}</span>
                        </div>
                    </div>
                </header>

                {/* Dashboard Content */}
                <div className="flex-1 overflow-auto p-6">
                    {renderContent()}
                </div>
            </main>

            {/* Softphone & Modals */}
            <Softphone
                extension={user?.extension}
                password={user?.sipPassword || 'supersecret'}
                server="localhost"
                onCallEnd={handleCallEnd}
            />
            <DispositionModal
                isOpen={showDisposition}
                onClose={() => setShowDisposition(false)}
                onSubmit={handleDispositionSubmit}
            />
        </div>
    );
};

export default Dashboard;
