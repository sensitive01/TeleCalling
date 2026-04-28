import React, { useState, useEffect, useRef } from 'react';
import { Phone, PhoneOff, Mic, MicOff, Video, Pause, VideoOff, GripHorizontal } from 'lucide-react';
import { sipService } from '../services/sipService';
import classNames from 'classnames';
import { useSelector, useDispatch } from 'react-redux';
import { resetPhone } from '../store/phoneSlice';

const Softphone = ({ extension, password, server, onCallEnd }) => {
    const dispatch = useDispatch();
    const { numberToDial, autoDial } = useSelector((state) => state.phone);
    const [status, setStatus] = useState('Disconnected');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [activeCall, setActiveCall] = useState(null);
    const [isMuted, setIsMuted] = useState(false);
    const [isVideoEnabled, setIsVideoEnabled] = useState(false);

    // Dragging State
    const [position, setPosition] = useState({ x: window.innerWidth - 350, y: window.innerHeight - 600 });
    const [isDragging, setIsDragging] = useState(false);
    const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

    // Ref for the audio/video element
    const remoteMediaRef = useRef(null);
    const phoneRef = useRef(null);

    // Auto Dial Effect
    useEffect(() => {
        if (autoDial && numberToDial) {
            setPhoneNumber(numberToDial);
            setTimeout(() => {
                if (sipService.userAgent) {
                    const session = sipService.call(numberToDial, isVideoEnabled);
                    setActiveCall(session);
                    setStatus('Calling...');
                    dispatch(resetPhone());
                }
            }, 500);
        }
    }, [autoDial, numberToDial, dispatch, isVideoEnabled]);

    useEffect(() => {
        if (extension && password) {
            sipService.init({
                extension,
                password,
                domain: server || 'localhost',
                websocketUrl: 'wss://localhost:8089/ws'
            }, remoteMediaRef.current);

            sipService.setCallbacks({
                onConnect: () => setStatus('Registered'),
                onDisconnect: () => {
                    setStatus('Disconnected');
                    if (activeCall && onCallEnd) onCallEnd();
                },
                onInvite: (session) => {
                    setActiveCall(session);
                    setStatus('Incoming Call...');
                }
            });
        }
    }, [extension, password, server]);

    // Drag Handlers
    const handleMouseDown = (e) => {
        setIsDragging(true);
        setDragOffset({
            x: e.clientX - position.x,
            y: e.clientY - position.y
        });
    };

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (isDragging) {
                setPosition({
                    x: e.clientX - dragOffset.x,
                    y: e.clientY - dragOffset.y
                });
            }
        };

        const handleMouseUp = () => {
            setIsDragging(false);
        };

        if (isDragging) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
        }

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging, dragOffset]);


    const handleCall = () => {
        if (phoneNumber) {
            const session = sipService.call(phoneNumber, isVideoEnabled);
            setActiveCall(session);
            setStatus('Calling...');
        }
    };

    const handleAnswer = () => {
        sipService.answer(isVideoEnabled);
        setStatus('Connected');
    };

    const handleHangup = () => {
        sipService.hangup();
        setActiveCall(null);
        setStatus('Registered');
        if (onCallEnd) onCallEnd();
    };

    const toggleMute = () => {
        setIsMuted(!isMuted);
    };

    const toggleVideo = () => {
        setIsVideoEnabled(!isVideoEnabled);
    };

    return (
        <div
            ref={phoneRef}
            style={{
                left: `${position.x}px`,
                top: `${position.y}px`,
                cursor: isDragging ? 'grabbing' : 'auto'
            }}
            className="fixed w-80 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden z-50 font-sans transition-shadow"
        >
            {/* Draggable Header */}
            <div
                onMouseDown={handleMouseDown}
                className="bg-gray-800 text-white p-3 flex justify-between items-center shadow-md cursor-grab active:cursor-grabbing select-none"
            >
                <div className="flex items-center space-x-2">
                    <GripHorizontal size={18} className="text-gray-400" />
                    <span className="font-semibold text-sm">Softphone - {extension}</span>
                </div>
                <span className={classNames("text-xs px-2 py-0.5 rounded-full uppercase tracking-wider font-bold", {
                    "bg-green-500": status === 'Registered' || status === 'Connected',
                    "bg-red-500": status === 'Disconnected',
                    "bg-yellow-500": status === 'Calling...' || status === 'Incoming Call...'
                })}>{status}</span>
            </div>

            {/* Video Preview Area (Only visible during call if enabled) */}
            <div className={classNames("bg-black transition-all duration-300 relative", {
                "h-48": isVideoEnabled && activeCall && status !== 'Registered',
                "h-0": !isVideoEnabled || !activeCall || status === 'Registered'
            })}>
                <video
                    ref={remoteMediaRef}
                    autoPlay
                    playsInline
                    className="w-full h-full object-cover"
                />
            </div>

            <audio ref={remoteMediaRef} autoPlay style={{ display: isVideoEnabled ? 'none' : 'none' }} />

            <div className="p-4 bg-gray-50">
                {/* Dial Display */}
                <div className="mb-4">
                    <input
                        type="text"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        className="w-full text-2xl text-center p-3 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-inner"
                        placeholder="Dial number..."
                    />
                </div>

                {/* Keypad */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, '*', 0, '#'].map((key) => (
                        <button
                            key={key}
                            onClick={() => setPhoneNumber(prev => prev + key)}
                            className="p-3 bg-white rounded-lg shadow-sm text-gray-700 font-bold text-lg hover:bg-gray-100 active:bg-gray-200 transition transform active:scale-95"
                        >
                            {key}
                        </button>
                    ))}
                </div>

                {/* Controls */}
                <div className="flex justify-center items-center space-x-3">
                    {!activeCall ? (
                        <>
                            <button
                                onClick={toggleVideo}
                                className={classNames("p-3 rounded-full shadow-md transition", {
                                    "bg-blue-100 text-blue-600": !isVideoEnabled,
                                    "bg-blue-600 text-white": isVideoEnabled
                                })}
                                title="Toggle Video"
                            >
                                {isVideoEnabled ? <Video size={20} /> : <VideoOff size={20} />}
                            </button>
                            <button
                                onClick={handleCall}
                                className="p-4 bg-green-500 rounded-full text-white shadow-lg hover:bg-green-600 transition transform hover:scale-105"
                            >
                                <Phone size={28} />
                            </button>
                        </>
                    ) : (
                        <>
                            {status === 'Incoming Call...' && (
                                <button
                                    onClick={handleAnswer}
                                    className="p-4 bg-green-500 rounded-full text-white shadow-lg hover:bg-green-600 transition animate-pulse"
                                >
                                    <Phone size={24} />
                                </button>
                            )}

                            <button
                                onClick={toggleMute}
                                className={classNames("p-3 rounded-full text-white shadow-lg transition", {
                                    "bg-gray-400": !isMuted,
                                    "bg-red-500": isMuted
                                })}
                                title="Mute"
                            >
                                {isMuted ? <MicOff size={20} /> : <Mic size={20} />}
                            </button>

                            <button
                                onClick={toggleVideo}
                                className={classNames("p-3 rounded-full text-white shadow-lg transition", {
                                    "bg-gray-400": !isVideoEnabled,
                                    "bg-blue-500": isVideoEnabled
                                })}
                                title="Video"
                            >
                                {isVideoEnabled ? <Video size={20} /> : <VideoOff size={20} />}
                            </button>

                            <button
                                onClick={handleHangup}
                                className="p-3 bg-red-500 rounded-full text-white shadow-lg hover:bg-red-600 transition"
                            >
                                <PhoneOff size={20} />
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Softphone;
