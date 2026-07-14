type Props = {
  titulo: string;
  valor: string;
  variacao: string;
  cor: string;
  icone: string;
};

export default function StatCard({
  titulo,
  valor,
  variacao,
  cor,
  icone,
}: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 hover:shadow-xl transition-all duration-300">

      <div className="flex justify-between items-center">

        <div>

          <p className="text-gray-500 text-sm">
            {titulo}
          </p>

          <h2 className={`text-3xl font-bold mt-2 ${cor}`}>
            {valor}
          </h2>

          <p className="text-sm text-green-600 mt-3 font-semibold">
            {variacao}
          </p>

        </div>

        <div className="text-5xl">
          {icone}
        </div>

      </div>

    </div>
  );
}