
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { EnergyMatrixChart } from './components/energy-matrix-chart';

export default function MatrixPage() {
  const brazilEnergyImage = PlaceHolderImages.find(p => p.id === 'brazil-energy');

  return (
    <div className="p-4 sm:p-6 lg:p-8 flex items-center justify-center h-full">
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Matriz Energética Brasileira 2024</CardTitle>
            <CardDescription className="text-center">Fonte: Balanço Energético Nacional 2024 (ano base 2023) - EPE</CardDescription>
          </CardHeader>
          <CardContent>
            <EnergyMatrixChart />
          </CardContent>
        </Card>
    </div>
  );
}
