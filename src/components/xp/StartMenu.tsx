import { User, LogOut, Power } from 'lucide-react';

interface StartMenuProps {
    onClose: () => void;
}

const StartMenu = ({ onClose }: StartMenuProps) => {
    return (
        <div className="absolute bottom-[30px] left-0 z-50 flex h-[400px] w-[300px] flex-col rounded-t-lg border-[2px] border-[#0055EA] bg-white shadow-2xl overflow-hidden font-['Tahoma']">
            {/* Header */}
            <div className="flex h-12 items-center gap-3 bg-gradient-to-b from-[#245DDA] to-[#1F52C6] px-3 shadow-md">
                <div className="flex h-8 w-8 items-center justify-center rounded-sm border-2 border-white/40 bg-[#D3E5FA] shadow-inner overflow-hidden">
                    <User className="h-6 w-6 text-[#1F52C6] translate-y-1" />
                </div>
                <span className="text-sm font-bold text-white drop-shadow-md">Guest</span>
            </div>

            {/* Body */}
            <div className="flex flex-1 border-t border-[#0055EA]">
                {/* Left Column (Programs) */}
                <div className="flex-1 bg-white p-1 flex flex-col gap-1">
                    <div className="flex items-center gap-2 p-2 hover:bg-[#2F71CD] hover:text-white cursor-pointer rounded-sm group">
                        <div className="h-6 w-6 bg-blue-500 rounded-sm"></div>
                        <div className="flex flex-col">
                            <span className="text-xs font-bold text-black group-hover:text-white">Internet Explorer</span>
                            <span className="text-[10px] text-gray-500 group-hover:text-white/80">Browser</span>
                        </div>
                    </div>
                    <div className="h-px bg-gradient-to-r from-transparent via-[#D1CEBF] to-transparent my-1" />
                    <div className="flex items-center gap-2 p-2 hover:bg-[#2F71CD] hover:text-white cursor-pointer rounded-sm">
                        <span className="text-xs text-black group-hover:text-white">All Programs</span>
                        <div className="ml-auto text-[10px] text-black group-hover:text-white">▶</div>
                    </div>
                </div>

                {/* Right Column (System) */}
                <div className="w-[120px] bg-[#D3E5FA] border-l border-[#95BDEB] p-1 flex flex-col gap-1">
                    <div className="p-1 hover:bg-[#2F71CD] hover:text-white cursor-pointer rounded-sm">
                        <span className="text-xs font-bold text-[#00136B] hover:text-white">My Documents</span>
                    </div>
                    <div className="p-1 hover:bg-[#2F71CD] hover:text-white cursor-pointer rounded-sm">
                        <span className="text-xs font-bold text-[#00136B] hover:text-white">My Pictures</span>
                    </div>
                    <div className="p-1 hover:bg-[#2F71CD] hover:text-white cursor-pointer rounded-sm">
                        <span className="text-xs font-bold text-[#00136B] hover:text-white">My Music</span>
                    </div>
                    <div className="h-px bg-[#95BDEB] my-1" />
                    <div className="p-1 hover:bg-[#2F71CD] hover:text-white cursor-pointer rounded-sm">
                        <span className="text-xs text-[#00136B] hover:text-white">My Computer</span>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="flex h-10 items-center justify-end gap-2 bg-gradient-to-b from-[#245DDA] to-[#1F52C6] px-3 border-t border-[#0055EA]">
                <button className="flex items-center gap-1 rounded-sm px-2 py-1 hover:bg-[#1945A8] text-white text-xs">
                    <LogOut className="h-3 w-3" />
                    Log Off
                </button>
                <button className="flex items-center gap-1 rounded-sm px-2 py-1 hover:bg-[#1945A8] text-white text-xs">
                    <Power className="h-3 w-3 bg-red-500 rounded-full p-0.5" />
                    Turn Off Computer
                </button>
            </div>
        </div>
    );
};

export default StartMenu;
