"use client";

import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import { dashboard } from "@/lib/dashboard";

export default function SalesChart() {

  return (

    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-xl font-bold mb-5">

        Evolução das Vendas

      </h2>

      <div className="h-80">

        <ResponsiveContainer width="100%" height="100%">

          <LineChart data={dashboard.vendasMensais}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="mes" />

            <YAxis />

            <Tooltip />

            <Line

              type="monotone"

              dataKey="valor"

              stroke="#2563eb"

              strokeWidth={4}

            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>

  );

}