import { useCallback, useEffect, useState } from "react"

export default function StringGenerater() {
  const [length, setLength] = useState(5);
  const [randomString, setRandomString] = useState();

  const generateRandomString = useCallback(() => {
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    let result = "";

    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * characters.length));
      setRandomString(result);
    }
  }, [length]);

  useEffect(() => {
    generateRandomString();

  }, [generateRandomString])

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-400">
      <div className="mt-6 bg-white shadow-lg rounded-lg w-96 p-8">
        <h1 className="text-center font-bold text-2xl mb-6">
          String Generater
        </h1>
        <label className="block mb-2 font-medium">
          String Length:
        </label>
        <input
          type="number"
          min="1"
          max="100"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="w-full border rounded p-2 mb-4"
        />
        <button
          onClick={generateRandomString}
          className="w-full bg-black text-white py-2 rounded hover:bg-amber-500" >
          Generate String
        </button>
        <div className="mt-6">
          <label className="block mb-2 font-medium">
            Generated String:
          </label>
          <textarea
            value={randomString}
            rows="4"
            className="w-full border rounded p-2"
          />
        </div>
      </div>
    </div>
  );
};


