import { useEffect, useRef, useState } from "react";

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

const useSpeechRecognition = (onFinal) => {
  const recognitionRef = useRef(null);
  const onFinalRef = useRef(onFinal);

  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState("");
  const [error, setError] = useState("");

  const supported = Boolean(SpeechRecognition);

  // Callback ka latest version hamesha ref me rakho
  useEffect(() => {
    onFinalRef.current = onFinal;
  }, [onFinal]);

  useEffect(() => {
    if (!supported) return;

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-IN";

    recognition.onresult = (event) => {
      let interimText = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
          onFinalRef.current(result[0].transcript.trim());
        } else {
          interimText += result[0].transcript;
        }
      }

      setInterim(interimText);
    };

    recognition.onerror = (event) => {
      if (event.error === "aborted") return;

      const messages = {
        "no-speech":
          "We didn't hear anything. Check that your microphone works, speak a bit louder, and try again.",
        "not-allowed":
          "Microphone access is blocked. Allow it from the lock icon in the address bar and try again.",
        "service-not-allowed":
          "Microphone access is blocked. Allow it from the lock icon in the address bar and try again.",
        "audio-capture": "No microphone was found on this device.",
        network:
          "Voice input needs an internet connection. If you use a VPN or the Brave browser, try Chrome without it.",
        "language-not-supported":
          "This language isn't supported for voice input.",
      };
      setError(
        messages[event.error] || "Voice input failed. Please try again.",
      );
    };

    recognition.onend = () => {
      setListening(false);
      setInterim("");
    };

    [
      "start",
      "audiostart",
      "soundstart",
      "speechstart",
      "speechend",
      "end",
    ].forEach((name) =>
      recognition.addEventListener(name, () => console.log("[mic]", name)),
    );
    recognition.addEventListener("error", (e) =>
      console.log("[mic] error:", e.error),
    );

    recognitionRef.current = recognition;

    return () => recognition.abort();
  }, [supported]);

  const start = () => {
    if (!recognitionRef.current || listening) return;
    setError("");
    try {
      recognitionRef.current.start();
      setListening(true);
    } catch {
      // already started
    }
  };

  const stop = () => {
    recognitionRef.current?.stop();
  };

  return { supported, listening, interim, error, start, stop };
};

export default useSpeechRecognition;
