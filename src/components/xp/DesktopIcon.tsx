import { LucideIcon } from 'lucide-react';
import { cn } from '../../lib/utils';

interface DesktopIconProps {
    label: string;
    icon?: LucideIcon;
    imageSrc?: string;
    onClick?: () => void;
    className?: string;
}

const DesktopIcon = ({ label, icon: Icon, imageSrc, onClick, className }: DesktopIconProps) => {
    return (
        <div
            onClick={onClick}
            className={cn(
                "flex w-[70px] flex-col items-center gap-1 cursor-pointer group p-1 rounded-sm hover:bg-[#0B246A]/20 active:bg-[#0B246A]/40",
                className
            )}
        >
            <div className="h-10 w-10 flex items-center justify-center">
                {imageSrc ? (
                    <img src={imageSrc} alt={label} className="h-full w-full object-contain drop-shadow-md" />
                ) : Icon ? (
                    <div className="h-full w-full bg-blue-500 rounded-lg shadow-md flex items-center justify-center border border-white/30 group-hover:brightness-110">
                        <Icon className="text-white h-6 w-6" />
                    </div>
                ) : null}
            </div>
            <span className="text-white text-xs drop-shadow-[1px_1px_1px_rgba(0,0,0,1)] bg-[#0B246A]/0 px-1 rounded group-hover:bg-[#0B246A]/50 text-center leading-tight select-none">
                {label}
            </span>
        </div>
    );
};

export default DesktopIcon;
