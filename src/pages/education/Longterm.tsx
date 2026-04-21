'use client';

import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const Longterm = () => {
  // Tab state for detailed benefits
  const [activeTab, setActiveTab] = useState<'benefits' | 'whySPSMRS' | 'fees'>('benefits');
  // FAQ Accordion state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16 md:pt-20">
        {/* Hero Section with Background Image */}
        <section className="relative h-[500px] md:h-[550px] flex items-center justify-center text-white">
          <div className="absolute inset-0 z-0">
            <img
              src="https://spsmrs.org/wp-content/uploads/2024/07/neet-long-term-coaching-award.webp"
              alt="NEET Coaching"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-teal-800/70" />
          </div>
          <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              NEET Long Term Coaching <span className="text-amber-300">For Repeaters</span>
            </h1>
            <p className="text-lg md:text-xl mb-8">
              India's most trusted NEET coaching | 22+ years of excellence
            </p>
            <button className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-8 rounded-full transition">
              Enquire Now
            </button>
          </div>
        </section>

        {/* Stats Row */}
        <section className="py-12 bg-white shadow-md">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {[
                { value: '22+', label: 'Years of Excellence' },
                { value: '5000+', label: 'Students Trained' },
                { value: '95%+', label: 'Success Rate' },
                { value: '400+', label: 'Free Coaching Eligible' },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-3xl md:text-4xl font-bold text-teal-600">{stat.value}</div>
                  <div className="text-gray-600 text-sm uppercase tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Free Coaching Banner */}
        <section className="bg-teal-500 text-white py-12">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">✨ Free NEET Coaching ✨</h2>
            <p className="text-xl max-w-3xl mx-auto">
              We provide <strong>FREE NEET coaching with food and hostel facilities</strong> for students who have scored <strong>400 or higher marks</strong> in the NEET examination.
            </p>
          </div>
        </section>

        {/* About SPSMRS NEET Academy */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                  Best NEET long-term coaching center in Davangere
                </h2>
                <p className="text-gray-600 mb-4">
                  Are you determined to conquer NEET and secure a coveted spot in medicine? At SPSMRS, we understand the unique challenges faced by NEET repeaters. That’s why we have designed an exclusive long-term repeater program that combines comprehensive study materials, expert guidance, and personalized support to help you reach your full potential.
                </p>
                <p className="text-gray-600">
                  For MBBS admission in all medical institutes, including AIIMS and JIPMER, NEET is the standard medical entrance test. Parents and students alike are seeking NEET long-term coaching preparedness. Get in touch with us to know everything regarding NEET repeaters and long-term, including advantages, coaching facilities, fees, and more.
                </p>
              </div>
              <div className="relative">
                <img
                  src="https://spsmrs.org/wp-content/uploads/2024/07/neet-long-term-coaching-spsmrs-davangere.webp"
                  alt="NEET Coaching"
                  className="rounded-2xl shadow-xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Feature Cards */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Why Choose SPSMRS NEET Academy?</h2>
              <div className="w-24 h-1 bg-teal-500 mx-auto my-4" />
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, idx) => (
                <div key={idx} className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Top Performers Section */}
        <section className="py-16 bg-gray-100">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">Our Top Performers</h2>
            <div className="rounded-xl overflow-hidden shadow-xl">
              <img
                src="https://spsmrs.org/wp-content/uploads/2024/07/spsmrs-top-performers.webp"
                alt="Top Performers"
                className="w-full"
              />
            </div>
          </div>
        </section>

        {/* Detailed Benefits Tabs */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold">Program Highlights</h2>
              <div className="w-24 h-1 bg-teal-500 mx-auto my-4" />
            </div>
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {['benefits', 'whySPSMRS', 'fees'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`px-6 py-2 rounded-full font-semibold transition ${
                    activeTab === tab
                      ? 'bg-teal-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {tab === 'benefits' && 'Benefits for Repeaters'}
                  {tab === 'whySPSMRS' && 'Why SPSMRS?'}
                  {tab === 'fees' && 'Fee Structure'}
                </button>
              ))}
            </div>
            <div className="bg-gray-50 rounded-2xl p-8 shadow-md">
              {activeTab === 'benefits' && (
                <ul className="list-disc pl-5 space-y-3 text-gray-700">
                  <li>Enough time to complete all topics and chapters in NEET syllabus.</li>
                  <li>Complete assignments, DPPs, and exercises without hurry.</li>
                  <li>Make efficient handwritten notes and consistent revisions.</li>
                  <li>Regular tests to check learning, speed, accuracy & time management.</li>
                  <li>Opportunity to bounce back from low scores and bad performances.</li>
                  <li>Time to take small breaks and refresh the mind.</li>
                </ul>
              )}
              {activeTab === 'whySPSMRS' && (
                <div className="space-y-4 text-gray-700">
                  <p>✓ Result-oriented approach with long-term programs for repeaters.</p>
                  <p>✓ Comprehensive curriculum covering Physics, Chemistry, Biology.</p>
                  <p>✓ Expert faculty with effective teaching methodologies.</p>
                  <p>✓ State-of-the-art infrastructure, libraries, and laboratories.</p>
                  <p>✓ Regular mock tests and personalized attention.</p>
                  <p>✓ Affordable and transparent fees.</p>
                </div>
              )}
              {activeTab === 'fees' && (
                <div className="text-gray-700">
                  <p className="mb-4">
                    SPSMRS offers <strong>transparent and affordable fees</strong> for its NEET coaching programs. The institute understands the financial constraints that many students and their families face and strives to make quality education accessible to all deserving candidates.
                  </p>
                  <p>
                    <strong>Note:</strong> For students who have scored 400+ marks in NEET, coaching is <strong>completely free</strong> including food and hostel.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Master NEET Section */}
        <section className="py-16 bg-teal-600 text-white">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Mastering NEET: Unleash Your Potential
            </h2>
            <p className="text-lg mb-6">
              Embark on an extraordinary journey towards NEET success with SPSMRS’s long-term repeater program. With comprehensive study materials, personalized guidance, and a supportive community, you’ll be equipped to face the NEET exam with confidence.
            </p>
            <button className="bg-white text-teal-700 hover:bg-gray-100 font-semibold py-3 px-8 rounded-full transition">
              Enroll Today
            </button>
          </div>
        </section>

        {/* Additional Info: Which is the Best? */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="text-3xl font-bold mb-6">Which is the Best NEET Coaching Center in Karnataka?</h2>
            <p className="text-gray-700 mb-4">
              SPSMRS is not just known for its exceptional coaching; it also offers a conducive learning environment. The institute provides state-of-the-art infrastructure and modern facilities to create an atmosphere that promotes effective learning. Well-equipped classrooms, libraries, and laboratories enable students to enhance their knowledge and skills.
            </p>
            <p className="text-gray-700">
              One of the key features is regular assessments and personalized attention. The institute conducts regular mock tests and practice sessions to evaluate progress. Additionally, the faculty members provide individual attention and guidance, addressing the specific needs of each student.
            </p>
          </div>
        </section>

        {/* NTA Section */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="text-2xl font-bold mb-4">More About NTA:</h2>
            <p className="text-gray-700">
              The Government of India (GOI) has established the National Testing Agency (NTA) as a prestigious testing organization. The NTA operates independently, aiming to conduct effective and transparent tests of international standards. These tests evaluate the abilities and skills of candidates seeking admission to top-tier higher education institutions.
            </p>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="border rounded-xl overflow-hidden shadow-sm">
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full text-left px-6 py-4 font-semibold text-gray-800 bg-gray-50 hover:bg-gray-100 transition flex justify-between items-center"
                  >
                    {faq.question}
                    <span className="text-2xl text-teal-500">{openFaq === idx ? '−' : '+'}</span>
                  </button>
                  {openFaq === idx && (
                    <div className="px-6 py-4 text-gray-700 border-t">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact & Map */}
        <section className="py-16 bg-gray-100">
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
                  title="Map"
                  className="w-full h-full"
                />
              </div>
              <div className="bg-white rounded-xl shadow-md p-6 text-center">
                <div className="text-4xl mb-3">📞</div>
                <h3 className="text-xl font-semibold mb-2">Reach Us</h3>
                <p className="text-gray-600 text-sm">
                  Land: <a href="tel:08192263766" className="text-teal-600">08192263766</a> |{' '}
                  <a href="tel:08192263202" className="text-teal-600">08192263202</a><br />
                  Mobile: <a href="tel:08970067700" className="text-teal-600">08970067700</a> |{' '}
                  <a href="tel:08970071100" className="text-teal-600">08970071100</a><br />
                  <a href="tel:09663881439" className="text-teal-600">09663881439</a>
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

// Feature Cards Data
const features = [
  { icon: '🎯', title: 'Result-Oriented', description: 'Proven track record of success in NEET with long-term repeater programs.' },
  { icon: '👨‍🏫', title: 'Expert Faculty', description: 'Experienced teachers who simplify complex concepts and provide personalized guidance.' },
  { icon: '📚', title: 'Comprehensive Material', description: 'Extensive study materials, mock tests, and previous years’ papers.' },
  { icon: '🏆', title: 'Top Performers', description: 'Consistently producing state and national level rank holders.' },
  { icon: '🍽️', title: 'Free Coaching', description: '100% free coaching + hostel + food for 400+ scorers.' },
  { icon: '💡', title: 'Holistic Development', description: 'Stress management, counseling, and recreational activities.' },
];

// FAQ Data
const faqs = [
  {
    question: 'What is the Purpose of Long-Term NEET Coaching?',
    answer: 'Long-term NEET refers to a specialized coaching program designed to provide extended and in-depth preparation for the NEET exam. It is tailored for repeaters and students who need more time, practice, and guidance to excel.',
  },
  {
    question: 'Is Long-Term Coaching Better for NEET Preparation?',
    answer: 'Yes, long-term coaching offers comprehensive syllabus coverage, systematic approach, regular practice, expert guidance, peer learning, and better time management skills – all essential for NEET success.',
  },
  {
    question: 'What is the Duration of Long-Term NEET Coaching Programs?',
    answer: 'Typically, long-term NEET coaching programs span from one to two years, designed for repeaters or students who want to start early and build a strong foundation.',
  },
  {
    question: 'How do faculty members support students in their preparation?',
    answer: 'Our experienced faculty members provide personalized study plans, regular assessments, doubt-clearing sessions, and individual attention to address each student’s strengths and weaknesses.',
  },
  {
    question: 'What resources and environment do you offer?',
    answer: 'We provide well-equipped classrooms, libraries, online modules, mock tests, and a motivating peer environment. Students also get access to previous years’ papers and interactive video lectures.',
  },
];

export default Longterm;