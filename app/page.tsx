import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col bg-gray-400 min-h-screen">
      <main className="flex-1 ">
       <section className="container mx-auto px-4 py-32 bg-black">
        <div className="mx-auto max-w-4xl text-center">
        <h1 className="text-white mb-6 text-6xl font-bold">A better way to track your application</h1>
        <p className="text-muted-foreground mb-10 text-xl">Capture, manage and organize your job search in one place</p>
        </div>
       </section>
      </main>
    </div>
  );
}
