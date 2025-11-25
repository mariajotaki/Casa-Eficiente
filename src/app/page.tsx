import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, BarChart2, LayoutTemplate, Zap } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function WelcomePage() {
  const welcomeHeroImage = PlaceHolderImages.find(p => p.id === 'welcome-hero');

  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="h-8 w-8 text-accent" />
            <h1 className="text-2xl font-bold font-headline">CasaEficiente</h1>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative w-full h-[50vh] flex items-center justify-center text-center">
          {welcomeHeroImage && (
              <Image
                src={welcomeHeroImage.imageUrl}
                alt={welcomeHeroImage.description}
                fill
                className="object-cover"
                data-ai-hint={welcomeHeroImage.imageHint}
                priority
              />
            )}
          <div className="absolute inset-0 bg-primary/50" />
          <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground tracking-tight">
              Otimize seu consumo, economize na conta de luz.
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-primary-foreground/90">
              Crie a planta da sua casa, adicione seus eletrodomésticos e descubra onde você pode economizar energia e dinheiro.
            </p>
            <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/dashboard">
                Começar Agora <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </section>

        <section className="bg-secondary py-16 sm:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold font-headline">Funcionalidades Principais</h3>
              <p className="mt-2 text-lg text-muted-foreground">Tudo o que você precisa para uma casa mais eficiente.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card>
                <CardHeader className="items-center">
                  <div className="p-4 bg-primary/20 rounded-full">
                    <LayoutTemplate className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <CardTitle className="mt-4">Planta da Casa Interativa</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p>Desenhe os cômodos da sua casa de forma fácil e intuitiva para uma análise personalizada.</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="items-center">
                   <div className="p-4 bg-primary/20 rounded-full">
                    <BarChart2 className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <CardTitle className="mt-4">Relatórios Detalhados</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p>Visualize gráficos e tabelas do seu consumo por cômodo e por aparelho elétrico.</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="items-center">
                  <div className="p-4 bg-primary/20 rounded-full">
                    <Zap className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <CardTitle className="mt-4">Dicas com IA</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p>Receba dicas inteligentes e um plano de economia gerado por IA para reduzir seus custos.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} CasaEficiente. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
