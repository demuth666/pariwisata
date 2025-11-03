import React, { useState, useEffect } from "react";
import {
  MapPin,
  Calendar,
  Users,
  Star,
  ChevronRight,
  Menu,
  X,
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
} from "lucide-react";

export default function TourismLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const destinations = [
    {
      name: "Bali",
      image:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
      price: "Rp 3.500.000",
      rating: 4.9,
      duration: "5 Hari 4 Malam",
    },
    {
      name: "Raja Ampat",
      image:
        "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80",
      price: "Rp 8.500.000",
      rating: 5.0,
      duration: "7 Hari 6 Malam",
    },
    {
      name: "Yogyakarta",
      image:
        "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800&q=80",
      price: "Rp 2.500.000",
      rating: 4.8,
      duration: "4 Hari 3 Malam",
    },
    {
      name: "Lombok",
      image:
        "https://images.unsplash.com/photo-1580694907781-3ccf366c8cc0?w=800&q=80",
      price: "Rp 4.000.000",
      rating: 4.7,
      duration: "5 Hari 4 Malam",
    },
  ];

  const features = [
    {
      icon: MapPin,
      title: "Destinasi Terpilih",
      desc: "Jelajahi destinasi wisata terbaik Indonesia",
    },
    {
      icon: Users,
      title: "Tour Guide Profesional",
      desc: "Didampingi pemandu wisata berpengalaman",
    },
    {
      icon: Calendar,
      title: "Jadwal Fleksibel",
      desc: "Atur jadwal perjalanan sesuai keinginan Anda",
    },
    {
      icon: Star,
      title: "Harga Terbaik",
      desc: "Dapatkan penawaran dengan harga terjangkau",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 text-gray-800 scroll-smooth">
      {/* Navigation */}
      <nav
        className={`fixed w-full z-50 backdrop-blur-md transition-all duration-300 ${
          scrolled
            ? "bg-white/80 shadow-md"
            : "bg-gradient-to-r from-transparent via-white/10 to-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex justify-between items-center h-20">
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
            Wonder<span className="text-blue-500">Indo</span>
          </h1>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {["Beranda", "Destinasi", "Layanan", "Kontak"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="relative font-medium text-gray-700 hover:text-blue-600 transition group"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>

          <button className="hidden md:block px-6 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300">
            Pesan Sekarang
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gray-700"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 shadow-lg animate-fade-in-down">
            <div className="flex flex-col items-center py-6 space-y-4">
              {["Beranda", "Destinasi", "Layanan", "Kontak"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-700 hover:text-blue-600 text-lg transition"
                >
                  {item}
                </a>
              ))}
              <button className="px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full font-semibold hover:shadow-lg transition">
                Pesan Sekarang
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="beranda"
        className="relative h-screen flex flex-col items-center justify-center text-center text-white overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-700 via-cyan-600 to-teal-500"></div>
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600&q=80)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        ></div>

        <div className="relative z-10 px-6 max-w-3xl animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            Jelajahi <span className="text-yellow-300">Keindahan</span>
            <br />
            <span className="bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">
              Nusantara
            </span>
          </h1>
          <p className="text-lg md:text-xl mb-8 text-gray-100 opacity-90">
            Temukan pengalaman wisata terbaik bersama kami 🌊🏝️
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-full hover:scale-105 hover:shadow-2xl transition">
              Mulai Petualangan
            </button>
            <button className="px-8 py-4 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-blue-600 transition">
              Lihat Paket
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronRight className="rotate-90 text-white" size={36} />
        </div>
      </section>

      {/* Features Section */}
      <section id="layanan" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-800">
            Mengapa Memilih Kami?
          </h2>
          <p className="text-gray-600 mb-16 text-lg">
            Pengalaman terbaik untuk perjalanan Anda 🌅
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {features.map((f, i) => (
              <div
                key={i}
                className="group bg-gradient-to-br from-white to-blue-50 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 p-8"
              >
                <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 group-hover:scale-110 transition-transform duration-300">
                  <f.icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">
                  {f.title}
                </h3>
                <p className="text-gray-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section
        id="destinasi"
        className="py-20 px-6 bg-gradient-to-br from-blue-50 via-cyan-50 to-white"
      >
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-800">
            Destinasi Populer
          </h2>
          <p className="text-gray-600 mb-16 text-lg">
            Temukan liburan tak terlupakan 🌺
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {destinations.map((d, i) => (
              <div
                key={i}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={d.image}
                    alt={d.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                    <Star
                      className="text-yellow-400 fill-yellow-400"
                      size={16}
                    />
                    <span className="font-semibold text-sm">{d.rating}</span>
                  </div>
                </div>
                <div className="p-6 text-left">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    {d.name}
                  </h3>
                  <div className="flex items-center gap-2 text-gray-600 mb-3">
                    <Calendar size={16} />
                    <span className="text-sm">{d.duration}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-gray-500">Mulai dari</p>
                      <p className="text-xl font-bold text-blue-600">
                        {d.price}
                      </p>
                    </div>
                    <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full hover:shadow-lg transition hover:scale-105">
                      Lihat Detail
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
            Siap Memulai Petualangan?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Dapatkan penawaran spesial hingga 30% untuk pemesanan hari ini!
          </p>
          <button className="px-10 py-4 bg-white text-blue-600 rounded-full font-bold text-lg hover:scale-105 hover:shadow-2xl transition">
            Hubungi Kami Sekarang
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="kontak"
        className="bg-gray-900 text-gray-300 py-12 px-6 text-sm"
      >
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10 mb-10">
          <div>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              WonderIndo
            </h3>
            <p className="text-gray-400">
              Wujudkan perjalanan impian Anda bersama kami.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-white">Layanan</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-cyan-400">
                  Paket Wisata
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-400">
                  Hotel & Resort
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-400">
                  Transportasi
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-white">Perusahaan</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-cyan-400">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-400">
                  Karir
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-400">
                  Blog
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-white">Kontak</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Phone size={16} /> <span>+62 812-3456-7890</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} /> <span>info@wonderindo.com</span>
              </div>
              <div className="flex gap-4 mt-4">
                <Facebook className="hover:text-cyan-400 cursor-pointer" />
                <Instagram className="hover:text-cyan-400 cursor-pointer" />
                <Twitter className="hover:text-cyan-400 cursor-pointer" />
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
          © 2025 WonderIndo. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
