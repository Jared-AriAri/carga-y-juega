import { Trophy, Clock, Gamepad2, CheckCircle2, Calendar, Download } from 'lucide-react';

interface StatsTabProps {
    claims: any[];
    gameSessions: any[];
}

export const StatsTab = ({ claims = [], gameSessions = [] }: StatsTabProps) => {
    const totalPlays = gameSessions.length;
    const redeemedCount = claims.filter(c => c.redeemed === true).length;
    const pendingCount = claims.filter(c => c.redeemed === false).length;

    const historial = [
        ...gameSessions.map(s => ({ ...s, _type: 'session' })),
        ...claims
            .filter(c => !gameSessions.some(s => s.prize_id === c.reward_id && s.user_id === c.user_id))
            .map(c => ({ ...c, _type: 'reward' }))
    ].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

    const downloadCSV = () => {
        const headers = ["Usuario", "Email", "Juego", "Premio", "Resultado", "Fecha", "Hora"];
        const rows = historial.map(item => {
            const date = new Date(item.created_at);
            return [
                item.profiles?.full_name || 'Anónimo',
                item.profiles?.email || 'N/A',
                item.games_catalog?.name || 'N/A',
                item.rewards_catalog?.title || 'Sin Premio',
                item.result === 'won' ? 'GANÓ' : item.result === 'lost' ? 'PERDIÓ' : 'N/A',
                date.toLocaleDateString('es-MX'),
                date.toLocaleTimeString('es-MX')
            ];
        });
        const csvContent = [headers.join(","), ...rows.map(row => row.map(value => `"${value}"`).join(","))].join("\n");
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `reporte_servicio_mundial_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                <div className="bg-white p-4 md:p-6 rounded-[2rem] border border-gray-100 shadow-sm">
                    <div className="w-8 h-8 md:w-10 md:h-10 bg-[#1A1A1A] rounded-xl md:rounded-2xl flex items-center justify-center mb-3 text-white">
                        <Gamepad2 className="w-4 h-4 md:w-5 md:h-5" />
                    </div>
                    <p className="text-[8px] md:text-[10px] font-black text-gray-400 uppercase tracking-widest">Jugadas</p>
                    <h3 className="text-xl md:text-2xl font-black text-gray-900 mt-1">{totalPlays}</h3>
                </div>

                <div className="bg-white p-4 md:p-6 rounded-[2rem] border border-gray-100 shadow-sm">
                    <div className="w-8 h-8 md:w-10 md:h-10 bg-[#16A34A] rounded-xl md:rounded-2xl flex items-center justify-center mb-3 text-white">
                        <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5" />
                    </div>
                    <p className="text-[8px] md:text-[10px] font-black text-gray-400 uppercase tracking-widest">Canjeados</p>
                    <h3 className="text-xl md:text-2xl font-black text-gray-900 mt-1">{redeemedCount}</h3>
                </div>

                <div className="bg-white p-4 md:p-6 rounded-[2rem] border border-gray-100 shadow-sm">
                    <div className="w-8 h-8 md:w-10 md:h-10 bg-[#F97316] rounded-xl md:rounded-2xl flex items-center justify-center mb-3 text-white">
                        <Clock className="w-4 h-4 md:w-5 md:h-5" />
                    </div>
                    <p className="text-[8px] md:text-[10px] font-black text-gray-400 uppercase tracking-widest">Pendientes</p>
                    <h3 className="text-xl md:text-2xl font-black text-gray-900 mt-1">{pendingCount}</h3>
                </div>

                <div className="bg-white p-4 md:p-6 rounded-[2rem] border border-gray-100 shadow-sm">
                    <div className="w-8 h-8 md:w-10 md:h-10 bg-[#3F3F46] rounded-xl md:rounded-2xl flex items-center justify-center mb-3 text-white">
                        <Trophy className="w-4 h-4 md:w-5 md:h-5" />
                    </div>
                    <p className="text-[8px] md:text-[10px] font-black text-gray-400 uppercase tracking-widest">Premios</p>
                    <h3 className="text-xl md:text-2xl font-black text-gray-900 mt-1">{claims.length}</h3>
                </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-[2.5rem] md:rounded-[3rem] overflow-hidden shadow-sm">
                <div className="p-6 md:p-8 border-b border-gray-50 bg-gray-50/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-center sm:text-left">
                        <h3 className="text-lg font-black text-gray-900 uppercase tracking-tighter">Historial Maestro</h3>
                        <p className="text-[10px] font-bold text-[#F97316] uppercase tracking-widest mt-1">Actividad en tiempo real</p>
                    </div>
                    <button
                        onClick={downloadCSV}
                        className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-[#F97316] text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-[#EA580C] transition-all shadow-lg shadow-orange-100 border-none cursor-pointer"
                    >
                        <Download className="w-4 h-4" />
                        Descargar CSV
                    </button>
                </div>

                <div className="hidden md:block overflow-x-auto">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-white border-b border-gray-50">
                                <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Usuario</th>
                                <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Juego / Premio</th>
                                <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Resultado</th>
                                <th className="px-8 py-5 text-right text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Fecha</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {historial.map((item) => (
                                <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-8 py-5">
                                        <p className="text-sm font-black text-gray-900 leading-none">{item.profiles?.full_name || 'Anónimo'}</p>
                                        <p className="text-[10px] font-bold text-gray-400 uppercase mt-1.5 tracking-tight">{item.profiles?.email}</p>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex flex-col gap-1">
                                            <span className="text-[11px] font-black text-[#F97316] uppercase">{item.games_catalog?.name || 'N/A'}</span>
                                            <span className="text-xs font-bold text-gray-700 uppercase">{item.rewards_catalog?.title || 'Sin premio'}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <span className={`inline-flex px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${item.result === 'won' ? 'bg-green-100 text-[#16A34A]' : 'bg-red-100 text-[#DC2626]'}`}>
                                            {item.result === 'won' ? 'GANÓ' : 'PERDIÓ'}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5 text-right font-mono text-[11px] text-gray-400 font-bold">
                                        {new Date(item.created_at).toLocaleDateString('es-MX')}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="md:hidden divide-y divide-gray-50">
                    {historial.length === 0 ? (
                        <div className="p-10 text-center text-xs font-bold text-gray-400 uppercase tracking-widest">Sin actividad registrada</div>
                    ) : (
                        historial.map((item) => (
                            <div key={item.id} className="p-5 flex flex-col gap-3">
                                <div className="flex justify-between items-start">
                                    <div className="max-w-[70%]">
                                        <p className="text-xs font-black text-gray-900 uppercase leading-none truncate">{item.profiles?.full_name || 'Anónimo'}</p>
                                        <p className="text-[9px] font-bold text-gray-400 uppercase mt-1 truncate">{item.profiles?.email}</p>
                                    </div>
                                    <div className="text-right shrink-0">
                                        <p className="text-[10px] font-mono font-bold text-gray-400">{new Date(item.created_at).toLocaleDateString('es-MX')}</p>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between bg-gray-50 p-3 rounded-2xl">
                                    <div className="flex flex-col">
                                        <span className="text-[9px] font-black text-[#F97316] uppercase tracking-tighter">{item.games_catalog?.name || 'Sistema'}</span>
                                        <span className="text-[10px] font-bold text-gray-700 uppercase truncate max-w-[150px]">{item.rewards_catalog?.title || 'Sin premio'}</span>
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${item.result === 'won' ? 'bg-green-100 text-[#16A34A]' : 'bg-red-100 text-[#DC2626]'}`}>
                                        {item.result === 'won' ? 'GANÓ' : 'PERDIÓ'}
                                    </span>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};