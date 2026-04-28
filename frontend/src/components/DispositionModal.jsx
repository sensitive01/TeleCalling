import React, { useState } from 'react';
import { X, Save, CheckCircle } from 'lucide-react';

const DispositionModal = ({ isOpen, onClose, onSubmit }) => {
    const [selectedDisposition, setSelectedDisposition] = useState('');
    const [notes, setNotes] = useState('');

    if (!isOpen) return null;

    const dispositions = [
        { label: 'Sale Made', value: 'sale', color: 'bg-green-100 text-green-700' },
        { label: 'Not Interested', value: 'not_interested', color: 'bg-red-100 text-red-700' },
        { label: 'Follow Up Needed', value: 'callback', color: 'bg-yellow-100 text-yellow-700' },
        { label: 'Issue Resolved', value: 'resolved', color: 'bg-blue-100 text-blue-700' },
        { label: 'Left Voicemail', value: 'voicemail', color: 'bg-gray-100 text-gray-700' },
        { label: 'Wrong Number', value: 'wrong_number', color: 'bg-orange-100 text-orange-700' },
    ];

    const handleSubmit = () => {
        if (selectedDisposition) {
            onSubmit({ disposition: selectedDisposition, notes });
            onClose();
            setSelectedDisposition('');
            setNotes('');
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60]">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in-up">
                <div className="bg-gray-800 text-white p-4 flex justify-between items-center">
                    <h3 className="font-bold text-lg flex items-center">
                        <CheckCircle className="mr-2" size={20} />
                        Call Wrap-Up
                    </h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-white">
                        <X size={20} />
                    </button>
                </div>

                <div className="p-6">
                    <p className="text-gray-600 mb-4 text-sm">How did the call go? Select a disposition to close this activity.</p>

                    <div className="grid grid-cols-2 gap-3 mb-6">
                        {dispositions.map((dispUser) => (
                            <button
                                key={dispUser.value}
                                onClick={() => setSelectedDisposition(dispUser.value)}
                                className={`p-3 rounded-lg border text-sm font-medium transition-all ${selectedDisposition === dispUser.value
                                        ? 'border-blue-500 ring-2 ring-blue-200 ' + dispUser.color
                                        : 'border-gray-200 hover:bg-gray-50 text-gray-700'
                                    }`}
                            >
                                {dispUser.label}
                            </button>
                        ))}
                    </div>

                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Call Notes (Optional)</label>
                        <textarea
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none h-24 resize-none"
                            placeholder="Add details about the conversation..."
                        ></textarea>
                    </div>

                    <div className="flex justify-end space-x-3">
                        <button
                            onClick={onClose}
                            className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium"
                        >
                            Skip
                        </button>
                        <button
                            onClick={handleSubmit}
                            disabled={!selectedDisposition}
                            className={`px-6 py-2 rounded-lg text-white font-medium flex items-center ${selectedDisposition ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-300 cursor-not-allowed'
                                }`}
                        >
                            <Save size={18} className="mr-2" />
                            Save & Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DispositionModal;
