import React, { useState } from 'react';
import './style.css';

// Pre-loaded real Tamil Kavithaigal database
const localKavithaigal = [
  { quote: "தோன்றின் புகழோடு தோன்றுக அஃதிலார் தோன்றலின் தோன்றாமை நன்று.", author: "திருவள்ளுவர்" },
  { quote: "பட்டங்கள் ஆள்வதும் சட்டங்கள் செய்வதும் பாரினில் பெண்கள் நடத்த வந்தோம்.", author: "மகாகவி பாரதியார்" },
  { quote: "துன்பம் நேரும் போதெல்லாம் தங்கிட ஒரு தோள் இருந்தால், அந்த துன்பமும் இன்பமாய் மாறும்.", author: "நட்பு கவிதை" },
  { quote: "விழுவது தவறல்ல, விழுந்த இடத்திலேயே தங்கிவிடுவது தான் பேரழிவு. எழுந்து நட!", author: "தன்னம்பிக்கை" },
  { quote: "உண்மையான அன்பு காட்டும் மனிதர்களை விட, உங்களை காயப்படுத்தாத மனிதர்களே சிறந்தவர்கள்.", author: "வாழ்க்கை தத்துவம்" },
  { quote: "காக்கைச் சிறகினிலே நந்தலாலா - நின்றன் கரியநிறந் தோன்றுதையே நந்தலாலா!", author: "பாரதியார்" }
];

export default function App() {
  const [poetry, setPoetry] = useState("பொத்தானை அழுத்தி உண்மையான கவிதையை உருவாக்குங்கள்...");
  const [author, setAuthor] = useState("கவிதை அட்டை");

  const generateLocalKavithai = () => {
    const randomIndex = Math.floor(Math.random() * localKavithaigal.length);
    const selected = localKavithaigal[randomIndex];
    setPoetry(selected.quote);
    setAuthor(selected.author);
  };

  return (
    <div style={{ textAlign: 'center', padding: '20px', background: '#121214', color: '#fff', minHeight: '100vh' }}>
      <h1 style={{ color: '#ff4a5a' }}>கவிதை அட்டை 🌟</h1>
      <p>Your Online Tamil Kavithai & Card Generator Platform</p>
      
      <div style={{ margin: '20px' }}>
        <button 
          onClick={generateLocalKavithai} 
          style={{ padding: '12px 24px', fontSize: '16px', fontWeight: 'bold', background: '#ff4a5a', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', transition: '0.2s' }}
        >
          Generate New Kavithai
        </button>
      </div>

      <div style={{ background: '#1c1c1e', padding: '30px', borderRadius: '12px', maxWidth: '500px', margin: '20px auto', border: '2px solid #ff4a5a', boxShadow: '0 8px 24px rgba(0,0,0,0.3)' }}>
        <p style={{ fontSize: '22px', lineHeight: '1.7', color: '#fff', fontStyle: 'italic' }}>"{poetry}"</p>
        <h3 style={{ color: '#ff4a5a', textAlign: 'right', marginTop: '20px', fontSize: '18px' }}>— {author}</h3>
      </div>
    </div>
  );
}