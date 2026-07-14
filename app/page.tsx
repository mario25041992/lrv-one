import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import StatCard from "@/components/dashboard/StatCard";
import SalesChart from "@/components/dashboard/SalesChart";
export default function Home() {
  return (
    <div className="flex h-screen">

      <Sidebar />

      <div className="flex-1 flex flex-col">

        <Header />

        <main className="flex-1 bg-gray-100 p-8">

          <div className="grid grid-cols-4 gap-6">

          <StatCard
  titulo="Faturamento"
  valor="R$ 185.420"
  variacao="+18% em relação ao mês passado"
  cor="text-blue-600"
  icone="💰"
/>

<StatCard
  titulo="Lucro"
  valor="R$ 42.860"
  variacao="+8,4%"
  cor="text-green-600"
  icone="📈"
/>

<StatCard
  titulo="Pedidos"
  valor="523"
  variacao="+31 pedidos"
  cor="text-orange-500"
  icone="📦"
/>

<StatCard
  titulo="Margem"
  valor="23,4%"
  variacao="-1,2%"
  cor="text-purple-600"
  icone="📊"
/>
<div className="mt-8">

  <SalesChart />

</div>
          </div>

        </main>

      </div>

    </div>
  );
}