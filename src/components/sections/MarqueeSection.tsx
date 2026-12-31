import { useRef, useEffect } from 'react';

const CARDS_ROW_1 = [
  {
    title: 'Pandas Data Analysis',
    tag: 'PYTHON',
    lines: [
      'df = pd.read_csv("dataset.csv")',
      'df.dropna(subset=["score"], inplace=True)',
      'df["accuracy"] = df["hits"] / df["total"]',
      'avg_acc = df.groupby("model")["accuracy"].mean()',
      'print(f"Mean performance: {avg_acc.max():.2%}")'
    ],
    accent: '#C2185B'
  },
  {
    title: 'FastAPI Prediction Route',
    tag: 'FASTAPI',
    lines: [
      '@app.post("/v1/predict")',
      'async def predict_performance(data: InputSchema):',
      '    features = preprocess(data.metrics)',
      '    prediction = model.predict(features)',
      '    return {"status": "success", "class": int(prediction[0])}'
    ],
    accent: '#9C27B0'
  },
  {
    title: 'MongoDB Query Aggregator',
    tag: 'MONGODB',
    lines: [
      'db.users.aggregate([',
      '  { $match: { active: true, role: "editor" } },',
      '  { $group: { _id: "$city", count: { $sum: 1 } } },',
      '  { $sort: { count: -1 } },',
      '  { $limit: 5 }',
      '])'
    ],
    accent: '#10B981'
  },
  {
    title: 'CapCut Sequence Timeline',
    tag: 'CREATIVE',
    lines: [
      '# Track 1: Video A-Roll (Interview.mp4)',
      '# Track 2: Video B-Roll (Python_Code_Overlay.mp4)',
      '# Track 3: Audio (VO_Main.wav) + Fade (200ms)',
      '# Track 4: Audio Background (Chill_LoFi.mp3, volume: -18dB)',
      '# Track 5: Subtitles / Captions (Text Track)'
    ],
    accent: '#F59E0B'
  },
  {
    title: 'PyTorch Neural Network',
    tag: 'PYTORCH',
    lines: [
      'class DeepModel(nn.Module):',
      '    def __init__(self):',
      '        super().__init__()',
      '        self.fc1 = nn.Linear(input_dim, 128)',
      '        self.relu = nn.ReLU()',
      '        self.fc2 = nn.Linear(128, num_classes)',
      '        self.softmax = nn.Softmax(dim=1)'
    ],
    accent: '#3F51B5'
  }
];

const CARDS_ROW_2 = [
  {
    title: 'SQL Relational Query',
    tag: 'MYSQL',
    lines: [
      'SELECT s.name, m.score, c.title as cert',
      'FROM students s',
      'INNER JOIN marks m ON s.id = m.student_id',
      'LEFT JOIN certificates c ON s.id = c.student_id',
      'WHERE m.score >= 85',
      'ORDER BY m.score DESC;'
    ],
    accent: '#2563EB'
  },
  {
    title: 'Canva Design Specification',
    tag: 'CANVA',
    lines: [
      'Canvas Dimensions: 1080 x 1350 px (Portrait)',
      'Font Theme: Space Grotesk (700 Bold, 300 Light)',
      'Brand Palette: #0B0A14, #EAD8F0, #C2185B, #F2C4E3',
      'Background Filter: 15% noise, 12px blur overlay',
      'Export Preset: Web Optimized PNG (No compression loss)'
    ],
    accent: '#EC4899'
  },
  {
    title: 'Scikit-Learn Classifier Fit',
    tag: 'SCIKIT-LEARN',
    lines: [
      'from sklearn.ensemble import RandomForestClassifier',
      'clf = RandomForestClassifier(n_estimators=150, max_depth=12)',
      'clf.fit(X_train, y_train)',
      'predictions = clf.predict(X_test)',
      'score = clf.score(X_test, y_test)'
    ],
    accent: '#C2185B'
  },
  {
    title: 'Express Server Setup',
    tag: 'EXPRESS',
    lines: [
      'const express = require("express");',
      'const app = express();',
      'app.use(express.json());',
      'app.listen(3000, () => {',
      '  console.log("REST API Server running on port 3000");',
      '});'
    ],
    accent: '#9C27B0'
  },
  {
    title: 'Uvicorn Server Console Log',
    tag: 'CONSOLE',
    lines: [
      '[2026-05-28 12:00:00] INFO:  Started server process [8840]',
      '[2026-05-28 12:00:05] GET:   /api/v1/health - 200 OK',
      '[2026-05-28 12:00:08] POST:  /api/v1/predict - 200 OK (5.2ms)',
      '[2026-05-28 12:00:15] GET:   /api/v1/metrics - 200 OK (1.1ms)',
      '[2026-05-28 12:00:24] ERROR: /api/v1/unknown - 404 Not Found'
    ],
    accent: '#EF4444'
  }
];

export const MarqueeSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      const row1 = row1Ref.current;
      const row2 = row2Ref.current;
      if (!section || !row1 || !row2) return;

      const rect = section.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;

      row1.style.transform = `translate3d(${offset - 200}px, 0px, 0px)`;
      row2.style.transform = `translate3d(${-(offset - 200)}px, 0px, 0px)`;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const row1Cards = [...CARDS_ROW_1, ...CARDS_ROW_1, ...CARDS_ROW_1, ...CARDS_ROW_1];
  const row2Cards = [...CARDS_ROW_2, ...CARDS_ROW_2, ...CARDS_ROW_2, ...CARDS_ROW_2];

  return (
    <section 
      ref={sectionRef} 
      className="bg-[#0B0A14] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden flex flex-col gap-4 w-full"
      style={{ contentVisibility: 'auto', containIntrinsicSize: '0 620px' }}
    >
      {/* Row 1 */}
      <div className="overflow-hidden w-full flex">
        <div 
          ref={row1Ref} 
          className="flex gap-4 whitespace-nowrap will-change-transform"
          style={{ willChange: 'transform' }}
        >
          {row1Cards.map((card, index) => (
            <div 
              key={`row1-${index}`}
              className="w-[420px] h-[270px] rounded-2xl bg-[#060610] border border-[#EAD8F0]/15 p-6 flex flex-col justify-between flex-shrink-0 text-left font-mono select-none"
              style={{ borderTop: `4px solid ${card.accent}` }}
            >
              <div className="flex justify-between items-center text-[0.7rem] text-[#EAD8F0]/50 border-b border-[#EAD8F0]/10 pb-2 mb-3">
                <span>{card.title}</span>
                <span 
                  className="px-2 py-0.5 rounded-full text-[0.6rem] font-bold"
                  style={{ backgroundColor: `${card.accent}15`, color: card.accent }}
                >
                  {card.tag}
                </span>
              </div>
              <div className="flex-1 flex flex-col justify-center gap-1.5 text-[0.75rem] text-[#EAD8F0]/80 overflow-hidden leading-relaxed">
                {card.lines.map((line, i) => (
                  <div key={i} className="whitespace-pre truncate">{line}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 */}
      <div className="overflow-hidden w-full flex justify-end">
        <div 
          ref={row2Ref} 
          className="flex gap-4 whitespace-nowrap will-change-transform"
          style={{ willChange: 'transform' }}
        >
          {row2Cards.map((card, index) => (
            <div 
              key={`row2-${index}`}
              className="w-[420px] h-[270px] rounded-2xl bg-[#060610] border border-[#EAD8F0]/15 p-6 flex flex-col justify-between flex-shrink-0 text-left font-mono select-none"
              style={{ borderTop: `4px solid ${card.accent}` }}
            >
              <div className="flex justify-between items-center text-[0.7rem] text-[#EAD8F0]/50 border-b border-[#EAD8F0]/10 pb-2 mb-3">
                <span>{card.title}</span>
                <span 
                  className="px-2 py-0.5 rounded-full text-[0.6rem] font-bold"
                  style={{ backgroundColor: `${card.accent}15`, color: card.accent }}
                >
                  {card.tag}
                </span>
              </div>
              <div className="flex-1 flex flex-col justify-center gap-1.5 text-[0.75rem] text-[#EAD8F0]/80 overflow-hidden leading-relaxed">
                {card.lines.map((line, i) => (
                  <div key={i} className="whitespace-pre truncate">{line}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
