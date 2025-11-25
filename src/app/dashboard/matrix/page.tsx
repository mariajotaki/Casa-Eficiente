
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ElectricalMatrixChart } from './components/electrical-matrix-chart';
import { EnergyMatrixChart } from './components/energy-matrix-chart';

export default function MatrixPage() {
  const brazilEnergyImage = PlaceHolderImages.find(p => p.id === 'brazil-energy');

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold font-headline mb-6">Matriz Energética e Elétrica Brasileira</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>O que é a Matriz Energética vs. Matriz Elétrica?</CardTitle>
            </CardHeader>
            <CardContent className="text-base text-muted-foreground space-y-4">
              <p>
                É comum confundir os dois conceitos, mas eles são diferentes. A <strong>Matriz Energética</strong> representa o conjunto de todas as fontes de energia (renováveis e não renováveis) usadas para movimentar carros, preparar comida nos fogões e gerar eletricidade.
              </p>
              <p>
                Já a <strong>Matriz Elétrica</strong> é uma parte da matriz energética, mostrando apenas as fontes utilizadas para a geração de energia elétrica. O Brasil se destaca por ter uma das matrizes <strong>elétricas</strong> mais renováveis do mundo.
              </p>
            </CardContent>
          </Card>
        
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Matriz Energética Brasileira (2023)</CardTitle>
              <CardDescription>Fontes de energia consumidas no país.</CardDescription>
            </CardHeader>
            <CardContent>
              <EnergyMatrixChart />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Matriz Elétrica Brasileira (2023)</CardTitle>
              <CardDescription>Fontes usadas para gerar eletricidade.</CardDescription>
            </CardHeader>
            <CardContent>
              <ElectricalMatrixChart />
            </CardContent>
          </Card>
        </div>

        {brazilEnergyImage && (
            <Card className="overflow-hidden lg:col-span-2">
              <div className="aspect-video relative">
                <Image
                  src={brazilEnergyImage.imageUrl}
                  alt={brazilEnergyImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={brazilEnergyImage.imageHint}
                />
              </div>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">O investimento em fontes como eólica e solar tem crescido exponencialmente, diversificando a matriz e aumentando a segurança energética do país.</p>
              </CardContent>
            </Card>
        )}
      </div>
    </div>
  );
}
