import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MatrixChart } from './components/matrix-chart';

export default function MatrixPage() {
  const brazilEnergyImage = PlaceHolderImages.find(p => p.id === 'brazil-energy');

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold font-headline mb-6">Matriz Energética Brasileira</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>O que é a Matriz Energética?</CardTitle>
            </CardHeader>
            <CardContent className="text-base text-muted-foreground space-y-4">
              <p>
                A matriz energética representa o conjunto de fontes de energia utilizadas para suprir as necessidades de um país. O Brasil se destaca por ter uma das matrizes mais renováveis do mundo, especialmente no setor elétrico.
              </p>
              <p>
                Isso significa que grande parte da nossa eletricidade vem de fontes que não se esgotam e têm um impacto ambiental menor, como a água dos rios (hidrelétricas), o vento (eólica) e o sol (solar).
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Fontes Renováveis vs. Não Renováveis</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground space-y-4">
              <div>
                <h3 className="font-semibold text-foreground mb-1">Fontes Renováveis</h3>
                <p>São aquelas que se regeneram naturalmente em um curto espaço de tempo. No Brasil, as principais são:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li><strong>Hidrelétrica:</strong> A principal fonte, utilizando a força da água dos rios.</li>
                  <li><strong>Biomassa:</strong> Energia gerada a partir da queima de matéria orgânica, como o bagaço da cana-de-açúcar.</li>
                  <li><strong>Eólica:</strong> Energia gerada pela força dos ventos.</li>
                  <li><strong>Solar:</strong> Energia captada da luz do sol.</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Fontes Não Renováveis</h3>
                <p>São fontes que levam milhões de anos para se formar e cujas reservas são finitas. Incluem:</p>
                 <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li><strong>Petróleo e derivados:</strong> Usados em termelétricas.</li>
                  <li><strong>Gás Natural:</strong> Outra fonte para termelétricas.</li>
                  <li><strong>Carvão Mineral:</strong> Menos expressivo na matriz elétrica, mas ainda utilizado.</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Composição da Matriz Elétrica</CardTitle>
              <CardDescription>Distribuição percentual aproximada</CardDescription>
            </CardHeader>
            <CardContent>
              <MatrixChart />
            </CardContent>
          </Card>
          {brazilEnergyImage && (
            <Card className="overflow-hidden">
              <div className="aspect-w-16 aspect-h-9 relative">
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
    </div>
  );
}
