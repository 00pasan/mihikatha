import { useState } from "react";
import type { FormEvent } from "react";
import {
  Menu, X, Leaf, Sprout, Tractor, Wheat,
  ArrowRight, CheckCircle, Phone, Mail,
  MapPin, MessageCircle, Send, ChevronRight
} from "lucide-react";

const services = [
  {
    icon: Sprout,
    title: "Agricultural Consultancy",
    description:
      "Professional guidance and practical recommendations for agricultural development and farm improvement."
  },
  {
    icon: Tractor,
    title: "Farming Solutions",
    description:
      "Sustainable farming methods and practical solutions to support efficient agricultural operations."
  },
  {
    icon: Wheat,
    title: "Crop Management",
    description:
      "Crop planning, monitoring and management guidance to support healthy crop development."
  }
];

const projects = [
  {
    title: "Sustainable Farming",
    category: "Farming",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900"
  },
  {
    title: "Modern Crop Cultivation",
    category: "Crop Management",
    image: "https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?w=900"
  },
  {
    title: "Agricultural Development",
    category: "Agriculture",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=900"
  }
];

// Replace these placeholders with your real company contact details.
const COMPANY_EMAIL = "your-email@example.com";
const WHATSAPP_NUMBER = "94XXXXXXXXX";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Agricultural Consultancy",
    message: ""
  });

  const navItems = [
    ["Home", "#home"],
    ["About Us", "#about"],
    ["Services", "#services"],
    ["Projects", "#projects"],
    ["Contact", "#contact"]
  ];

  const closeMenu = () => setMenuOpen(false);

  const submitForm = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const body = `
Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Service: ${form.service}

Message:
${form.message}
    `;

    window.location.href =
      `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent("Website Inquiry")}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <header className="fixed top-0 z-50 w-full bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#home" className="flex items-center gap-3">
            <div className="rounded-xl bg-green-800 p-2 text-white">
              <Leaf size={27} />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-tight text-green-900">MIHIKATHA</h1>
              <p className="text-xs font-medium tracking-wider text-green-700">AGRO CONSULTANCIES</p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map(([label, href]) => (
              <a key={label} href={href} className="text-sm font-semibold transition hover:text-green-700">
                {label}
              </a>
            ))}
            <a href="#contact" className="rounded-full bg-green-800 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700">
              Get Consultation
            </a>
          </nav>

          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <nav className="flex flex-col gap-4 border-t bg-white p-6 md:hidden">
            {navItems.map(([label, href]) => (
              <a key={label} href={href} onClick={closeMenu} className="font-semibold text-green-900">
                {label}
              </a>
            ))}
            <a href="#contact" onClick={closeMenu} className="rounded-lg bg-green-800 p-3 text-center text-white">
              Get Consultation
            </a>
          </nav>
        )}
      </header>

      <section
        id="home"
        className="relative flex min-h-[720px] items-center bg-cover bg-center pt-24"
        style={{
          backgroundImage: "linear-gradient(90deg, rgba(5,35,18,.88), rgba(5,35,18,.25)), url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=2000')"
        }}
      >
        <div className="mx-auto w-full max-w-7xl px-6 py-24">
          <div className="max-w-3xl text-white">
            <span className="mb-6 inline-block rounded-full border border-white/40 px-5 py-2 text-sm">
              Growing a Greener Tomorrow
            </span>
            <h2 className="text-4xl font-extrabold leading-tight md:text-7xl">
              Growing Agriculture.
              <span className="block text-lime-300">Building a Sustainable Future.</span>
            </h2>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-gray-100">
              Professional agricultural consultancy, farming solutions and crop management for a better tomorrow.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#services" className="flex items-center gap-2 rounded-full bg-lime-500 px-7 py-4 font-bold text-green-950 hover:bg-lime-400">
                Explore Services <ArrowRight size={19} />
              </a>
              <a href="#contact" className="rounded-full border border-white px-7 py-4 font-bold text-white hover:bg-white hover:text-green-900">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
          <img
            src="https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?w=1000"
            alt="Green agricultural farmland"
            className="h-[430px] w-full rounded-3xl object-cover shadow-xl"
          />
          <div>
            <span className="font-bold uppercase tracking-widest text-green-700">About Our Company</span>
            <h2 className="mt-4 text-4xl font-bold text-green-950">
              Supporting Agriculture Through Knowledge and Innovation
            </h2>
            <p className="mt-6 leading-8 text-gray-600">
              Mihikatha Agro Consultancies Pvt Ltd is dedicated to supporting agricultural development through professional consultancy, effective farming solutions and practical crop management strategies.
            </p>
            <p className="mt-4 leading-8 text-gray-600">
              Our aim is to support farmers and agricultural businesses with practical guidance and sustainable agricultural approaches.
            </p>
            <div className="mt-8 space-y-4">
              {["Agricultural Consultancy", "Sustainable Farming Solutions", "Effective Crop Management"].map(item => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle className="text-green-700" size={21} />
                  <span className="font-semibold">{item}</span>
                </div>
              ))}
            </div>
            <a href="#contact" className="mt-9 inline-flex items-center gap-2 font-bold text-green-800">
              Learn More <ChevronRight size={20} />
            </a>
          </div>
        </div>
      </section>

      <section id="services" className="bg-green-50 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="font-bold uppercase tracking-widest text-green-700">What We Do</span>
            <h2 className="mt-3 text-4xl font-bold text-green-950">Our Agricultural Services</h2>
            <p className="mt-4 text-gray-600">Practical agricultural knowledge and solutions to support farming development.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.title} className="rounded-3xl bg-white p-9 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
                  <div className="mb-7 inline-flex rounded-2xl bg-green-100 p-4 text-green-800">
                    <Icon size={35} />
                  </div>
                  <h3 className="text-xl font-bold text-green-950">{service.title}</h3>
                  <p className="mt-4 leading-7 text-gray-600">{service.description}</p>
                  <a href="#contact" className="mt-7 inline-flex items-center gap-2 font-bold text-green-800">
                    Enquire Now <ArrowRight size={18} />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-green-950 px-6 py-24 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div>
            <span className="font-bold uppercase tracking-widest text-lime-400">Our Commitment</span>
            <h2 className="mt-4 text-4xl font-bold">Helping Agriculture Grow Better</h2>
            <p className="mt-6 leading-8 text-green-100">
              We believe that knowledge, practical solutions and sustainable farming practices can contribute to agricultural development.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {["Professional Guidance", "Practical Solutions", "Sustainable Practices", "Crop Management"].map(item => (
              <div key={item} className="rounded-2xl border border-green-700 p-6">
                <CheckCircle className="mb-4 text-lime-400" size={28} />
                <h3 className="font-bold">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="font-bold uppercase tracking-widest text-green-700">Our Work</span>
            <h2 className="mt-3 text-4xl font-bold text-green-950">Agricultural Projects</h2>
            <p className="mt-4 text-gray-600">Explore our agricultural activities and project portfolio.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {projects.map(project => (
              <div key={project.title} className="group overflow-hidden rounded-3xl bg-white shadow-lg">
                <div className="overflow-hidden">
                  <img src={project.image} alt={project.title} className="h-64 w-full object-cover transition duration-500 group-hover:scale-110" />
                </div>
                <div className="p-7">
                  <span className="text-sm font-bold text-green-700">{project.category}</span>
                  <h3 className="mt-2 text-xl font-bold text-green-950">{project.title}</h3>
                  <p className="mt-3 text-sm text-gray-500">Replace this demonstration card with your actual project details and photographs.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-green-50 px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2">
          <div>
            <span className="font-bold uppercase tracking-widest text-green-700">Get In Touch</span>
            <h2 className="mt-4 text-4xl font-bold text-green-950">Let's Grow Together</h2>
            <p className="mt-5 leading-8 text-gray-600">
              Contact Mihikatha Agro Consultancies Pvt Ltd to discuss your agricultural requirements.
            </p>
            <div className="mt-10 space-y-6">
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-green-800 p-3 text-white"><Mail /></div>
                <div><p className="text-sm text-gray-500">Email</p><p className="font-bold">{COMPANY_EMAIL}</p></div>
              </div>
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-green-800 p-3 text-white"><Phone /></div>
                <div><p className="text-sm text-gray-500">Phone</p><p className="font-bold">Add company phone number</p></div>
              </div>
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-green-800 p-3 text-white"><MapPin /></div>
                <div><p className="text-sm text-gray-500">Location</p><p className="font-bold">Sri Lanka</p></div>
              </div>
            </div>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-green-700 px-7 py-4 font-bold text-white hover:bg-green-800"
            >
              <MessageCircle /> WhatsApp Us
            </a>
          </div>

          <form onSubmit={submitForm} className="rounded-3xl bg-white p-8 shadow-lg">
            <h3 className="mb-7 text-2xl font-bold text-green-950">Send an Inquiry</h3>
            <div className="space-y-5">
              <input required placeholder="Your Full Name" value={form.name}
                onChange={e => setForm({...form, name: e.target.value})}
                className="w-full rounded-xl border p-4 outline-none focus:border-green-700" />
              <input required type="email" placeholder="Email Address" value={form.email}
                onChange={e => setForm({...form, email: e.target.value})}
                className="w-full rounded-xl border p-4 outline-none focus:border-green-700" />
              <input required type="tel" placeholder="Phone Number" value={form.phone}
                onChange={e => setForm({...form, phone: e.target.value})}
                className="w-full rounded-xl border p-4 outline-none focus:border-green-700" />
              <select value={form.service} onChange={e => setForm({...form, service: e.target.value})}
                className="w-full rounded-xl border bg-white p-4 outline-none focus:border-green-700">
                {services.map(s => <option key={s.title}>{s.title}</option>)}
              </select>
              <textarea required rows={5} placeholder="Tell us about your requirements..." value={form.message}
                onChange={e => setForm({...form, message: e.target.value})}
                className="w-full rounded-xl border p-4 outline-none focus:border-green-700" />
              <button type="submit" className="flex w-full items-center justify-center gap-3 rounded-xl bg-green-800 p-4 font-bold text-white hover:bg-green-700">
                Send Inquiry <Send size={19} />
              </button>
            </div>
            <p className="mt-4 text-xs text-gray-500">
              This form opens your email application. Configure a backend for direct online inquiry submission.
            </p>
          </form>
        </div>
      </section>

      <footer className="bg-gray-950 px-6 py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row">
          <div>
            <div className="flex items-center gap-3">
              <Leaf className="text-lime-400" size={32} />
              <h3 className="text-xl font-bold">MIHIKATHA AGRO</h3>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-7 text-gray-400">
              Growing Agriculture. Building a Sustainable Future. Professional agricultural consultancy and farming solutions.
            </p>
          </div>
          <div>
            <h4 className="mb-4 font-bold">Quick Links</h4>
            <div className="flex flex-col gap-3 text-sm text-gray-400">
              {navItems.map(([label, href]) => (
                <a key={label} href={href} className="hover:text-lime-400">{label}</a>
              ))}
            </div>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-7xl border-t border-gray-800 pt-7 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Mihikatha Agro Consultancies Pvt Ltd. All Rights Reserved.
        </div>
      </footer>

      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Contact us on WhatsApp"
        className="fixed bottom-6 right-6 z-40 rounded-full bg-green-600 p-4 text-white shadow-xl transition hover:scale-110"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}
