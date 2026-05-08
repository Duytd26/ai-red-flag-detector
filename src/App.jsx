import { useState } from "react";
import "./App.css";

export default function App() {
  const [name, setName] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const scanAI = () => {
    if (!name.trim()) return;

    setLoading(true);
    setResult(null);

    setTimeout(() => {
      // PROFILE TYPES
      const profiles = [
        {
          type: "Ghost Potential 👻",
          color: "#00ff99",
          text: "Tỉ lệ seen không rep khá cao 😶",
        },
        {
          type: "Green Flag 💚",
          color: "#00ffcc",
          text: "Người này có vẻ ổn áp đấy 😳",
        },
        {
          type: "Red Flag 🚩",
          color: "#ff3b81",
          text: "Bro cẩn thận nha 💀",
        },
        {
          type: "Manipulator Energy 🧠",
          color: "#ffae00",
          text: "Có dấu hiệu thao túng cảm xúc 👀",
        },
        {
          type: "Softie Person 🌸",
          color: "#8b5cf6",
          text: "Nhìn giống kiểu người siêu tình cảm 😭",
        },
      ];

      // HASH TỪ TÊN
      const hash = [...name].reduce(
        (acc, char) => acc + char.charCodeAt(0),
        0
      );

      // PROFILE
      const profile = profiles[hash % profiles.length];

      // RANDOM AI STATS
      const generateStat = (min, max, seed) => {
        return min + ((hash * seed) % (max - min));
      };

      const stats = {
        ghost: generateStat(10, 99, 7),
        care: generateStat(20, 100, 13),
        honest: generateStat(15, 100, 17),
        stable: generateStat(10, 100, 11),
        reply: generateStat(5, 100, 5),
      };

      // AI THOUGHTS
      const aiThoughts = [
        "AI phát hiện dấu hiệu overthinking cực mạnh 😭",
        "Người này có xu hướng rep nhanh lúc mới quen 👀",
        "Mức độ simp đang tăng bất thường...",
        "Hệ thống phát hiện emotional damage tiềm ẩn 💀",
        "AI đánh giá đây là đối tượng khá ổn áp 😳",
        "Tần suất ghosting nằm trong vùng nguy hiểm 🚨",
        "Người này có vẻ thích attention 😶",
        "AI phát hiện tín hiệu mixed signal cực mạnh 💔",
      ];

      // AI QUOTES
      const aiQuotes = [
        "Đừng đặt quá nhiều kỳ vọng vào người rep tin nhắn sau 5 tiếng 😭",
        "Machine learning model detected trust issues.",
        "Crush này có thể gây sát thương tâm lý diện rộng 💔",
        "AI predicts a 73% chance of late-night overthinking.",
        "Green flag detected. Deploy emotional attachment? 😳",
        "Emotional stability not found ☠️",
        "AI warning: dễ bị ghost vào lúc đang nghiêm túc nhất.",
      ];

      // LUCKY NUMBERS
      const luckyNumbers = [7, 13, 21, 28, 42, 69, 77, 88, 99];

      // RED FLAG LEVEL
      const levels = [
        "LOW RISK 🟢",
        "MODERATE ⚠️",
        "HIGH RISK 🚨",
        "EXTREME DANGER ☠️",
      ];

      const dangerLevel =
        levels[Math.floor(stats.ghost / 25)];

      // FINAL RESULT
      const finalResult = {
        ...profile,
        ...stats,

        aiTip:
          aiThoughts[
            hash % aiThoughts.length
          ],

        quote:
          aiQuotes[
            hash % aiQuotes.length
          ],

        lucky:
          luckyNumbers[
            hash % luckyNumbers.length
          ],

        level: dangerLevel,

        compatibility:
          generateStat(30, 100, 19),
      };

      setResult(finalResult);
      setLoading(false);
    }, 2500);
  };

  const renderBar = (label, value, color) => (
    <div className="stat">
      <div className="stat-top">
        <span>{label}</span>
        <span>{value}%</span>
      </div>

      <div className="bar">
        <div
          className="bar-fill"
          style={{
            width: `${value}%`,
            background: color,
            boxShadow: `0 0 20px ${color}`,
          }}
        />
      </div>
    </div>
  );

  return (
    <div className="app">
      <div className="bg-grid"></div>

      <div className="container">

        <div className="badge">
          👻 FPTU AI CLUB • TECHFEST 2026
        </div>

        <h1>
          AI RED FLAG DETECTOR
        </h1>

        <p className="subtitle">
          AI-powered emotional scanning system 🚀
        </p>

        <div className="search-box">

          <input
            type="text"
            placeholder="Nhập tên người ấy..."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <button onClick={scanAI}>
            Scan bằng AI
          </button>

        </div>

        {loading && (
          <div className="scan-layout">

            <div className="scan-card">

              <h3>AI SCANNING...</h3>

              <div className="circle">
                👻
              </div>

              <div className="loading-bar">
                <div className="loading-fill"></div>
              </div>

              <p>
                Đang phân tích hành vi, cảm xúc và lịch sử ghost...
              </p>

            </div>

          </div>
        )}

        {result && (
          <div className="result-layout">

            {/* LEFT CARD */}
            <div className="left-card">

              <h3>AI ANALYSIS</h3>

              <div className="circle done">
                👻
              </div>

              <div className="percent">
                {result.ghost}%
              </div>

              <div className="loading-bar">
                <div
                  className="loading-fill"
                  style={{
                    width: `${result.ghost}%`,
                    background: result.color,
                  }}
                ></div>
              </div>

              <p>
                Emotional risk detected
              </p>

            </div>

            {/* RIGHT CARD */}
            <div
              className="right-card"
              style={{
                borderColor: result.color,
                boxShadow: `0 0 30px ${result.color}33`,
              }}
            >

              <div className="tag">
                AI RESULT
              </div>

              <h2
                style={{
                  color: result.color,
                  textShadow: `0 0 20px ${result.color}`,
                }}
              >
                {result.type}
              </h2>

              <p className="result-text">
                {result.text}
              </p>

              {/* EXTRA INFO */}
              <div className="ai-extra">

                <div className="extra-card">
                  🎲 Lucky Number:
                  <strong> {result.lucky}</strong>
                </div>

                <div className="extra-card">
                  ⚠️ Risk Level:
                  <strong> {result.level}</strong>
                </div>

                <div className="extra-card">
                  💘 Compatibility Rate:
                  <strong> {result.compatibility}%</strong>
                </div>

              </div>

              {/* STATS */}
              <div className="stats">

                {renderBar(
                  "Tần suất rep tin nhắn",
                  result.reply,
                  result.color
                )}

                {renderBar(
                  "Mức độ quan tâm",
                  result.care,
                  result.color
                )}

                {renderBar(
                  "Độ ổn định",
                  result.stable,
                  result.color
                )}

                {renderBar(
                  "Tính chân thành",
                  result.honest,
                  result.color
                )}

                {renderBar(
                  "Khả năng ghost",
                  result.ghost,
                  result.color
                )}

              </div>

            </div>

          </div>
        )}

        {/* AI TIP */}
        <div className="tip-box">

          <div className="tip-title">
            💡 AI INSIGHT
          </div>

          <p>
            {result
              ? result.aiTip
              : "AI đang chờ để phân tích người ấy..."}
          </p>

        </div>

        {/* AI QUOTE */}
        {result && (
          <div className="tip-box">

            <div className="tip-title">
              🤖 AI PREDICTION
            </div>

            <p>
              {result.quote}
            </p>

          </div>
        )}

        <div className="footer">
          * Kết quả chỉ mang tính giải trí • Generated by FPTU AI Club *
        </div>

      </div>
    </div>
  );
}