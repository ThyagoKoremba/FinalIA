import { Head, Link, usePage } from '@inertiajs/react';

export default function CatalogoLayout({ seccion, titulo, accion, children }) {
    const { success } = usePage().props;

    return (
        <>
            <Head title={titulo} />
            <header className="barra">
                <div className="contenedor barra-interior">
                    <Link href="/items" className="marca">Laboratorio de Innovación Maker</Link>
                    <nav aria-label="Navegación principal">
                        <Link href="/items" aria-current={seccion === 'items' ? 'page' : undefined}>Ítems</Link>
                        <Link href="/categorias" aria-current={seccion === 'categorias' ? 'page' : undefined}>Categorías</Link>
                    </nav>
                </div>
            </header>
            <main className="contenedor">
                <div className="cabecera">
                    <h1>{titulo}</h1>
                    {accion}
                </div>
                {success && <p className="aviso" role="status">{success}</p>}
                {children}
            </main>
        </>
    );
}
