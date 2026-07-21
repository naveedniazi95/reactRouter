import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-blue-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center">
          <span className="px-4 py-2 rounded-full bg-amber-300">
            QSkill Frontend Develpor Internship 2026
          </span>
          <h1 className="mt-6 text-5xl md:text-7xl font-bold">
            React & Tailwind
            <span className="block text-amber-300">
              Project
            </span>
          </h1>
          <p className="mt-6 text-gray-100 max-w-2xl mx-auto text-lg">
            A modern React application featuring a Text Translator,
            Random String Generator, and Client-Side Routing using
            React Router.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/translater"
              className="px-8 py-3 bg-amber-400 hover:bg-amber-500 rounded-xl transition duration-300 font-semibold"
            >
              Translater
            </Link>
            <Link
              to="/stringGenerater"
              className="px-8 py-3 rounded-xl border border-gray-50 hover:bg-amber-400 transition duration-300 font-semibold"
            >
              String Generater
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
