import React, { useState } from 'react';
import { Check, Layers } from 'lucide-react';

export interface BaseMapOption {
    id: string;
    label: string;
    thumb: string;
}

export const BASE_MAPS: BaseMapOption[] = [
    { id: 'osm', label: '标准地图', thumb: 'https://tile.openstreetmap.org/5/26/13.png' },
    { id: 'topo', label: '地形图', thumb: 'https://a.tile.opentopomap.org/5/26/13.png' },
    { id: 'dark', label: '深色地图', thumb: 'https://a.basemaps.cartocdn.com/dark_all/5/26/13.png' },
];

interface MiniBaseMapSwitcherProps {
    activeId: string;
    onSelect: (id: string) => void;
}

export const MiniBaseMapSwitcher: React.FC<MiniBaseMapSwitcherProps> = ({ activeId, onSelect }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [isClicked, setIsClicked] = useState(false);

    const isExpanded = isHovered || isClicked;
    const activeMap = BASE_MAPS.find(m => m.id === activeId) || BASE_MAPS[0];

    return (
        <div 
            className="relative flex items-center justify-end pointer-events-auto"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* 展开的列表 */}
            <div 
                className={`flex gap-2 p-1.5 bg-white/90 backdrop-blur-xl border border-slate-200/60 rounded-xl shadow-2xl transition-all duration-300 origin-right mr-2 ${
                    isExpanded ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-4 scale-90 pointer-events-none'
                }`}
            >
                {BASE_MAPS.map((m) => (
                    <div 
                        key={m.id} 
                        className={`relative group cursor-pointer w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${
                            activeId === m.id ? 'border-blue-500 shadow-md scale-105 z-10' : 'border-transparent hover:border-blue-300'
                        }`}
                        onClick={() => {
                            onSelect(m.id);
                            setIsClicked(false);
                        }}
                    >
                        <img src={m.thumb} className="w-full h-full object-cover" alt={m.label} />
                        <div className={`absolute inset-0 bg-black/10 group-hover:bg-transparent transition-all ${activeId === m.id ? 'bg-transparent' : ''}`}></div>
                        <div className={`absolute bottom-0 left-0 right-0 py-0.5 text-center text-[9px] font-black text-white transition-all ${activeId === m.id ? 'bg-blue-500' : 'bg-black/40'}`}>
                            {m.label}
                        </div>
                        {activeId === m.id && (
                            <div className="absolute top-1 right-1 bg-blue-500 text-white rounded-full p-0.5 shadow-sm">
                                <Check size={8} />
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* 默认状态的图标按钮 */}
            <button 
                onClick={() => setIsClicked(!isClicked)}
                className={`w-10 h-10 bg-white/90 backdrop-blur-xl border border-slate-200/60 rounded-xl shadow-xl flex items-center justify-center transition-all ring-1 ring-slate-900/5 ${
                    isExpanded ? 'text-blue-600 border-blue-200 bg-white' : 'text-slate-500 hover:text-blue-600 hover:bg-white'
                }`}
                title="切换底图"
            >
                <div className="relative w-6 h-6 rounded-md overflow-hidden border border-slate-200 shadow-sm">
                    <img src={activeMap.thumb} className="w-full h-full object-cover" alt="" />
                    <div className="absolute inset-0 bg-black/5"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Layers size={12} className="text-white drop-shadow-md" />
                    </div>
                </div>
            </button>
        </div>
    );
};
