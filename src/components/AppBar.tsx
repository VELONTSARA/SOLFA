import { useState } from 'react';
import { Music, Search, Settings, X } from 'lucide-react';
import { Link } from 'react-router-dom'; // Importation nécessaire

const AppBar = () => {
  const [isSearching, setIsSearching] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  return (
    <nav className="bg-emerald-800 text-white shadow-md h-20 flex items-center px-4 border-b border-emerald-900 transition-all sticky top-0 z-50">
      
      {/* --- GAUCHE : LOGO CLIQUABLE --- */}
      <Link to="/" className="flex items-center gap-3 shrink-0 hover:opacity-80 transition-opacity">
        <div className="bg-white/10 p-2 rounded-full shadow-inner">
          <Music size={22} className="text-emerald-300" />
        </div>
        <div className="flex flex-col">
          <h1 className="text-lg font-bold leading-none tracking-tight">
            SOLFA <span className="text-emerald-400">MALAGASY</span>
          </h1>
          <p className="text-[10px] uppercase tracking-[0.2em] text-emerald-300 opacity-80">
            Fihirana & Tiona
          </p>
        </div>
      </Link>

      {/* --- DROITE : RECHERCHE + PARAMETRES --- */}
      <div className="flex-1 flex justify-end items-center gap-2">
        <div className={`relative flex items-center ease-in-out  ${isSearching ? 'flex-1 max-w-[300px]' : 'w-10'}`}>
          {isSearching ? (
            <>
              <input
                autoFocus
                type="text"
                placeholder="Hikaroka hira..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="w-full bg-emerald-900/50 border border-emerald-600/50 text-white placeholder:text-emerald-400/40 py-2 pl-4 pr-10 rounded-full outline-none focus:ring-2 focus:ring-emerald-400 text-sm"
              />
              <button onClick={() => { setIsSearching(false); setSearchValue(""); }} className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-300">
                <X size={18} />
              </button>
            </>
          ) : (
            <button onClick={() => setIsSearching(true)} className="p-2 hover:bg-emerald-700 rounded-full">
              <Search size={22} />
            </button>
          )}
        </div>
        <button className="p-2 hover:bg-emerald-700 rounded-full shrink-0">
          <Settings size={22} />
        </button>
      </div>
    </nav>
  );
};

export default AppBar;