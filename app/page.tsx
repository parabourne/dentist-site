import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-slate-50 text-slate-800 font-sans scroll-smooth">

      {/* NAVBAR */}
      <header className="fixed top-0 w-full bg-white/80 backdrop-blur shadow-sm z-50">
        <nav className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="font-bold text-blue-900 text-lg">Dr. Əli Əliyev</span>

          <div className="hidden md:flex gap-8 text-sm font-medium items-center">
            <a href="#home" className="hover:text-blue-600">Ana səhifə</a>
            <a href="#services" className="hover:text-blue-600">Xidmətlər</a>
            <a href="#about" className="hover:text-blue-600">Haqqında</a>
            <a href="#works" className="hover:text-blue-600">İşlər</a>
            <a href="#contact" className="hover:text-blue-600">Əlaqə</a>

            <a
              href="https://wa.me/994500000000"
              target="_blank"
              className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Qəbula Yazıl
            </a>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section id="home" className="min-h-screen max-w-6xl mx-auto px-6 pt-36 pb-20 flex items-center">
        <div className="bg-white rounded-3xl shadow-xl p-12 grid md:grid-cols-2 items-center gap-12 w-full">
          <div>
            <h1 className="text-5xl font-bold text-blue-900 mb-4 leading-tight">
              Sağlam Dişlər <br /> Parlaq Gülüş
            </h1>
            <p className="text-lg text-slate-600 mb-8">
              Peşəkar diş müalicəsi • Ağrısız prosedurlar • Müasir stomatologiya
            </p>
            <a href="https://wa.me/994500000000" target="_blank" className="bg-blue-600 text-white px-8 py-3 rounded-xl shadow hover:bg-blue-700 transition">
              WhatsApp ilə Qəbula Yazıl
            </a>
          </div>

          <div className="flex justify-center">
            <Image src="/doctor.jpg" alt="Dr. Əli Əliyev" width={450} height={450} className="rounded-2xl object-cover" />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="min-h-screen max-w-6xl mx-auto px-6 py-24 flex items-center">
        <div className="w-full">
          <h2 className="text-4xl font-bold text-center mb-16">Xidmətlər</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {["Diş İmplantı","Diş Ağartma","Ortodontik Müalicə","Estetik Dolğu"].map((item) => (
              <div key={item} className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition">
                <h3 className="font-semibold text-xl mb-3">{item}</h3>
                <p className="text-slate-500">Müasir üsullarla təhlükəsiz və effektiv müalicə.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="min-h-screen max-w-6xl mx-auto px-6 pb-24 flex items-center">
        <div className="bg-white rounded-3xl shadow-xl p-12 grid md:grid-cols-2 gap-10 items-center w-full">
          <Image src="/clinic.jpg" alt="Klinik mühit" width={450} height={350} className="rounded-xl object-cover" />
          <div>
            <h2 className="text-4xl font-bold mb-6">Həkim haqqında</h2>
            <p className="text-slate-600">
              Dr. Əli Əliyev 10+ illik təcrübəyə malik stomatoloqdur. Müasir texnologiya və ağrısız müalicə metodları ilə pasiyentlərə yüksək keyfiyyətli xidmət göstərir.
            </p>
          </div>
        </div>
      </section>

      {/* WORKS */}
      <section id="works" className="min-h-screen max-w-6xl mx-auto px-6 pb-24 flex items-center">
        <div className="w-full">
          <h2 className="text-4xl font-bold text-center mb-16">İşlərimiz</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {["/work1.jpg", "/work2.jpg", "/work3.jpg"].map((src, i) => (
              <div key={i} className="relative w-full h-60 rounded-2xl overflow-hidden shadow">
                <Image src={src} alt={`İş ${i + 1}`} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT WITH MAP */}
      <section id="contact" className="min-h-screen max-w-6xl mx-auto px-6 pb-24 flex items-center">
        <div className="bg-white rounded-3xl shadow-xl p-12 grid md:grid-cols-2 gap-10 w-full">

          <div>
            <h2 className="text-4xl font-bold mb-6 text-blue-900">Əlaqə</h2>
            <p className="mb-3">📍 Bakı şəhəri, Nərimanov rayonu</p>
            <p className="mb-3">📞 +994 50 000 00 00</p>
            <p className="mb-3">🕒 09:00 – 20:00</p>
            <a href="https://instagram.com/" target="_blank" className="inline-block mt-4 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold">
              Instagram Profilinə Bax
            </a>
          </div>

          <div className="rounded-xl overflow-hidden shadow">
            <iframe
              src="https://www.google.com/maps?q=Baku&t=&z=13&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="300"
              loading="lazy"
              className="border-0"
            ></iframe>
          </div>

        </div>
      </section>

      <footer className="text-center py-8 text-sm text-slate-500">
        © 2026 Dr. Əli Əliyev
      </footer>

    </main>
  );
}
