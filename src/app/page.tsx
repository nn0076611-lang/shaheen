import Image from "next/image";

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-center mb-6">
        Explore Courses
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gray-800 p-4 rounded">
          <Image
            src="/course1.jpg"
            alt="Course 1"
            width={400}
            height={200}
            className="rounded mb-2"
          />
          <h2 className="text-xl font-semibold">Web Development</h2>
          <p>Learn modern web technologies</p>
        </div>

        <div className="bg-gray-800 p-4 rounded">
          <Image
            src="/course2.jpg"
            alt="Course 2"
            width={400}
            height={200}
            className="rounded mb-2"
          />
          <h2 className="text-xl font-semibold">UI/UX Design</h2>
          <p>Design beautiful interfaces</p>
        </div>
      </div>
    </div>
  );
}