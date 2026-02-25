// ISR Page with 60 second revalidation
export const revalidate = 60;

export default async function ISRPage() {
  const timestamp = new Date().toISOString();
  
  return (
    <div className="min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-4">ISR Test</h1>
      <p className="mb-2">Revalidates every 60 seconds</p>
      <p className="text-sm">Generated: <strong>{timestamp}</strong></p>
      <a href="/" className="text-blue-600 mt-4 inline-block">← Home</a>
    </div>
  );
}
