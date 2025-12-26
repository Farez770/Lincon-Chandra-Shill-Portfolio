import React, { useState } from "react";
import image from "../assets/picture1.png";
import {
  Mail,
  Phone,
  GraduationCap,
  BookOpen,
  Award,
  Users,
  FlaskConical,
  Target,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  const publications = [
    {
      category: "Genetic Research on Obesity and Type 2 Diabetes",
      count: 8,
      color: "bg-blue-500",
    },
    {
      category: "Public Health and Nutrition Interventions",
      count: 10,
      color: "bg-green-500",
    },
    {
      category: "Heavy Metals Health Risk Assessment",
      count: 6,
      color: "bg-purple-500",
    },
    { category: "Other Research", count: 6, color: "bg-orange-500" },
  ];

  const skills = {
    technical: [
      "SPSS",
      "Kobo Toolbox",
      "Microsoft Office Suite",
      "PCR",
      "Gel Electrophoresis",
    ],
    lab: [
      "Atomic Absorption Spectrophotometer",
      "Double Beam Spectrophotometer",
      "Kjeldhal Machine",
      "Soxhlet Fat Extractor",
      "Muffle Furnace",
      "Autoclave",
      "Incubator",
      "Microplate Reader",
      "Centrifuge",
    ],
    research: [
      "Referencing",
      "Literature Review Writing",
      "Quantitative Study Design",
      "Mixed Method Study Design",
      "Data Analysis",
      "Visualization",
    ],
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0 font-bold text-xl text-blue-600">
              Lincon Chandra Shil
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {[
                "home",
                "about",
                "research",
                "experience",
                "skills",
                "contact",
              ].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize transition-colors ${
                    activeSection === section
                      ? "text-blue-600 font-semibold"
                      : "text-gray-700 hover:text-blue-600"
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-md text-gray-700 hover:text-blue-600"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {[
                "home",
                "about",
                "research",
                "experience",
                "skills",
                "contact",
              ].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="block w-full text-left px-3 py-2 capitalize text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-md"
                >
                  {section}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="inline-block p-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-6">
              <div className="bg-white rounded-full ">
                {/* <GraduationCap size={80} className="text-blue-600" /> */}
                <img
                  src={image}
                  alt="Lincon Chandra Shil"
                  className="w-52 h-52 rounded-full object-cover"
                />
              </div>
            </div>
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              Lincon Chandra Shil
            </h1>
            <p className="text-xl text-gray-600 mb-2">Assistant Professor</p>
            <p className="text-lg text-gray-500 mb-8">
              Department of Food Technology and Nutrition Science
              <br />
              Noakhali Science and Technology University, Bangladesh
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <a
                href="mailto:lincon.ftns@nstu.edu.bd"
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                <Mail size={20} />
                Email Me
              </a>
              <a
                href="tel:+8801854247096"
                className="flex items-center gap-2 px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition"
              >
                <Phone size={20} />
                Call Me
              </a>
            </div>
            <button
              onClick={() => scrollToSection("about")}
              className="animate-bounce text-blue-600"
            >
              <ChevronDown size={32} />
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Academic Profile
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl">
              <GraduationCap className="text-blue-600 mb-4" size={40} />
              <h3 className="text-xl font-bold text-gray-900 mb-2">M.Sc.</h3>
              <p className="text-gray-700 mb-1">
                Food Safety and Public Health Nutrition
              </p>
              <p className="text-gray-600 text-sm mb-2">
                NSTU, Bangladesh (2019)
              </p>
              <p className="text-2xl font-bold text-blue-600">
                CGPA: 4.00/4.00
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl">
              <GraduationCap className="text-green-600 mb-4" size={40} />
              <h3 className="text-xl font-bold text-gray-900 mb-2">B.Sc.</h3>
              <p className="text-gray-700 mb-1">
                Food Technology and Nutrition Science
              </p>
              <p className="text-gray-600 text-sm mb-2">
                NSTU, Bangladesh (2017)
              </p>
              <p className="text-2xl font-bold text-green-600">
                CGPA: 3.99/4.00
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl">
              <Award className="text-purple-600 mb-4" size={40} />
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                IELTS Academic
              </h3>
              <p className="text-2xl font-bold text-purple-600 mb-3">
                Overall: 6.5
              </p>
              <div className="grid grid-cols-2 gap-2 text-sm text-gray-700">
                <div>Listening: 7.0</div>
                <div>Reading: 6.0</div>
                <div>Speaking: 6.0</div>
                <div>Writing: 6.5</div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-8 rounded-xl">
              <Users className="text-orange-600 mb-4" size={40} />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Experience Highlights
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-orange-600 mr-2">•</span>
                  <span>3.5+ years of Teaching Experience</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-600 mr-2">•</span>
                  <span>2 years Research Assistantship (WORLD Fish)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-600 mr-2">•</span>
                  <span>Supervised 8 M.Sc. Thesis Students</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-600 mr-2">•</span>
                  <span>Supervised 16 Postgraduate Project Students</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-red-100 p-8 rounded-xl">
              <BookOpen className="text-red-600 mb-4" size={40} />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Publications Impact
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="text-5xl font-bold text-red-600">30</p>
                  <p className="text-gray-700">Total Published Articles</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-3xl font-bold text-red-600">10</p>
                    <p className="text-sm text-gray-700">Q1 Journals</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-red-600">10</p>
                    <p className="text-sm text-gray-700">Q2 Journals</p>
                  </div>
                </div>
                <div>
                  <p className="text-4xl font-bold text-red-600">260+</p>
                  <p className="text-gray-700">Citations</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Section */}
      <section id="research" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Research Portfolio
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Specialized in genetic research, public health nutrition, and
            environmental health with a focus on obesity, diabetes, and food
            safety
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {publications.map((pub, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition"
              >
                <div
                  className={`${pub.color} w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-xl mb-4`}
                >
                  {pub.count}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  {pub.category}
                </h3>
                <p className="text-sm text-gray-600">
                  {pub.count} Publications
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-8">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold text-blue-600 mb-4">
                Genetic Research on Obesity and Type 2 Diabetes
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2 mt-1">▸</span>
                  <span>
                    Association of KCNJ11 rs5219 polymorphism with risk of
                    obesity and type 2 diabetes and its cardiovascular and renal
                    complications
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2 mt-1">▸</span>
                  <span>
                    Association of Genetic Variant in MC4R (rs17782313) Gene
                    with Obesity and Health Behaviors
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2 mt-1">▸</span>
                  <span>
                    Crosstalk between FTO gene polymorphism (rs9939609) and
                    obesity traits
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2 mt-1">▸</span>
                  <span>
                    Effect of Glycemic Index and Glycemic Load on obesity and
                    type 2 diabetes
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold text-green-600 mb-4">
                Public Health and Nutrition Interventions
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-green-600 mr-2 mt-1">▸</span>
                  <span>
                    Knowledge, attitudes, and predictors of exclusive
                    breastfeeding practice among lactating mothers
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2 mt-1">▸</span>
                  <span>
                    Assessment of knowledge, attitude, and practice for
                    cleanliness and food safety in coastal Bangladesh
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2 mt-1">▸</span>
                  <span>
                    Knowledge, attitudes, and practices (KAP) of nutrition among
                    school teachers
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2 mt-1">▸</span>
                  <span>Prevention, Treatment and Control of SARS-CoV-2</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold text-purple-600 mb-4">
                Heavy Metals Health Risk Assessment
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2 mt-1">▸</span>
                  <span>
                    Health risk assessment from heavy metals in vegetables of
                    Bangladesh
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2 mt-1">▸</span>
                  <span>
                    Heavy metal contamination in commercially available spices
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2 mt-1">▸</span>
                  <span>
                    Heavy metal assessment in fish and fish products in coastal
                    Bangladesh
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2 mt-1">▸</span>
                  <span>
                    Chain of contamination from soil to seed and human body
                    (bioaccumulation)
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-blue-400 to-red-400 p-8 rounded-xl shadow-lg text-white">
              <FlaskConical className="mb-4" size={40} />
              <h3 className="text-2xl font-bold mb-4">
                Ongoing Research: Mice Models
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="mr-2 mt-1">▸</span>
                  <span>
                    Metabolic effects of dietary interventions (Functional
                    Foods)
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-1">▸</span>
                  <span>Impact on fat metabolism and cholesterol levels</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-1">▸</span>
                  <span>
                    Exploring obesity prevention and dyslipidemia development
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-1">▸</span>
                  <span>
                    Developing preventive strategies for reducing obesity
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Professional Experience
          </h2>

          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-xl border-l-4 border-blue-600">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    Assistant Professor
                  </h3>
                  <p className="text-gray-700">
                    Dept. of Food Technology and Nutrition Science, NSTU
                  </p>
                </div>
                <span className="text-blue-600 font-semibold">
                  Jan 2024 - Present
                </span>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>
                    Delivering lectures, tutorials, and practical sessions to
                    undergraduate and postgraduate students
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>
                    Supervising research projects focusing on public health
                    nutrition, food safety, and molecular nutrition
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>
                    Conducting workshops and seminars to enhance student
                    engagement
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-teal-50 p-8 rounded-xl border-l-4 border-green-600">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Lecturer</h3>
                  <p className="text-gray-700">
                    Dept. of Food Technology and Nutrition Science, NSTU
                  </p>
                </div>
                <span className="text-green-600 font-semibold">
                  Jan 2022 - Jan 2024
                </span>
              </div>
              <p className="text-gray-700">
                Teaching and research responsibilities with focus on curriculum
                development and departmental governance
              </p>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-8 rounded-xl border-l-4 border-purple-600">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    Research Assistant
                  </h3>
                  <p className="text-gray-700">WORLD Fish</p>
                </div>
                <span className="text-purple-600 font-semibold">
                  2019 - 2022
                </span>
              </div>
              <p className="text-gray-700">
                Conducted research on food safety, nutrition, and aquaculture
                systems
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Skills & Expertise
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold text-blue-600 mb-4">
                Research Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.research.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold text-green-600 mb-4">
                Technical Tools
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.technical.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold text-purple-600 mb-4">
                Laboratory Equipment
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.lab.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Future Goals Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            Future Vision
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-xl">
              <Target className="mb-4" size={40} />
              <h3 className="text-2xl font-bold mb-4">Short-Term Goals</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>
                    Focus on community nutrition interventions and obesity
                    prevention
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>
                    Secure research position in nutrition education programs for
                    underserved rural communities
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>
                    Work on treatment strategies for obesity and related
                    diseases
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>
                    Contribute to health policies promoting nutrition security
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-8 rounded-xl">
              <Target className="mb-4" size={40} />
              <h3 className="text-2xl font-bold mb-4">Long-Term Goals</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>
                    Become a leading researcher in public health nutrition and
                    sustainable food systems
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>
                    Establish independent research lab focusing on nutrition
                    education and food security
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>
                    Develop evidence-based strategies to reduce obesity in
                    regions with health disparities
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>
                    Collaborate with WHO, UNICEF, and NGOs for large-scale
                    interventions
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Get In Touch
          </h2>
          <p className="text-gray-600 mb-8">
            Interested in collaboration or have questions about my research?
            Feel free to reach out!
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl">
              <Mail className="mx-auto mb-4 text-blue-600" size={40} />
              <h3 className="font-bold text-gray-900 mb-2">Email</h3>
              <a
                href="mailto:lincon.ftns@nstu.edu.bd"
                className="text-blue-600 hover:underline"
              >
                lincon.ftns@nstu.edu.bd
              </a>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl">
              <Phone className="mx-auto mb-4 text-green-600" size={40} />
              <h3 className="font-bold text-gray-900 mb-2">Phone</h3>
              <a
                href="tel:+8801854247096"
                className="text-green-600 hover:underline"
              >
                +880 1854247096
              </a>
            </div>
          </div>

          <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-8 rounded-xl">
            <h3 className="font-bold text-gray-900 mb-2">Address</h3>
            <p className="text-gray-700">
              Department of Food Technology and Nutrition Science
              <br />
              Noakhali Science and Technology University
              <br />
              Bangladesh
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">
            © 2024 Lincon Chandra Shil. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Assistant Professor | Researcher | Public Health Nutrition
            Specialist
          </p>
        </div>
      </footer>
    </div>
  );
}
