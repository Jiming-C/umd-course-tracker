import { ReactNode } from 'react';
import { X, Minus, Square } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

interface WindowProps {
    title: string;
    children: ReactNode;
    onClose?: () => void;
    onMinimize?: () => void;
    className?: string;
    isActive?: boolean;
    onFocus?: () => void;
}

const Window = ({ title, children, onClose, onMinimize, className, isActive = true, onFocus }: WindowProps) => {
    return (
        <motion.div
            drag
            dragMomentum={false}
            onMouseDown={onFocus}
            className={cn(
                "absolute flex flex-col overflow-hidden rounded-t-lg rounded-b-none border-[3px] border-[#0055EA] bg-[#ECE9D8] shadow-xl",
                isActive ? "z-10" : "z-0",
                className
            )}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
        >
            {/* Title Bar - Drag Handle */}
            <div className={cn(
                "flex h-8 items-center justify-between px-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] cursor-default",
                isActive
                    ? "bg-gradient-to-b from-[#0058EE] via-[#3593FF] to-[#288EFF]"
                    : "bg-gradient-to-b from-[#7697E7] via-[#7697E7] to-[#7697E7]" // Dimmed for inactive
            )}>
                <div className="flex items-center gap-2 pointer-events-none">
                    <span className="font-['Tahoma'] text-[13px] font-bold text-white drop-shadow-[1px_1px_1px_rgba(0,0,0,0.5)]">
                        {title}
                    </span>
                </div>
                <div className="flex items-center gap-1" onPointerDown={(e) => e.stopPropagation()}>
                    <button
                        onClick={onMinimize}
                        className="flex h-[21px] w-[21px] items-center justify-center rounded-[3px] border border-white/30 bg-[#288EFF] text-white shadow-[inset_1px_1px_0_rgba(255,255,255,0.3)] hover:brightness-110 active:brightness-90"
                    >
                        <Minus className="h-3 w-3" strokeWidth={3} />
                    </button>
                    <button className="flex h-[21px] w-[21px] items-center justify-center rounded-[3px] border border-white/30 bg-[#288EFF] text-white shadow-[inset_1px_1px_0_rgba(255,255,255,0.3)] hover:brightness-110 active:brightness-90">
                        <Square className="h-2.5 w-2.5" strokeWidth={3} />
                    </button>
                    <button
                        onClick={onClose}
                        className="flex h-[21px] w-[21px] items-center justify-center rounded-[3px] border border-white/30 bg-[#E0422E] text-white shadow-[inset_1px_1px_0_rgba(255,255,255,0.3)] hover:brightness-110 active:brightness-90"
                    >
                        <X className="h-3.5 w-3.5" strokeWidth={3} />
                    </button>
                </div>
            </div>

            {/* Menu Bar */}
            <div className="flex items-center gap-4 border-b border-[#D1CEBF] bg-[#ECE9D8] px-2 py-1 text-[11px] text-black">
                <span className="hover:bg-[#316AC5] hover:text-white px-1 cursor-default">File</span>
                <span className="hover:bg-[#316AC5] hover:text-white px-1 cursor-default">Edit</span>
                <span className="hover:bg-[#316AC5] hover:text-white px-1 cursor-default">View</span>
                <span className="hover:bg-[#316AC5] hover:text-white px-1 cursor-default">Favorites</span>
                <span className="hover:bg-[#316AC5] hover:text-white px-1 cursor-default">Tools</span>
                <span className="hover:bg-[#316AC5] hover:text-white px-1 cursor-default">Help</span>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-auto bg-white p-1">
                {children}
            </div>
        </motion.div>
    );
};

export default Window;
