import { useState, useEffect } from "react";
import useDebounce from "../hooks/useDebounce";

export default function DebounceSearchDemo() {
  const [text, setText] = useState("");

  const debouncedText = useDebounce(text, 500);

  useEffect(() => {
    if (debouncedText) {
      console.log("Searching for:", debouncedText);
    }
  }, [debouncedText]);

  return (
    <div className="p-6 max-w-xl mx-auto bg-white rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-4">Debounced Search Demo</h2>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type to search..."
        className="w-full p-2 border rounded mb-4"
      />

      <p className="mb-2">
        <span className="font-semibold">Current Input:</span> {text}
      </p>
      <p className="mb-2">
        <span className="font-semibold">Debounced Value:</span> {debouncedText}
      </p>
    </div>
  );
}
