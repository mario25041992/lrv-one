export default function Sidebar() {
  return (
    <aside className="w-72 h-screen bg-slate-900 text-white flex flex-col">

      <div className="p-6 border-b border-slate-800">
        <h1 className="text-3xl font-bold text-yellow-500">
          LRV ONE
        </h1>

        <p className="text-sm text-slate-400 mt-1">
          Plataforma Inteligente
        </p>
      </div>

      <nav className="flex-1 p-6 space-y-3">

        <button className="w-full text-left rounded-lg p-3 hover:bg-slate-800 transition">
          📊 Dashboard
        </button>

        <button className="w-full text-left rounded-lg p-3 hover:bg-slate-800 transition">
          📦 Pedidos
        </button>

        <button className="w-full text-left rounded-lg p-3 hover:bg-slate-800 transition">
          🛒 Produtos
        </button>

        <button className="w-full text-left rounded-lg p-3 hover:bg-slate-800 transition">
          💰 Financeiro
        </button>

        <button className="w-full text-left rounded-lg p-3 hover:bg-slate-800 transition">
          📈 Margens
        </button>

        <button className="w-full text-left rounded-lg p-3 hover:bg-slate-800 transition">
          📋 Relatórios
        </button>

        <button className="w-full text-left rounded-lg p-3 hover:bg-slate-800 transition">
          ⚙ Configurações
        </button>

      </nav>

    </aside>
  );
}