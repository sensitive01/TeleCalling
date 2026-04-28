import React, { useState, useEffect } from 'react';
import { Phone, Mail, User, Clock, Search } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { dialNumber } from '../store/phoneSlice';
import { getLeads } from '../store/leadSlice';

const LeadsManager = () => {
    const dispatch = useDispatch();
    const { leads, isLoading } = useSelector((state) => state.leads);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        dispatch(getLeads());
    }, [dispatch]);

    const handleCall = (phone) => {
        dispatch(dialNumber(phone));
    };

    const filteredLeads = leads.filter(lead =>
        lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.phone.includes(searchTerm)
    );

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold dark:text-white">Leads Management</h3>
                <div className="relative">
                    <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search leads..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="text-left text-sm text-gray-500 border-b border-gray-100 dark:border-gray-700">
                            <th className="pb-3 pl-2">Name</th>
                            <th className="pb-3">Contact</th>
                            <th className="pb-3">Status</th>
                            <th className="pb-3">Source</th>
                            <th className="pb-3 text-right pr-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading ? (
                            <tr><td colSpan="5" className="text-center py-4">Loading leads...</td></tr>
                        ) : filteredLeads.length === 0 ? (
                            <tr><td colSpan="5" className="text-center py-4">No leads found.</td></tr>
                        ) : (
                            filteredLeads.map((lead) => (
                                <tr key={lead._id || lead.id} className="border-b border-gray-50 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                                    <td className="py-4 pl-2">
                                        <div className="flex items-center">
                                            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mr-3">
                                                {lead.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-medium dark:text-gray-200">{lead.name}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-4">
                                        <div className="text-sm">
                                            <p className="flex items-center text-gray-700 dark:text-gray-300"><Phone size={14} className="mr-1" /> {lead.phone}</p>
                                            <p className="flex items-center text-gray-500 text-xs mt-1"><Mail size={14} className="mr-1" /> {lead.email}</p>
                                        </div>
                                    </td>
                                    <td className="py-4">
                                        <span className={`px-2 py-1 rounded text-xs ${lead.status === 'New' ? 'bg-blue-100 text-blue-700' :
                                            lead.status === 'Contacted' ? 'bg-yellow-100 text-yellow-700' :
                                                'bg-green-100 text-green-700'
                                            }`}>
                                            {lead.status}
                                        </span>
                                    </td>
                                    <td className="py-4 text-gray-500 text-sm">{lead.source}</td>
                                    <td className="py-4 text-right pr-4">
                                        <button
                                            onClick={() => handleCall(lead.phone)}
                                            className="inline-flex items-center px-3 py-1.5 bg-green-500 text-white rounded-lg hover:bg-green-600 transition shadow-sm text-sm"
                                        >
                                            <Phone size={16} className="mr-2" /> Call
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default LeadsManager;
