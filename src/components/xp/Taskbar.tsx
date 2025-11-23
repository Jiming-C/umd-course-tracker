import { useState, useEffect } from 'react';
import { Volume2 } from 'lucide-react';
import { cn } from '../../lib/utils';

interface TaskbarProps {
    onStartClick: () => void;
    isStartOpen: boolean;
    windows: Array<{ id: string; title: string; minimized: boolean }>;
    onWindowClick: (id: string) => void;
}

const Taskbar = ({ onStartClick, isStartOpen, windows, onWindowClick }: TaskbarProps) => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 flex h-[30px] select-none items-center justify-between bg-gradient-to-b from-[#245DDA] via-[#245DDA] to-[#1F52C6] border-t border-[#3E80F2]">
            {/* Start Button */}
            <button
                onClick={onStartClick}
                className={cn(
                    "ml-0 flex h-full items-center gap-1 rounded-r-[10px] px-3 pl-2 shadow-[inset_1px_1px_0_rgba(255,255,255,0.3)] hover:brightness-110 active:brightness-95 transition-all",
                    isStartOpen
                        ? "bg-[#1945A8] shadow-inner"
                        : "bg-gradient-to-b from-[#3C9E3C] to-[#368F36]"
                )}
            >
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white italic font-serif font-bold text-[#D54634] shadow-sm">
                    <span className="translate-y-[-1px] translate-x-[0.5px]">W</span>
                </div>
                <span className="font-['Tahoma'] text-[14px] font-bold italic text-white drop-shadow-[1px_1px_1px_rgba(0,0,0,0.5)]">
                    start
                </span>
            </button>

            {/* Taskbar Items */}
            <div className="flex-1 px-2 flex items-center gap-1 overflow-x-auto">
                {windows.map(win => (
                    <div
                        key={win.id}
                        onClick={() => onWindowClick(win.id)}
                        className={cn(
                            "flex w-[160px] items-center gap-2 rounded-[2px] px-2 py-1 cursor-pointer border-b-2",
                            !win.minimized
                                ? "bg-[#1945A8] shadow-inner border-[#1945A8]"
                                : "bg-[#3C81F3] shadow-[inset_1px_1px_2px_rgba(255,255,255,0.3)] hover:bg-[#5394FF] border-[#E68B2C]"
                        )}
                    >
                        <span className="truncate text-[11px] text-white">{win.title}</span>
                    </div>
                ))}
            </div>

            {/* System Tray */}
            <div className="flex h-full items-center gap-3 bg-[#0B76E0] px-3 border-l border-[#154FA6] shadow-[inset_1px_0_0_rgba(255,255,255,0.2)]">
                <Volume2 className="h-3.5 w-3.5 text-white" />
                <span className="text-[11px] text-white">
                    {time.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
                </span>
            </div>
        </div>
    );
};

export default Taskbar;
