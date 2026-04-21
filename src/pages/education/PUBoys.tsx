'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const PUBoys = () => {
  // Infrastructure tab state
  const [activeInfraTab, setActiveInfraTab] = useState<'academic' | 'sports' | 'hostel'>('academic');
  // FAQ accordion state
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  // Results carousel state
  const [currentResult, setCurrentResult] = useState(0);
  // Form state
  const [formData, setFormData] = useState({
    studentName: '',
    fatherName: '',
    phoneNumber: '',
    admissionClass: '',
  });

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const nextResult = () => {
    setCurrentResult((prev) => (prev + 1) % resultImages.length);
  };

  const prevResult = () => {
    setCurrentResult((prev) => (prev - 1 + resultImages.length) % resultImages.length);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you! Our admissions team will contact you shortly.');
  };

  useEffect(() => {
    const interval = setInterval(() => nextResult(), 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16 md:pt-20">
        {/* Hero Section with Overlay */}
        <section className="relative h-[500px] md:h-[550px] flex items-center justify-center text-white">
          <div className="absolute inset-0 z-0">
            <img
              src="https://spsmrs.org/wp-content/uploads/2024/07/pushpa-mahalingappa-puc-science-boys-college.webp"
              alt="Boys PUC College"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-indigo-800/70" />
          </div>
          <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Top PU Science College <span className="text-amber-300">for Boys</span>
            </h1>
            <p className="text-lg md:text-xl mb-8">
              Excellence in NEET, JEE, KCET & Board Exams | State-of-the-art Facilities
            </p>
            <button className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-8 rounded-full transition">
              Apply Now
            </button>
          </div>
        </section>

        {/* Stats Row */}
        <section className="py-12 bg-white shadow-md">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {[
                { value: '22+', label: 'Years of Excellence' },
                { value: '600+', label: 'Boys Enrolled' },
                { value: '35+', label: 'Qualified Faculty' },
                { value: '95%+', label: 'Board Results' },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-3xl md:text-4xl font-bold text-blue-700">{stat.value}</div>
                  <div className="text-gray-600 text-sm uppercase tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section with Video */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1">
                <span className="text-amber-500 font-semibold text-sm uppercase tracking-wider">
                  Premier Boys PU College
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-6">
                  About Boys PUC Science College
                </h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  SPSMR Davangere Boys PU Science College stands out as the premier choice for students
                  aiming to excel in PU board examinations, as well as competitive entrance exams like
                  NEET, JEE, KCET, and others. Renowned for its exceptional academic rigor and comprehensive
                  preparation, the college provides a conducive environment where students can thrive
                  intellectually.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Its state-of-the-art infrastructure ensures optimal learning experiences, equipped with
                  modern facilities and resources. Additionally, the college prioritizes the well-being of
                  its students by offering nutritious meals and ensuring top-notch security measures.
                  With a dedicated faculty committed to nurturing talent and fostering academic excellence,
                  SPSMR Davangere Boys PU Science College truly stands as a beacon of educational excellence.
                </p>
                <div className="flex flex-wrap gap-4 mt-6">
                  <div className="flex items-center gap-2">✓ NEET/JEE Coaching</div>
                  <div className="flex items-center gap-2">✓ Safe Hostel</div>
                  <div className="flex items-center gap-2">✓ Experienced Faculty</div>
                  <div className="flex items-center gap-2">✓ Swimming & Sports</div>
                </div>
              </div>
              <div className="order-1 md:order-2 relative aspect-video rounded-2xl overflow-hidden shadow-xl">
                <iframe
                  src="https://www.youtube.com/embed/YWkEJcYFcvc"
                  title="Boys PU College Overview"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Feature Cards */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Why Choose SPSMR for PUC?</h2>
              <div className="w-24 h-1 bg-amber-400 mx-auto my-4" />
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {featureCards.map((card, idx) => (
                <div key={idx} className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition">
                  <div className="text-4xl mb-4">{card.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                  <p className="text-gray-600">{card.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Infrastructure Tabs */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold">World‑Class Infrastructure</h2>
              <div className="w-24 h-1 bg-amber-400 mx-auto my-4" />
            </div>
            <div className="flex justify-center gap-4 mb-8">
              {['academic', 'sports', 'hostel'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveInfraTab(tab as any)}
                  className={`px-6 py-2 rounded-full font-semibold transition ${
                    activeInfraTab === tab
                      ? 'bg-blue-700 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
            <div className="bg-white rounded-2xl shadow-md p-6">
              {activeInfraTab === 'academic' && (
                <div className="grid md:grid-cols-2 gap-6">
                  <img
                    src="https://spsmrs.org/wp-content/uploads/2024/07/pushpa-mahalingappa-puc-science-boys-college-class-rooms.webp"
                    alt="Classrooms"
                    className="rounded-xl h-64 w-full object-cover"
                  />
                  <div>
                    <h3 className="text-2xl font-bold mb-3">Smart Classrooms & Labs</h3>
                    <p className="text-gray-600 mb-3">
                      Spacious, well‑ventilated classrooms with smart boards. Fully equipped physics,
                      chemistry, and biology labs for hands‑on learning.
                    </p>
                    <ul className="list-disc pl-5 text-gray-600 space-y-1">
                      <li>Digital learning resources</li>
                      <li>Well‑stocked library</li>
                      <li>Computer lab with high‑speed internet</li>
                    </ul>
                  </div>
                </div>
              )}
              {activeInfraTab === 'sports' && (
                <div className="grid md:grid-cols-2 gap-6">
                  <img
                    src="https://spsmrs.org/wp-content/uploads/2024/07/pushpa-mahalingappa-puc-science-boys-college-basketball-court.webp"
                    alt="Sports"
                    className="rounded-xl h-64 w-full object-cover"
                  />
                  <div>
                    <h3 className="text-2xl font-bold mb-3">Sports & Recreation</h3>
                    <p className="text-gray-600 mb-3">
                      Indoor and outdoor sports facilities including basketball, volleyball, swimming,
                      and athletics. Regular physical training and yoga.
                    </p>
                    <ul className="list-disc pl-5 text-gray-600 space-y-1">
                      <li>Basketball & Volleyball courts</li>
                      <li>Swimming pool</li>
                      <li>Indoor games room</li>
                    </ul>
                  </div>
                </div>
              )}
              {activeInfraTab === 'hostel' && (
                <div className="grid md:grid-cols-2 gap-6">
                  <img
                    src="https://spsmrs.org/wp-content/uploads/2024/07/pushpa-mahalingappa-puc-science-boys-college-hostel-rooms.webp"
                    alt="Hostel"
                    className="rounded-xl h-64 w-full object-cover"
                  />
                  <div>
                    <h3 className="text-2xl font-bold mb-3">Safe & Comfortable Hostel</h3>
                    <p className="text-gray-600 mb-3">
                      Separate hostel for boys with round‑the‑clock security, nutritious meals, and
                      caring wardens.
                    </p>
                    <ul className="list-disc pl-5 text-gray-600 space-y-1">
                      <li>24/7 security & CCTV surveillance</li>
                      <li>Hygienic dining with vegetarian meals</li>
                      <li>Study halls & recreation areas</li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Results Carousel */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Our PUC Results</h2>
              <div className="w-24 h-1 bg-amber-400 mx-auto my-4" />
              <p className="text-gray-600">Consistent top performers in board and competitive exams</p>
            </div>
            <div className="relative max-w-4xl mx-auto">
              <div className="overflow-hidden rounded-2xl shadow-lg">
                <div
                  className="flex transition-transform duration-500 ease-out"
                  style={{ transform: `translateX(-${currentResult * 100}%)` }}
                >
                  {resultImages.map((img, idx) => (
                    <div key={idx} className="w-full flex-shrink-0">
                      <img src={img} alt={`Result ${idx + 1}`} className="w-full object-contain max-h-[500px]" />
                    </div>
                  ))}
                </div>
              </div>
              <button
                onClick={prevResult}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md"
              >
                ‹
              </button>
              <button
                onClick={nextResult}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md"
              >
                ›
              </button>
              <div className="flex justify-center gap-2 mt-4">
                {resultImages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentResult(idx)}
                    className={`w-2 h-2 rounded-full transition ${
                      currentResult === idx ? 'bg-amber-500 w-4' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-16 bg-gradient-to-r from-blue-700 to-indigo-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Admissions Open for 2025-26</h2>
            <p className="text-lg mb-6 max-w-2xl mx-auto">
              Limited seats for 1st PUC Science. Enquire now for scholarship and fee structure.
            </p>
            <button className="bg-white text-blue-700 hover:bg-gray-100 font-semibold py-3 px-8 rounded-full transition">
              Download Prospectus
            </button>
          </div>
        </section>

        {/* Admission Section: Form + Reasons */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="bg-white p-8 rounded-2xl shadow-md">
                <h3 className="text-2xl font-bold text-center mb-2">Admission Enquiry</h3>
                <p className="text-center text-gray-500 mb-6">Fill the form, we'll get back to you</p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    name="studentName"
                    value={formData.studentName}
                    onChange={handleFormChange}
                    placeholder="Student Name"
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-400"
                  />
                  <input
                    type="text"
                    name="fatherName"
                    value={formData.fatherName}
                    onChange={handleFormChange}
                    placeholder="Father's Name"
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-400"
                  />
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleFormChange}
                    placeholder="Phone Number"
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-400"
                  />
                  <select
                    name="admissionClass"
                    value={formData.admissionClass}
                    onChange={handleFormChange}
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-400 bg-white"
                  >
                    <option value="">Select Class</option>
                    <option value="1st PUC">1st PUC (Science)</option>
                    <option value="2nd PUC">2nd PUC (Science)</option>
                  </select>
                  <button
                    type="submit"
                    className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 rounded-lg transition"
                  >
                    Submit Enquiry
                  </button>
                </form>
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-4">Why SPSMR Boys PU College?</h2>
                <ul className="space-y-3 text-gray-700">
                  {reasons.map((reason, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-blue-500 text-xl">✓</span> {reason}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 bg-amber-50 p-6 rounded-xl border-l-4 border-amber-400">
                  <p className="text-gray-700 italic">
                    “SPSMR provided the perfect environment to crack JEE Advanced. The faculty and
                    facilities are world-class.” – <strong>Rahul S., JEE 2024 Qualifier</strong>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold">Frequently Asked Questions</h2>
              <div className="w-24 h-1 bg-amber-400 mx-auto my-4" />
            </div>
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-gray-50 rounded-xl shadow-sm overflow-hidden">
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex justify-between items-center p-5 text-left font-semibold text-gray-800 hover:bg-gray-100 transition"
                  >
                    {faq.question}
                    <span className="text-2xl text-blue-500">{openFaq === idx ? '−' : '+'}</span>
                  </button>
                  {openFaq === idx && (
                    <div className="px-5 pb-5 text-gray-600 border-t border-gray-200">{faq.answer}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact & Map */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl shadow-md p-6 text-center">
                <div className="text-4xl mb-3">📍</div>
                <h3 className="text-xl font-semibold mb-2">Address</h3>
                <p className="text-gray-600 text-sm">
                  Smt Pushpa Shamanur Mahalingappa Residential ICSE School
                  <br /> Halebathi, NH4 Highway, Davangere, Karnataka 577566
                </p>
              </div>
              <div className="bg-white rounded-xl shadow-md overflow-hidden h-64 md:h-auto">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3863.7423981854286!2d75.90201857590996!3d14.442003680938262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bba2560c4038c2b%3A0x58bb9ba7e421a5cd!2sSmt%20Pushpa%20Shamanur%20Mahalingappa%20CBSE%2C%20ICSE%20residential%20school%20and%20PU%20Science%20College!5e0!3m2!1sen!2sin!4v1719896791288!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="College Map"
                  className="w-full h-full"
                />
              </div>
              <div className="bg-white rounded-xl shadow-md p-6 text-center">
                <div className="text-4xl mb-3">📞</div>
                <h3 className="text-xl font-semibold mb-2">Reach Us</h3>
                <p className="text-gray-600 text-sm">
                  Land: <a href="tel:08192263766" className="text-blue-600">08192263766</a> |{' '}
                  <a href="tel:08192263202" className="text-blue-600">08192263202</a><br />
                  Mobile: <a href="tel:08970067700" className="text-blue-600">08970067700</a> |{' '}
                  <a href="tel:08970071100" className="text-blue-600">08970071100</a><br />
                  <a href="tel:09663881439" className="text-blue-600">09663881439</a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

// Data Arrays
const featureCards = [
  { icon: '📚', title: 'NEET/JEE Coaching', description: 'Integrated coaching for medical and engineering entrance exams.' },
  { icon: '🏆', title: '100% Results', description: 'Consistent top ranks in PU board and competitive exams.' },
  { icon: '🔒', title: 'Safe Campus', description: '24/7 security, CCTV surveillance, and dedicated wardens.' },
  { icon: '🥗', title: 'Nutritious Food', description: 'Hygienic, vegetarian meals prepared in‑house.' },
  { icon: '👨‍🏫', title: 'Expert Faculty', description: 'Experienced, dedicated teachers for all science subjects.' },
  { icon: '🏊', title: 'Sports & Swimming', description: 'Basketball, volleyball, swimming, and indoor games.' },
];

const resultImages = [
  'https://spsmrs.org/wp-content/uploads/2025/04/spsmrs-toppers-2024.jpg',
  'https://spsmrs.org/wp-content/uploads/2024/07/pushpa-mahalingappa-boys-college-puc-results-05.webp',
  'https://spsmrs.org/wp-content/uploads/2024/07/pushpa-mahalingappa-boys-college-puc-results-06.webp',
  'https://spsmrs.org/wp-content/uploads/2024/07/pushpa-mahalingappa-girls-college-puc-results-01.webp',
  'https://spsmrs.org/wp-content/uploads/2024/07/pushpa-mahalingappa-girls-college-puc-results-02.webp',
  'https://spsmrs.org/wp-content/uploads/2024/07/pushpa-mahalingappa-boys-college-puc-results-03.webp',
  'https://spsmrs.org/wp-content/uploads/2024/07/pushpa-mahalingappa-boys-college-puc-results-04.webp',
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
  {
    question: 'How do I apply for admissions at SPSMRS?',
    answer:
      'Fill out the enquiry form. We will send an invitation link. Submit your application and documents, then take the SPSMRS SET (Student Evaluation Test).',
  },
  {
    question: 'What differentiates SPSMRS from other progressive schools?',
    answer:
      'Our mission of empowering young minds with technology-rich, immersive learning and a future-focused approach.',
  },
  {
    question: 'What curriculum does SPSMRS offer?',
    answer:
      'Unique in-house curriculum till Grade VII, then choice of CBSE/ICSE, and PUC Science for boys.',
  },
  {
    question: 'What is the fee structure at SPSMRS?',
    answer:
      'Shared after completing online application and campus visit.',
  },
];

export default PUBoys;