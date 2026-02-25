import Image from 'next/image';

export default function ImagesPage() {
  return (
    <div className="min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-4">Image Optimization Test</h1>
      
      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-semibold mb-2">External Image</h2>
          <Image
            src="https://picsum.photos/800/600"
            alt="Random external image"
            width={800}
            height={600}
            className="rounded-lg"
          />
        </div>
        
        <div>
          <h2 className="text-2xl font-semibold mb-2">Responsive Image</h2>
          <Image
            src="https://picsum.photos/1200/800"
            alt="Responsive image"
            width={1200}
            height={800}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="rounded-lg"
          />
        </div>
        
        <a href="/" className="text-blue-600 inline-block mt-4">← Home</a>
      </div>
    </div>
  );
}
