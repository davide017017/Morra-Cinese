import Link from 'next/link';

export default function NotFound() {
    return (
        <main className="page">
            <h1 className="page-title">Pagina non trovata</h1>
            <div className="panel flex justify-center">
                <Link href="/" className="btn btn-primary">
                    Menu principale
                </Link>
            </div>
        </main>
    );
}
