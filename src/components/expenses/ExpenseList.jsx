export default function ExpenseList({ expenses = [], onDelete, loading = false }) {
  if (loading) {
    return <p className="text-sm text-slate-500">Chargement des transactions...</p>;
  }

  if (expenses.length === 0) {
    return (
      <div className="bg-slate-50 border border-dashed border-slate-300 rounded-xl p-8 text-center text-slate-500 text-sm">
        Aucune dépense enregistrée pour le moment.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-4 border-b border-slate-100">
        <h3 className="text-base font-bold text-slate-800">Historique des Dépenses</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50 text-slate-500 border-b border-slate-200">
              <th className="p-3 font-semibold">Date</th>
              <th className="p-3 font-semibold">Catégorie</th>
              <th className="p-3 font-semibold">Description</th>
              <th className="p-3 font-semibold">Montant</th>
              <th className="p-3 font-semibold text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {expenses.map((exp) => (
              <tr key={exp._id} className="hover:bg-slate-50 transition-colors">
                <td className="p-3 whitespace-nowrap">
                  {new Date(exp.date).toLocaleDateString('fr-FR')}
                </td>
                <td className="p-3 whitespace-nowrap">
                  <span className="bg-blue-50 text-blue-700 font-medium px-2.5 py-1 rounded-md text-xs">
                    {exp.category}
                  </span>
                </td>
                <td className="p-3">{exp.description}</td>
                <td className="p-3 whitespace-nowrap font-bold text-red-600">
                  -{Number(exp.amount).toFixed(2)} €
                </td>
                <td className="p-3 whitespace-nowrap text-center">
                  <button
                    onClick={() => onDelete(exp._id)}
                    className="text-xs text-red-600 hover:text-red-800 border border-red-200 hover:border-red-400 px-2.5 py-1 rounded transition-colors cursor-pointer"
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}