import { FiCheck, FiX, FiAlertCircle } from 'react-icons/fi';

interface ToastProps {
    message: string;
    type: 'success' | 'error';
    onClose: () => void;
}

export default function Toast({ message, type, onClose }: ToastProps) {
    return (
        <div
            className={`fixed top-8 right-8 z-50 transform animate-in slide-in-from-right duration-500 max-w-md ${
                type === 'success' ? 'animate-pulse' : ''
            }`}
        >
            <div className={`relative overflow-hidden rounded-2xl backdrop-blur-xl border-2 shadow-2xl ${
                type === 'success' 
                    ? 'bg-gradient-to-r from-emerald-500/20 to-green-500/20 border-emerald-500/50' 
                    : 'bg-gradient-to-r from-red-500/20 to-pink-500/20 border-red-500/50'
            }`}>
                {/* Glow effect */}
                <div className={`absolute inset-0 rounded-2xl blur-xl ${
                    type === 'success' ? 'bg-emerald-500/30' : 'bg-red-500/30'
                } -z-10`}></div>
                
                {/* Content */}
                <div className="relative p-6">
                    <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-2xl ${
                            type === 'success' 
                                ? 'bg-emerald-500/20 text-emerald-400' 
                                : 'bg-red-500/20 text-red-400'
                        }`}>
                            {type === 'success' ? (
                                <FiCheck className="text-2xl" />
                            ) : (
                                <FiAlertCircle className="text-2xl" />
                            )}
                        </div>
                        <div className="flex-1">
                            <p className="text-white font-bold text-lg mb-1">
                                {type === 'success' ? 'Success!' : 'Error!'}
                            </p>
                            <p className="text-gray-300 text-sm leading-relaxed">
                                {message}
                            </p>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-white/10 rounded-xl transition-all text-gray-400 hover:text-white"
                        >
                            <FiX className="text-xl" />
                        </button>
                    </div>
                </div>
                
                {/* Animated progress bar */}
                <div className={`h-1 ${
                    type === 'success' 
                        ? 'bg-gradient-to-r from-emerald-500 to-green-500' 
                        : 'bg-gradient-to-r from-red-500 to-pink-500'
                } animate-pulse`}></div>
            </div>
        </div>
    );
}
