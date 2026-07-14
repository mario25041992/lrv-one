export default function PeriodSelector() {

  return (

    <div className="flex gap-3">

      <button className="rounded-lg bg-blue-600 px-4 py-2 text-white">
        Hoje
      </button>

      <button className="rounded-lg border px-4 py-2">
        Semana
      </button>

      <button className="rounded-lg border px-4 py-2">
        Mês
      </button>

      <button className="rounded-lg border px-4 py-2">
        Personalizado
      </button>

    </div>

  );

}