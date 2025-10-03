import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-red-50 to-white text-center px-6">
      
      {/* City Banner */}
      <div className="relative w-full max-w-3xl h-64 mb-8">
        <Image
          src="/lahore-banner.jpg" // apni image public/lahore-banner.jpg me daalna
          alt="City Lahore"
          fill
          className="object-cover rounded-2xl shadow-lg"
        />
      </div>

      {/* Title */}
      <h1 className="text-4xl font-extrabold text-red-800 mb-4">
        Welcome to Lahore
      </h1>

      {/* Subtitle */}
      <p className="text-lg text-gray-700 max-w-2xl mb-8">
        Lahore, the heart of Pakistan, is known for its rich history, vibrant culture, 
        Mughal architecture, and delicious food. 
        A city where tradition meets modern life. 
        Discover the beauty and charm of Lahore with us!
      </p>

      {/* CTA Button */}
      <a
        href="#explore"
        className="px-6 py-3 bg-red-600 text-white rounded-full shadow-md hover:bg-red-700 transition"
      >
        Explore Lahore
      </a>
    </main>
  );
}
