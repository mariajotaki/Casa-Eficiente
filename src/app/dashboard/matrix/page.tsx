
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { EnergyMatrixChart } from './components/energy-matrix-chart';
import { ElectricalMatrixChart } from './components/electrical-matrix-chart';

export default function MatrixPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <header className="text-center mb-8">
        <h1 className="text-3xl font-bold font-headline">Matrizes Energética e Elétrica do Brasil</h1>
        <p className="text-muted-foreground">Fonte: Balanço Energético Nacional 2024 (ano base 2023) - EPE</p>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start justify-center">
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Matriz Energética Brasileira 2024</CardTitle>
          </CardHeader>
          <CardContent>
            <EnergyMatrixChart />
          </CardContent>
        </Card>
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Matriz Elétrica Brasileira 2024</CardTitle>
          </CardHeader>
          <CardContent>
            <ElectricalMatrixChart />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
