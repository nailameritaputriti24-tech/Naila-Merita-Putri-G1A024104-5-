import { useState } from "react";
import "./reading.css";

import fool from "./fool.jpg";
import lovers from "./lovers.jpg";
import moon from "./moon.jpg";
import sun from "./sun.jpg";

function Reading() {
  const [step, setStep] = useState(0);
  const [card, setCard] = useState(null);
  const [fortune, setFortune] = useState(null);

  const cards = [
    {
      name: "The Fool",
      desc: "Sebuah awal baru sedang terbuka untukmu. Percaya pada langkah pertama.",
      img: fool
    },
    {
      name: "The Lovers",
      desc: "Hati dan pilihan akan bertemu. Dengarkan perasaan terdalam kamu.",
      img: lovers
    },
    {
      name: "The Moon",
      desc: "Tidak semua hal terlihat jelas. Ikuti intuisi, bukan ketakutan.",
      img: moon
    },
    {
      name: "The Sun",
      desc: "Kebahagiaan dan energi positif sedang mendekat kepadamu.",
      img: sun
    }
  ];

  const fortunes = [
    {
      intro: "Energi hari ini terasa tenang namun dalam, seperti sesuatu yang sedang bergerak perlahan di balik kesadaranmu.",
      good: "Ada kehangatan dalam interaksi kamu hari ini. Orang-orang lebih terbuka dan mudah terhubung dengan kehadiranmu.",
      bad: "Namun, pikiran yang terlalu aktif bisa membuat kamu meragukan hal yang sebenarnya sederhana.",
      closing: "Percayalah, tidak semua hal harus dipahami. Beberapa cukup dirasakan."
    },
    {
      intro: "Hari ini membawa energi reflektif, seakan kamu diajak melihat ke dalam diri sendiri.",
      good: "Kesempatan kecil bisa muncul dalam bentuk yang tidak terduga. Kepekaanmu adalah kunci.",
      bad: "Jangan terlalu memaksakan diri. Keletihan bisa mengganggu kejernihan berpikir.",
      closing: "Istirahat juga bagian dari perjalanan menuju hal besar."
    },
    {
      intro: "Aura kamu hari ini memancarkan daya tarik yang tidak biasa, namun tetap terasa tenang.",
      good: "Orang-orang akan lebih memperhatikan dan menghargai keberadaanmu.",
      bad: "Terlalu percaya diri bisa membuatmu melewatkan detail kecil yang penting.",
      closing: "Keseimbangan adalah kekuatan terbesar kamu hari ini."
    }
  ];

  const ambilKartu = () => {
    setStep(1);

    const randomFortune =
      fortunes[Math.floor(Math.random() * fortunes.length)];
    setFortune(randomFortune);

    setTimeout(() => setStep(2), 1200);
    setTimeout(() => setStep(3), 2400);
    setTimeout(() => setStep(4), 3600);
    setTimeout(() => setStep(5), 4800);

    setTimeout(() => {
      const randomCard =
        cards[Math.floor(Math.random() * cards.length)];
      setCard(randomCard);
      setStep(6);
    }, 6500);
  };

  return (
    <div className="reading-container">
      <div className="reading-box">

        {/* AWAL */}
        {step === 0 && (
          <>
            <h2 className="reading-title">Reveal Your Destiny</h2>
            <button onClick={ambilKartu}>Ambil Kartu</button>
          </>
        )}

        {/* READING EXPERIENCE */}
        {step >= 1 && step < 6 && (
          <div className="fortune-box">

            {step >= 1 && (
              <h2 className="fortune-intro fade">
                🔮 {fortune?.intro}
              </h2>
            )}

            {step >= 2 && (
              <div className="fortune-item good fade">
                ✨ {fortune?.good}
              </div>
            )}

            {step >= 3 && (
              <div className="fortune-item bad fade">
                ⚠️ {fortune?.bad}
              </div>
            )}

            {step >= 4 && (
              <div className="fortune-item closing fade">
                🌙 {fortune?.closing}
              </div>
            )}

            {step < 6 && <div className="loader"></div>}
          </div>
        )}

        {/* RESULT */}
        {step === 6 && card && (
          <div className="tarot-card show">
            <img src={card.img} alt="tarot" />
            <h2>{card.name}</h2>
            <p>{card.desc}</p>
          </div>
        )}

      </div>
    </div>
  );
}

export default Reading;