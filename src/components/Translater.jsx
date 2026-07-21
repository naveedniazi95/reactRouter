import axios from "axios";
import { useState } from "react";

export default function Translater() {
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("ur");
  const [translatedText, setTranslatedText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const translateText = async () => {
    if (!text.trim()) return;

    setLoading(true);
    setError("");
    setTranslatedText("");

    try {
      const options = {
        method: "POST",
        url: "https://google-translator9.p.rapidapi.com/v2",
        headers: {
          "content-type": "application/json",
          "x-rapidapi-key": import.meta.env.VITE_RAPID_API_KEY,
          "x-rapidapi-host": import.meta.env.VITE_RAPID_API_HOST,
        },
        data: {
          q: text,
          source: "en",
          target: language,
          format: "text",
        },
      };

      const response = await axios.request(options);

      setTranslatedText(
        response.data.data.translations[0].translatedText
      );
    } catch (err) {
      console.log("Status:", err.response?.status);
      console.log("Response:", err.response?.data);
      console.error(err);
      setError("Translation failed. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 shadow-lg rounded-xl p-6 bg-yellow-50 ">
      <h1 className="text-3xl text-center font-bold mb-6">
        Translater App
      </h1>
      <textarea
        className="w-full border rounded-lg p-3 mb-4"
        rows="5"
        placeholder="write english text..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      >

      </textarea>
      <select className="w-full border rounded-lg p-3 mb-4" y
        value={language}
        onChange={(e) => setLanguage(e.target.value)}>
        <option value="ur">Urdu</option>
        <option value="ar">Arabic</option>
        <option value="hi">Hindi</option>
        <option value="sa">Spanish</option>
      </select>
      <button
        className="w-full bg-black text-white py-3 rounded-lg hover:bg-amber-500"
        onClick={translateText}
        disabled={loading}
      >
        {loading ? "Translating..." : "Translate"}
      </button>

      {error && (
        <p className="text-red-500 mt-4">
          {error}
        </p>
      )}

      {translatedText && (
        <div className="mt-6">
          <h2 className="font-semibold text-lg mb-2">
            Translated Text:
          </h2>

          <div className="bg-gray-100 p-4 rounded-lg">
            {translatedText}
          </div>
        </div>
      )}
    </div>
  )
}