import { Calendar, ShieldAlert } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const SidebarActions = () => {
    const location = useLocation();

    return (
        <div className="hidden md:flex fixed right-0 top-[60%] -translate-y-1/2 z-40 flex-col gap-1.5 items-end select-none">

            {/* Termin */}
            {location.pathname !== '/termin-vereinbaren' && (
                <Link
                    to="/termin-vereinbaren"
                    className="flex items-center justify-end bg-[#0082d5] hover:bg-[#0070b8] text-white h-[52px] rounded-l-xl shadow-md transition-all duration-300 ease-in-out w-[52px] hover:w-[260px] overflow-hidden relative group border-l border-white/20"
                >
                    <span className="absolute right-[60px] text-[13px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        Termin online buchen
                    </span>
                    <div className="w-[52px] h-[52px] flex items-center justify-center flex-shrink-0">
                        <Calendar className="w-5 h-5 text-white" />
                    </div>
                </Link>
            )}

            {/* Schaden melden */}
            {location.pathname !== '/schaden-melden' && (
                <Link
                    to="/schaden-melden"
                    className="flex items-center justify-end bg-orange-500 hover:bg-orange-600 text-white h-[52px] rounded-l-xl shadow-md transition-all duration-300 ease-in-out w-[52px] hover:w-[260px] overflow-hidden relative group border-l border-white/20"
                >
                    <span className="absolute right-[60px] text-[13px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        Schaden online melden
                    </span>
                    <div className="w-[52px] h-[52px] flex items-center justify-center flex-shrink-0">
                        <ShieldAlert className="w-5 h-5 text-white" />
                    </div>
                </Link>
            )}

        </div>
    );
};

export default SidebarActions;
