export default function StatsOverview({ stats = [] }) {
  const totalAmount = stats.reduce((acc, curr) => acc + (curr.totalAmount || 0), 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Carte Total Dépensé */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 border-l-4 border-l-red-500 shadow-sm">
        <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
          Total Dépensé
        </h4>
        <p className="text-3xl font-extrabold text-slate-900">
          {totalAmount.toFixed(2)} €
        </p>
      </div>

      {/* Detail par Catégorie */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm md:col-span-2">
        <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
          Répartition par Catégorie
        </h4>

        {stats.length === 0 ? (
          <p className="text-sm text-slate-400">Aucune donnée pour cette période.</p>
        ) : (
          <div className="space-y-3">
            {stats.map((item) => {
              const percentage = totalAmount > 0
                ? ((item.totalAmount / totalAmount) * 100).toFixed(1)
                : 0;

              return (
                <div key={item._id} className="flex items-center justify-between text-sm border-b border-slate-100 pb-2 last:border-0 last:pb-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-700">{item._id}</span>
                    <span className="text-xs text-slate-400">({item.count} ops)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-slate-900">{item.totalAmount.toFixed(2)} €</span>
                    <span className="bg-slate-100 text-slate-600 text-xs px-2 py-0.5 rounded font-medium">
                      {percentage}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}