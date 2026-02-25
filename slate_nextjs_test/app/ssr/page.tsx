// SSR Page - renders on every request
export const dynamic = 'force-dynamic';

export default async function SSRPage() {
  const timestamp = new Date().toISOString();
  const randomNumber = Math.floor(Math.random() * 1000);
  
  return (
    <div className="min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-4">SSR Test</h1>
      <p className="mb-2">Renders fresh on every request</p>
      <p className="text-sm">Time: <strong>{timestamp}</strong></p>
      <p className="text-sm">Random: <strong>{randomNumber}</strong></p>
      <a href="/" className="text-blue-600 mt-4 inline-block">← Home</a>
    </div>
  );
}
