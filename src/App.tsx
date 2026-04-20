/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Scissors, 
  MapPin, 
  Phone, 
  Clock, 
  Instagram, 
  Facebook, 
  Youtube,
  MessageCircle,
  Crown,
  ChevronRight,
  Menu,
  X,
  Sparkles,
  Droplets,
  Wind,
  UserCheck,
  Waves,
  Send,
  Loader2,
  Palette,
  Heart,
  Smile,
  Zap,
  Activity,
  Hand,
  Star,
  ThumbsUp
} from "lucide-react";
import { useState, useEffect, useRef, FormEvent } from "react";

const SERVICES = [
  {
    title: "GROOM MAKE UP",
    description: "Bespoke bridal and event makeup services designed exclusively for the sophisticated modern groom.",
    image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=1000",
    icon: Heart,
    subServices: [
      { 
        name: "Wedding Signature", 
        duration: "90 mins",
        description: "A complete transformation for your big day. We ensure a flawless, long-lasting look that highlights your natural features for the camera.",
        image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=1000"
      },
      { 
        name: "Pre-Show Prep", 
        duration: "60 mins",
        description: "Specialized grooming and light makeup for photoshoots, events, or stage appearances to keep you looking sharp under bright lights.",
        image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=1000"
      },
      { 
        name: "Natural HD Finish", 
        duration: "45 mins",
        description: "Subtle but effective skin correction and grooming for a polished, natural look that feels like your own skin, but better.",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=1000"
      }
    ]
  },
  {
    title: "HAIR CUT",
    description: "Directional hair artists specializing in bespoke cutting and styling, while we work some magic.",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=1000",
    icon: Scissors,
    subServices: [
      { 
        name: "Versatile French Crop", 
        duration: "45 mins",
        description: "A low-maintenance but high-impact cut featuring a short back and sides with a slightly longer fringe. Perfect for adding texture and volume to the top while keeping a clean, professional silhouette.",
        image: "https://images.unsplash.com/photo-1622286332618-f2803b9c54c4?auto=format&fit=crop&q=80&w=1000"
      },
      { 
        name: "Stylish Textured Fringe", 
        duration: "50 mins",
        description: "A modern classic that adds depth and movement. Our artists use precision texturizing techniques to create a contemporary look that is both effortless and sophisticated.",
        image: "https://images.unsplash.com/photo-1593702295094-074cc82944f4?auto=format&fit=crop&q=80&w=1000"
      },
      { 
        name: "Sharp Taper Fade", 
        duration: "40 mins",
        description: "The ultimate clean-cut finish. A gradual transition from skin-tight at the neckline to your desired length at the top, executed with surgical precision for a sharp, defined look.",
        image: "https://images.unsplash.com/photo-1532710093739-947099553c2b?auto=format&fit=crop&q=80&w=1000"
      },
      { 
        name: "Bold Modern Mullet", 
        duration: "60 mins",
        description: "The definitive trend-setter. A balanced, updated take on the classic silhouette, featuring tailored sides and a flowy back for those who want to make an artistic statement.",
        image: "https://images.unsplash.com/photo-1605441584381-807963388277?auto=format&fit=crop&q=80&w=1000"
      },
      { 
        name: "Classic Crew Cut", 
        duration: "30 mins",
        description: "Timeless, masculine, and always in style. Our signature crew cut focuses on clean lines and a disciplined shape that suits every face type and occasion.",
        image: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&q=80&w=1000"
      }
    ]
  },
  {
    title: "GROOMING",
    description: "Comprehensive grooming rituals that handle the finer details, ensuring you remain sharpened from head to toe.",
    image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&q=80&w=1000",
    icon: Crown,
    subServices: [
      { 
        name: "Royal Beard Trim", 
        duration: "30 mins",
        description: "Sculpting and tapering your beard to perfection using hot towels and premium oils for a truly regal grooming experience.",
        image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&q=80&w=1000"
      },
      { 
        name: "Hand & Nail Detailing", 
        duration: "45 mins",
        description: "Complete hand care including nail shaping, cuticle therapy, and relaxing massage to keep your hands looking professional.",
        image: "https://images.unsplash.com/photo-1604654894610-df490998ea2e?auto=format&fit=crop&q=80&w=1000"
      }
    ]
  },
  {
    title: "SPA",
    description: "The ultimate therapeutic escape. Experience royal head massages and stress-relief treatments in our serene spa suite.",
    image: "https://images.unsplash.com/photo-1544161515-4ae6ce6ca8b0?auto=format&fit=crop&q=80&w=1000",
    icon: Droplets,
    subServices: [
      { 
        name: "Royal Head Massage", 
        duration: "30 mins",
        description: "A soothing Ayurvedic head massage that releases tension, improves circulation, and leaves you in a state of absolute bliss.",
        image: "https://images.unsplash.com/photo-1544161515-4ae6ce6ca8b0?auto=format&fit=crop&q=80&w=1000"
      },
      { 
        name: "Steam & Scrub Ritual", 
        duration: "75 mins",
        description: "Full body exfoliation using premium organic scrubs followed by a revitalizing steam session to detoxify and soften skin.",
        image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc2069?auto=format&fit=crop&q=80&w=1000"
      }
    ]
  }
];

const ALL_SUB_SERVICES = SERVICES.flatMap(category => 
  category.subServices.map(sub => ({
    ...sub,
    categoryName: category.title
  }))
);

const WORKS = [
  // Cinematic Works (Videos & Photos)
  {
    title: "Cinematic Portrait",
    category: "Cinematic",
    tag: "Master Makeover",
    type: "photo",
    url: "https://images.unsplash.com/photo-1621605815841-aa33c5689ae6?auto=format&fit=crop&q=80&w=1000",
    slide: { x: -50, y: 0 }
  },
  {
    title: "The Grand Entrance",
    category: "Cinematic",
    tag: "Grooming Reveal",
    type: "video",
    url: "https://cdn.pixabay.com/vimeo/307405234/groom-makeup-for-wedding.mp4?width=1280&hash=d3d3d3", // Sample groom video
    slide: { x: 50, y: 0 }
  },
  {
    title: "Visual Narrative",
    category: "Cinematic",
    tag: "Dramatic Trim",
    type: "video",
    url: "https://player.vimeo.com/external/494252666.sd.mp4?s=bc468498f395f5dc95e87a22a36b5665a34e06bc&profile_id=165&oauth2_token_id=57447761",
    slide: { x: 50, y: 0 }
  },
  {
    title: "Golden Hour Grooming",
    category: "Cinematic",
    tag: "Red Carpet Look",
    type: "photo",
    url: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=1000",
    slide: { x: -50, y: 50 }
  },
  {
    title: "Artistic Movement",
    category: "Cinematic",
    tag: "Signature Slice",
    type: "video",
    url: "https://assets.mixkit.co/videos/preview/mixkit-barber-shaving-a-man-with-a-razor-4927-large.mp4",
    slide: { x: 50, y: 50 }
  },
  {
    title: "Bridal Suite Moments",
    category: "Cinematic",
    tag: "Groom Make-up",
    type: "video",
    url: "https://assets.mixkit.co/videos/preview/mixkit-makeup-artist-applying-powder-to-a-man-face-42523-large.mp4",
    slide: { x: -50, y: 0 }
  },
  // Daily Works (Videos & Photos)
  {
    title: "The Regal Fade",
    category: "Daily Work",
    tag: "Precision Cut",
    type: "photo",
    url: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&q=80&w=1000",
    slide: { x: -50, y: 0 }
  },
  {
    title: "Daily Fresh Cut",
    category: "Daily Work",
    tag: "Quick Style",
    type: "video",
    url: "https://assets.mixkit.co/videos/preview/mixkit-barber-spraying-hair-of-a-man-4924-large.mp4",
    slide: { x: 50, y: 0 }
  },
  {
    title: "Royal Beard Sculpt",
    category: "Daily Work",
    tag: "Bespoke Grooming",
    type: "photo",
    url: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=1000",
    slide: { x: -50, y: 50 }
  },
  {
    title: "Morning Routine",
    category: "Daily Work",
    tag: "Executive Prep",
    type: "video",
    url: "https://assets.mixkit.co/videos/preview/mixkit-stylist-combing-a-man-hair-4923-large.mp4",
    slide: { x: 50, y: 50 }
  },
  {
    title: "Spa Serenity",
    category: "Daily Work",
    tag: "Head Massage",
    type: "video",
    url: "https://assets.mixkit.co/videos/preview/mixkit-head-massage-in-a-hair-salon-4922-large.mp4",
    slide: { x: -50, y: 20 }
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedService, setSelectedService] = useState<null | typeof SERVICES[0]>(null);
  const [selectedSubService, setSelectedSubService] = useState<null | { name: string; categoryName?: string }>(null);
  const [bookingStep, setBookingStep] = useState<'details' | 'success'>('details');
  const [viewingDetailsFor, setViewingDetailsFor] = useState<string | null>(null);
  const [bookingData, setBookingData] = useState({ name: '', phone: '', timingSlot: '', date: new Date().toISOString().split('T')[0] });
  const [isSending, setIsSending] = useState(false);
  const [activeWorkCategory, setActiveWorkCategory] = useState<'Cinematic' | 'Daily Work'>('Cinematic');
  const [selectedWork, setSelectedWork] = useState<null | typeof WORKS[0]>(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [reviewStep, setReviewStep] = useState<'form' | 'success'>('form');
  const [reviewData, setReviewData] = useState({
    shopRating: 0,
    serviceRating: 0,
    comment: '',
    name: ''
  });
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.25;
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Service", href: "#services" },
    { name: "Our Works", href: "#works" },
    { name: "Location", href: "#location" },
    { name: "Contact", href: "#contact" },
  ];

  const handleConfirmBooking = (e: FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    
    // Construct WhatsApp Message
    const subServiceName = selectedSubService?.name || "General Inquiry";
    const categoryName = selectedSubService?.categoryName || selectedService?.title || "Salon Service";
    
    const message = `*NEW BOOKING ALERT*%0A%0A` +
      `*Service:* ${categoryName} - ${subServiceName}%0A` +
      `*Client:* ${bookingData.name}%0A` +
      `*Phone:* ${bookingData.phone}%0A` +
      `*Date:* ${bookingData.date}%0A` +
      `*Slot:* ${bookingData.timingSlot}%0A%0A` +
      `_Sent from Spyke Salon Website_`;
    
    const whatsappUrl = `https://wa.me/919345274524?text=${message}`;

    // Cinematic Delay for Rocket Animation
    setTimeout(() => {
      setBookingStep('success');
      setIsSending(false);
      window.open(whatsappUrl, '_blank');
    }, 2000);
  };

  const timingSlots = [
    "10:00 AM - 11:00 AM",
    "11:00 AM - 12:00 PM",
    "12:00 PM - 01:00 PM",
    "02:00 PM - 03:00 PM",
    "03:00 PM - 04:00 PM",
    "04:00 PM - 05:00 PM",
    "05:00 PM - 06:00 PM",
    "06:00 PM - 07:00 PM",
    "07:00 PM - 08:00 PM"
  ];

  // Mock "Already Booked" Slots logic
  // In a real app, this would fetch from a database for the selected date
  const getAvailableSlots = (date: string) => {
    const mockBooked: Record<string, string[]> = {
      [new Date().toISOString().split('T')[0]]: ["11:00 AM - 12:00 PM", "04:00 PM - 5:00 PM"],
    };
    const bookedForDate = mockBooked[date] || [];
    return timingSlots.filter(slot => !bookedForDate.includes(slot));
  };

  return (
    <div className="min-h-screen bg-white selection:bg-gold selection:text-black">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-white/95 backdrop-blur-md py-4 shadow-xl border-b border-zinc-100" : "bg-transparent py-8 border-b border-white/10"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-3 items-center">
          {/* Left: Logo & Nav Links */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4 group cursor-pointer"
          >
            <div className="w-12 h-12 rounded-full border-2 border-gold overflow-hidden flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
              <img 
                src="/spyke.jpg" 
                alt="Spyke Salon Logo" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="hidden lg:flex items-center gap-6">
              {navLinks.slice(0, 3).map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className={`text-xs uppercase tracking-[2px] transition-colors font-bold ${
                    scrolled ? "text-zinc-500 hover:text-gold" : "text-white/60 hover:text-gold"
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Center: Shop Name & Animated Crown */}
          <div className="flex flex-col items-center justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
              className="absolute -top-8"
            >
              <Crown className={`w-6 h-6 animate-pulse transition-colors duration-500 ${
                scrolled ? "text-gold-dark" : "text-gold-light opacity-90"
              }`} />
            </motion.div>
            <h1 className={`text-xl md:text-3xl font-display tracking-[0.4em] font-black uppercase transition-all duration-500 ${
              scrolled 
                ? "text-gold-dark drop-shadow-none" 
                : "text-gold-gradient premium-shadow"
            }`}>
              SPYKE SALON
            </h1>
          </div>

          {/* Right: Nav Links & Appointment */}
          <div className="flex items-center justify-end gap-6 text-right">
            <div className="hidden lg:flex items-center gap-6">
              {navLinks.slice(3).map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className={`text-xs uppercase tracking-[2px] transition-colors font-bold ${
                    scrolled ? "text-zinc-500 hover:text-gold" : "text-white/60 hover:text-gold"
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setReviewStep('form');
                setIsReviewModalOpen(true);
              }}
              className="hidden md:block bg-gold text-black px-5 py-2.5 rounded-none text-xs font-bold uppercase tracking-widest shadow-lg shadow-gold/20 hover:bg-gold-light transition-colors duration-300"
            >
              Review
            </motion.button>
            
            <button 
              className={`lg:hidden ${scrolled ? "text-zinc-900" : "text-gold"}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className={`lg:hidden border-t overflow-hidden ${
                scrolled ? "bg-white border-zinc-100" : "bg-premium-black border-gold/10"
              }`}
            >
              <div className={`px-6 py-8 flex flex-col gap-6 items-center uppercase tracking-widest text-xs ${
                scrolled ? "text-zinc-900" : "text-white"
              }`}>
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href} 
                    onClick={() => setIsMenuOpen(false)}
                    className="hover:text-gold transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
                 <button 
                  onClick={() => {
                    setReviewStep('form');
                    setIsReviewModalOpen(true);
                    setIsMenuOpen(false);
                  }}
                  className="px-8 py-3 rounded-none font-bold w-full max-w-xs transition-colors duration-300 bg-gold text-black hover:bg-gold-light shadow-lg shadow-gold/20"
                >
                  Review
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section - DARK THEME */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
        {/* Service Area Badge */}
        <div className="absolute top-32 left-0 right-0 z-20 flex justify-center pointer-events-none">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1 }}
            className="bg-gold/10 backdrop-blur-md border border-gold/30 px-6 py-2 rounded-full shadow-[0_0_20px_rgba(212,175,55,0.1)]"
          >
            <span className="text-gold text-[9px] md:text-[11px] font-black uppercase tracking-[4px] flex items-center gap-3">
              <span className="w-2 h-2 bg-gold rounded-full animate-pulse"></span>
              Serving Kerala & Tamil Nadu
            </span>
          </motion.div>
        </div>

        {/* Background Video */}
        <div className="absolute inset-0 z-0">
  <video 
    ref={videoRef}
    autoPlay 
    muted 
    loop 
    playsInline
    className="absolute inset-0 w-full h-full object-cover brightness-[0.6]"
  >
    <source src="/videos/video.mp4" type="video/mp4" />
  </video>

  <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black z-10"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-6xl mt-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <span className="text-gold uppercase tracking-[10px] text-[10px] md:text-sm font-bold mb-6 block drop-shadow-lg">
              The Cinematic Studio
            </span>
            
            <h2 className="text-4xl md:text-6xl font-display leading-[1.0] font-black uppercase mb-8 max-w-5xl text-white drop-shadow-2xl">
              CRAFTING THE <br />
              <span className="italic font-serif font-light text-gold-light">STAR</span> LOOK
            </h2>
            
            <p className="text-white/90 uppercase tracking-[4px] text-[10px] md:text-sm font-medium mb-12 max-w-xl leading-relaxed drop-shadow-md">
              Experience the premium grooming standard across Kerala and Tamil Nadu. Precision, luxury, and artistry in every cut.
            </p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="border-y border-gold/60 py-8 px-12 md:px-24 mb-12 bg-black/20 backdrop-blur-sm"
            >
              <p className="font-serif text-lg md:text-xl italic text-gold-light tracking-[2px] font-medium">
                The Official Choice of Movie Legends across Kerala & Tamil Nadu
              </p>
            </motion.div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button 
                onClick={() => {
                  const haircutElement = document.getElementById('services');
                  haircutElement?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-gold text-black px-12 py-5 rounded-none font-bold uppercase tracking-[3px] text-xs hover:bg-gold-light transition-all shadow-xl shadow-gold/10"
              >
                Book Now
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section - WHITE THEME with OPENING HOURS integration */}
      <section id="about" className="py-24 px-6 bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Story Content */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            <div className="space-y-4">
              <h4 className="text-4xl md:text-6xl font-display leading-[1.2] font-black text-zinc-900 tracking-tight">
                OUR STORY OF <span className="italic font-serif font-light text-gold text-5xl md:text-7xl">BEAUTY</span>
              </h4>
            </div>
            
            <div className="space-y-6 text-zinc-600 leading-relaxed font-light text-base max-w-2xl">
              <p>
                Established in 2012 as CA Crownz Group Scissors Elite, our journey began with a bold vision by Mr. Chinni Hasan (Founder). With his career kickstarted in 2008, Mr. Hasan's passion for hair care and beauty blossomed into a thriving franchise under a top city brand.
              </p>
              <p>
                Driven by his experiences and a desire to empower aspiring entrepreneurs, Mr. Hasan embarked on a new path, birthing the beloved Scissors brand. The salon isn't just about haircuts and highlights; it's a hub of creativity, innovation, and opportunity.
              </p>
              <p>
                At Spyke Salon, we're more than a business; we're a community dedicated to supporting young talents and individuals venturing into the salon industry. With Mr. Hasan's guidance and our team's expertise, we strive to nurture dreams and transform aspirations into realities.
              </p>
              <p>
                Join us on this exhilarating journey of style, entrepreneurship, and self-expression. At Spyke Salon, your beauty isn't just our passion; it's our purpose.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-8 pt-6 border-t border-zinc-200">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 border border-zinc-300 flex items-center justify-center grayscale opacity-60">
                  <Scissors className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-zinc-900 leading-none">12 <span className="text-gold text-lg">+</span></div>
                  <div className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold mt-1">Years Exp.</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 border border-zinc-300 flex items-center justify-center grayscale opacity-60`}>
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-zinc-900 leading-none">11 <span className="text-gold text-lg">+</span></div>
                  <div className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold mt-1">Branches</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 border border-zinc-300 flex items-center justify-center grayscale opacity-60">
                   <Crown className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-zinc-900 leading-none">2</div>
                  <div className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold mt-1">Awards</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 border border-zinc-300 flex items-center justify-center grayscale opacity-60">
                   <Waves className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-zinc-900 leading-none">2 <span className="text-gold text-lg">States</span></div>
                  <div className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold mt-1">Kerala & TN</div>
                </div>
              </div>
            </div>
          </div>

          {/* Opening Hours & Contact Card */}
          <div className="lg:col-span-5 relative flex flex-col items-center pt-48 lg:-mt-40 z-20">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative w-full shadow-[0_40px_80px_rgba(0,0,0,0.8)]"
            >
              {/* Hanging Cables - Inside motion.div for perfect alignment */}
              <div className="absolute -top-48 inset-x-0 h-48 flex justify-around px-20 pointer-events-none z-0">
                <div className="relative h-full w-[3px] bg-gradient-to-b from-transparent via-gold/70 to-gold"></div>
                <div className="relative h-full w-[3px] bg-gradient-to-b from-transparent via-gold/70 to-gold"></div>
              </div>

              {/* Ceiling Hooks */}
              <div className="absolute -top-48 inset-x-0 flex justify-around px-20 pointer-events-none z-30">
                 <div className="w-6 h-6 rounded-full border border-gold/40 flex items-center justify-center -translate-y-3 bg-black shadow-xl">
                   <div className="w-2.5 h-2.5 rounded-full bg-gold"></div>
                 </div>
                 <div className="w-6 h-6 rounded-full border border-gold/40 flex items-center justify-center -translate-y-3 bg-black shadow-xl">
                   <div className="w-2.5 h-2.5 rounded-full bg-gold"></div>
                 </div>
              </div>

              {/* Premium Metallic Frame Wrapper */}
              <div className="relative p-1 md:p-1.5 bg-gradient-to-br from-gold/50 via-gold/10 to-gold/50 border border-gold/30">
                {/* Inner Bevel Detail */}
                <div className="absolute inset-0 border-[8px] border-zinc-900 shadow-2xl"></div>
                
                {/* Main Content Card (The Sign itself) */}
                <div className="relative p-8 md:p-14 bg-[#0a0a0a] text-white overflow-hidden border border-gold/20">
                  {/* Subtle Sign Texture */}
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>

                  {/* Anchor Hardware - Premium Eyelets aligned with cables */}
                  <div className="absolute -top-[1.5px] inset-x-0 flex justify-around px-8 z-30">
                    <div className="relative flex items-center justify-center -translate-y-[28px]">
                      {/* Heavy Industrial Eyelet */}
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold via-gold-dark to-gold border border-black/40 shadow-xl flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-zinc-900 shadow-inner"></div>
                      </div>
                      {/* Cable Attachment Point Overlay */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[3px] h-10 bg-gold z-40"></div>
                    </div>
                    <div className="relative flex items-center justify-center -translate-y-[28px]">
                      {/* Heavy Industrial Eyelet */}
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold via-gold-dark to-gold border border-black/40 shadow-xl flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-zinc-900 shadow-inner"></div>
                      </div>
                      {/* Cable Attachment Point Overlay */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[3px] h-10 bg-gold z-40"></div>
                    </div>
                  </div>

              <div className="text-center space-y-8 mb-16 pt-6">
                <h5 className="text-gold font-serif text-3xl tracking-[6px] uppercase font-medium">Opening Hours</h5>
                <div className="h-[1px] w-16 bg-gold mx-auto"></div>
                <div className="space-y-2">
                  <p className="text-sm font-bold tracking-[3px] text-white/90">Monday – Sunday</p>
                  <p className="text-2xl font-serif italic text-gold tracking-[1px]">10:00 AM – 10:00 PM</p>
                </div>
              </div>

              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-8">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] tracking-widest text-zinc-500 font-bold uppercase">Name</label>
                    <input type="text" className="bg-transparent border-b border-white/10 py-2 text-xs tracking-widest focus:border-gold outline-none text-white transition-colors" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] tracking-widest text-zinc-500 font-bold uppercase">Email</label>
                    <input type="email" className="bg-transparent border-b border-white/10 py-2 text-xs tracking-widest focus:border-gold outline-none text-white transition-colors" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] tracking-widest text-zinc-500 font-bold uppercase">Phone No</label>
                  <input type="tel" className="w-full bg-transparent border-b border-white/10 py-2 text-xs tracking-widest focus:border-gold outline-none text-white transition-colors" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] tracking-widest text-zinc-500 font-bold uppercase">Your Query</label>
                  <textarea rows={1} className="w-full bg-transparent border-b border-white/10 py-2 text-xs tracking-widest focus:border-gold outline-none text-white transition-colors resize-none"></textarea>
                </div>
                <button className="w-full bg-gold hover:bg-gold-light text-black py-5 font-bold text-[11px] uppercase tracking-[6px] transition-all mt-8">
                  Send
                </button>
              </form>
            </div>
          </div>
        </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section - Checkerboard Grid Tile Theme */}
      <section id="services" className="relative bg-white overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 w-full">
          {SERVICES.map((service, index) => {
            // Determine if it's a "dark" or "light" tile based on index and row
            // Pattern: 
            // Row 1: L, D, L, D
            // Row 2: D, L, D, L
            const row = Math.floor(index / 4);
            const col = index % 4;
            const isDark = (row + col) % 2 !== 0;

            return (
              <motion.div 
                key={service.title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                onClick={() => {
                  setViewingDetailsFor(service.title);
                }}
                className={`group relative h-[400px] flex flex-col items-center justify-center text-center p-8 transition-all duration-700 cursor-pointer overflow-hidden ${
                  isDark ? 'bg-zinc-950 text-white' : 'bg-[#FDFBF7] text-zinc-900'
                }`}
              >
                {/* Background Image Reveal on Hover (First tile behavior from reference) */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-1000">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-[2000ms]"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Golden active frame on hover */}
                <div className="absolute inset-6 border-[3px] border-gold opacity-0 group-hover:opacity-100 transition-all duration-500 scale-105 group-hover:scale-100 z-10 pointer-events-none"></div>

                {/* Content */}
                <div className="relative z-20 flex flex-col items-center gap-6">
                  <div className="p-4 transform transition-transform duration-700">
                    <service.icon className={`w-12 h-12 stroke-[1.5px] ${isDark ? 'text-gold' : 'text-gold'}`} />
                  </div>
                  
                  <h3 className="text-xl font-bold tracking-[4px] uppercase transition-colors duration-700">
                    {service.title}
                  </h3>
                  
                  {/* Description only on hover or active (inspired by reference) */}
                  <div className="max-h-0 group-hover:max-h-20 overflow-hidden transition-all duration-700 ease-in-out opacity-0 group-hover:opacity-100">
                    <p className={`text-[11px] leading-[1.8] font-light max-w-[220px] px-2 tracking-wide uppercase ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                      {service.description}
                    </p>
                  </div>

                  <span className="text-gold text-[10px] uppercase tracking-[4px] font-bold mt-4">
                    READ MORE
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Detailed Service View Overlay */}
      <AnimatePresence>
        {viewingDetailsFor && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-[150] bg-white overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-bottom border-zinc-100 px-6 py-4 flex justify-between items-center">
              <h2 className="text-xl font-bold tracking-[4px] uppercase text-zinc-900">
                {viewingDetailsFor}
              </h2>
              <button 
                onClick={() => setViewingDetailsFor(null)}
                className="p-2 hover:bg-zinc-100 rounded-full transition-colors text-zinc-900"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Sub-Services List */}
            <div className="max-w-7xl mx-auto py-20 px-6 space-y-32">
              {SERVICES.find(s => s.title === viewingDetailsFor)?.subServices.map((sub, idx) => (
                <div key={sub.name} className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}>
                  {/* Image Side */}
                  <div className="w-full md:w-1/2 relative group">
                    <div className={`absolute top-0 bottom-0 ${idx % 2 === 0 ? '-right-4' : '-left-4'} w-2 bg-gold/30 z-0`}></div>
                    <img 
                      src={sub.image} 
                      alt={sub.name}
                      className="w-full h-[400px] object-cover relative z-10 shadow-2xl"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  {/* Text Side */}
                  <div className="w-full md:w-1/2 space-y-6">
                    <h3 className="text-3xl font-bold uppercase tracking-widest text-zinc-900">
                      {sub.name}
                    </h3>
                    <p className="text-zinc-500 leading-relaxed text-lg font-light">
                      {sub.description}
                    </p>
                    <div className="flex items-center justify-end pt-4">
                      <button 
                        onClick={() => {
                          const category = SERVICES.find(s => s.title === viewingDetailsFor);
                          setSelectedService(category as any);
                          setBookingStep('details');
                          setSelectedSubService({ ...sub, categoryName: viewingDetailsFor });
                          setViewingDetailsFor(null);
                        }}
                        className="bg-zinc-900 text-white px-8 py-3 text-xs uppercase tracking-[4px] font-black hover:bg-gold hover:text-black transition-all duration-300"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer space */}
            <div className="h-20"></div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Our Works Section - CINEMATIC SLIDE ASSEMBLY */}
      <section id="works" className="py-32 px-6 relative bg-black overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/10 blur-[150px] rounded-full -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-white/5 blur-[180px] rounded-full translate-y-1/2"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="text-gold text-[10px] uppercase tracking-[6px] font-black mb-6 block"
              >
                The Gallery
              </motion.span>
              <h2 className="text-4xl md:text-6xl font-display font-black text-white uppercase tracking-tighter leading-none mb-6">
                 Crafting Artistic <br /> <span className="text-zinc-600">Expressions</span>
              </h2>
              <div className="h-[1px] w-24 bg-gold/40"></div>
            </div>
            
            {/* Category Toggle */}
            <div className="flex gap-4 p-1.5 bg-zinc-900/50 border border-white/5 rounded-full backdrop-blur-sm self-start md:self-end">
              {['Cinematic', 'Daily Work'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveWorkCategory(cat as any)}
                  className={`px-8 py-3 rounded-full text-[10px] uppercase tracking-[4px] font-black transition-all duration-500 ${
                    activeWorkCategory === cat 
                    ? 'bg-gold text-black shadow-[0_0_20px_rgba(212,175,55,0.3)]' 
                    : 'text-zinc-500 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 min-h-[900px]">
            <AnimatePresence mode="popLayout">
              {WORKS.filter(w => w.category === activeWorkCategory).map((work, index) => (
                <motion.div
                  key={`${work.category}-${work.title}`}
                  initial={{ opacity: 0, x: work.slide.x, y: work.slide.y, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.3 } }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ 
                    duration: 0.6, 
                    ease: [0.22, 1, 0.36, 1],
                    delay: index * 0.05 
                  }}
                  className="group relative h-[450px] overflow-hidden border border-white/5 cursor-pointer bg-zinc-900"
                  onClick={() => setSelectedWork(work)}
                >
                  {work.type === 'video' ? (
                    <video 
                      src={work.url} 
                      autoPlay 
                      muted 
                      loop 
                      playsInline
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100"
                    />
                  ) : (
                    <img 
                      src={work.url} 
                      alt={work.title} 
                      className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110 brightness-[0.7] group-hover:brightness-100"
                      referrerPolicy="no-referrer"
                    />
                  )}
                                  {/* Play Icon for Videos */}
                  {work.type === 'video' && (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border border-white/20 flex items-center justify-center bg-black/20 backdrop-blur-sm group-hover:scale-125 group-hover:opacity-0 transition-all duration-500 pointer-events-none">
                       <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-white border-b-[8px] border-b-transparent ml-1"></div>
                    </div>
                  )}

                  {/* Overlay Detail */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-700 pointer-events-none"></div>
                  
                  <div className="absolute bottom-0 left-0 w-full p-10 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500 pointer-events-none">
                    <span className="text-gold text-[9px] uppercase tracking-[4px] mb-2 block font-black">{work.tag}</span>
                    <h4 className="text-2xl font-serif text-white tracking-[2px] uppercase opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100 leading-tight">{work.title}</h4>
                  </div>

                  {/* Corner Accents */}
                  <div className="absolute top-6 right-6 w-12 h-12 border-t border-r border-gold/40 opacity-0 group-hover:opacity-100 group-hover:top-4 group-hover:right-4 transition-all duration-500"></div>
                  <div className="absolute bottom-6 left-6 w-12 h-12 border-b border-l border-gold/40 opacity-0 group-hover:opacity-100 group-hover:bottom-4 group-hover:left-4 transition-all duration-500"></div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="mt-20 flex justify-center">
             <button className="px-16 py-5 bg-transparent border border-white/10 text-white text-[10px] uppercase tracking-[6px] font-black hover:border-gold hover:text-gold transition-all">
                View All Masterpieces
             </button>
          </div>
        </div>
      </section>

      {/* Location Bar - WHITE THEME */}
      <section id="location" className="py-24 px-6 bg-white border-y border-zinc-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-16">
          <div className="text-center md:text-left">
            <div className="flex items-center gap-3 mb-4 justify-center md:justify-start">
               <MapPin className="text-gold w-5 h-5" />
               <span className="text-[10px] uppercase tracking-[4px] text-zinc-400 font-bold">Find Our Studio</span>
            </div>
            <h5 className="text-3xl font-serif text-zinc-900 uppercase tracking-tight">Pavamani Rd, Kozhikode</h5>
            <p className="text-zinc-500 text-[10px] uppercase tracking-[2px] mt-2 font-medium">near Police Club, Palayam, Kozhikode, Kerala 673004</p>
            <div className="flex flex-wrap items-center gap-6 mt-6 justify-center md:justify-start">
               <div className="flex items-center gap-2">
                  <Phone className="text-gold w-4 h-4" />
                  <a href="tel:9345274524" className="text-zinc-900 font-bold tracking-widest text-xs hover:text-gold transition-colors">+91 93452 74524</a>
               </div>
               <div className="flex items-center gap-2">
                  <MessageCircle className="text-green-500 w-4 h-4" />
                  <a href="https://wa.me/919345274524" target="_blank" rel="noopener noreferrer" className="text-zinc-900 font-bold tracking-widest text-xs hover:text-green-600 transition-colors">WhatsApp Us</a>
               </div>
            </div>
          </div>
          <a 
            href="https://www.google.com/maps/dir/?api=1&destination=Pavamani+Rd,+near+Police+Club,+Palayam,+Kozhikode,+Kerala+673004" 
            target="_blank" 
            rel="noopener noreferrer"
            className="border-2 border-gold text-gold px-12 py-5 rounded-none font-bold uppercase tracking-[4px] text-xs hover:bg-gold hover:text-white transition-all group flex items-center gap-2"
          >
            Open Map <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </section>

      {/* Footer - WHITE THEME */}
      <footer id="contact" className="py-20 px-6 bg-zinc-50">
        <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl font-display tracking-[10px] font-black text-gold-gradient mb-10 uppercase">
              Spyke Salon
            </h2>
            <div className="flex justify-center gap-12 mb-12">
               <a href="https://www.instagram.com/spykesalon/" target="_blank" rel="noopener noreferrer">
                 <Instagram className="w-6 h-6 text-zinc-300 hover:text-gold cursor-pointer transition-colors" />
               </a>
               <a href="https://www.youtube.com/channel/UCawWfiF-rXKeZ7mB80q7l8g" target="_blank" rel="noopener noreferrer">
                 <Youtube className="w-6 h-6 text-zinc-300 hover:text-gold cursor-pointer transition-colors" />
               </a>
               <Facebook className="w-6 h-6 text-zinc-300 hover:text-gold cursor-pointer transition-colors" />
            </div>
            <div className="flex flex-col items-center gap-6 mb-20">
               <div className="flex flex-col md:flex-row items-center gap-8">
                 <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-gold" />
                    <a href="tel:9345274524" className="text-zinc-600 font-bold tracking-[4px] hover:text-gold transition-colors">+91 9895931624</a>
                 </div>
                 <div className="flex items-center gap-3">
                    <MessageCircle className="w-4 h-4 text-green-500" />
                    <a href="https://wa.me/919345274524" target="_blank" rel="noopener noreferrer" className="text-zinc-600 font-bold tracking-[4px] hover:text-green-600 transition-colors uppercase text-[10px]">WhatsApp</a>
                 </div>
               </div>
               <div className="flex items-center gap-3">
                  <Instagram className="w-4 h-4 text-zinc-300" />
                  <span className="text-[10px] uppercase tracking-[4px] text-zinc-400">@spykesalon</span>
               </div>
            </div>
            <div className="text-[10px] uppercase tracking-[6px] text-zinc-400 flex flex-col md:flex-row items-center justify-center gap-6 font-bold">
               <span>KERALA</span>
               <span className="hidden md:block">&bull;</span>
               <span>TAMIL NADU</span>
            </div>
            <p className="text-zinc-300 text-[9px] uppercase tracking-[2px] mt-20 italic font-medium">Designed for the cinematic elite across Kerala and Tamil Nadu.</p>
        </div>
      </footer>

      {/* Portfolio Lightbox Modal */}
      <AnimatePresence>
        {selectedWork && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 md:p-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedWork(null)}
              className="absolute inset-0 bg-black/95 backdrop-blur-2xl"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-6xl aspect-video bg-zinc-900 shadow-[0_0_100px_rgba(0,0,0,1)] rounded-sm overflow-hidden border border-white/5"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedWork(null)}
                className="absolute top-6 right-6 z-50 text-white/40 hover:text-white transition-colors bg-black/40 p-3 rounded-full backdrop-blur-md"
              >
                <X className="w-6 h-6" />
              </button>

              {selectedWork.type === 'video' ? (
                <video 
                  src={selectedWork.url} 
                  autoPlay 
                  muted
                  playsInline
                  controls 
                  loop 
                  className="w-full h-full object-contain"
                />
              ) : (
                <img 
                  src={selectedWork.url} 
                  alt={selectedWork.title} 
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              )}

              {/* Work Footer Info */}
              <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black via-black/60 to-transparent">
                <span className="text-gold text-[10px] uppercase tracking-[6px] mb-2 block font-black">Portfolio Detail</span>
                <h3 className="text-3xl font-serif text-white tracking-[2px] uppercase">{selectedWork.title}</h3>
                <p className="text-zinc-400 text-sm mt-2 italic font-light">Part of the {selectedWork.category} collection.</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Service Details Modal */}
      <AnimatePresence mode="wait">
        {selectedService && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => {
                 setSelectedService(null);
                 setBookingStep('selection');
                 setSelectedSubService(null);
               }}
               className="absolute inset-0 bg-black/80 backdrop-blur-sm overflow-hidden"
            >
              {/* Cinematic Background Image for Modal */}
              <motion.img 
                initial={{ scale: 1.1, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.4 }}
                src={selectedService.image}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black via-black/40 to-black"></div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, shadow: "0 0 0px rgba(212,175,55,0)" }}
              animate={{ opacity: 1, shadow: "0 0 100px rgba(212,175,55,0.15)" }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-[#0a0a0a] border border-white/10 p-1 md:p-1.5 overflow-hidden"
            >
              {/* Internal Decorative Frame */}
              <div className="border border-white/5 p-8 md:p-12 relative min-h-[500px] flex flex-col">
                <button 
                  onClick={() => {
                    setSelectedService(null);
                    setBookingStep('details');
                    setSelectedSubService(null);
                  }}
                  className="absolute top-6 right-6 text-zinc-500 hover:text-white transition-colors z-20"
                >
                  <X className="w-6 h-6" />
                </button>

                <AnimatePresence mode="wait">
                  {bookingStep === 'details' && (
                    <motion.div 
                      key="details"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full pt-12"
                    >
                      <div className="text-center mb-10">
                        <h4 className="text-2xl font-serif text-white tracking-[4px] uppercase mb-2">Book Your Session</h4>
                        <p className="text-zinc-500 text-[10px] uppercase tracking-[2px]">Provide your details for a cinematic makeover</p>
                      </div>

                      <form className="space-y-4" onSubmit={handleConfirmBooking}>
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-[3px] text-zinc-500 font-bold ml-1">Your Full Name</label>
                          <input 
                            required
                            type="text" 
                            disabled={isSending}
                            value={bookingData.name}
                            onChange={(e) => setBookingData({...bookingData, name: e.target.value})}
                            className="w-full bg-white/5 border border-white/10 p-4 text-white text-sm tracking-widest focus:border-gold outline-none transition-colors disabled:opacity-50"
                            placeholder="NAME"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-[3px] text-zinc-500 font-bold ml-1">Phone Number</label>
                          <input 
                            required
                            type="tel" 
                            disabled={isSending}
                            value={bookingData.phone}
                            onChange={(e) => setBookingData({...bookingData, phone: e.target.value})}
                            className="w-full bg-white/5 border border-white/10 p-4 text-white text-sm tracking-widest focus:border-gold outline-none transition-colors disabled:opacity-50"
                            placeholder="CONTACT NO"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-[3px] text-zinc-500 font-bold ml-1">Service Required</label>
                          <select 
                            required
                            disabled={isSending}
                            value={selectedSubService?.name && selectedSubService?.categoryName ? `${selectedSubService.categoryName} - ${selectedSubService.name}` : ""}
                            onChange={(e) => {
                              const found = ALL_SUB_SERVICES.find(s => `${s.categoryName} - ${s.name}` === e.target.value);
                              if (found) setSelectedSubService(found);
                            }}
                            className="w-full bg-white/5 border border-white/10 p-4 text-white text-sm tracking-widest focus:border-gold outline-none transition-colors appearance-none disabled:opacity-50"
                          >
                            <option value="" className="bg-[#0a0a0a]">Select Service</option>
                            {ALL_SUB_SERVICES.map(service => (
                              <option key={`${service.categoryName}-${service.name}`} value={`${service.categoryName} - ${service.name}`} className="bg-[#0a0a0a]">
                                {service.categoryName} - {service.name}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-[10px] uppercase tracking-[3px] text-zinc-500 font-bold ml-1">Preferred Date</label>
                            <input 
                              required
                              type="date" 
                              min={new Date().toISOString().split('T')[0]}
                              disabled={isSending}
                              value={bookingData.date}
                              onChange={(e) => {
                                setBookingData({...bookingData, date: e.target.value, timingSlot: ''});
                              }}
                              className="w-full bg-white/5 border border-white/10 p-4 text-white text-sm tracking-widest focus:border-gold outline-none transition-colors disabled:opacity-50 [color-scheme:dark]"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] uppercase tracking-[3px] text-zinc-500 font-bold ml-1">Time Slot</label>
                            <select 
                              required
                              disabled={isSending || !bookingData.date}
                              value={bookingData.timingSlot}
                              onChange={(e) => setBookingData({...bookingData, timingSlot: e.target.value})}
                              className="w-full bg-white/5 border border-white/10 p-4 text-white text-sm tracking-widest focus:border-gold outline-none transition-colors appearance-none disabled:opacity-50"
                            >
                              <option value="" className="bg-[#0a0a0a]">Select Time</option>
                              {getAvailableSlots(bookingData.date).map(slot => (
                                <option key={slot} value={slot} className="bg-[#0a0a0a]">{slot}</option>
                              ))}
                            </select>
                          </div>
                        </div>
                        <div className="flex gap-4 pt-6 relative">
                          {isSending && (
                            <motion.div 
                              initial={{ x: "-50%", y: "-50%", opacity: 0, scale: 3, rotate: -45 }}
                              animate={{ 
                                x: ["-50%", "0%", "250%", "500%"],
                                y: ["-50%", "-100%", "-200%", "-500%"],
                                rotate: [-45, -20, -70, -45],
                                scale: [3, 2, 0.5, 0.05],
                                opacity: [0, 1, 1, 0]
                              }}
                              transition={{ 
                                duration: 2.2, 
                                ease: "easeInOut",
                                times: [0, 0.2, 0.8, 1]
                              }}
                              className="absolute left-1/2 top-1/2 z-[100] pointer-events-none"
                            >
                              <div className="relative">
                                <img 
                                  src="https://img.icons8.com/ios-filled/100/D4AF37/paper-plane.png" 
                                  alt="Paper Rocket"
                                  className="w-24 h-24 object-contain drop-shadow-[0_0_20px_rgba(212,175,55,1)]"
                                  referrerPolicy="no-referrer"
                                />
                              </div>
                            </motion.div>
                          )}
                          
                          <button 
                            type="submit"
                            disabled={isSending || !bookingData.name || !bookingData.phone || !bookingData.timingSlot || !bookingData.date || !selectedSubService}
                            className={`w-full py-5 text-[10px] uppercase tracking-[6px] font-black transition-all shadow-lg relative h-16 overflow-hidden ${
                              isSending || !bookingData.name || !bookingData.phone || !bookingData.timingSlot || !bookingData.date || !selectedSubService
                                ? "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                                : "bg-gold text-black hover:bg-gold-light shadow-gold/20"
                            }`}
                          >
                            <span className={isSending ? "opacity-0" : "opacity-100"}>Confirm Booking</span>
                            {isSending && (
                              <div className="absolute inset-0 flex items-center justify-center">
                                <Loader2 className="w-5 h-5 animate-spin" />
                              </div>
                            )}
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  )}

                  {bookingStep === 'success' && (
                    <motion.div 
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex-1 flex flex-col items-center justify-center text-center py-10"
                    >
                      <div className="w-20 h-20 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mb-8">
                        <Crown className="w-10 h-10 text-gold" />
                      </div>
                      <h4 className="text-4xl font-serif text-white tracking-[4px] uppercase mb-4">You're All Set!</h4>
                      <p className="text-zinc-400 text-sm leading-relaxed max-w-sm font-light tracking-wide italic mb-10">
                         "Thank you, <span className="text-gold font-bold">{bookingData.name}</span>. Your appointment for {selectedSubService?.name} has been received. Our team will contact you shortly to finalize the time."
                      </p>
                      <div className="flex flex-col gap-4 w-full max-w-xs">
                        <a 
                          href={`https://wa.me/919345274524?text=${encodeURIComponent(
                            `*NEW BOOKING ALERT*\n\n` +
                            `*Service:* ${selectedSubService?.categoryName || selectedService?.title} - ${selectedSubService?.name}\n` +
                            `*Client:* ${bookingData.name}\n` +
                            `*Phone:* ${bookingData.phone}\n` +
                            `*Date:* ${bookingData.date}\n` +
                            `*Slot:* ${bookingData.timingSlot}\n\n` +
                            `_Sent from Spyke Salon Website_`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-green-600 text-white px-8 py-4 text-[10px] uppercase tracking-[6px] font-black hover:bg-green-700 transition-all flex items-center justify-center gap-3"
                        >
                          <MessageCircle className="w-5 h-5" />
                          Notify via WhatsApp
                        </a>
                        <button 
                          onClick={() => {
                            setSelectedService(null);
                            setBookingStep('details');
                            setSelectedSubService(null);
                          }}
                          className="border border-gold text-gold px-8 py-4 text-[10px] uppercase tracking-[6px] font-black hover:bg-gold hover:text-black transition-all"
                        >
                           Return to Studio
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Review Modal */}
      <AnimatePresence>
        {isReviewModalOpen && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsReviewModalOpen(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-zinc-900 border border-white/10 p-8 shadow-[0_0_100px_rgba(212,175,55,0.15)]"
            >
              <button 
                onClick={() => setIsReviewModalOpen(false)}
                className="absolute top-6 right-6 text-zinc-500 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {reviewStep === 'form' ? (
                <div className="space-y-8">
                  <div className="text-center">
                    <Crown className="w-10 h-10 text-gold mx-auto mb-4" />
                    <h3 className="text-2xl font-serif text-white tracking-[4px] uppercase">Your Feedback</h3>
                    <p className="text-zinc-500 text-[10px] uppercase tracking-[3px] mt-2 italic">Help us perfect the cinematic experience</p>
                  </div>

                  <div className="space-y-6">
                    {/* Shop Feedback */}
                    <div className="space-y-3">
                      <label className="text-[11px] uppercase tracking-[3px] text-zinc-300 font-bold block">1. Shop & Ambiance</label>
                      <div className="flex gap-4">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button 
                            key={star}
                            onClick={() => setReviewData({...reviewData, shopRating: star})}
                            className="transition-transform hover:scale-110"
                          >
                            <Star 
                              className={`w-6 h-6 ${star <= reviewData.shopRating ? "fill-gold text-gold" : "text-zinc-700"}`} 
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Service Feedback */}
                    <div className="space-y-3">
                      <label className="text-[11px] uppercase tracking-[3px] text-zinc-300 font-bold block">2. Service & Skill</label>
                      <div className="flex gap-4">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button 
                            key={star}
                            onClick={() => setReviewData({...reviewData, serviceRating: star})}
                            className="transition-transform hover:scale-110"
                          >
                            <Star 
                              className={`w-6 h-6 ${star <= reviewData.serviceRating ? "fill-gold text-gold" : "text-zinc-700"}`} 
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Details */}
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-[3px] text-zinc-500 font-bold ml-1">Your Name</label>
                        <input 
                          type="text" 
                          placeholder="OPTIONAL"
                          className="w-full bg-white/5 border border-white/10 p-4 text-white text-sm tracking-widest focus:border-gold outline-none transition-colors"
                          value={reviewData.name}
                          onChange={(e) => setReviewData({...reviewData, name: e.target.value})}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-[3px] text-zinc-500 font-bold ml-1">Thoughts & Suggestions</label>
                        <textarea 
                          rows={3}
                          placeholder="TELL US MORE..."
                          className="w-full bg-white/5 border border-white/10 p-4 text-white text-sm tracking-widest focus:border-gold outline-none transition-colors resize-none"
                          value={reviewData.comment}
                          onChange={(e) => setReviewData({...reviewData, comment: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>

                  <button 
                    disabled={reviewData.shopRating === 0 || reviewData.serviceRating === 0}
                    onClick={() => {
                      setIsSending(true);
                      setTimeout(() => {
                        setIsSending(false);
                        setReviewStep('success');
                      }, 1500);
                    }}
                    className={`w-full py-5 text-[10px] uppercase tracking-[10px] font-black transition-all ${
                      reviewData.shopRating === 0 || reviewData.serviceRating === 0
                        ? "bg-zinc-800 text-zinc-600 cursor-not-allowed"
                        : "bg-gold text-black hover:bg-gold-light"
                    }`}
                  >
                    {isSending ? <Loader2 className="w-5 h-5 mx-auto animate-spin" /> : "Submit Review"}
                  </button>
                </div>
              ) : (
                <div className="text-center py-10">
                  <div className="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto mb-8">
                    <ThumbsUp className="w-8 h-8 text-green-500" />
                  </div>
                  <h4 className="text-2xl font-serif text-white tracking-[4px] uppercase mb-4">Values Received!</h4>
                  <p className="text-zinc-500 text-sm italic font-light tracking-wide max-w-xs mx-auto">
                    "Thank you for sharing your thoughts. Your feedback drives our pursuit of cinematic excellence."
                  </p>
                  <button 
                    onClick={() => setIsReviewModalOpen(false)}
                    className="mt-10 border border-gold text-gold px-12 py-4 text-[10px] uppercase tracking-[6px] font-black hover:bg-gold hover:text-black transition-all"
                  >
                    Close
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
