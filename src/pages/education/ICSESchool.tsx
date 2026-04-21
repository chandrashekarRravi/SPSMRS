'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const ICSESchool = () => {
  // Tab state for curriculum sections
  const [activeCurriculum, setActiveCurriculum] = useState(0);
  // FAQ accordion state
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  // Carousel state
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

  const curriculumTitles = curriculumSections.map((s) => s.title);
  const curriculumContent = curriculumSections[activeCurriculum]?.content || [];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16 md:pt-20">
        {/* Hero Section with Overlay */}
        <section className="relative h-[500px] md:h-[600px] flex items-center justify-center text-white">
          <div className="absolute inset-0 z-0">
            <img
              src="https://spsmrs.org/wp-content/uploads/2024/07/spsmrs-icse-school.webp"
              alt="ICSE School Campus"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>
          <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Best ICSE School <span className="text-amber-300">in Davangere</span>
            </h1>
            <p className="text-lg md:text-xl mb-8 text-gray-100">
              Excellence, curiosity, and innovation – shaping global citizens.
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
              {[
                { value: '22+', label: 'Years of Excellence' },
                { value: '800+', label: 'Students' },
                { value: '50+', label: 'Qualified Faculty' },
                { value: '20+', label: 'Co-curriculars' },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-3xl md:text-4xl font-bold text-amber-600">{stat.value}</div>
                  <div className="text-gray-600 text-sm uppercase tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About + Video Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-amber-500 font-semibold text-sm uppercase tracking-wider">
                  Best ICSE School in Davangere, Karnataka
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-6">
                  About ICSE School
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  At SPSMR Davangere ICSE School, we stand as a hallmark of distinction, renowned for our
                  students’ remarkable accomplishments locally and globally. Embracing the uniqueness of
                  every child, we offer unparalleled facilities and a nurturing environment for academic
                  and holistic development. Join us as we embark on a journey of excellence, curiosity,
                  and innovation.
                </p>
                <div className="flex gap-4">
                  <div className="flex items-center gap-2">✓ ICSE Affiliation</div>
                  <div className="flex items-center gap-2">✓ Global Curriculum</div>
                  <div className="flex items-center gap-2">✓ Smart Classrooms</div>
                </div>
              </div>
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-xl">
                <iframe
                  src="https://www.youtube.com/embed/zi9muKMvOrI"
                  title="ICSE School Overview"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Infrastructure Gallery - Masonry Style */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">World-Class Infrastructure</h2>
              <div className="w-24 h-1 bg-amber-400 mx-auto my-4" />
              <p className="text-gray-600">Facilities designed to inspire learning and growth</p>
            </div>
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {infrastructureItems.map((item, idx) => (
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
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Our ICSE Results</h2>
              <div className="w-24 h-1 bg-amber-400 mx-auto my-4" />
              <p className="text-gray-600">Outstanding academic achievements year after year</p>
            </div>
            <div className="relative max-w-4xl mx-auto">
              <div className="overflow-hidden rounded-2xl shadow-xl">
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

        {/* Connect Cards */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid md:grid-cols-3 gap-8">
              {connectItems.map((item, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Curriculum Explorer (Tabs) */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold">Our Curriculum Approach</h2>
              <div className="w-24 h-1 bg-amber-400 mx-auto my-4" />
              <p className="text-gray-600">A holistic, student‑centric learning journey</p>
            </div>

            {/* Tab Buttons */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {curriculumTitles.map((title, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveCurriculum(idx)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                    activeCurriculum === idx
                      ? 'bg-amber-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {title}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="bg-gray-50 rounded-2xl p-6 md:p-8 shadow-md">
              <h3 className="text-2xl font-bold mb-4">{curriculumTitles[activeCurriculum]}</h3>
              {curriculumContent.map((para, i) => (
                <p key={i} className="text-gray-700 leading-relaxed mb-4 last:mb-0">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-16 bg-amber-500 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Admissions Open 2025-26</h2>
            <p className="text-lg mb-6 max-w-2xl mx-auto">
              Give your child the gift of a world‑class ICSE education. Limited seats available.
            </p>
            <button className="bg-white text-amber-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-full transition">
              Apply Now
            </button>
          </div>
        </section>

        {/* Admission Section: Reasons + Form */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold mb-4">Why Choose SPSMRS ICSE?</h2>
                <ul className="space-y-3 text-gray-700">
                  {reasons.map((reason, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-amber-500 text-xl">✓</span> {reason}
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
              <div className="w-24 h-1 bg-amber-400 mx-auto my-4" />
            </div>
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex justify-between items-center p-5 text-left font-semibold text-gray-800 hover:bg-gray-50 transition"
                  >
                    {faq.question}
                    <span className="text-2xl text-amber-500">{openFaq === idx ? '−' : '+'}</span>
                  </button>
                  {openFaq === idx && (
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
                  Land: <a href="tel:08192263766" className="text-amber-600">08192263766</a> |{' '}
                  <a href="tel:08192263202" className="text-amber-600">08192263202</a><br />
                  Mobile: <a href="tel:08970067700" className="text-amber-600">08970067700</a> |{' '}
                  <a href="tel:08970071100" className="text-amber-600">08970071100</a><br />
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

// ==================== DATA ====================

const infrastructureItems = [
  { src: 'https://spsmrs.org/wp-content/uploads/2024/07/scatting-training-at-spsmr-school.webp', alt: 'Scatting', label: 'Scatting Training' },
  { src: 'https://spsmrs.org/wp-content/uploads/2024/07/physical-training-at-spsmr-school.webp', alt: 'PT', label: 'Physical Training' },
  { src: 'https://spsmrs.org/wp-content/uploads/2024/07/price-awards-pushpa-mahalingappa-school.webp', alt: 'Awards', label: 'Prices & Awards' },
  { src: 'https://spsmrs.org/wp-content/uploads/2024/07/laboratory-pushpa-mahalingappa-school.webp', alt: 'Lab', label: 'Laboratory' },
  { src: 'https://spsmrs.org/wp-content/uploads/2024/07/icse-library-pushpa-mahalingappa-school.webp', alt: 'Library', label: 'Library' },
  { src: 'https://spsmrs.org/wp-content/uploads/2024/07/icse-class-rooms-pushpa-mahalingappa-school.webp', alt: 'Classrooms', label: 'Spacious Class Rooms' },
  { src: 'https://spsmrs.org/wp-content/uploads/2024/07/swimming-training-icse-pushpa-mahalingappa-school.webp', alt: 'Swimming', label: 'Swimming Training' },
  { src: 'https://spsmrs.org/wp-content/uploads/2024/07/icse-hostel-rooms-pushpa-mahalingappa-residential-school.webp', alt: 'Hostel', label: 'Hostel Rooms' },
  { src: 'https://spsmrs.org/wp-content/uploads/2024/07/hygienic-food-at-icse-pushpa-mahalingappa-residential-school.webp', alt: 'Food', label: 'Hygienic Food' },
];

const resultImages = [
  'https://spsmrs.org/wp-content/uploads/2025/05/03-cbse-results-2025.jpg',
  'https://spsmrs.org/wp-content/uploads/2025/05/02-cbse-results-2025.jpg',
  'https://spsmrs.org/wp-content/uploads/2024/07/icse-top-performers.webp',
  'https://spsmrs.org/wp-content/uploads/2024/07/pushpa-mahalingappa-icse-results-02.webp',
  'https://spsmrs.org/wp-content/uploads/2024/07/pushpa-mahalingappa-icse-results-01.webp',
];

const connectItems = [
  { icon: '✉️', title: 'Connect With Us', description: 'Questions are always entertained at SPSMRS. Fill out the enquiry form with your details, queries and branch of preference.' },
  { icon: '🏫', title: 'Campus Visit', description: 'With assistance from our school counsellor, walk down the Halls of Excellence and have a first-hand look into your child’s future.' },
  { icon: '📄', title: 'Application Form', description: 'Purchase the Application Kit for ₹500 and aid your form with all the necessary documents – Your child’s destination is not that far!' },
];

const reasons = [
  'Focus on knowledge, skills, values, and attitudes',
  'High-class infrastructure and state-of-the-art facilities',
  'Highly qualified and trained faculty',
  'Blend of academics and co-curricular activities',
  '22 years of educational excellence',
  'Eco-friendly campus close to nature',
];

const curriculumSections = [
  {
    title: 'Secondary School',
    content: [
      'SPSMR will be following NCERT CBSE/ICSE syllabus in the school. The focus will be on different areas of development such as language building, reading, arithmetic & analytical skills. In classes, the focus is on core subjects like English, science, mathematics, fine arts & physical education. The secondary school targets to build a strong foundation for self-study to ensure smooth sailing through middle and high school. Apart from academics, we make sure students participate in extracurricular activities to have all-around development from early years.',
    ],
  },
  {
    title: 'English Curriculum',
    content: [
      'The English curriculum emphasizes language building, reading comprehension, and effective communication. Through literature and grammar, students develop critical thinking and expression skills essential for global success.',
    ],
  },
  {
    title: 'Mathematics Curriculum',
    content: [
      'Mathematics in primary classes focuses on solving practical problems: numbers, time, measurement, fractions, shapes. We help children learn and appreciate basic concepts through problem-solving. A firm grounding in these basics forms the foundation for logical thinking in higher classes.',
    ],
  },
  {
    title: 'Sciences Curriculum',
    content: [
      'The areas covered relate to the study of basic natural sciences and social sciences. Students explore the world through observation, experimentation, and hypothesis – understanding the universe and its laws.',
    ],
  },
  {
    title: 'Social Science Curriculum',
    content: [
      'Social science relates to the community we live in and our role in society. We emphasize the importance of the individual, rights, and duties – helping young minds grow as socially conscious and responsible citizens.',
      'For science, children spend quality time in the lab, study natural phenomena, and learn about living things around us.',
    ],
  },
  {
    title: 'Information Technology',
    content: [
      'We start early in primary classes making children familiar with computers and basic functionality. By end of primary years, students can make documents, presentations, run simple programs, surf the internet, and find help online for projects. Computers are also used for games, puzzles, and team activities that sharpen analytical and cognitive skills.',
    ],
  },
  {
    title: 'Fine Arts',
    content: [
      'Art, music, and dramatics are integral to our curriculum. We encourage children to express creativity, and their work is displayed on school notice boards for encouragement.',
    ],
  },
  {
    title: 'Physical Education',
    content: [
      'Physical education includes sports and physical activity under supervision. Team sports teach learning from each other, adaptation, strategy, and leadership. Regular yoga and meditation classes promote a holistic, stress‑free life filled with spiritual energy.',
    ],
  },
  {
    title: 'Assessment & Evaluation',
    content: [
      'We have a digital revolution in assessment. Children are carefully monitored throughout the year. Each student moves with Progress Charts and Report Cards, so every receiving teacher knows attainment levels, progress rate, and special needs. We encourage children with appreciation certificates for various skills.',
    ],
  },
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
      'Unique in-house curriculum till Grade VII, then choice of CBSE/ICSE.',
  },
  {
    question: 'What is the fee structure at SPSMRS?',
    answer:
      'Shared after completing online application and campus visit.',
  },
];

export default ICSESchool;