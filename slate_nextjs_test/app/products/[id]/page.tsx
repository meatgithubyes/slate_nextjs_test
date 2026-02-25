// Dynamic route with ISR
export const revalidate = 30;

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const timestamp = new Date().toISOString();
  
  return (
    <div className="min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-4">Product {id}</h1>
      <p>ISR with 30s revalidation</p>
      <p className="text-sm">Generated: {timestamp}</p>
      <a href="/" className="text-blue-600 mt-4 inline-block">← Home</a>
    </div>
  );
}

export async function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }, { id: '3' }];
}
