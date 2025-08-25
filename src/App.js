import React, { useState } from "react";
import Header from "./components/Header";
import NameDobForm from "./components/NameDobForm";
import VibeRow from "./components/VibeRow";
import Result from "./components/Result";
import VibeChart from "./components/VibeChart";
import { motion } from "framer-motion";
import Alert from "./components/Alert";
import "./App.css";

export default function App() {
  const getZodiacSign = (dob) => {
    if (!dob) return "";
    const date = new Date(dob);
    const day = date.getDate();
    const month = date.getMonth() + 1;
    if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return "Aquarius ♒";
    if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return "Pisces ♓";
    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return "Aries ♈";
    if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return "Taurus ♉";
    if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return "Gemini ♊";
    if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return "Cancer ♋";
    if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return "Leo ♌";
    if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return "Virgo ♍";
    if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return "Libra ♎";
    if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return "Scorpio ♏";
    if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return "Sagittarius ♐";
    if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return "Capricorn ♑";
    return "";
  };

  const ProgressCircle = ({ score }) => {
    const radius = window.innerWidth < 500 ? 50 : 60;
    const stroke = 8;
    const normalizedRadius = radius - stroke * 2;
    const circumference = normalizedRadius * 2 * Math.PI;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    return (
      <svg height={radius * 2} width={radius * 2}>
        <circle
          stroke="#e5e5e5"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <motion.circle
          stroke="#ec4899"
          fill="transparent"
          strokeWidth={stroke}
          strokeLinecap="round"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={circumference}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
        <text
          x="50%"
          y="50%"
          dominantBaseline="middle"
          textAnchor="middle"
          fontSize={window.innerWidth < 500 ? 16 : 20}
          fontWeight="bold"
        >
          {score}%
        </text>
      </svg>
    );
  };

  const [partner1, setPartner1] = useState({ name: "", dob: "", vibes: [50, 50, 50, 50] });
  const [partner2, setPartner2] = useState({ name: "", dob: "", vibes: [50, 50, 50, 50] });
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState("");
  const [currentQuote, setCurrentQuote] = useState("");
  const [allowed, setAllowed] = useState(null);
  const [alert, setAlert] = useState(null);
  const [showAlertBox, setShowAlertBox] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const loveQuotes = [
    "Love is not about how many days, but how much you care ❤️",
    "A true relationship is two imperfect people refusing to give up on each other 💕",
    "You don’t marry someone you can live with—you marry someone you cannot live without 💖",
    "Love is friendship set on fire 🔥",
    "Every love story is beautiful, but ours is my favorite 💞",
  ];

  const vibeLabels = ["Fun", "Trust", "Communication", "Care"];

  const showAlertMessage = (msg, type) => {
    setAlert({ msg, type });
    setShowAlertBox(true);
    setTimeout(() => setShowAlertBox(false), 2500);
  };

  const getMessageFromScore = (score) =>
    score >= 90
      ? "💖 Perfect Match!"
      : score >= 60
      ? "🌸 Strong bond!"
      : score >= 40
      ? "🤝 Work on communication!"
      : "😅 Better as friends!";

  const handleVibeChange = (p, i, val) => {
    const setter = p === 1 ? setPartner1 : setPartner2;
    const curr = p === 1 ? partner1 : partner2;
    const newV = [...curr.vibes];
    newV[i] = val;
    setter({ ...curr, vibes: newV });
  };

  const calculateResult = () => {
    let score = 0;
    for (let i = 0; i < partner1.vibes.length; i++) {
      score += 100 - Math.abs(partner1.vibes[i] - partner2.vibes[i]);
    }
    const finalScore = Math.round(score / partner1.vibes.length);
    setResult(finalScore);
    setMessage(getMessageFromScore(finalScore));
    setCurrentQuote(loveQuotes[Math.floor(Math.random() * loveQuotes.length)]);
    showAlertMessage("Match Success ✅", "success");
  };

const shareResult = () => {
  if (!result) return;
  const text = `💖 ${partner1.name} (${getZodiacSign(partner1.dob)}) & ${partner2.name} (${getZodiacSign(partner2.dob)}) – Your compatibility is ${result}%!\n${message}`;

  if (navigator.share) {
    navigator.share({ title: "Love Vibes Result", text });
  } else if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text);
    showAlertMessage("Result copied! 💌", "success");
  } else {
    // Fallback agar clipboard API disable hai
    alert("Copy this result:\n\n" + text);
  }
};


  if (allowed === false)
    return (
      <div className="fixed top-0 left-0 w-full h-full bg-gray-800 flex items-center justify-center font-bold text-2xl z-50 text-white">
        ❌ Access Blocked
      </div>
    );

  if (allowed === null) {
    return (
      <Alert
        message="Welcome to VibesMatch!"
        setAllowed={setAllowed}
        allowed={allowed}
      />
    );
  }

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="relative min-h-screen flex flex-col justify-start p-4 md:p-6 transition-all duration-500 bg-white dark:bg-gray-900 text-black dark:text-white">

        {/* Dark/Light toggle */}
        <div className="flex justify-end mb-2">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-3 py-2 rounded-full bg-gray-200 dark:bg-gray-700 text-black dark:text-white text-sm md:text-base hover:bg-pink-400 hover:text-white transition"
          >
            {darkMode ? "🌞 Light" : "🌙 Dark"}
          </button>
        </div>

        {/* Floating Alert Box */}
        {showAlertBox && (
          <div className={`fixed top-5 right-5 px-4 py-2 rounded-lg shadow-lg text-white ${alert?.type === "success" ? "bg-green-500" : "bg-red-500"}`}>
            {alert?.msg}
          </div>
        )}

        {/* Main Content */}
        <Header />
        <NameDobForm partner={partner1} setPartner={setPartner1} label="Partner 1" />
        <NameDobForm partner={partner2} setPartner={setPartner2} label="Partner 2" />

        {/* Vibe Rows */}
        <div className="mt-4 rounded-2xl shadow-lg p-4 bg-pink-50 dark:bg-gray-800 text-black dark:text-white">
          {vibeLabels.map((label, i) => (
            <VibeRow
              key={i}
              label={label}
              value1={partner1.vibes[i]}
              value2={partner2.vibes[i]}
              onChange1={(val) => handleVibeChange(1, i, val)}
              onChange2={(val) => handleVibeChange(2, i, val)}
            />
          ))}
        </div>
         
        <Result result={result} onCalculate={calculateResult} />

        {/* Results */}
        {result !== null && (
          <div className="flex flex-col items-center mt-4 gap-4">
            <ProgressCircle score={result} />
            <p className="text-center text-sm md:text-lg font-semibold">
              {message}
            </p>
            {currentQuote && (
              <p className="text-center mt-1 md:mt-2 text-pink-600 italic text-sm md:text-lg">
                {currentQuote}
              </p>
            )}
            <button
              onClick={shareResult}
              className="mt-2 px-5 py-2 bg-pink-500 text-white rounded-full hover:bg-pink-600 transition text-sm md:text-base shadow-lg"
            >
              Share 💌
            </button>
          </div>
        )}

        {/* Chart */}
        {result !== null && (
          <VibeChart
            partner1={partner1}
            partner2={partner2}
            vibeLabels={vibeLabels}
          />
        )}
      </div>
    </div>
  );
}
