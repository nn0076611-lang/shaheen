export default function Contact() {
  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-3xl font-bold text-center mb-4">Enroll Now</h1>

      <form className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Your Name"
          className="p-2 rounded text-black"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="p-2 rounded text-black"
        />
        <input
          type="text"
          placeholder="Course Name"
          className="p-2 rounded text-black"
        />

        <button className="bg-purple-600 p-2 rounded hover:bg-purple-700">
          Submit
        </button>
      </form>
    </div>
  );
}