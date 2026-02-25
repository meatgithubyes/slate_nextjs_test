// API Route - GET request
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const name = searchParams.get('name') || 'Guest';
  
  return Response.json({
    message: `Hello, ${name}!`,
    timestamp: new Date().toISOString(),
    method: 'GET'
  });
}

// API Route - POST request
export async function POST(request: Request) {
  const body = await request.json();
  
  return Response.json({
    message: 'Data received',
    received: body,
    timestamp: new Date().toISOString(),
    method: 'POST'
  });
}
