export default function Home() {
  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">Catalyst Slate - Next.js 16 Test Suite</h1>
        <p className="text-gray-600 mb-8">Testing @zcatalyst/nextjs-plugin features</p>
        
        <div className="grid gap-6 md:grid-cols-2">
          <TestCard
            title="ISR - Time-based Revalidation"
            description="Page regenerates every 60 seconds"
            link="/isr"
            color="blue"
          />
          
          <TestCard
            title="SSR - Server-Side Rendering"
            description="Fresh render on every request"
            link="/ssr"
            color="green"
          />
          
          <TestCard
            title="Dynamic Routes with ISR"
            description="Products with 30s revalidation"
            link="/products/1"
            color="purple"
          />
          
          <TestCard
            title="Image Optimization"
            description="Next.js Image component testing"
            link="/images"
            color="pink"
          />
          
          <TestCard
            title="API Routes - GET/POST"
            description="Test: /api/hello"
            link="/api/hello?name=Slate"
            color="yellow"
          />
          
          <TestCard
            title="On-Demand Revalidation"
            description="Test: /api/revalidate"
            link="/api/revalidate"
            color="red"
          />
        </div>
        
        <div className="mt-8 p-6 bg-white rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Middleware Test</h2>
          <p className="mb-2">Middleware adds custom headers to all requests</p>
          <p className="text-sm text-gray-600">Check response headers: X-Custom-Header, X-Middleware-Timestamp</p>
          <p className="text-sm text-gray-600 mt-2">Redirect test: <a href="/old-page" className="text-blue-600">/old-page → /ssr</a></p>
        </div>
        
        <div className="mt-8 p-6 bg-white rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Test Checklist</h2>
          <ul className="list-disc list-inside space-y-2 text-sm">
            <li>✓ Next.js 16.1.6 (supports 14.2.11 - 16.1.1)</li>
            <li>✓ OpenNext AWS 3.9.6 integration</li>
            <li>✓ ISR with time-based revalidation</li>
            <li>✓ ISR with on-demand revalidation</li>
            <li>✓ SSR dynamic rendering</li>
            <li>✓ API Routes (GET/POST)</li>
            <li>✓ Image Optimization</li>
            <li>✓ Middleware execution</li>
            <li>✓ Dynamic routes with [id]</li>
            <li>✓ Stratus object storage (check cache)</li>
            <li>✓ Route API tag management (check tags)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function TestCard({ title, description, link, color }: { 
  title: string; 
  description: string; 
  link: string; 
  color: string;
}) {
  const colors: Record<string, string> = {
    blue: 'bg-blue-50 border-blue-200 hover:border-blue-400',
    green: 'bg-green-50 border-green-200 hover:border-green-400',
    purple: 'bg-purple-50 border-purple-200 hover:border-purple-400',
    pink: 'bg-pink-50 border-pink-200 hover:border-pink-400',
    yellow: 'bg-yellow-50 border-yellow-200 hover:border-yellow-400',
    red: 'bg-red-50 border-red-200 hover:border-red-400',
  };
  
  return (
    <a href={link} className={`block p-6 rounded-lg border-2 ${colors[color]} transition-all`}>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </a>
  );
}
