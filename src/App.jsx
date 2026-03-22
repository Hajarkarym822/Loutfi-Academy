import React, { useState, useEffect } from 'react';
import {
  Navigation,
  Car,
  Bike,
  Target,
  Info,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  Menu,
  X,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Award,
  TrafficCone,
  ArrowRight,
  Instagram,
  Facebook,
  Linkedin,
  Star,
  Plus,
  Minus,
  MessageSquare,
  Users,
  Trophy,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', href: '#accueil' },
    { name: 'À propos', href: '#a-propos' },
    { name: 'Nos permis', href: '#permis' },
    { name: 'Signalisation', href: '#signalisation' },
    { name: 'Infos pratiques', href: '#infos' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav
        className="fixed w-full transition-all duration-300 shadow-xl"
        style={{
          top: 0,
          left: 0,
          right: 0,
          position: 'fixed', /* Explicitly for safety */
          zIndex: 999999,
          background: isScrolled ? 'var(--card)' : 'var(--background)',
          borderBottom: '1px solid var(--border)',
          padding: isScrolled ? '0.5rem 0' : '0.8rem 0'
        }}
      >
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <a href="#accueil" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 800, fontSize: '1.6rem' }}>
            <div style={{ background: 'var(--primary)', color: 'white', padding: '0.35rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center' }}>
              <Car size={22} />
            </div>
            <span style={{ fontFamily: 'Bebas Neue, cursive', color: 'var(--secondary)' }}>LOUTFI<span style={{ color: 'var(--primary)' }}>ACADEMY</span></span>
          </a>

          {/* Desktop Nav */}
          <ul style={{ display: 'flex', gap: '2rem' }} className="hidden-mobile">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="nav-link" style={{ fontWeight: 600, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--secondary)' }}>
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden-mobile" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <a href="#contact" className="btn btn-primary" style={{ padding: '0.6rem 1.5rem', borderRadius: '2rem', fontSize: '0.75rem' }}>S'inscrire</a>
          </div>

          <button
            className="mobile-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{ display: 'none', color: 'var(--secondary)' }}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                width: '100%',
                overflow: 'hidden',
                background: 'var(--card)',
                borderBottom: '2px solid var(--primary)',
                boxShadow: 'var(--shadow-lg)',
                padding: '2rem'
              }}
            >
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', textAlign: 'center' }}>
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--secondary)', textTransform: 'uppercase' }}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#contact"
                    onClick={() => setIsMobileMenuOpen(false)}
                    style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase' }}
                  >
                    S'inscrire
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <style>{`
        .nav-link { position: relative; transition: color 0.3s ease; }
        .nav-link:hover { color: var(--primary) !important; }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--primary);
          transition: width 0.3s ease;
        }
        .nav-link:hover::after { width: 100%; }
        @media (max-width: 992px) {
          .hidden-mobile { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </>
  );
};

const Hero = () => (
  <section id="accueil" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', background: '#f8fafc' }}>
    {/* Background Decorative Element */}
    <div style={{ position: 'absolute', top: 0, right: 0, width: '45%', height: '100%', background: 'var(--secondary)', transform: 'skewX(-6deg) translateX(100px)', zIndex: 0 }} className="hidden-mobile"></div>

    <div className="container" style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '4rem', alignItems: 'center' }}>
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 style={{ fontSize: '5rem', marginBottom: '2rem', lineHeight: '1.05', fontWeight: 800, color: 'var(--secondary)' }}>
          L'Élite de la <br />
          <span style={{ color: 'var(--primary)' }}>Conduite</span> Urbaine.
        </h1>

        <p style={{ fontSize: '1.35rem', color: 'var(--muted-foreground)', marginBottom: '3.5rem', maxWidth: '540px', lineHeight: '1.8', fontWeight: 500 }}>
          Plus qu'une auto-école, une académie de prestige pour maîtriser la route avec une confiance absolue et un style inégalé.
        </p>

        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <a href="#contact" className="btn btn-primary" style={{ padding: '1.25rem 3rem', borderRadius: '3rem', boxShadow: '0 10px 25px -5px rgba(37, 99, 235, 0.4)' }}>Démarrer Maintenant</a>
          <a href="#avis" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 700, color: 'var(--secondary)', fontSize: '0.9rem' }}>
            Voir les succès <ArrowRight size={18} />
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        style={{ position: 'relative' }}
      >
        {/* Main Image with Glass Container */}
        <div style={{
          padding: '1.5rem',
          background: 'rgba(255, 255, 255, 0.7)',
          backdropFilter: 'blur(20px)',
          borderRadius: '2.5rem',
          boxShadow: '0 40px 100px -20px rgba(15, 23, 42, 0.15)',
          border: '1px solid rgba(255, 255, 255, 0.5)'
        }}>
          <img
            src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=2070"
            alt="Luxury Car Perspective"
            style={{ borderRadius: '1.5rem', width: '100%', objectFit: 'cover', transform: 'scale(1.02)' }}
          />
        </div>

        {/* Floating Success Badge */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: 'absolute',
            top: '0',
            left: '-3rem',
            background: 'white',
            padding: '1.5rem 2rem',
            borderRadius: '1.5rem',
            boxShadow: 'var(--shadow-lg)',
            border: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem'
          }}
        >
          <div style={{ width: '48px', height: '48px', background: 'var(--muted)', borderRadius: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
            <Award size={24} />
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--secondary)' }}>98%</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Taux de Réussite</div>
          </div>
        </motion.div>

        {/* Floating Years Badge */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          style={{
            position: 'absolute',
            bottom: '2rem',
            right: '-1rem',
            background: 'var(--secondary)',
            color: 'white',
            padding: '1.5rem 2.5rem',
            borderRadius: '1.5rem',
            boxShadow: 'var(--shadow-lg)',
            textAlign: 'center'
          }}
        >
          <div style={{ fontSize: '2rem', fontWeight: 800 }}>15+</div>
          <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.2em', opacity: 0.6 }}>Années d'Excellence</div>
        </motion.div>
      </motion.div>
    </div>

    <style>{`
      @media (max-width: 992px) {
        #accueil { padding-top: 100px; padding-bottom: 60px; }
        #accueil .container { grid-template-columns: 1fr; gap: 5rem; text-align: center; }
        #accueil h1 { font-size: 3.5rem; }
        #accueil div:first-of-type { display: flex; flex-direction: column; align-items: center; }
        #accueil p { margin: 0 auto 3rem; }
        #accueil div:last-child { margin-top: 2rem; }
      }
    `}</style>
  </section>
);

const About = () => (
  <section id="a-propos" className="section" style={{ background: 'white' }}>
    <div className="container">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'center' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div style={{ position: 'relative' }}>
            <img src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=2070" alt="About" style={{ borderRadius: '1rem', width: '100%', height: '500px', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', bottom: '-2rem', left: '2rem', background: 'var(--secondary)', color: 'white', padding: '2.5rem', borderRadius: '1rem', maxWidth: '300px' }}>
              <h3 style={{ color: 'var(--primary)', marginBottom: '1rem', fontFamily: 'Outfit' }}>Notre Mission</h3>
              <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>Former des conducteurs responsables et sereins, prêts à affronter tous les défis de la route.</p>
            </div>
          </div>
        </motion.div>

        <div>
          <span style={{ color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em' }}>Expertise & Valeurs</span>
          <h2 style={{ fontSize: '3rem', margin: '1.5rem 0' }}>Pourquoi choisir notre académie ?</h2>
          <p style={{ color: 'var(--muted-foreground)', marginBottom: '3rem', fontSize: '1.1rem' }}>
            Nous croyons qu'apprendre à conduire ne doit pas être une source de stress, mais un accomplissement personnel. Notre équipe de moniteurs certifiés utilise des méthodes pédagogiques certifiées par l'État.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            {[
              { icon: <ShieldCheck />, title: 'Sécurité', desc: 'Véhicules Mercedes & BMW récents.' },
              { icon: <Clock />, title: 'Flexibilité', desc: 'Apprenez à votre rythme.' },
              { icon: <Award />, title: 'Réussite', desc: 'Taux de succès de 95%.' },
              { icon: <Target />, title: 'Coachs', desc: 'Moniteurs experts dédiés.' }
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--primary)' }}>{item.icon}</div>
                <div>
                  <h4 style={{ fontSize: '0.9rem', marginBottom: '0.25rem' }}>{item.title}</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--muted-foreground)' }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
    <style>{`
      @media (max-width: 992px) {
        #a-propos .container > div { grid-template-columns: 1fr; gap: 4rem; }
      }
    `}</style>
  </section>
);

const Licenses = () => {
  const formulas = [
    {
      id: 1,
      title: 'Permis B Classique',
      price: '1,250€',
      description: 'La formation standard pour maîtriser la conduite automobile urbaine et autoroutière.',
      icon: 'Car',
      image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=2070&auto=format&fit=crop',
      features: ["20h de conduite Premium", "Code illimité 24/7", "Examen blanc inclus"]
    },
    {
      id: 2,
      title: 'Permis A Moto',
      price: '890€',
      description: 'Pour les passionnés de liberté. Formation complète plateau et circulation.',
      icon: 'Bike',
      image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=2070&auto=format&fit=crop',
      features: ["Motos de l'année", "Équipement fourni", "Formation accélérée"]
    },
    {
      id: 3,
      title: 'Conduite Accompagnée',
      price: '1,490€',
      description: 'Dès 15 ans, gagnez en expérience avec vos proches pour un permis serein.',
      icon: 'Navigation',
      image: 'https://images.unsplash.com/photo-1506015391300-4802dc74de2e?q=80&w=2070&auto=format&fit=crop',
      features: ["Suivi pédagogique parent", "3 rendez-vous préalables", "Période d'essai réduite"]
    }
  ];

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Bike': return <Bike size={32} />;
      case 'Navigation': return <Navigation size={32} />;
      default: return <Car size={32} />;
    }
  };

  return (
    <section id="permis" className="section" style={{ background: 'var(--muted)' }}>
      <div className="container">
        <div className="section-title">
          <span style={{ color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em' }}>Nos Programmes</span>
          <h2>Formations sur mesure</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '3rem' }}>
          {formulas.map((license, i) => (
            <motion.div
              key={license.id || i}
              whileHover={{ y: -10 }}
              style={{ background: 'white', borderRadius: '1rem', overflow: 'hidden', boxShadow: 'var(--shadow)', display: 'flex', flexDirection: 'column' }}
            >
              <div style={{ height: '240px', position: 'relative' }}>
                <img src={license.image || 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=800'} alt={license.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'var(--secondary)', color: 'var(--primary)', padding: '0.5rem 1rem', borderRadius: '0.5rem', fontWeight: 700 }}>
                  {license.price}
                </div>
              </div>
              <div style={{ padding: '2.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ color: 'var(--primary)', marginBottom: '1rem' }}>{getIcon(license.icon)}</div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{license.title}</h3>
                <p style={{ color: 'var(--muted-foreground)', fontSize: '0.95rem', marginBottom: '2rem' }}>{license.description}</p>

                <ul style={{ marginBottom: '2.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {(Array.isArray(license.features) ? license.features : []).map((f, j) => (
                    <li key={j} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem' }}>
                      <CheckCircle2 size={16} style={{ color: 'var(--primary)' }} />
                      <span style={{ color: 'var(--secondary)' }}>{f}</span>
                    </li>
                  ))}
                </ul>

                <a href="#contact" className="btn btn-outline" style={{ marginTop: 'auto', width: '100%' }}>S'inscrire à ce programme</a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Signs = () => (
  <section id="signalisation" className="section" style={{ background: 'white' }}>
    <div className="container">
      <div className="section-title">
        <span style={{ color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em' }}>Académie en ligne</span>
        <h2>Maîtrisez la Signalisation</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2.5rem' }}>
        {[
          {
            title: 'Danger',
            desc: 'Signale un danger potentiel (virage, passage piéton). Ralentissez immédiatement.',
            img: '/assets/danger.png',
            color: '#8b0000'
          },
          {
            title: 'Interdiction',
            desc: 'Défense d\'effectuer une manœuvre ou d\'entrer dans une zone. Sanction en cas d\'infraction.',
            img: '/assets/interdiction.png',
            color: '#000000'
          },
          {
            title: 'Obligation',
            desc: 'Prescription obligatoire pour les usagers (piste cyclable, sens obligatoire).',
            img: '/assets/obligation.png',
            color: '#1a365d'
          },
          {
            title: 'Direction',
            desc: 'Indique les localités, les distances et les directions à suivre aux intersections.',
            img: '/assets/direction.png',
            color: '#047857'
          },
          {
            title: 'Information',
            desc: 'Renseignements utiles pour la conduite (parking, hôpital, zone de repos).',
            img: '/assets/direction.png',
            color: '#2563eb'
          },
          {
            title: 'Priorité',
            desc: 'Règles de passage aux intersections (Stop, Cédez le passage, Priorité à droite).',
            img: '/assets/danger.png',
            color: '#f59e0b'
          }
        ].map((sign, i) => (
          <div key={i} className="card-hover" style={{ background: 'var(--muted)', borderRadius: '1rem', padding: '2rem', textAlign: 'center', display: 'flex', flexDirection: 'column' }}>
            <div style={{ height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem' }}>
              <img src={sign.img} alt={sign.title} style={{ maxHeight: '100%', objectFit: 'contain', filter: 'drop-shadow(0 10px 10px rgba(0,0,0,0.1))' }} />
            </div>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Panneaux de {sign.title}</h3>
            <p style={{ color: 'var(--muted-foreground)', fontSize: '0.9rem', lineHeight: '1.6', flex: 1 }}>{sign.desc}</p>
          </div>
        ))}
      </div>
      <div style={{ textAlign: 'center', marginTop: '4rem' }}>
        <button
          className="btn btn-primary"
          onClick={() => window.dispatchEvent(new CustomEvent('open-course'))}
        >
          Accéder au cours complet <ArrowRight size={18} style={{ marginLeft: '0.75rem' }} />
        </button>
      </div>
    </div>
  </section>
);

const PracticalInfo = () => (
  <section id="infos" className="section" style={{ background: 'var(--secondary)', color: 'white' }}>
    <div className="container">
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '6rem', alignItems: 'center' }}>
        <div>
          <span style={{ color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em' }}>Logistique</span>
          <h2 style={{ fontSize: '3rem', margin: '1.5rem 0', color: 'white' }}>Prêt à commencer ?</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem', marginTop: '3rem' }}>
            {[
              { id: '01', title: 'Dossier Administratif', desc: 'Pièce d\'identité, justificatif de domicile, 4 photos numérisées, attestation de recensement.' },
              { id: '02', title: 'Horaires Académiques', desc: 'Cours théoriques en salle : Lundi au Samedi (9h-12h | 14h-19h). Driving sessions : 24/7 sur réservation.' },
              { id: '03', title: 'Financement & Aides', desc: 'Éligible au CPF, Permis à 1€, facilités de paiement en 3x ou 10x sans frais.' }
            ].map((info, i) => (
              <div key={i} style={{ display: 'flex', gap: '2rem' }}>
                <div style={{ color: 'var(--primary)', fontSize: '2.5rem', fontWeight: 800, fontFamily: 'Bebas Neue, cursive' }}>{info.id}</div>
                <div>
                  <h4 style={{ color: 'white', marginBottom: '0.75rem' }}>{info.title}</h4>
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1rem' }}>{info.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(220, 38, 38, 0.3)', padding: '4rem', borderRadius: '1.5rem', textAlign: 'center' }}>
          <div style={{ background: 'var(--primary)', color: 'white', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' }}>
            <Info size={40} />
          </div>
          <h3 style={{ color: 'white', marginBottom: '1.5rem' }}>Testez vos connaissances</h3>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '2.5rem' }}>Évaluez gratuitement votre niveau de code avec notre simulateur d'examen officiel.</p>
          <button
            className="btn btn-primary"
            style={{ background: 'var(--primary)', color: 'white', width: '100%' }}
            onClick={() => window.dispatchEvent(new CustomEvent('open-simulator'))}
          >
            Lancer la simulation
          </button>
        </div>
      </div>
    </div>
    <style>{`
      @media (max-width: 992px) {
        #infos .container { grid-template-columns: 1fr; gap: 4rem; }
      }
    `}</style>
  </section>
);

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    program: 'Permis B (Classique)',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', msg: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', msg: '' });

    setTimeout(() => {
      setStatus({ type: 'success', msg: "Merci ! Votre demande a été envoyée. Nous vous contacterons bientôt." });
      setFormData({ name: '', email: '', phone: '', program: 'Permis B (Classique)', message: '' });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <section id="contact" className="section" style={{ background: 'white' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
          <span style={{ color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em' }}>Réservation</span>
          <h2 style={{ fontSize: '3.5rem', marginTop: '1rem' }}>Parlons de votre projet</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: '6rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            <div style={{ background: 'var(--muted)', padding: '2.5rem', borderRadius: '1rem' }}>
              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', marginBottom: '2rem' }}>
                <div style={{ color: 'white', background: 'var(--secondary)', padding: '0.75rem', borderRadius: '0.5rem' }}><Phone size={20} /></div>
                <div>
                  <h5 style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>Contact Direct</h5>
                  <div style={{ fontSize: '1.1rem', fontWeight: 700 }}>+212 602456040</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', marginBottom: '2rem' }}>
                <div style={{ color: 'white', background: 'var(--secondary)', padding: '0.75rem', borderRadius: '0.5rem' }}><Mail size={20} /></div>
                <div>
                  <h5 style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>Email Expert</h5>
                  <div style={{ fontSize: '1.1rem', fontWeight: 700 }}>karymhajar822@gmail.com</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                <div style={{ color: 'white', background: 'var(--secondary)', padding: '0.75rem', borderRadius: '0.5rem' }}><MapPin size={20} /></div>
                <div>
                  <h5 style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>Notre Académie</h5>
                  <div style={{ fontSize: '1.1rem', fontWeight: 700 }}>Casablanca, Maroc</div>
                </div>
              </div>
            </div>

            <div style={{ borderRadius: '1rem', overflow: 'hidden', height: '250px', background: 'var(--muted)' }}>
              <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted-foreground)' }}>
                [ Interactive Map ]
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '2rem' }}>
            {status.msg && (
              <div style={{ padding: '1rem', borderRadius: 'var(--radius)', background: status.type === 'success' ? '#d1fae5' : '#fee2e2', color: status.type === 'success' ? '#065f46' : '#991b1b', fontSize: '0.9rem', fontWeight: 600 }}>
                {status.msg}
              </div>
            )}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <label style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>Nom Complet</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Ex: Jean Dupont" required style={{ padding: '1.25rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', background: 'var(--muted)', outline: 'none' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <label style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Ex: jean@email.com" required style={{ padding: '1.25rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', background: 'var(--muted)', outline: 'none' }} />
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>Programme Souhaité</label>
              <select name="program" value={formData.program} onChange={handleChange} style={{ padding: '1.25rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', background: 'var(--muted)', outline: 'none' }}>
                <option>Permis B (Classique)</option>
                <option>Permis A (Moto)</option>
                <option>Conduite Accompagnée</option>
                <option>Formation Accélérée</option>
              </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>Votre Message</label>
              <textarea name="message" value={formData.message} onChange={handleChange} rows="6" placeholder="Décrivez votre projet..." required style={{ padding: '1.25rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', background: 'var(--muted)', outline: 'none', resize: 'none' }}></textarea>
            </div>
            <button type="submit" disabled={isSubmitting} className="btn btn-primary" style={{ width: 'fit-content', padding: '1.2rem 3rem' }}>
              {isSubmitting ? 'Envoi en cours...' : 'Envoyer la demande'}
            </button>
          </form>
        </div>
      </div>
      <style>{`
        @media (max-width: 992px) {
          #contact .container > div:last-of-type { grid-template-columns: 1fr; }
          #contact form div { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

const Stats = () => (
  <section className="section" style={{ background: 'var(--secondary)', borderTop: '1px solid rgba(220, 38, 38, 0.2)', borderBottom: '1px solid rgba(220, 38, 38, 0.2)' }}>
    <div className="container">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '4rem', textAlign: 'center' }}>
        {[
          { icon: <Trophy size={32} />, value: '98%', label: 'Taux de réussite' },
          { icon: <Users size={32} />, value: '1500+', label: 'Élèves formés' },
          { icon: <Activity size={32} />, value: '15+', label: 'Années d\'expertise' },
          { icon: <Star size={32} />, value: '4.9/5', label: 'Satisfaction client' }
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <div style={{ color: 'var(--primary)', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>{stat.icon}</div>
            <div style={{ fontSize: '3.5rem', fontWeight: 800, color: 'white', marginBottom: '0.5rem', fontFamily: 'Bebas Neue, cursive' }}>{stat.value}</div>
            <div style={{ color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: '0.15em', fontSize: '0.75rem', fontWeight: 800 }}>{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section id="avis" className="section" style={{ background: 'var(--background)' }}>
    <div className="container">
      <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
        <span style={{ color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em' }}>Témoignages</span>
        <h2 style={{ fontSize: '3.5rem', marginTop: '1rem' }}>Ce que nos élèves disent</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
        {[
          { name: 'Sophie Martin', role: 'Permis B (Boîte Auto)', text: 'Une expérience incroyable ! Les moniteurs sont d\'une patience exemplaire et très pédagogues. J\'ai eu mon permis du premier coup.', stars: 5 },
          { name: 'Thomas Bernard', role: 'Permis A (Moto)', text: 'Formation rapide et efficace. L\'ambiance est super et le matériel est moderne. Je recommande vivement Loutfi Academy.', stars: 5 },
          { name: 'Julie Dubois', role: 'Conduite Accompagnée', text: 'J\'ai adoré mon apprentissage ici. Les coachs nous mettent en confiance dès la première heure. Merci pour tout !', stars: 5 }
        ].map((testi, i) => (
          <div key={i} className="card-hover" style={{ background: 'white', padding: '3rem', borderRadius: '1.5rem', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', gap: '0.25rem' }}>
              {[...Array(testi.stars)].map((_, j) => <Star key={j} size={16} fill="var(--primary)" color="var(--primary)" />)}
            </div>
            <p style={{ fontStyle: 'italic', color: 'var(--secondary)', lineHeight: '1.8', flex: 1 }}>"{testi.text}"</p>
            <div>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{testi.name}</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--muted-foreground)' }}>{testi.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const faqs = [
    { q: "Comment puis-je utiliser mon compte CPF ?", a: "C'est très simple ! Nous sommes agréés Qualiopi. Vous pouvez financer l'intégralité de votre code et de vos heures de conduite via l'application MonCompteFormation." },
    { q: "Quels sont vos délais pour passer l'examen ?", a: "Grâce à notre gestion optimisée, nous obtenons des places d'examen en moyenne sous 4 à 6 semaines après la validation de votre niveau par votre moniteur." },
    { q: "Proposez-vous des facilités de paiement ?", a: "Oui, nous proposons des paiements en 3x, 4x ou même 10x sans frais pour que votre permis reste accessible à tous les budgets." },
    { q: "Est-il possible de changer de moniteur ?", a: "Absolument. Votre confort est notre priorité. Si le feeling ne passe pas, vous pouvez demander à changer de coach via votre espace élève." }
  ];

  return (
    <section className="section" style={{ background: 'var(--muted)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: '6rem', alignItems: 'start' }}>
          <div>
            <span style={{ color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em' }}>FAQ</span>
            <h2 style={{ fontSize: '3rem', marginTop: '1.5rem', marginBottom: '2rem' }}>Questions Fréquentes</h2>
            <p style={{ color: 'var(--muted-foreground)', lineHeight: '1.8' }}>Trouvez les réponses rapides aux questions les plus posées par nos nouveaux élèves.</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {faqs.map((faq, i) => (
              <div
                key={i}
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                style={{ background: 'white', borderRadius: '1rem', overflow: 'hidden', cursor: 'pointer', transition: 'all 0.3s ease' }}
              >
                <div style={{ padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h4 style={{ fontSize: '1rem', textTransform: 'none', margin: 0 }}>{faq.q}</h4>
                  {openIndex === i ? <Minus size={20} color="var(--primary)" /> : <Plus size={20} color="var(--primary)" />}
                </div>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div style={{ padding: '0 2rem 2rem', color: 'var(--muted-foreground)', fontSize: '0.95rem', lineHeight: '1.7' }}>
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 992px) {
          .section .container > div:first-of-type { grid-template-columns: 1fr !important; gap: 4rem; }
        }
      `}</style>
    </section>
  );
};

const CourseLibrary = ({ isOpen, onClose }) => {
  const categories = [
    {
      name: "Danger",
      icon: <TrafficCone size={24} />,
      signs: [
        { name: "Virage à droite", desc: "Annonce un virage serré vers la droite.", img: "/assets/danger.png" },
        { name: "Passage Piétons", desc: "Soyez prêt à vous arrêter pour les piétons.", img: "/assets/danger.png" },
        { name: "Succession de virages", desc: "Plusieurs virages dont le premier est à gauche.", img: "/assets/danger.png" },
        { name: "Cédez le passage", desc: "Laisser la priorité aux véhicules de la route croisée.", img: "/assets/danger.png" }
      ]
    },
    {
      name: "Interdiction",
      icon: <X size={24} />,
      signs: [
        { name: "Sens Interdit", desc: "Interdiction de pénétrer dans cette rue.", img: "/assets/interdiction.png" },
        { name: "Accès Interdit aux Cycles", desc: "Les vélos ne peuvent pas circuler ici.", img: "/assets/interdiction.png" },
        { name: "Limitation à 50 km/h", desc: "Vitesse maximale autorisée de 50.", img: "/assets/interdiction.png" },
        { name: "Interdiction de Dépasser", desc: "Défense de doubler tout véhicule à moteur.", img: "/assets/interdiction.png" }
      ]
    },
    {
      name: "Obligation",
      icon: <CheckCircle2 size={24} />,
      signs: [
        { name: "Direction Obligatoire", desc: "Vous devez tourner à droite au prochain croisement.", img: "/assets/obligation.png" },
        { name: "Piste Cyclable Obligatoire", desc: "Réservé exclusivement aux cyclistes.", img: "/assets/obligation.png" },
        { name: "Vitesse Minimale 30", desc: "Interdit de rouler à moins de 30 km/h.", img: "/assets/obligation.png" },
        { name: "Chaînes Neige Obligatoires", desc: "Obligation d'équiper les roues motrices.", img: "/assets/obligation.png" }
      ]
    },
    {
      name: "Direction & Information",
      icon: <MapPin size={24} />,
      signs: [
        { name: "Sortie d'Autoroute", desc: "Indique la prochaine sortie numérotée.", img: "/assets/direction.png" },
        { name: "Parking", desc: "Indique la présence d'un parking public.", img: "/assets/direction.png" },
        { name: "Hôpital", desc: "Présence d'un établissement de soins à proximité.", img: "/assets/direction.png" },
        { name: "Poste de secours", desc: "Indique un point d'appel d'urgence.", img: "/assets/direction.png" }
      ]
    }
  ];

  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 2000001, overflowY: 'auto', background: 'var(--background)' }}>
      <Navbar /> {/* Use standard Navbar in the library */}

      <div className="container" style={{ paddingTop: '120px', paddingBottom: '80px' }}>
        <header style={{ marginBottom: '6rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <button
              onClick={onClose}
              style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--primary)', fontWeight: 700, marginBottom: '2rem', fontSize: '0.9rem' }}
            >
              <ArrowRight size={18} style={{ transform: 'rotate(180deg)' }} /> Retour au site
            </button>
            <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>Bibliothèque du Code</h1>
            <p style={{ color: 'var(--muted-foreground)', fontSize: '1.2rem', maxWidth: '600px' }}>
              Explorez l'intégralité de la signalisation routière française classée par catégorie.
            </p>
          </div>
        </header>

        {categories.map((cat, i) => (
          <section key={i} style={{ marginBottom: '8rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '3rem' }}>
              <div style={{ background: 'var(--secondary)', color: 'white', padding: '1rem', borderRadius: '1rem' }}>{cat.icon}</div>
              <h2 style={{ fontSize: '2rem', margin: 0 }}>Panneaux de {cat.name}</h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
              {cat.signs.map((sign, j) => (
                <div key={j} className="card-hover" style={{ background: 'var(--muted)', borderRadius: '1.5rem', padding: '2.5rem', border: '1px solid var(--border)' }}>
                  <div style={{ height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem' }}>
                    <img src={sign.img} alt={sign.name} style={{ maxHeight: '100%', objectFit: 'contain' }} />
                  </div>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.75rem', color: 'var(--secondary)' }}>{sign.name}</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--muted-foreground)', lineHeight: '1.6' }}>{sign.desc}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <WhatsAppButton />
    </div>
  );
};

const ExamSimulator = ({ isOpen, onClose }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const questions = [
    {
      q: "Face à ce panneau de danger, quelle est la règle de priorité à l'intersection ?",
      img: "/assets/danger.png",
      options: ["Priorité à droite", "Je suis prioritaire", "Cédez le passage", "Stop obligatoire"],
      correct: 0,
      expl: "Le panneau de danger avec une croix (X) indique une priorité à droite à la prochaine intersection."
    },
    {
      q: "Ce panneau d'interdiction concerne quels types de véhicules ?",
      img: "/assets/interdiction.png",
      options: ["Tous les véhicules", "Uniquement les camions", "Uniquement les motos", "Les véhicules de plus de 3.5t"],
      correct: 0,
      expl: "Un panneau circulaire rouge indique une interdiction pour tous les usagers concernés par le symbole à l'intérieur."
    },
    {
      q: "Une ligne de dissuasion (pointillés serrés) permet de dépasser :",
      img: "/assets/obligation.png",
      options: ["Tout véhicule", "Uniquement les véhicules lents", "Personne", "Uniquement par beau temps"],
      correct: 1,
      expl: "La ligne de dissuasion est placée avant un danger (virage, intersection) et ne permet de dépasser que des véhicules très lents."
    },
    {
      q: "L'alcoolémie maximale autorisée pour un jeune conducteur en permis probatoire est de :",
      img: "/assets/direction.png",
      options: ["0.2 g/l de sang", "0.5 g/l de sang", "0.8 g/l de sang", "0.0 g/l de sang"],
      correct: 0,
      expl: "Pour les permis probatoires, la limite est fixée à 0.2 g/L, ce qui correspond à zéro verre d'alcool."
    }
  ];

  const handleLevelAnswer = (index) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
    setIsAnswered(true);
    if (index === questions[currentQuestion].correct) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const reset = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
    setIsAnswered(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 2000000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={reset}
        style={{ position: 'absolute', inset: 0, background: 'rgba(15, 23, 42, 0.9)', backdropFilter: 'blur(10px)' }}
      />
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '900px',
          maxHeight: '90vh', /* Limit height to 90% of viewport */
          background: 'white',
          borderRadius: '2rem',
          overflowY: 'auto', /* Enable vertical scrolling */
          boxShadow: 'var(--shadow-lg)'
        }}
      >
        <button onClick={reset} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', zIndex: 10, padding: '0.5rem', background: 'var(--muted)', borderRadius: '50%' }}>
          <X size={24} color="var(--secondary)" />
        </button>

        {!showResult ? (
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr' }}>
            <div style={{ padding: '3rem', background: 'var(--muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img
                src={questions[currentQuestion].img}
                alt="Question"
                style={{ width: '100%', maxHeight: '400px', objectFit: 'contain', filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.15))' }}
              />
            </div>
            <div style={{ padding: '3rem', display: 'flex', flexDirection: 'column' }}>
              <div style={{ position: 'sticky', top: 0, background: 'white', zIndex: 5, paddingBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Question {currentQuestion + 1} / {questions.length}
                </span>
                <div style={{ height: '4px', width: '100px', background: '#e2e8f0', borderRadius: '2px', marginLeft: '1rem' }}>
                  <div style={{ height: '100%', width: `${((currentQuestion + 1) / questions.length) * 100}%`, background: 'var(--primary)', borderRadius: '2px', transition: 'width 0.3s ease' }} />
                </div>
              </div>

              <h3 style={{ fontSize: '1.5rem', marginBottom: '2.5rem', lineHeight: '1.4' }}>{questions[currentQuestion].q}</h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
                {questions[currentQuestion].options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleLevelAnswer(i)}
                    style={{
                      padding: '1.25rem',
                      borderRadius: '1rem',
                      textAlign: 'left',
                      fontSize: '1rem',
                      fontWeight: 600,
                      border: '2px solid',
                      borderColor: selectedAnswer === i
                        ? (i === questions[currentQuestion].correct ? '#10b981' : '#ef4444')
                        : (isAnswered && i === questions[currentQuestion].correct ? '#10b981' : 'var(--border)'),
                      background: selectedAnswer === i
                        ? (i === questions[currentQuestion].correct ? '#ecfdf5' : '#fef2f2')
                        : (isAnswered && i === questions[currentQuestion].correct ? '#ecfdf5' : 'white'),
                      color: 'var(--secondary)',
                      transition: 'all 0.2s ease',
                      position: 'relative'
                    }}
                  >
                    <span style={{ marginRight: '1rem', opacity: 0.5 }}>{String.fromCharCode(65 + i)}.</span> {opt}
                  </button>
                ))}
              </div>

              {isAnswered && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: '2rem' }}>
                  <div style={{
                    padding: '1.5rem',
                    borderRadius: '0.75rem',
                    background: selectedAnswer === questions[currentQuestion].correct ? '#ecfdf5' : '#fff7ed',
                    border: '1px solid',
                    borderColor: selectedAnswer === questions[currentQuestion].correct ? '#10b981' : '#f59e0b',
                    marginBottom: '2rem'
                  }}>
                    <p style={{ fontSize: '0.9rem', color: 'var(--secondary)' }}>
                      <strong>{selectedAnswer === questions[currentQuestion].correct ? "Correct ! " : "Explication : "}</strong>
                      {questions[currentQuestion].expl}
                    </p>
                  </div>
                  <button className="btn btn-primary" onClick={nextQuestion} style={{ width: '100%', padding: '1.5rem' }}>
                    {currentQuestion + 1 === questions.length ? "Voir mon score" : "Question Suivante"} <ArrowRight size={18} style={{ marginLeft: '1rem' }} />
                  </button>
                  <div style={{ height: '2rem' }}></div> {/* Extra space at bottom */}
                </motion.div>
              )}
            </div>
          </div>
        ) : (
          <div style={{ padding: '6rem 4rem', textAlign: 'center' }}>
            <div style={{
              width: '120px',
              height: '120px',
              borderRadius: '50%',
              background: score >= 3 ? '#ecfdf5' : '#fef2f2',
              color: score >= 3 ? '#10b981' : '#ef4444',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 3rem',
              fontSize: '3rem',
              fontWeight: 800,
              fontFamily: 'Bebas Neue, cursive'
            }}>
              {score}/{questions.length}
            </div>
            <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>
              {score >= 3 ? "Félicitations ! 🎉" : "Presque ! Continuez..."}
            </h2>
            <p style={{ color: 'var(--muted-foreground)', fontSize: '1.2rem', maxWidth: '500px', margin: '0 auto 4rem', lineHeight: '1.6' }}>
              {score >= 3
                ? "Vous avez une excellente maîtrise du code. Vous êtes prêt pour la suite de votre formation."
                : "Certaines règles de signalisation sont encore floues. Une petite révision s'impose."}
            </p>
            <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
              <button className="btn btn-primary" onClick={reset}>Terminer le test</button>
              <button className="btn btn-outline" onClick={() => { setCurrentQuestion(0); setScore(0); setShowResult(false); }}>Recommencer</button>
            </div>
          </div>
        )}
      </motion.div>
      <style>{`
        @media (max-width: 992px) {
          .simulator-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};

const WhatsAppButton = () => (
  <a
    href="https://wa.me/212602456040"
    target="_blank"
    rel="noopener noreferrer"
    style={{
      position: 'fixed',
      bottom: '2rem',
      right: '2rem',
      zIndex: 1000000,
      background: '#25D366',
      color: 'white',
      width: '60px',
      height: '60px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 10px 25px rgba(37, 211, 102, 0.3)',
      transition: 'all 0.3s ease'
    }}
    className="card-hover"
  >
    <MessageSquare size={30} fill="white" />
  </a>
);

const Footer = () => (
  <footer style={{ background: 'var(--secondary)', color: 'white', padding: '8rem 0 4rem' }}>
    <div className="container">
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1.5fr', gap: '4rem', marginBottom: '6rem' }}>
        <div>
          <a href="#accueil" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 800, fontSize: '1.75rem', color: 'white', marginBottom: '2rem' }}>
            <span style={{ fontFamily: 'Bebas Neue, cursive' }}>LOUTFI<span style={{ color: 'var(--primary)' }}>ACADEMY</span></span>
          </a>
          <p style={{ color: 'rgba(255,255,255,0.5)', lineHeight: '1.8', marginBottom: '2.5rem' }}>
            L'excellence pédagogique au service de votre mobilité. Rejoignez la communauté des conducteurs d'élite.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem', color: 'white' }}>
            <Instagram size={20} className="card-hover" />
            <Facebook size={20} className="card-hover" />
            <Linkedin size={20} className="card-hover" />
          </div>
        </div>
        <div>
          <h4 style={{ color: 'var(--primary)', marginBottom: '2rem' }}>Navigation</h4>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: 'rgba(255,255,255,0.7)' }}>
            <li><a href="#accueil" className="nav-link">Accueil</a></li>
            <li><a href="#a-propos" className="nav-link">Académie</a></li>
            <li><a href="#permis" className="nav-link">Nos Permis</a></li>
            <li><a href="#signalisation" className="nav-link">Signalisation</a></li>
            <li><a href="#contact" className="nav-link">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 style={{ color: 'var(--primary)', marginBottom: '2rem' }}>Légal</h4>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: 'rgba(255,255,255,0.7)' }}>
            <li><a href="#" className="nav-link">Mentions Légales</a></li>
            <li><a href="#" className="nav-link">Confidentialité</a></li>
            <li><a href="#" className="nav-link">Conditions d'Utilisation</a></li>
          </ul>
        </div>
        <div>
          <h4 style={{ color: 'var(--primary)', marginBottom: '2rem' }}>Concierge</h4>
          <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '1.5rem' }}>Inscrivez-vous pour recevoir nos tutoriels de conduite exclusifs.</p>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input type="email" placeholder="Votre email professionnel" style={{ padding: '0.75rem 1.25rem', borderRadius: '0.5rem', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', flex: 1, color: 'white' }} />
            <button className="btn btn-primary" style={{ background: 'var(--primary)', padding: '0.75rem' }}><ChevronRight color="white" /></button>
          </div>
        </div>
      </div>
      <div style={{ textAlign: 'center', paddingTop: '3rem', borderTop: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
        &copy; {new Date().getFullYear()} Loutfi Academy. Designed for excellence.
      </div>
    </div>
    <style>{`
      @media (max-width: 992px) {
        footer .container > div:first-child { grid-template-columns: 1fr; text-align: center; }
        footer div:first-child div:last-child { justify-content: center; }
      }
    `}</style>
  </footer>
);

function App() {
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);
  const [isCourseOpen, setIsCourseOpen] = useState(false);

  useEffect(() => {
    const handleOpenSim = () => setIsSimulatorOpen(true);
    const handleOpenCourse = () => setIsCourseOpen(true);

    window.addEventListener('open-simulator', handleOpenSim);
    window.addEventListener('open-course', handleOpenCourse);

    return () => {
      window.removeEventListener('open-simulator', handleOpenSim);
      window.removeEventListener('open-course', handleOpenCourse);
    };
  }, []);

  return (
    <div className="app">
      {!isCourseOpen && <Navbar />}
      <Hero />
      <Stats />
      <About />
      <Licenses />
      <Signs />
      <Testimonials />
      <FAQ />
      <PracticalInfo />
      <Contact />
      <Footer />
      <WhatsAppButton />
      <ExamSimulator isOpen={isSimulatorOpen} onClose={() => setIsSimulatorOpen(false)} />
      <CourseLibrary isOpen={isCourseOpen} onClose={() => setIsCourseOpen(false)} />
    </div>
  );
}

export default App;
