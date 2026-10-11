import { useEffect, useRef, useState } from "react";
import { BsArrowDownCircleFill } from "react-icons/bs";
import { FaArrowsRotate } from "react-icons/fa6";
import { IoIosCloseCircle } from "react-icons/io";
import "./TransApp.css";
import { languages } from "../language";
import { PiSpeakerNoneFill } from "react-icons/pi";

interface TransAppProps {
  show: () => void;
}

export const TransApp = ({ show }: TransAppProps) => {
  const [langFrom, setLangFrom] = useState("en-GB");
  const [langTo, setLangTo] = useState("el-GR");
  const [lang, setLang] = useState(false);
  const [inputText, setInputText] = useState("");
  const [translateText, setTranslateText] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [currentLang, setCurrentLang] = useState<"from" | "to" | null>(null);
  const handleLanguageType = (type: "from" | "to") => {
    setCurrentLang(type);
    setLang(true);
  };
  const handleclickOutside = (e: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(e.target as Node)
    ) {
      setLang(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleclickOutside);

    return () => {
      document.removeEventListener("mousedown", handleclickOutside);
    };
  }, [lang]);
  const swapLang = () => {
    setLangFrom(langTo);
    setLangTo(langFrom);
  };
  const handleTranslateText = async () => {
    if (!inputText.trim()) {
      setTranslateText("");
      return;
    }
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(inputText)}&langpair=${langFrom}|${langTo}`;
    try {
      const response = await fetch(url);
      const data = await response.json();
      setTranslateText(data.responseData.translatedText);
    } catch (error) {
      console.log(error);
    }
  };
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key == "Enter") {
      event.preventDefault();
      handleTranslateText();
    }
  };
  const handleSpeak = (text: string, language: string) => {
    if (!text.trim()) return;

    // Stop any currently playing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;
    utterance.rate = 1;

    window.speechSynthesis.speak(utterance);
  };
  return (
    <>
      <div className="language-selector">
        <div className="trans-header">
          <h4>Transnova Translator App</h4>
          <IoIosCloseCircle onClick={show} size={23} />
        </div>
        <div className="trans-body">
          <div className="trans-body-header">
            <div onClick={() => handleLanguageType("from")}>
              {" "}
              {languages[langFrom]}
            </div>
            <FaArrowsRotate onClick={swapLang} />
            <div onClick={() => handleLanguageType("to")}>
              {" "}
              {languages[langTo]}
            </div>
          </div>
          {lang && (
            <div className="language-list" ref={dropdownRef}>
              <ul>
                {(Object.entries(languages) as [string, string][]).map(
                  ([code, name]) => (
                    <li
                      key={code}
                      onClick={() => {
                        if (currentLang === "from") {
                          setLangFrom(code);
                        } else if (currentLang === "to") {
                          setLangTo(code);
                        }

                        setLang(false);
                      }}
                    >
                      {name}
                    </li>
                  ),
                )}
              </ul>
            </div>
          )}
          <div>
            <textarea
              className="trans-textarea"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              maxLength={200}
              onKeyDown={handleKeyDown}
            ></textarea>
            <div className="text-controls">
              <p>Input text characters : {inputText.length}/200</p>
              <button
                type="button"
                onClick={() => handleSpeak(inputText, langFrom)}
              >
                <PiSpeakerNoneFill />
              </button>
            </div>
          </div>
          <button>
            <BsArrowDownCircleFill onClick={handleTranslateText} />
          </button>
          <div className="mt-3">
            <textarea
              className="trans-textarea"
              value={translateText}
              maxLength={200}
            ></textarea>
            <div className="text-controls">
              <p>translated text characters : {translateText.length}/200</p>
              <button
                type="button"
                onClick={() => handleSpeak(translateText, langTo)}
              >
                <PiSpeakerNoneFill />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
