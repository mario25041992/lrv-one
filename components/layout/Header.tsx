export default function Header() {
  return (

    <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8">

      <div>

        <h1 className="text-2xl font-bold text-slate-800">
          Dashboard
        </h1>

        <p className="text-gray-500">
          Bem-vindo ao LRV ONE
        </p>

      </div>

      <div className="flex items-center gap-6">

        <button className="text-2xl">
          🔔
        </button>

        <div className="w-11 h-11 rounded-full bg-yellow-500 flex items-center justify-center font-bold text-black">
          R
        </div>

      </div>

    </header>

  );
}