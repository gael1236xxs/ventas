import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

// Datos de ejemplo para ventas mensuales
const dataVentasMensuales = [
  { name: 'Ene', ventas: 4000 },
  { name: 'Feb', ventas: 3000 },
  { name: 'Mar', ventas: 6000 },
  { name: 'Abr', ventas: 8000 },
  { name: 'May', ventas: 5000 },
  { name: 'Jun', ventas: 9000 },
];

// Datos de ejemplo para ventas por producto
const dataVentasProductos = [
  { name: 'Producto A', ventas: 5000 },
  { name: 'Producto B', ventas: 3000 },
  { name: 'Producto C', ventas: 7000 },
];

export default function DashboardVentas() {
  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center text-gray-800">Dashboard de Ventas 2025</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Gráfica de líneas: Ventas mensuales */}
        <div className="bg-white border rounded-lg p-4 shadow-sm">
          <h2 className="font-semibold mb-4 text-lg text-gray-700">Tendencia de Ventas Mensuales</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dataVentasMensuales}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="ventas"
                stroke="#8884d8"
                activeDot={{ r: 8 }}
                name="Ventas ($)"
              />
            </LineChart>
          </ResponsiveContainer>
          <p className="mt-2 text-sm text-gray-600">
            <strong>Interpretación:</strong> Las ventas muestran un crecimiento constante, con un pico en junio.
          </p>
        </div>

        {/* Gráfica de barras: Ventas por producto */}
        <div className="bg-white border rounded-lg p-4 shadow-sm">
          <h2 className="font-semibold mb-4 text-lg text-gray-700">Ventas por Producto</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dataVentasProductos}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="ventas" fill="#82ca9d" name="Ventas ($)" />
            </BarChart>
          </ResponsiveContainer>
          <p className="mt-2 text-sm text-gray-600">
            <strong>Interpretación:</strong> El "Producto C" es el más vendido. Considerar aumentar su producción y promocionarlo en campañas futuras para maximizar ingresos.
          </p>
        </div>
      </div>

      {/* Tabla: Top productos */}
      <div className="bg-white border rounded-lg p-4 shadow-sm">
        <h2 className="font-semibold mb-4 text-lg text-gray-700">Top 3 Productos Más Vendidos</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Producto</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ventas ($)</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {dataVentasProductos.map((producto, index) => (
                <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{producto.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{producto.ventas}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Resumen e insights */}
      <div className="bg-white border rounded-lg p-4 shadow-sm">
        <h2 className="font-semibold mb-4 text-lg text-gray-700">Resumen e Insights</h2>
        <ul className="list-disc pl-5 space-y-2 text-gray-600">
          <li>
            <strong>Junio fue el mes con mayores ventas:</strong> Analizar las acciones realizadas en este mes para replicar su éxito.
          </li>
          <li>
            <strong>Producto C lidera las ventas:</strong> Evaluar aumentar su inventario y destacarlo en promociones.
          </li>
          <li>
            <strong>Febrero tuvo las ventas más bajas:</strong> Investigar posibles causas (ej: temporada, stock, competencia) y planificar estrategias para el próximo año.
        </li>
        </ul>
    </div>
    </div>
);
}