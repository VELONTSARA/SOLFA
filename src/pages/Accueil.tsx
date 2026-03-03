import { useState } from "react";
import { Quote, PlusCircle, Trash2 } from "lucide-react";

// Structure de données matricielle pour l'alignement
interface BlocMatrice {
  id: string;
  notes: string[][]; // [4 voix SATB][4 colonnes]
  mots: string[];    // [4 mots sous les colonnes]
}

const Accueil = () => {
  // État initial avec tes données d'origine organisées en matrice
  const [blocs, setBlocs] = useState<BlocMatrice[]>([
    {
      id: "b1",
      notes: [
        ["s,, s,", ".d", "r .d", ""], // Soprano
        ["m,, m,", ".s,", "l, .s,", ""], // Alto
        ["d,, d", ".m", "f .m", ""],    // Tenor
        ["d,, d,", ".d,", "r, .d,", ""], // Basse
      ],
      mots: ["nio de", "he -", "noy ny", ""],
    }
  ]);

  // Ajouter un bloc (conserve strictement tes 4 colonnes)
  const ajouterBlocDerriere = () => {
    const nouveauBloc: BlocMatrice = {
      id: "b-" + Date.now(),
      notes: Array(4).fill(null).map(() => Array(4).fill("")),
      mots: Array(4).fill(""),
    };
    setBlocs([...blocs, nouveauBloc]);
  };

  // Mise à jour d'une note spécifique
  const updateNote = (bIdx: number, vIdx: number, cIdx: number, val: string) => {
    const copy = [...blocs];
    copy[bIdx].notes[vIdx][cIdx] = val;
    setBlocs(copy);
  };

  // Mise à jour d'un mot spécifique
  const updateMot = (bIdx: number, cIdx: number, val: string) => {
    const copy = [...blocs];
    copy[bIdx].mots[cIdx] = val;
    setBlocs(copy);
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 p-4 md:p-8 animate-in fade-in duration-700">
      <header className="mb-4">
        <div className="flex justify-between items-end pb-2 border-b-4 border-emerald-800">
          <div className="flex items-center gap-2 text-emerald-700">
            <Quote size={12} fill="currentColor" className="opacity-20" />
            <h1 className="text-2xl font-black text-gray-600 tracking-tighter uppercase">Sitrano aho</h1>
          </div>
          <p className="text-sm text-gray-500 font-bold italic tracking-wide">Lioka 5 : 12b</p>
        </div>
      </header>

      {/* flex-wrap et gap-x-1 conservés exactement comme ton code */}
      <div className="flex flex-wrap items-start gap-y-2 gap-x-1">
        {blocs.map((bloc, bIdx) => (
          <div key={bloc.id} className="flex items-start bg-white p-2 rounded-xl shadow-sm border border-gray-100 transition-all hover:shadow-md">
            
            {/* BARRE VERTICALE DÉBUT */}
            <div className="border-r-2 border-gray-800 h-16 mr-1 mt-1"></div>

            {/* LOGIQUE DE COLONNE (Rendu de tes 4 colonnes horizontales) */}
            {[0, 1, 2, 3].map((colIdx) => (
              <div key={colIdx} className="flex items-start">
                <div className="flex flex-col items-center">
                  
                  {/* LES 4 LIGNES DE NOTES (SATB) */}
                  <div className="flex flex-col gap-0 mb-1 font-mono text-[10px] md:text-xs font-bold">
                    {[0, 1, 2, 3].map((voixIdx) => (
                      <input
                        key={voixIdx}
                        type="text"
                        value={bloc.notes[voixIdx][colIdx]}
                        onChange={(e) => updateNote(bIdx, voixIdx, colIdx, e.target.value)}
                        className="h-4 w-9 bg-transparent text-center text-emerald-900 outline-none border-none p-0 placeholder-shown:bg-emerald-50/30 focus:bg-emerald-100"
                        placeholder="-" 
                      />
                    ))}
                  </div>

                  {/* MOT EN BAS */}
                  <div className="w-full h-6 flex items-end">
                    <input
                      type="text"
                      value={bloc.mots[colIdx]}
                      onChange={(e) => updateMot(bIdx, colIdx, e.target.value)}
                      className="w-[55px] bg-transparent text-center font-bold text-[9px] text-gray-500 uppercase border-b border-gray-100 outline-none focus:border-emerald-400 focus:text-emerald-700"
                      placeholder="..."
                    />
                  </div>
                </div>

                {/* SYMBOLES SÉPARATEURS (Gérés par index pour rester fixe) */}
                <div className="flex flex-col gap-0 mx-0.5">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="h-4 flex items-center justify-center text-gray-300 w-3">
                      {colIdx === 1 ? "|" : colIdx === 3 ? "" : ":"}
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* BARRE VERTICALE FIN */}
            <div className="border-r-2 border-gray-800 h-16 ml-1 mt-1"></div>
          </div>
        ))}

        {/* BOUTONS D'ACTION (Styles originaux) */}
        <div className="flex items-center gap-3 self-center ml-4">
          <button 
            onClick={ajouterBlocDerriere}
            className="p-3 rounded-full bg-emerald-600 text-white hover:bg-emerald-700 transition-all active:scale-95 shadow-lg"
          >
            <PlusCircle size={24} />
          </button>
          
          {blocs.length > 1 && (
            <button 
              onClick={() => setBlocs(blocs.slice(0, -1))}
              className="p-3 rounded-full bg-white text-gray-400 hover:text-red-500 border border-gray-200 hover:border-red-100 transition-all shadow-sm"
            >
              <Trash2 size={20} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Accueil;