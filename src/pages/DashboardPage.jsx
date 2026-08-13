import { useState, useEffect } from 'react';
import { getExpensesApi, createExpenseApi, deleteExpenseApi, getExpenseStatsApi } from '../api';
import ExpenseForm from '../components/expenses/ExpenseForm';
import ExpenseList from '../components/expenses/ExpenseList';
import StatsOverview from '../components/dashboard/StatsOverview';

export default function DashboardPage() {
  const [expenses, setExpenses] = useState([]);
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Dates par défaut pour l'année en cours (ex: 2026)
  const currentYear = new Date().getFullYear();
  const startDate = `${currentYear}-01-01`;
  const endDate = `${currentYear}-12-31`;

  const loadData = async () => {
    try {
      setLoading(true);
      const [expensesData, statsData] = await Promise.all([
        getExpensesApi(),
        getExpenseStatsApi(startDate, endDate),
      ]);
      setExpenses(expensesData);
      setStats(statsData);
    } catch (err) {
      console.error('Erreur lors du chargement des données:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAddExpense = async (newExpenseData) => {
    try {
      setSubmitting(true);
      await createExpenseApi(newExpenseData);
      await loadData(); // Rafraîchit les listes et les statistiques d'agrégation
    } catch (err) {
      console.error("Erreur lors de l'ajout:", err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteExpense = async (id) => {
    if (!window.confirm('Voulez-vous vraiment supprimer cette dépense ?')) return;
    try {
      await deleteExpenseApi(id);
      await loadData();
    } catch (err) {
      console.error('Erreur lors de la suppression:', err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">Tableau de Bord</h1>
          <p className="text-sm text-slate-500">Suivez vos dépenses et analysez votre budget en temps réel.</p>
        </div>

        {/* Section des Statistiques & Graphiques globaux */}
        <StatsOverview stats={stats} />

        {/* Formulaire d'ajout rapide */}
        <ExpenseForm onSubmit={handleAddExpense} loading={submitting} />

        {/* Liste détaillée des transactions */}
        <ExpenseList expenses={expenses} onDelete={handleDeleteExpense} loading={loading} />
      </div>
    </div>
  );
}