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

        const csvContent = [
            headers.join(","),
            ...rows.map(row => row.map(value => `"${value}"`).join(","))
        ].join("\n");

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `reporte_alcaraz_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm">
                    <div className="w-10 h-10 bg-blue-500 rounded-2xl flex items-center justify-center mb-4 text-white shadow-lg shadow-blue-200">
                        <Gamepad2 className="w-5 h-5" />
                    </div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Jugadas</p>
                    <h3 className="text-2xl font-black text-gray-900 mt-1">{totalPlays}</h3>
                </div>

                <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm">
                    <div className="w-10 h-10 bg-[#006847] rounded-2xl flex items-center justify-center mb-4 text-white shadow-lg shadow-green-200">
                        <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Canjeados</p>
                    <h3 className="text-2xl font-black text-gray-900 mt-1">{redeemedCount}</h3>
                </div>

                <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm">
                    <div className="w-10 h-10 bg-orange-500 rounded-2xl flex items-center justify-center mb-4 text-white shadow-lg shadow-orange-200">
                        <Clock className="w-5 h-5" />
                    </div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Pendientes</p>
                    <h3 className="text-2xl font-black text-gray-900 mt-1">{pendingCount}</h3>
                </div>

                <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm">
                    <div className="w-10 h-10 bg-purple-500 rounded-2xl flex items-center justify-center mb-4 text-white shadow-lg shadow-purple-200">
                        <Trophy className="w-5 h-5" />
                    </div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Premios</p>
                    <h3 className="text-2xl font-black text-gray-900 mt-1">{claims.length}</h3>
                </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-[3rem] overflow-hidden shadow-sm">
                <div className="p-8 border-b border-gray-50 bg-gray-50/30 flex items-center justify-between">
                    <div>
                        <h3 className="text-lg font-black text-gray-900 uppercase tracking-tighter">Historial Maestro</h3>
                        <p className="text-[10px] font-bold text-[#006847] uppercase tracking-widest mt-1">Sesiones de juego en tiempo real</p>
                    </div>
                    <button
                        onClick={downloadCSV}
                        className="flex items-center gap-2 px-6 py-3 bg-[#006847] text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-[#004d35] transition-all shadow-lg shadow-green-100 border-none cursor-pointer"
                    >
                        <Download className="w-4 h-4" />
                        Descargar CSV
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-white border-b border-gray-50">
                                <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Usuario</th>
                                <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Juego</th>
                                <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Premio</th>
                                <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Resultado</th>
                                <th className="px-8 py-5 text-right text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Fecha</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {historial.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-8 py-12 text-center text-sm text-gray-400 font-bold">
                                        Sin actividad registrada
                                    </td>
                                </tr>
                            ) : historial.map((item) => {
                                const name = item.profiles?.full_name || 'Usuario Desconocido';
                                const email = item.profiles?.email;
                                const gameName = item.games_catalog?.name || null;
                                const prize = item.rewards_catalog?.title || null;
                                const result = item.result || null;

                                return (
                                    <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-2xl bg-gray-100 flex items-center justify-center font-black text-[#006847] text-xs shadow-inner">
                                                    {name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-black text-gray-900 leading-none">{name}</p>
                                                    <p className="text-[10px] font-bold text-gray-400 uppercase mt-1.5 tracking-tight">{email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5">
                                            {gameName ? (
                                                <span className="text-[11px] font-black text-blue-600 uppercase tracking-tighter">
                                                    {gameName}
                                                </span>
                                            ) : (
                                                <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">—</span>
                                            )}
                                        </td>
                                        <td className="px-8 py-5">
                                            {prize ? (
                                                <div className="flex items-center gap-2">
                                                    <Trophy className="w-3 h-3 text-yellow-500" />
                                                    <span className="text-xs font-black text-gray-700 uppercase">{prize}</span>
                                                </div>
                                            ) : (
                                                <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Sin premio</span>
                                            )}
                                        </td>
                                        <td className="px-8 py-5">
                                            {result ? (
                                                <span className={`inline-flex px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${result === 'won'
                                                    ? 'bg-green-100 text-[#006847]'
                                                    : 'bg-red-100 text-red-600'
                                                    }`}>
                                                    {result === 'won' ? 'GANÓ' : 'PERDIÓ'}
                                                </span>
                                            ) : (
                                                <span className="text-[9px] font-bold text-gray-300 uppercase tracking-widest">—</span>
                                            )}
                                        </td>
                                        <td className="px-8 py-5 text-right font-mono text-[11px] text-gray-400 font-bold">
                                            <div className="flex items-center justify-end gap-2">
                                                <Calendar className="w-3 h-3" />
                                                {new Date(item.created_at).toLocaleDateString('es-MX')}
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};