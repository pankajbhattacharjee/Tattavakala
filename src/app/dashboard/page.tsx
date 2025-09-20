"use client";

import Image from 'next/image';
import { Eye, MessageSquare, DollarSign, Star, Plus } from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const stats = [
    { icon: Eye, title: "Views", value: "1,240" },
    { icon: MessageSquare, title: "Engagement", value: "186" },
    { icon: DollarSign, title: "Sales", value: "28" },
    { icon: Star, title: "Best Seller", value: "Bamboo Basket" },
];

const topProducts = [
    { name: "Bamboo Basket", price: "₹499", sales: 15, imageId: "bamboo-basket" },
    { name: "Ceramic Vase", price: "₹899", sales: 8, imageId: "ceramic-vase" },
    { name: "Handwoven Shawl", price: "₹1,299", sales: 5, imageId: "handwoven-shawl" },
    { name: "Wooden Sculpture", price: "₹1,599", sales: 2, imageId: "wooden-sculpture" },
];

export default function DashboardPage() {
    const router = useRouter();

    return (
        <AppLayout>
            <div className="p-6">
                <header className="text-center">
                    <h1 className="font-headline text-3xl text-primary">Tattavakala</h1>
                    <p className="mt-1 text-muted-foreground">Artisan Dashboard</p>
                </header>

                <section className="my-6">
                    <h2 className="font-headline text-xl text-foreground">Sales Insights</h2>
                    <Card className="mt-2 text-center">
                        <CardHeader>
                            <CardTitle className="text-sm font-medium text-muted-foreground">Total Sales</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-4xl font-bold text-primary">₹4,250</p>
                        </CardContent>
                    </Card>

                    <div className="mt-4 grid grid-cols-2 gap-4">
                        {stats.map(stat => (
                            <Card key={stat.title}>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                                    <stat.icon className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">{stat.value}</div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </section>

                <section className="my-6">
                    <h2 className="font-headline text-xl text-foreground">Top Products</h2>
                    <div className="mt-2 grid grid-cols-2 gap-4">
                        {topProducts.map(product => {
                            const image = PlaceHolderImages.find(img => img.id === product.imageId);
                            return (
                                <Card key={product.name} className="overflow-hidden">
                                    {image && (
                                        <div className="relative h-24 w-full">
                                            <Image 
                                                src={image.imageUrl} 
                                                alt={image.description} 
                                                fill 
                                                className="object-cover" 
                                                data-ai-hint={image.imageHint}
                                            />
                                        </div>
                                    )}
                                    <CardContent className="p-3 text-center">
                                        <p className="truncate font-semibold">{product.name}</p>
                                        <p className="font-bold text-primary">{product.price}</p>
                                        <p className="text-xs text-muted-foreground">{product.sales} sales</p>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                </section>

                <Button className="w-full" onClick={() => router.push('/upload')}>
                    <Plus className="mr-2 h-4 w-4" /> Add New Product
                </Button>
            </div>
        </AppLayout>
    );
}
