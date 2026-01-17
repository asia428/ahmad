import Image from "next/image";

export default function Home() {
  return (
    <main className="p-8 text-center">
      <h2 className="text-3xl font-bold text-blue-900 mb-4">
        Welcome to Dar-e-Arqam School
      </h2>

      <Image
        src="/school.jpg"
        alt="school"
        width={800}
        height={400}
        className="mx-auto rounded-lg shadow-lg"
      />

      <p className="mt-6 text-gray-700 max-w-2xl mx-auto">
        Dar-e-Arqam School ek behtareen educational institute hai
        jo quality education aur Islamic values ke sath
        students ka future bright banata hai.
      </p>
    </main>
  );
}
