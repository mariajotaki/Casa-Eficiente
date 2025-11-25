
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Zap } from 'lucide-react';

export default function LoginPage() {
    const { user, signInWithGoogle, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (user) {
            router.push('/dashboard');
        }
    }, [user, router]);

    if (loading || user) {
        return <div className="flex h-screen items-center justify-center">Carregando...</div>;
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-secondary">
            <Card className="w-full max-w-sm">
                <CardHeader className="text-center">
                    <Zap className="h-12 w-12 text-accent mx-auto" />
                    <CardTitle className="mt-4 text-2xl font-bold">Bem-vindo ao CasaEficiente</CardTitle>
                    <CardDescription>Faça login para continuar</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button onClick={signInWithGoogle} className="w-full">
                        Entrar com Google
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
