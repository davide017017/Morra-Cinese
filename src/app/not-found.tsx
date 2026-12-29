import Link from 'next/link';

export default function NotFound() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-gradient-to-b from-amber-100 to-orange-100 px-4 text-center">
            <h1 className="text-4xl font-extrabold text-gray-800">Pagina non trovata</h1>
            <Link href="/" className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white font-bold rounded-lg focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-blue-700">
                Menu principale
            </Link>
        </main>
    );
}
