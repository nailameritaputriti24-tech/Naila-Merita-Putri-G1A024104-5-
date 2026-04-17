import "./tarot.css";
import { useState } from "react";

function Tarot() {
  const [selected, setSelected] = useState(null);

  // fungsi random
  const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const luck = () => Math.floor(Math.random() * 10 + 1);

  const data = [
    {
      name: "Aries ♈",
      desc: rand([
        "Energi kamu lagi tinggi 🔥",
        "Waktunya mulai sesuatu baru",
        "Kepercayaan diri meningkat hari ini"
      ]),
      detail: {
        cinta: rand([
          "Ada yang diam-diam suka kamu ❤️",
          "Peluang cinta baru terbuka",
          "Hubungan makin hangat"
        ]),
        karir: rand([
          "Ambil keputusan penting 💼",
          "Kesempatan datang tiba-tiba",
          "Fokus kamu lagi tajam"
        ]),
        luck: `Keberuntungan: ${luck()}/10 🍀`
      }
    },

    {
      name: "Taurus ♉",
      desc: rand([
        "Hari tenang tapi produktif",
        "Stabil tapi jangan terlalu santai",
        "Waktu tepat atur keuangan"
      ]),
      detail: {
        cinta: rand([
          "Hubungan makin nyaman ❤️",
          "Butuh komunikasi lebih",
          "Seseorang mulai dekat"
        ]),
        karir: rand([
          "Rezeki lancar 💼",
          "Kerja keras mulai terlihat",
          "Ada peluang tambahan"
        ]),
        luck: `Keberuntungan: ${luck()}/10 🍀`
      }
    },

    {
      name: "Gemini ♊",
      desc: rand([
        "Komunikasi kamu kuat banget",
        "Banyak ide muncul hari ini",
        "Hari sosial yang aktif"
      ]),
      detail: {
        cinta: rand([
          "Banyak yang tertarik 😏",
          "Flirting mode ON ❤️",
          "Hubungan makin seru"
        ]),
        karir: rand([
          "Networking bagus 💼",
          "Banyak peluang baru",
          "Kerja tim lancar"
        ]),
        luck: `Keberuntungan: ${luck()}/10 🍀`
      }
    },

    {
      name: "Cancer ♋",
      desc: rand([
        "Perasaan lebih sensitif",
        "Butuh waktu sendiri",
        "Intuisi kamu kuat hari ini"
      ]),
      detail: {
        cinta: rand([
          "Lebih terbuka itu penting ❤️",
          "Jangan dipendam sendiri",
          "Ada perhatian dari seseorang"
        ]),
        karir: rand([
          "Jangan overthinking 💼",
          "Fokus ke hal kecil dulu",
          "Pelan tapi pasti"
        ]),
        luck: `Keberuntungan: ${luck()}/10 🍀`
      }
    },

    {
      name: "Leo ♌",
      desc: rand([
        "Kamu jadi pusat perhatian 🔥",
        "Aura kamu kuat banget",
        "Semua mata ke kamu hari ini"
      ]),
      detail: {
        cinta: rand([
          "Pesona kamu meningkat ❤️",
          "Banyak yang notice kamu",
          "Romantis hari ini"
        ]),
        karir: rand([
          "Kesempatan besar datang 💼",
          "Waktunya tampil",
          "Kepercayaan naik"
        ]),
        luck: `Keberuntungan: ${luck()}/10 🍀`
      }
    },

    {
      name: "Virgo ♍",
      desc: rand([
        "Waktunya beresin hidup",
        "Produktif banget hari ini",
        "Fokus tinggi"
      ]),
      detail: {
        cinta: rand([
          "Butuh keseimbangan ❤️",
          "Jangan terlalu overthinking",
          "Perasaan mulai stabil"
        ]),
        karir: rand([
          "Kerjaan beres satu-satu 💼",
          "Detail kamu membantu",
          "Hari produktif"
        ]),
        luck: `Keberuntungan: ${luck()}/10 🍀`
      }
    }
  ];

  return (
    <div className="tarot-container">

      <h1 className="title">ZODIAK HARI INI</h1>

      <div className="zodiac-list">
        {data.map((z, i) => (
          <div
            key={i}
            className="zodiac"
            onClick={() => setSelected(z)}
          >
            <h2>{z.name}</h2>
            <p>{z.desc}</p>
          </div>
        ))}
      </div>

      {/* POPUP */}
      {selected && (
        <div className="popup" onClick={() => setSelected(null)}>
          <div className="popup-box" onClick={(e) => e.stopPropagation()}>

            <h2>{selected.name}</h2>

            <p>{selected.detail.cinta}</p>
            <p>{selected.detail.karir}</p>
            <p>{selected.detail.luck}</p>

            <button onClick={() => setSelected(null)}>Tutup</button>

          </div>
        </div>
      )}

    </div>
  );
}

export default Tarot;