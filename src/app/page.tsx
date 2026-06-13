'use client';

import { useState } from 'react';
import { Menu, X, MapPin, Phone, Clock, Mail, Facebook, Instagram, Twitter, Shield, CheckCircle, Building, Users, Send, Check } from 'lucide-react';

interface Service {
  id: number;
  name: string;
  description: string;
  features: string[];
  category: string;
}

export default function HirokiCleaningPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [contactForm, setContactForm] = useState({
    hotelName: '',
    picName: '',
    email: '',
    phone: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const services: Service[] = [
    {
      id: 1,
      name: 'Hotel Housekeeping Outsourcing',
      description: 'Layanan kebersihan kamar menyeluruh (guest room cleaning) sesuai standar hotel berbintang.',
      features: ['Pembersihan Kamar & Kamar Mandi', 'Bed Making Profesional', 'Pengisian Amenities & Linen Control'],
      category: 'core'
    },
    {
      id: 2,
      name: 'Public Area Cleaning',
      description: 'Menjaga kebersihan dan estetika area publik hotel demi impresi pertama tamu yang memukau.',
      features: ['Lobby & Reception Area', 'Restoran & Kafetaria', 'Koridor, Lift, & Tangga'],
      category: 'core'
    },
    {
      id: 3,
      name: 'Deep Cleaning & Restoration',
      description: 'Pembersihan intensif berkala untuk memelihara aset dan properti jangka panjang.',
      features: ['Sikat & Poles Lantai (Marmer/Granit)', 'Pencucian Karpet & Sofa (Shampooing)', 'Pembersihan Kaca Ketinggian (High-Rise Window)'],
      category: 'specialist'
    },
    {
      id: 4,
      name: 'Eco-Friendly Sanitation',
      description: 'Disinfeksi dan sanitasi menggunakan bahan kimia ramah lingkungan yang aman untuk tamu.',
      features: ['Misting/Fogging Disinfektan', 'Sterilisasi Area Spa & Gym', 'Bahan Kimia Tersertifikasi Green-Eco'],
      category: 'specialist'
    },
    {
      id: 5,
      name: 'Laundry & Linen Management Support',
      description: 'Bantuan operasional pengelolaan sirkulasi linen hotel secara higienis dan terorganisir.',
      features: ['Penyortiran Linen Kamar & F&B', 'Distribusi Dan Penghitungan Stok', 'Kontrol Kualitas Kebersihan Linen'],
      category: 'support'
    }
  ];

  const categories = [
    { id: 'all', name: 'Semua Layanan' },
    { id: 'core', name: 'Layanan Utama' },
    { id: 'specialist', name: 'Pembersihan Khusus' },
    { id: 'support', name: 'Dukungan Operasional' }
  ];

  const filteredServices = selectedCategory === 'all'
    ? services
    : services.filter(s => s.category === selectedCategory);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 4000);
    setContactForm({ hotelName: '', picName: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800 font-sans">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo Brand */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-red-600 rounded flex items-center justify-center shadow-md">
                <span className="text-white font-black text-2xl tracking-tighter">H</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black text-red-600 tracking-tight leading-none">HIROKI</span>
                <span className="text-xs font-bold text-gray-600 tracking-widest uppercase">Eco Cleaning Services</span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#beranda" className="text-gray-700 hover:text-red-600 transition-colors font-semibold">Beranda</a>
              <a href="#tentang" className="text-gray-700 hover:text-red-600 transition-colors font-semibold">Tentang Kami</a>
              <a href="#layanan" className="text-gray-700 hover:text-red-600 transition-colors font-semibold">Layanan Kamar & Publik</a>
              <a href="#kontak" className="bg-red-600 text-white px-5 py-2 rounded font-bold hover:bg-red-700 transition-colors">Hubungi Kami (B2B)</a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-red-600"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t pt-4">
              <div className="flex flex-col space-y-3">
                <a href="#beranda" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-red-600 transition-colors font-semibold">Beranda</a>
                <a href="#tentang" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-red-600 transition-colors font-semibold">Tentang Kami</a>
                <a href="#layanan" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-red- red-600 transition-colors font-semibold">Layanan</a>
                <a href="#kontak" onClick={() => setMobileMenuOpen(false)} className="inline-block text-center bg-red-600 text-white px-4 py-2 rounded font-bold">Hubungi Kami</a>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section id="beranda" className="relative py-24 px-4 bg-gradient-to-br from-gray-900 via-gray-800 to-red-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block bg-red-600 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-6">
              Mitra Kebersihan Perhotelan Terpercaya
            </span>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight uppercase">
              Standar Kebersihan <span className="text-red-500">Premium</span> Untuk Industri Perhotelan
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Hiroki Eco Cleaning Services menyediakan tenaga kerja profesional dan solusi sanitasi ramah lingkungan untuk meningkatkan skor kepuasan tamu hotel Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#layanan"
                className="px-8 py-4 bg-red-600 text-white rounded font-bold hover:bg-red-700 transition-all shadow-lg hover:-translate-y-0.5"
              >
                Eksplorasi Layanan Kami
              </a>
              <a
                href="#kontak"
                className="px-8 py-4 bg-transparent text-white border-2 border-white rounded font-bold hover:bg-white hover:text-gray-900 transition-all shadow-lg hover:-translate-y-0.5"
              >
                Ajukan Proposal Kerja Sama
              </a>
            </div>
          </div>

          {/* Keunggulan Utama (Feature Cards) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 max-w-5xl mx-auto text-gray-900">
            <div className="bg-white p-6 rounded shadow-xl border-t-4 border-red-600">
              <div className="w-12 h-12 bg-red-100 rounded flex items-center justify-center mb-4">
                <Building className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Spesialis Perhotelan</h3>
              <p className="text-gray-600 text-sm">SOP kerja yang dirancang khusus mengikuti standar housekeeping hotel bintang 3 hingga bintang 5.</p>
            </div>
            <div className="bg-white p-6 rounded shadow-xl border-t-4 border-red-600">
              <div className="w-12 h-12 bg-red-100 rounded flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Eco-Friendly & Safe</h3>
              <p className="text-gray-600 text-sm">Menggunakan material pembersih ramah lingkungan yang tidak merusak furnitur dan aman dari alergen.</p>
            </div>
            <div className="bg-white p-6 rounded shadow-xl border-t-4 border-red-600">
              <div className="w-12 h-12 bg-red-100 rounded flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Tim Terlatih & Tersertifikasi</h3>
              <p className="text-gray-600 text-sm">Seluruh staf dibekali pelatihan intensif mengenai hospitality, efisiensi kerja, dan grooming yang rapi.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="tentang" className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-red-600 font-bold text-sm uppercase tracking-widest">Tentang Kami</span>
              <h2 className="text-3xl md:text-5xl font-black text-gray-900 mt-2 mb-4 uppercase">
                HIROKI ECO CLEANING SERVICES
              </h2>
              <div className="w-20 h-1 bg-red-600 mx-auto"></div>
            </div>

            <div className="bg-gray-50 border border-gray-200 p-8 md:p-12 rounded shadow-sm">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                <strong>Hiroki Eco Cleaning Services</strong> berkomitmen menjadi solusi outsourcing terpercaya untuk kebutuhan kebersihan industri perhotelan dan akomodasi. Terinspirasi dari bentuk segitiga kokoh pada identitas logo resmi kami di <em>WhatsApp Image 2026-06-13 at 2.44.27 AM.jpeg</em>, kami menjunjung tiga pilar utama operational kami: <strong>Kualitas Tanpa Kompromi, Keberlanjutan Lingkungan (Eco), dan Keandalan Profesional</strong>.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Kami memahami bahwa kebersihan kamar dan kenyamanan area publik adalah penentu utama reputasi sebuah hotel. Oleh karena itu, Hiroki hadir untuk meringankan beban operasional manajemen hotel, mengoptimalkan biaya ketenagakerjaan, serta memastikan kebersihan properti Anda tetap berada di level tertinggi setiap hari.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-12 pt-8 border-t border-gray-200 text-center">
                <div>
                  <div className="text-3xl font-black text-red-600 mb-1">100%</div>
                  <p className="text-gray-600 text-xs font-bold uppercase tracking-wider">Fokus Sektor Perhotelan</p>
                </div>
                <div>
                  <div className="text-3xl font-black text-red-600 mb-1">Eco Chemical</div>
                  <p className="text-gray-600 text-xs font-bold uppercase tracking-wider">Aman & Ramah Lingkungan</p>
                </div>
                <div className="col-span-2 md:col-span-1">
                  <div className="text-3xl font-black text-red-600 mb-1">24/7</div>
                  <p className="text-gray-600 text-xs font-bold uppercase tracking-wider">Dukungan Operasional</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="layanan" className="py-20 px-4 bg-gray-100">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <span className="text-red-600 font-bold text-sm uppercase tracking-widest">Solusi Kamar & Fasilitas</span>
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mt-2 mb-4 uppercase">
              Layanan Spesialis Hotel
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Sistem manajemen kebersihan terintegrasi yang disesuaikan dengan okupansi dan kebutuhan hotel Anda.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-5 py-2.5 rounded font-bold text-sm transition-all ${
                  selectedCategory === category.id
                    ? 'bg-red-600 text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-200 border border-gray-300'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded shadow-md overflow-hidden border-b-4 border-gray-300 hover:border-red-600 transition-all flex flex-col"
              >
                <div className="p-6 flex-grow">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.name}</h3>
                  <p className="text-gray-600 text-sm mb-6 leading-relaxed">{service.description}</p>
                  
                  <div className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start space-x-2 text-sm text-gray-700">
                        <CheckCircle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & RFP Section */}
      <section id="kontak" className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <span className="text-red-600 font-bold text-sm uppercase tracking-widest">Hubungan Korporat</span>
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mt-2 mb-4 uppercase">
              Mulai Kemitraan Strategis
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Hubungi kami untuk survei lokasi/properti gratis dan pengajuan penawaran harga (RFP).
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Contact Info */}
            <div className="space-y-4">
              <div className="bg-gray-900 text-white p-6 rounded shadow-md">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-red-600 rounded flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">Kantor Operasional</h3>
                    <p className="text-gray-400 text-sm">Jakarta, Indonesia (Sesuaikan dengan lokasi detail Anda)</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-900 text-white p-6 rounded shadow-md">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-red-600 rounded flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">Hotline & WhatsApp Bisnis</h3>
                    <p className="text-gray-400 text-sm">+62 8XX-XXXX-XXXX</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-900 text-white p-6 rounded shadow-md">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-red-600 rounded flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">Sirkulasi Shift Staf</h3>
                    <p className="text-gray-400 text-sm">24 Jam / 7 Hari Seminggu (Standby Support)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* B2B Contact Form */}
            <div className="bg-gray-50 p-8 rounded shadow-md border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Formulir Permintaan Penawaran</h3>
              {formSubmitted ? (
                <div className="bg-green-100 border border-green-400 text-green-800 px-6 py-4 rounded flex items-center space-x-2">
                  <Check className="w-6 h-6 flex-shrink-0 text-green-600" />
                  <span className="text-sm font-semibold">Terima kasih. Proposal awal dan tim survei kami akan segera menghubungi email instansi Anda dalam 1x24 jam bisnis.</span>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Nama Hotel / Properti</label>
                      <input
                        type="text"
                        required
                        value={contactForm.hotelName}
                        onChange={(e) => setContactForm({ ...contactForm, hotelName: e.target.value })}
                        className="w-full px-4 py-2.5 rounded border border-gray-300 focus:ring-2 focus:ring-red-600 bg-white"
                        placeholder="Contoh: Grand Hotel Jakarta"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Nama Lengkap PIC</label>
                      <input
                        type="text"
                        required
                        value={contactForm.picName}
                        onChange={(e) => setContactForm({ ...contactForm, picName: e.target.value })}
                        className="w-full px-4 py-2.5 rounded border border-gray-300 focus:ring-2 focus:ring-red-600 bg-white"
                        placeholder="Nama & Jabatan"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Email Resmi Korporat</label>
                    <input
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded border border-gray-300 focus:ring-2 focus:ring-red-600 bg-white"
                      placeholder="corporate@hotelname.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Nomor Telepon/WA</label>
                    <input
                      type="tel"
                      required
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded border border-gray-300 focus:ring-2 focus:ring-red-600 bg-white"
                      placeholder="+62 ..."
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Deskripsi Singkat Kebutuhan Properti</label>
                    <textarea
                      required
                      rows={3}
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded border border-gray-300 focus:ring-2 focus:ring-red-600 bg-white resize-none"
                      placeholder="Sebutkan estimasi jumlah kamar atau area publik yang membutuhkan penambahan tenaga kerja..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-red-600 text-white py-3 rounded font-bold hover:bg-red-700 transition-all flex items-center justify-center space-x-2 uppercase tracking-wider text-sm shadow"
                  >
                    <Send className="w-4 h-4" />
                    <span>Kirim Permintaan</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-auto border-t-4 border-red-600">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center">
                  <span className="text-white font-black text-xl">H</span>
                </div>
                <span className="text-xl font-black uppercase tracking-tight">HIROKI CLEANING</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Penyedia jasa kebersihan profesional terintegrasi khusus untuk klaster industri perhotelan, resort, dan apartemen.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-red-500 mb-4">Navigasi Bisnis</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#beranda" className="text-gray-400 hover:text-white transition-colors">Beranda Utama</a></li>
                <li><a href="#tentang" className="text-gray-400 hover:text-white transition-colors">Profil Korporat</a></li>
                <li><a href="#layanan" className="text-gray-400 hover:text-white transition-colors">Katalog Layanan</a></li>
                <li><a href="#kontak" className="text-gray-400 hover:text-white transition-colors">Hubungi Kami</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-red-500 mb-4">Jejaring Sosial</h4>
              <div className="flex space-x-3">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded flex items-center justify-center text-white hover:bg-red-600 transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded flex items-center justify-center text-white hover:bg-red-600 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded flex items-center justify-center text-white hover:bg-red-600 transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-xs text-gray-500">
            <p>© 2026 PT. Hiroki Eco Cleaning Services. Semua Hak Cipta Dilindungi Undang-Undang.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}