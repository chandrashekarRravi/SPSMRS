'use client';

import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const CBSESchool = () => {
  const [activeTab, setActiveTab] = useState<'academics' | 'sports' | 'hostel'>('academics');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formData, setFormData] = useState({
    studentName: '',
    fatherName: '',
    phoneNumber: '',
    grade: '',
  });

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Enquiry submitted! We will contact you soon.');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16 md:pt-20">
        {/* Hero Section with Wave */}
        <section className="relative bg-gradient-to-r from-blue-900 to-indigo-900 text-white overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img
              src="https://spsmrs.org/wp-content/uploads/2024/07/pushpa-mahalingappa-cbse-school-front-view.webp"
              alt="Campus"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative container mx-auto px-4 py-20 md:py-28 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">CBSE School</h1>
            <p className="text-xl md:text-2xl mb-6 max-w-2xl mx-auto">Excellence in Academics & Beyond</p>
            <button className="bg-amber-500 hover:bg-amber-600 px-8 py-3 rounded-full font-semibold transition">
              Enquire Now
            </button>
          </div>
          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-12">
              <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" fill="white" />
            </svg>
          </div>
        </section>

        {/* Stats Row */}
        <section className="py-12 bg-white shadow-md">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {[
                { value: '22+', label: 'Years of Excellence' },
                { value: '1000+', label: 'Students' },
                { value: '60+', label: 'Faculty' },
                { value: '15+', label: 'Sports & Clubs' },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-3xl md:text-4xl font-bold text-blue-700">{stat.value}</div>
                  <div className="text-gray-600 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About + Video Row */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-amber-500 font-semibold text-sm uppercase">Best CBSE School in Davangere</span>
                <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">About CBSE School</h2>
                <p className="text-gray-700 leading-relaxed">
                  SPSMRS CBSE School is a beacon of excellence, celebrated for its outstanding achievements at state, district, and international levels. We nurture the uniqueness of each child, providing state-of-the-art facilities and a supportive environment for academic and personal growth.
                </p>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2"><span className="text-green-600 text-xl">✓</span> Recognised by CBSE</div>
                  <div className="flex items-center gap-2"><span className="text-green-600 text-xl">✓</span> Holistic curriculum</div>
                  <div className="flex items-center gap-2"><span className="text-green-600 text-xl">✓</span> Qualified faculty</div>
                  <div className="flex items-center gap-2"><span className="text-green-600 text-xl">✓</span> Smart classrooms</div>
                </div>
              </div>
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-xl">
                <div className="absolute inset-0 bg-gray-300 flex items-center justify-center">Video Preview</div>
              </div>
            </div>
          </div>
        </section>

        {/* Infrastructure Showcase - Masonry Style */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">World-Class Infrastructure</h2>
              <div className="w-24 h-1 bg-amber-400 mx-auto my-4" />
              <p className="text-gray-600">Facilities designed to inspire and empower</p>
            </div>
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {infraItems.map((item, idx) => (
                <div key={idx} className="break-inside-avoid rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition">
                  <img src={item.src} alt={item.alt} className="w-full h-56 object-cover" />
                  <div className="p-4 bg-white">
                    <h3 className="font-bold text-lg">{item.label}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Results Carousel */}
        <section className="py-16 bg-gray-100">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold">CBSE Board Results</h2>
              <div className="w-24 h-1 bg-amber-400 mx-auto my-4" />
            </div>
            <div className="relative max-w-4xl mx-auto">
              <div className="overflow-hidden rounded-2xl shadow-xl">
                <div className="flex transition-transform duration-500" id="resultCarousel">
                  {resultImages.map((img, i) => (
                    <img key={i} src={img} alt={`Result ${i+1}`} className="w-full flex-shrink-0 object-contain max-h-[500px]" />
                  ))}
                </div>
              </div>
              <button id="prevResult" className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-2 shadow">‹</button>
              <button id="nextResult" className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-2 shadow">›</button>
            </div>
          </div>
        </section>

        {/* Tabs: Academics, Sports, Hostel */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="flex justify-center gap-4 mb-10">
              {['academics', 'sports', 'hostel'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`px-6 py-2 rounded-full font-semibold transition ${
                    activeTab === tab ? 'bg-blue-700 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
            <div className="bg-gray-50 p-8 rounded-2xl">
              {activeTab === 'academics' && (
                <div>
                  <h3 className="text-2xl font-bold mb-4">Academic Excellence</h3>
                  <p className="text-gray-700 mb-4">We follow a unique in-house curriculum till Grade VII, then CBSE/ICSE options. Emphasis on conceptual learning, critical thinking, and application-based education.</p>
                  <ul className="list-disc pl-5 space-y-1 text-gray-700">
                    <li>Qualified and trained faculty</li>
                    <li>Regular assessments and feedback</li>
                    <li>Science and computer labs</li>
                    <li>Library with extensive resources</li>
                  </ul>
                </div>
              )}
              {activeTab === 'sports' && (
                <div>
                  <h3 className="text-2xl font-bold mb-4">Sports & Physical Training</h3>
                  <p className="text-gray-700 mb-4">We believe in holistic development. Our students participate in state and national level competitions.</p>
                  <ul className="list-disc pl-5 space-y-1 text-gray-700">
                    <li>Basketball and volleyball courts</li>
                    <li>Indoor sports facilities</li>
                    <li>Regular physical training sessions</li>
                    <li>Annual sports meet</li>
                  </ul>
                </div>
              )}
              {activeTab === 'hostel' && (
                <div>
                  <h3 className="text-2xl font-bold mb-4">Residential Facilities</h3>
                  <p className="text-gray-700 mb-4">Separate hostels for boys and girls with nutritious food and 24/7 care.</p>
                  <ul className="list-disc pl-5 space-y-1 text-gray-700">
                    <li>Spacious, well-ventilated rooms</li>
                    <li>Hygienic and balanced meals</li>
                    <li>Round-the-clock security and wardens</li>
                    <li>Study halls and recreation areas</li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-16 bg-amber-500 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Admissions Open 2025-26</h2>
            <p className="text-lg mb-6">Limited seats available. Enquire now for fee structure and campus tour.</p>
            <button className="bg-white text-amber-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition">Get Prospectus</button>
          </div>
        </section>

        {/* Admission Enquiry Form + Reasons */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold mb-6">Why Choose SPSMRS?</h2>
                <ul className="space-y-3">
                  {reasons.map((reason, i) => (
                    <li key={i} className="flex items-start gap-3"><span className="text-amber-500 text-xl">✓</span> {reason}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <h3 className="text-2xl font-bold text-center mb-4">Admission Enquiry</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input type="text" name="studentName" value={formData.studentName} onChange={handleFormChange} placeholder="Student Name" required className="w-full border rounded-lg p-3" />
                  <input type="text" name="fatherName" value={formData.fatherName} onChange={handleFormChange} placeholder="Father Name" required className="w-full border rounded-lg p-3" />
                  <input type="tel" name="phoneNumber" value={formData.phoneNumber} onChange={handleFormChange} placeholder="Phone Number" required className="w-full border rounded-lg p-3" />
                  <select name="grade" value={formData.grade} onChange={handleFormChange} required className="w-full border rounded-lg p-3">
                    <option value="">Select Class</option>
                    {[1,2,3,4,5,6,7,8,9,10].map(c => <option key={c}>{c}th Standard</option>)}
                  </select>
                  <button type="submit" className="w-full bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transition">Submit Enquiry</button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
              <div className="w-24 h-1 bg-amber-400 mx-auto my-4" />
            </div>
            {faqs.map((faq, idx) => (
              <div key={idx} className="border-b">
                <button onClick={() => toggleFaq(idx)} className="w-full text-left py-4 flex justify-between items-center font-semibold text-gray-800">
                  {faq.question}
                  <span className="text-2xl">{openFaq === idx ? '−' : '+'}</span>
                </button>
                {openFaq === idx && <div className="pb-4 text-gray-600">{faq.answer}</div>}
              </div>
            ))}
          </div>
        </section>

        {/* Map & Contact */}
        <section className="py-16 bg-gray-100">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow p-6">
                <h3 className="text-xl font-bold mb-3">📍 Address</h3>
                <p className="text-gray-700">Smt Pushpa Shamanur Mahalingappa Residential ICSE School<br />Halebathi, NH4 Highway, Davangere, Karnataka 577566</p>
                <h3 className="text-xl font-bold mt-6 mb-3">📞 Contact</h3>
                <p>Land: <a href="tel:08192263766" className="text-blue-600">08192263766</a> | <a href="tel:08192263202">08192263202</a><br />
                Mobile: <a href="tel:08970067700">08970067700</a> | <a href="tel:08970071100">08970071100</a><br />
                <a href="tel:09663881439">09663881439</a></p>
              </div>
              <div className="bg-white rounded-xl shadow overflow-hidden h-80">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3863.7423981854286!2d75.90201857590996!3d14.442003680938262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bba2560c4038c2b%3A0x58bb9ba7e421a5cd!2sSmt%20Pushpa%20Shamanur%20Mahalingappa%20CBSE%2C%20ICSE%20residential%20school%20and%20PU%20Science%20College!5e0!3m2!1sen!2sin!4v1719896791288!5m2!1sen!2sin" width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy" title="Map"></iframe>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

// Data
const infraItems = [
  { src: 'https://spsmrs.org/wp-content/uploads/2024/07/cbse-school-co-curricular-activities.webp', alt: 'Co-curricular', label: 'Co-Curricular Activities' },
  { src: 'https://spsmrs.org/wp-content/uploads/2024/07/cbse-school-physical-training.webp', alt: 'PT', label: 'Physical Training' },
  { src: 'https://spsmrs.org/wp-content/uploads/2024/07/cbse-school-outdoor-sports.webp', alt: 'Outdoor', label: 'Outdoor Sports' },
  { src: 'https://spsmrs.org/wp-content/uploads/2024/07/cbse-school-biology-laboratory.webp', alt: 'Biology Lab', label: 'Biology Lab' },
  { src: 'https://spsmrs.org/wp-content/uploads/2024/07/cbse-school-library.webp', alt: 'Library', label: 'Library' },
  { src: 'https://spsmrs.org/wp-content/uploads/2024/07/cbse-school-basketball-court.webp', alt: 'Basketball', label: 'Basketball Court' },
  { src: 'https://spsmrs.org/wp-content/uploads/2024/07/cbse-school-volleyball-court.webp', alt: 'Volleyball', label: 'Volleyball Court' },
  { src: 'https://spsmrs.org/wp-content/uploads/2024/07/cbse-school-hostel-rooms.webp', alt: 'Hostel', label: 'Hostel Rooms' },
  { src: 'https://spsmrs.org/wp-content/uploads/2024/07/cbse-school-hygienic-food.webp', alt: 'Food', label: 'Hygienic Food' },
];

const resultImages = [
  'https://spsmrs.org/wp-content/uploads/2025/05/01-cbse-results-2025.jpg',
  'https://spsmrs.org/wp-content/uploads/2025/05/02-cbse-results-2025.jpg',
  'https://spsmrs.org/wp-content/uploads/2024/07/pushpa-mahalingappa-cbse-results-01.webp',
  'https://spsmrs.org/wp-content/uploads/2024/07/pushpa-mahalingappa-cbse-results-02.webp',
];

const reasons = [
  'Focus on knowledge, skills, values, and attitudes',
  'High-class infrastructure and state-of-the-art facilities',
  'Highly qualified and trained faculty',
  'Blend of academics and co-curricular activities',
  '22 years of educational excellence',
  'Eco-friendly campus close to nature',
];

const faqs = [
  { question: 'How do I apply for admissions?', answer: 'Fill out the enquiry form. We will send an invitation link. Submit documents and take the SPSMRS SET (Student Evaluation Test).' },
  { question: 'What differentiates SPSMRS from other schools?', answer: 'Our mission of empowering young minds with technology-rich, immersive learning and a future-focused approach.' },
  { question: 'What curriculum does SPSMRS offer?', answer: 'Unique in-house curriculum till Grade VII, then choice of CBSE/ICSE.' },
  { question: 'What is the fee structure?', answer: 'Shared after completing online application and campus visit.' },
];

// Simple carousel JS (add to useEffect or component mount)
if (typeof window !== 'undefined') {
  const initCarousel = () => {
    const carousel = document.getElementById('resultCarousel');
    const prev = document.getElementById('prevResult');
    const next = document.getElementById('nextResult');
    if (carousel && prev && next) {
      let idx = 0;
      const slides = carousel.children;
      const total = slides.length;
      const update = () => { carousel.style.transform = `translateX(-${idx * 100}%)`; };
      prev.onclick = () => { idx = (idx - 1 + total) % total; update(); };
      next.onclick = () => { idx = (idx + 1) % total; update(); };
    }
  };
  window.addEventListener('DOMContentLoaded', initCarousel);
}

export default CBSESchool;