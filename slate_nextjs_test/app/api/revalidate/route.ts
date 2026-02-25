// On-demand revalidation API
import { revalidatePath, revalidateTag } from 'next/cache';

export async function POST(request: Request) {
  const body = await request.json();
  const { path, tag } = body;
  
  try {
    if (path) {
      revalidatePath(path);
      return Response.json({ revalidated: true, path, timestamp: new Date().toISOString() });
    }
    
    if (tag) {
      revalidateTag(tag, {});
      return Response.json({ revalidated: true, tag, timestamp: new Date().toISOString() });
    }
    
    return Response.json({ error: 'Missing path or tag' }, { status: 400 });
  } catch (err) {
    return Response.json({ error: 'Error revalidating', details: String(err) }, { status: 500 });
  }
}
