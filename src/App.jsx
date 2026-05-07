import { useState } from "react";
import "./App.css";

export default function App() {
  const [name, setName] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const scanAI = () => {
    if (!name) return;

    setLoading(true);
    setResult(null);

    setTimeout(() => {

      const profiles = [
        {
          type: "Ghost Potential 👻",
          color: "#00ff99",
          text: "Tỉ lệ seen không rep khá cao ",
        },
        {
          type: "Green Flag 💚",
          color: "#00ffcc",
          text: "Người này có vẻ ổn áp đấy ",
        },
        {
          type: "Red Flag 🚩",
          color: "#ff3b81",
          text: "Bro cẩn thận nha ",
        },
        {
          type: "Manipulator Energy 🧠",
          color: "#ffae00",
          text: "Có dấu hiệu thao túng cảm xúc ",
        },
        {
          type: "Softie Person 🌸",
          color: "#8b5cf6",
          text: "Nhìn giống kiểu người siêu tình cảm ",
        },
      ];

      // HASH TỪ TÊN
      const hash = [...name].reduce(
        (acc, char) => acc + char.charCodeAt(0),
        0
      );

      // CHỌN PROFILE
      const profile = profiles[hash % profiles.length];

      // RANDOM THÔNG MINH
      const randomPercent = (min, max, seed) => {
        return min + ((hash * seed) % (max - min));
      };

      // STATS AI GENERATED
      const generatedData = {
        ghost: randomPercent(10, 99, 7),
        care: randomPercent(20, 100, 13),
        honest: randomPercent(15, 100, 17),
        stable: randomPercent(10, 100, 11),
        reply: randomPercent(5, 100, 5),
      };

      // AI TIP GENERATED
      const tips = [
        "Có dấu hiệu thích rep theo mood 😭",
        "Khả năng ghost sau 11PM tăng mạnh 💀",
        "AI phát hiện người này khá khó đoán 😶",
        "Có vẻ là kiểu người thích attention 👀",
        "Tỉ lệ trả lời nhanh khi thích ai đó rất cao 😳",
        "AI đánh giá đây là người khá tình cảm 😌",
      ];

      const finalResult = {
        ...profile,
        ...generatedData,
        aiTip: tips[hash % tips.length],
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
          Công nghệ AI tiên tiến nhất để phát hiện red flag 🚩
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

              <p>Đang phân tích hành vi...</p>
            </div>

          </div>
        )}

        {result && (
          <div className="result-layout">

            <div className="left-card">
              <h3>AI SCANNING...</h3>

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

              <p>Đã hoàn tất phân tích</p>
            </div>

            <div
              className="right-card"
              style={{
                borderColor: result.color,
                boxShadow: `0 0 30px ${result.color}33`,
              }}
            >
              <div className="tag">
                KẾT QUẢ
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

              <div className="stats">
                {renderBar("Tần suất rep tin nhắn", result.reply, result.color)}
                {renderBar("Mức độ quan tâm", result.care, result.color)}
                {renderBar("Độ ổn định", result.stable, result.color)}
                {renderBar("Tính chân thành", result.honest, result.color)}
                {renderBar("Khả năng ghost", result.ghost, result.color)}
              </div>
            </div>

          </div>
        )}

        <div className="tip-box">
          <div className="tip-title">
            💡 AI TIP FOR YOU
          </div>

          <p>
            {result
              ? result.aiTip
              : "AI đang chờ để phân tích người ấy..."}
          </p>
        </div>

        <div className="footer">
          * Kết quả chỉ mang tính giải trí *
        </div>

      </div>
    </div>
  );
}