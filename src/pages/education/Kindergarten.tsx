'use client';

import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const Kindergarten = () => {
  // Tabs state
  const [activeTab, setActiveTab] = useState<'activities' | 'curriculum'>('activities');

  // Accordion state
  const [openAccordion, setOpenAccordion] = useState<number | null>(0);

  // Form state
  const [formData, setFormData] = useState({
    studentName: '',
    fatherName: '',
    phoneNumber: '',
    admissionClass: '',
  });

  const toggleAccordion = (index: number) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Admission enquiry submitted! We will contact you soon.');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16 md:pt-20">
        {/* Hero Section with Overlay */}
        <section className="relative h-[500px] md:h-[600px] flex items-center justify-center text-white">
          <div className="absolute inset-0 z-0">
            <img
              src="https://spsmrs.org/wp-content/uploads/2024/07/pushpa-mahalingappa-kindergarten-school.webp"
              alt="Kindergarten Hero"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>
          <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-fade-in-up">
              Where Little Hearts<span className="text-amber-300"> Learn & Grow</span>
            </h1>
            <p className="text-lg md:text-xl mb-8 text-gray-100">
              Nurturing curiosity, creativity, and confidence in every child.
            </p>
            <button className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-8 rounded-full transition">
              Enquire Now
            </button>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="bg-amber-50 py-8 border-y border-amber-100">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {stats.map((stat, idx) => (
                <div key={idx}>
                  <div className="text-3xl md:text-4xl font-bold text-amber-600">{stat.value}</div>
                  <div className="text-gray-600 text-sm uppercase tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Playgroup with Video */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-amber-500 font-semibold text-sm uppercase tracking-wider">
                  Best Kindergarten in Davangere
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-6">
                  About Play Group
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  At SPSMR Davangere Playgroup, we lay the foundation for lifelong learning with
                  creativity and care. Our program is designed to spark curiosity, foster social
                  development, and ignite a love for exploration in our youngest learners.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center gap-2">✓ Play-based learning environment</li>
                  <li className="flex items-center gap-2">✓ Safe & nurturing atmosphere</li>
                  <li className="flex items-center gap-2">✓ Age-appropriate activities</li>
                </ul>
              </div>
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-xl">
                <iframe
                  src="https://www.youtube.com/embed/X1o77rkJWUA"
                  title="Kindergarten Activity"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Infrastructure Gallery */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Our Campus</h2>
              <div className="w-20 h-1 bg-amber-400 mx-auto my-4" />
              <p className="text-gray-600">State-of-the-art infrastructure designed for young explorers</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {infrastructureItems.map((item, idx) => (
                <div
                  key={idx}
                  className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <span className="text-white font-semibold text-lg">{item.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tabs: Activities & Curriculum */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="flex justify-center gap-4 mb-10">
              <button
                onClick={() => setActiveTab('activities')}
                className={`px-6 py-2 rounded-full font-semibold transition ${
                  activeTab === 'activities'
                    ? 'bg-amber-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Learning Activities
              </button>
              <button
                onClick={() => setActiveTab('curriculum')}
                className={`px-6 py-2 rounded-full font-semibold transition ${
                  activeTab === 'curriculum'
                    ? 'bg-amber-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Curriculum Approach
              </button>
            </div>

            {activeTab === 'activities' && (
              <div className="grid md:grid-cols-2 gap-8">
                {activities.map((activity, idx) => (
                  <div key={idx} className="bg-gray-50 p-6 rounded-xl hover:shadow-md transition">
                    <div className="text-3xl mb-3">{activity.icon}</div>
                    <h3 className="text-xl font-bold mb-2">{activity.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{activity.description}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'curriculum' && (
              <div className="bg-gray-50 p-8 rounded-xl">
                <h3 className="text-2xl font-bold mb-4">Holistic Development Curriculum</h3>
                <p className="text-gray-600 mb-6">
                  Our curriculum integrates play, discovery, and structured learning to develop cognitive,
                  social, emotional, and physical skills.
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-amber-600 mb-2">Core Areas</h4>
                    <ul className="list-disc pl-5 space-y-1 text-gray-600">
                      <li>Language & Literacy</li>
                      <li>Numeracy & Logic</li>
                      <li>Creative Arts</li>
                      <li>Physical Development</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-amber-600 mb-2">Teaching Methods</h4>
                    <ul className="list-disc pl-5 space-y-1 text-gray-600">
                      <li>Montessori-inspired activities</li>
                      <li>Theme-based learning</li>
                      <li>Outdoor exploration</li>
                      <li>Collaborative group work</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-16 bg-amber-500 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Begin the Journey?</h2>
            <p className="text-lg mb-6 max-w-2xl mx-auto">
              Schedule a campus tour or speak with our admissions team today.
            </p>
            <button className="bg-white text-amber-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-full transition">
              Request a Visit
            </button>
          </div>
        </section>

        {/* Admission Form & Reasons */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold mb-4">Why Choose SPSMRS?</h2>
                <ul className="space-y-3 text-gray-700">
                  {reasons.map((reason, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-amber-500 text-xl">✓</span>
                      {reason}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-gray-50 p-8 rounded-2xl shadow-md">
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
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-amber-400"
                  />
                  <input
                    type="text"
                    name="fatherName"
                    value={formData.fatherName}
                    onChange={handleFormChange}
                    placeholder="Father's Name"
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-amber-400"
                  />
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleFormChange}
                    placeholder="Phone Number"
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-amber-400"
                  />
                  <select
                    name="admissionClass"
                    value={formData.admissionClass}
                    onChange={handleFormChange}
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-amber-400 bg-white"
                  >
                    <option value="">Select Class</option>
                    {Array.from({ length: 10 }, (_, i) => i + 1).map((cls) => (
                      <option key={cls} value={`${cls}th Standard`}>
                        {cls}th Standard
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 rounded-lg transition"
                  >
                    Submit Enquiry
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold">Frequently Asked Questions</h2>
              <div className="w-20 h-1 bg-amber-400 mx-auto my-4" />
            </div>
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <button
                    onClick={() => toggleAccordion(idx)}
                    className="w-full flex justify-between items-center p-5 text-left font-semibold text-gray-800 hover:bg-gray-50 transition"
                  >
                    {faq.question}
                    <span className="text-2xl text-amber-500">
                      {openAccordion === idx ? '−' : '+'}
                    </span>
                  </button>
                  {openAccordion === idx && (
                    <div className="px-5 pb-5 text-gray-600 border-t">{faq.answer}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact & Map */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-6 shadow-md rounded-xl">
                <div className="text-4xl mb-3">📍</div>
                <h3 className="text-xl font-semibold mb-2">Address</h3>
                <p className="text-gray-600 text-sm">
                  Smt Pushpa Shamanur Mahalingappa Residential ICSE School
                  <br /> Halebathi, NH4 Highway, Davangere, Karnataka 577566
                </p>
              </div>
              <div className="shadow-md rounded-xl overflow-hidden h-64 md:h-auto">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3863.7423981854286!2d75.90201857590996!3d14.442003680938262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bba2560c4038c2b%3A0x58bb9ba7e421a5cd!2sSmt%20Pushpa%20Shamanur%20Mahalingappa%20CBSE%2C%20ICSE%20residential%20school%20and%20PU%20Science%20College!5e0!3m2!1sen!2sin!4v1719896791288!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="School Map"
                  className="w-full h-full"
                />
              </div>
              <div className="text-center p-6 shadow-md rounded-xl">
                <div className="text-4xl mb-3">📞</div>
                <h3 className="text-xl font-semibold mb-2">Reach Us</h3>
                <p className="text-gray-600 text-sm">
                  Land: <a href="tel:08192263766" className="text-amber-600">08192263766</a> | <a href="tel:08192263202" className="text-amber-600">08192263202</a><br />
                  Mobile: <a href="tel:08970067700" className="text-amber-600">08970067700</a> | <a href="tel:08970071100" className="text-amber-600">08970071100</a><br />
                  <a href="tel:09663881439" className="text-amber-600">09663881439</a>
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

// Data arrays (updated with icons for activities)
const stats = [
  { value: '22+', label: 'Years of Excellence' },
  { value: '500+', label: 'Happy Students' },
  { value: '30+', label: 'Qualified Teachers' },
  { value: '10+', label: 'Acre Campus' },
];

const infrastructureItems = [
  { src: 'https://spsmrs.org/wp-content/uploads/2024/07/pushpa-mahalingappa-kindergarten-school-co-curricular-activities.webp', alt: 'Co-curricular', label: 'Co-Curricular Activities' },
  { src: 'https://spsmrs.org/wp-content/uploads/2024/07/pushpa-mahalingappa-kindergarten-school-art-craft-training.webp', alt: 'Art & Craft', label: 'Art & Craft Training' },
  { src: 'https://spsmrs.org/wp-content/uploads/2024/07/pushpa-mahalingappa-kindergarten-school-outdoor-games.webp', alt: 'Outdoor Games', label: 'Outdoor Games' },
  { src: 'https://spsmrs.org/wp-content/uploads/2024/07/pushpa-mahalingappa-kindergarten-school-indoor-games.webp', alt: 'Indoor Games', label: 'Indoor Games' },
  { src: 'https://spsmrs.org/wp-content/uploads/2024/07/pushpa-mahalingappa-kindergarten-school-nursery-play-home.webp', alt: 'Nursery', label: 'Nursery & Play Home' },
  { src: 'https://spsmrs.org/wp-content/uploads/2024/07/pushpa-mahalingappa-kindergarten-school-playground-area.webp', alt: 'Playground', label: 'Play Ground Area' },
  { src: 'https://spsmrs.org/wp-content/uploads/2024/07/pushpa-mahalingappa-kindergarten-school-play-home.webp', alt: 'Play Home', label: 'Play Home & Nursery' },
  { src: 'https://spsmrs.org/wp-content/uploads/2024/07/pushpa-mahalingappa-kindergarten-school-play-group.webp', alt: 'Play Group', label: 'Play Group' },
  { src: 'https://spsmrs.org/wp-content/uploads/2024/07/pushpa-mahalingappa-kindergarten-school-kids-play-area.webp', alt: 'Kids Play Area', label: 'Kids Play Area' },
];

const activities = [
  { icon: '🧠', title: 'Concept Learning', description: 'Theme-based learning connecting healthy living, hygiene, and more through games.' },
  { icon: '🎭', title: 'Role Enacting', description: 'Kids learn through pretend play with kitchen, doctor, and gardening kits.' },
  { icon: '🧱', title: 'Playing with Blocks', description: 'Develops understanding of shapes, colors, dimensions, and logic.' },
  { icon: '🎨', title: 'Displaying Kid’s Activities', description: 'Praise and display of artwork boosts confidence and creativity.' },
  { icon: '🎵', title: 'Music and Song Activities', description: 'Group rhymes and storytelling for faster learning.' },
  { icon: '✂️', title: 'Art & Craft work', description: 'Papercraft, clay modeling to invoke imagination and creativity.' },
  { icon: '🧩', title: 'Logical & Reasoning games', description: 'Matching, missing parts, and puzzles to develop reasoning skills.' },
];

const reasons = [
  'Focus on knowledge, skills, values, and attitudes',
  'High-class infrastructure & state-of-the-art facilities',
  'Highly qualified and trained faculty',
  'Blend of academics and co-curricular activities',
  '22 years of educational excellence',
  'Eco-friendly campus close to nature',
];

const faqs = [
  { question: 'How do I apply for admissions at SPSMRS?', answer: 'Fill out the enquiry form. We will send an invitation link. Submit application and documents, then take the SPSMRS SET (Student Evaluation Test).' },
  { question: 'What differentiates SPSMRS from other progressive schools?', answer: 'Our mission of empowering young minds with technology-rich, immersive learning and a future-focused approach.' },
  { question: 'What curriculum does SPSMRS offer?', answer: 'Unique in-house curriculum till Grade VII, then choice of CBSE/ICSE.' },
  { question: 'What is the fee structure at SPSMRS?', answer: 'Shared after completing online application and campus visit.' },
];

export default Kindergarten;