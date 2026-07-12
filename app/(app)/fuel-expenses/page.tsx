import { getFuelLogs, getExpenses, getVehicles, getTotalOperationalCost } from "@/lib/db";
import FuelExpenseForms from "./FuelExpenseForms";
import FuelExpenseTables from "./FuelExpenseTables";

export default function FuelExpensesPage() {
  const fuelLogs = getFuelLogs();
  const expenses = getExpenses();
  const vehicles = getVehicles();
  const total = getTotalOperationalCost();

  return (
    <>
      <h1 className="text-lg font-semibold text-slate-900">Fuel &amp; Expense Management</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <FuelExpenseForms vehicles={vehicles} />
        <FuelExpenseTables fuelLogs={fuelLogs} expenses={expenses} total={total} />
      </div>
    </>
  );
}
