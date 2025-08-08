import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Star, 
  Download, 
  Play, 
  BookOpen, 
  Clock, 
  Heart, 
  Award, 
  Users, 
  Moon, 
  Sun,
  ChevronDown,
  Smartphone,
  Zap,
  Shield,
  Globe,
  HelpCircle,
  CheckCircle,
  ArrowRight,
  MessageCircle,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Target,
  TrendingUp,
  Lock,
  Eye,
  Headphones,
  Settings,
  Wifi,
  Battery,
  Bell,
  Search,
  Filter,
  BarChart3,
  PieChart,
  Activity,
  Compass,
  Navigation,
  Volume2
} from 'lucide-react';
import './App.css';

// Import images
import nourakLogo from './assets/nourak_logo.webp';
import heroBackground from './assets/hero_background.webp';
import prayerTimesScreen from './assets/nourak_prayer_times_screen.webp';
import quranScreen from './assets/nourak_quran_screen.webp';
import dhikrScreen from './assets/nourak_dhikr_screen.webp';
import achievementsScreen from './assets/nourak_achievements_screen.webp';
import userAvatarAbeer from './assets/user_avatar_abeer.webp';
import appStoreBadges from './assets/app_store_badges.webp';
import faqIllustration from './assets/faq_illustration.webp';
import securityPrivacy from './assets/security_privacy.webp';
import advancedFeatures from './assets/advanced_features.webp';
import supportHelp from './assets/support_help.webp';

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [openFAQ, setOpenFAQ] = useState(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 300], [0, 100]);
  const y2 = useTransform(scrollY, [0, 300], [0, -100]);

  const appScreens = [
    { image: prayerTimesScreen, title: "مواقيت الصلاة", description: "أوقات دقيقة مع التنبيهات" },
    { image: quranScreen, title: "القرآن الكريم", description: "تلاوة وتفسير شامل" },
    { image: dhikrScreen, title: "الأذكار", description: "تذكير بالأذكار اليومية" },
    { image: achievementsScreen, title: "الإنجازات", description: "تتبع التقدم الروحي" }
  ];

  const features = [
    {
      icon: <Clock className="w-8 h-8" />,
      title: "مواقيت الصلاة الدقيقة",
      description: "أوقات صلاة دقيقة مع تنبيهات ذكية وتحديد اتجاه القبلة"
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "القرآن الكريم كاملاً",
      description: "نص القرآن مع التلاوة الصوتية لأشهر القراء والتفسير"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "الأذكار والأدعية",
      description: "مجموعة شاملة من الأذكار اليومية مع التذكير التلقائي"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "نظام الإنجازات",
      description: "تتبع التقدم الروحي وتحفيز المستمر للعبادة"
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "واجهة سهلة الاستخدام",
      description: "تصميم عصري وبسيط يناسب جميع الأعمار"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "يعمل في جميع أنحاء العالم",
      description: "حساب دقيق للمواقيت في أي مكان في العالم"
    }
  ];

  const advancedFeaturesList = [
    {
      icon: <Compass className="w-8 h-8" />,
      title: "بوصلة القبلة الذكية",
      description: "تحديد اتجاه القبلة بدقة عالية باستخدام GPS والبوصلة المغناطيسية"
    },
    {
      icon: <Volume2 className="w-8 h-8" />,
      title: "تلاوات صوتية متنوعة",
      description: "أكثر من 15 قارئ مشهور مع إمكانية التحميل للاستماع بدون إنترنت"
    },
    {
      icon: <Bell className="w-8 h-8" />,
      title: "تنبيهات ذكية",
      description: "تنبيهات مخصصة للصلوات والأذكار مع أصوات الأذان المختلفة"
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "التقويم الهجري",
      description: "تقويم هجري شامل مع المناسبات الدينية والأيام المباركة"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "أهداف روحية",
      description: "تحديد أهداف شخصية للقراءة والأذكار مع متابعة التقدم"
    },
    {
      icon: <Search className="w-8 h-8" />,
      title: "البحث المتقدم",
      description: "بحث سريع في القرآن والأحاديث والأذكار بالكلمات المفتاحية"
    }
  ];

  const stats = [
    { number: "1000+", label: "مستخدم يوميًا" },
    { number: "700+", label: "ختمة قرآن تمت" },
    { number: "15+", label: "قارئ صوتي" },
    { number: "20+", label: "كتاب موثوق" },
    { number: "50+", label: "دولة حول العالم" },
    { number: "99.9%", label: "معدل الرضا" }
  ];

  const testimonials = [
    {
      name: "عبير عبدالله",
      avatar: userAvatarAbeer,
      text: "التطبيق غير حياتي فعليًا! الأذكار بتوصلني حتى لو نسيت، والتصميم جميل جداً ومريح للعين. بجد مفيد وسهل الاستخدام.",
      rating: 5,
      location: "مصر، الدقهلية"
    },
    {
      name: "أحمد محمد",
      avatar: userAvatarAbeer,
      text: "أفضل تطبيق إسلامي استخدمته. مواقيت الصلاة دقيقة جداً والقرآن بصوت رائع. ساعدني أحافظ على صلواتي في الوقت.",
      rating: 5,
      location: "الرياض، السعودية"
    },
    {
      name: "فاطمة علي",
      avatar: userAvatarAbeer,
      text: "التطبيق ساعدني أحافظ على أذكاري اليومية. نظام التذكير ممتاز والتصميم راقي جداً!",
      rating: 5,
      location: "دبي، الإمارات"
    },
    {
      name: "محمد الأحمد",
      avatar: userAvatarAbeer,
      text: "التطبيق مفيد جداً خاصة للمسافرين. بوصلة القبلة دقيقة ومواقيت الصلاة تتحدث تلقائياً حسب الموقع.",
      rating: 5,
      location: "الدوحة، قطر"
    }
  ];

  const faqs = [
    {
      question: "هل التطبيق مجاني بالكامل؟",
      answer: "نعم، تطبيق نورك مجاني بالكامل ولا يحتوي على أي رسوم خفية. جميع الميزات متاحة مجاناً لجميع المستخدمين."
    },
    {
      question: "هل يعمل التطبيق بدون إنترنت؟",
      answer: "نعم، معظم ميزات التطبيق تعمل بدون إنترنت بما في ذلك مواقيت الصلاة، القرآن الكريم، والأذكار. يحتاج الإنترنت فقط لتحديث البيانات وتحميل التلاوات الجديدة."
    },
    {
      question: "كيف يتم حساب مواقيت الصلاة؟",
      answer: "نستخدم أدق الحسابات الفلكية المعتمدة عالمياً مع إمكانية اختيار طريقة الحساب المناسبة لمنطقتك (أم القرى، الهيئة المصرية، جامعة العلوم الإسلامية، وغيرها)."
    },
    {
      question: "هل البيانات الشخصية آمنة؟",
      answer: "نعم، نحن نلتزم بأعلى معايير الأمان والخصوصية. لا نجمع أي بيانات شخصية غير ضرورية ولا نشاركها مع أطراف ثالثة."
    },
    {
      question: "كيف يمكنني الإبلاغ عن مشكلة أو اقتراح تحسين؟",
      answer: "يمكنك التواصل معنا عبر البريد الإلكتروني أو من خلال قسم التواصل في التطبيق. نحن نقدر جميع الملاحظات والاقتراحات."
    },
    {
      question: "هل يدعم التطبيق اللغات الأخرى؟",
      answer: "حالياً التطبيق متوفر باللغة العربية والإنجليزية، ونعمل على إضافة المزيد من اللغات في التحديثات القادمة."
    }
  ];

  const comparisonFeatures = [
    { feature: "مواقيت الصلاة الدقيقة", nourak: true, competitor1: true, competitor2: false },
    { feature: "القرآن الكريم كاملاً", nourak: true, competitor1: true, competitor2: true },
    { feature: "تلاوات متعددة القراء", nourak: true, competitor1: false, competitor2: true },
    { feature: "بوصلة القبلة", nourak: true, competitor1: true, competitor2: false },
    { feature: "الأذكار اليومية", nourak: true, competitor1: false, competitor2: true },
    { feature: "نظام الإنجازات", nourak: true, competitor1: false, competitor2: false },
    { feature: "التقويم الهجري", nourak: true, competitor1: true, competitor2: false },
    { feature: "العمل بدون إنترنت", nourak: true, competitor1: false, competitor2: false },
    { feature: "واجهة عربية كاملة", nourak: true, competitor1: false, competitor2: true },
    { feature: "مجاني بالكامل", nourak: true, competitor1: false, competitor2: false }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % appScreens.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const getNextPrayerTime = () => {
    const now = new Date();
    const prayerTimes = [
      { name: "الفجر", time: "05:30" },
      { name: "الظهر", time: "12:15" },
      { name: "العصر", time: "15:45" },
      { name: "المغرب", time: "18:20" },
      { name: "العشاء", time: "19:45" }
    ];
    
    const currentTime = now.getHours() * 60 + now.getMinutes();
    
    for (let prayer of prayerTimes) {
      const [hours, minutes] = prayer.time.split(':').map(Number);
      const prayerTime = hours * 60 + minutes;
      if (prayerTime > currentTime) {
        return prayer;
      }
    }
    return prayerTimes[0]; // الفجر اليوم التالي
  };

  const nextPrayer = getNextPrayerTime();

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      {/* Dark Mode Toggle */}
      <button
        onClick={toggleDarkMode}
        className="fixed top-4 right-4 z-50 p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300"
      >
        {darkMode ? <Sun className="w-6 h-6 text-yellow-400" /> : <Moon className="w-6 h-6 text-blue-600" />}
      </button>

      {/* Live Prayer Time Widget */}
      <div className="fixed top-4 left-4 z-50 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 text-white">
        <div className="text-sm opacity-80">الصلاة القادمة</div>
        <div className="font-bold text-lg">{nextPrayer.name}</div>
        <div className="text-sm">{nextPrayer.time}</div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroBackground})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/50 via-blue-800/30 to-blue-900/50" />
        
        <motion.div 
          style={{ y: y1 }}
          className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto"
        >
          <motion.img
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1, type: "spring" }}
            src={nourakLogo}
            alt="نورك"
            className="w-32 h-32 mx-auto mb-8"
          />
          
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent"
          >
            خلّي نورك دليلك...
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-xl md:text-2xl mb-8 text-blue-100"
          >
            في كل لحظة إيمان ✨
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 px-8 py-4 rounded-full font-bold text-lg flex items-center gap-3 hover:from-yellow-300 hover:to-yellow-400 transition-all duration-300 shadow-lg"
            >
              <Download className="w-6 h-6" />
              حمل التطبيق الآن
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center gap-3 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
            >
              <Play className="w-6 h-6" />
              شاهد الفيديو التعريفي
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>

      {/* App Screenshots Carousel */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800 dark:text-white">
              لقطات من التطبيق
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              اكتشف الميزات الرائعة لتطبيق نورك
            </p>
          </motion.div>

          <div className="relative max-w-6xl mx-auto">
            <div className="flex justify-center items-center gap-8 overflow-hidden">
              {appScreens.map((screen, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ 
                    opacity: index === currentSlide ? 1 : 0.3,
                    scale: index === currentSlide ? 1 : 0.8,
                    x: (index - currentSlide) * 300
                  }}
                  transition={{ duration: 0.5 }}
                  className="relative"
                >
                  <div className="relative group">
                    <img
                      src={screen.image}
                      alt={screen.title}
                      className="w-64 h-auto rounded-3xl shadow-2xl transform group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <h3 className="font-bold text-lg">{screen.title}</h3>
                      <p className="text-sm">{screen.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex justify-center mt-8 gap-2">
              {appScreens.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide ? 'bg-blue-600 w-8' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800 dark:text-white">
              مميزات التطبيق
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              كل ما يحتاجه المسلم في تطبيق واحد
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-700 dark:to-gray-600 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <div className="text-blue-600 dark:text-blue-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Features Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <img src={advancedFeatures} alt="الميزات المتقدمة" className="w-32 h-32 mx-auto mb-8 rounded-2xl" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              الميزات المتقدمة
            </h2>
            <p className="text-xl text-blue-100">
              اكتشف الإمكانيات الخفية في تطبيق نورك
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {advancedFeaturesList.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                <div className="text-yellow-400 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">
                  {feature.title}
                </h3>
                <p className="text-blue-100">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              أرقام توضح القيمة
            </h2>
            <p className="text-xl text-blue-100">
              انضم إلى آلاف المستخدمين الذين يثقون في نورك
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 max-w-6xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="text-center"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: index * 0.2 + 0.5, duration: 1 }}
                  className="text-3xl md:text-4xl font-bold mb-2 text-yellow-400"
                >
                  {stat.number}
                </motion.div>
                <div className="text-sm md:text-base text-blue-100">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800 dark:text-white">
              تقييمات المستخدمين
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              ماذا يقول مستخدمو نورك عن التطبيق
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-bold text-gray-800 dark:text-white">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.location}</p>
                    <div className="flex text-yellow-400">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300 italic text-sm">
                  "{testimonial.text}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800 dark:text-white">
              لماذا نورك هو الأفضل؟
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              مقارنة شاملة مع التطبيقات الأخرى
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="overflow-x-auto">
              <table className="w-full bg-white dark:bg-gray-700 rounded-2xl shadow-lg overflow-hidden">
                <thead className="bg-blue-600 text-white">
                  <tr>
                    <th className="p-4 text-right">الميزة</th>
                    <th className="p-4 text-center">نورك</th>
                    <th className="p-4 text-center">التطبيق أ</th>
                    <th className="p-4 text-center">التطبيق ب</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((item, index) => (
                    <motion.tr
                      key={index}
                      initial={{ opacity: 0, x: -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      className="border-b border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600"
                    >
                      <td className="p-4 font-medium text-gray-800 dark:text-white">{item.feature}</td>
                      <td className="p-4 text-center">
                        {item.nourak ? (
                          <CheckCircle className="w-6 h-6 text-green-500 mx-auto" />
                        ) : (
                          <div className="w-6 h-6 bg-red-200 rounded-full mx-auto"></div>
                        )}
                      </td>
                      <td className="p-4 text-center">
                        {item.competitor1 ? (
                          <CheckCircle className="w-6 h-6 text-green-500 mx-auto" />
                        ) : (
                          <div className="w-6 h-6 bg-red-200 rounded-full mx-auto"></div>
                        )}
                      </td>
                      <td className="p-4 text-center">
                        {item.competitor2 ? (
                          <CheckCircle className="w-6 h-6 text-green-500 mx-auto" />
                        ) : (
                          <div className="w-6 h-6 bg-red-200 rounded-full mx-auto"></div>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <img src={faqIllustration} alt="الأسئلة الشائعة" className="w-32 h-32 mx-auto mb-8 rounded-2xl" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800 dark:text-white">
              الأسئلة الشائعة
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              إجابات على أكثر الأسئلة شيوعاً حول تطبيق نورك
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="mb-4"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-right flex justify-between items-center"
                >
                  <span className="font-bold text-gray-800 dark:text-white">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: openFAQ === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-6 h-6 text-blue-600" />
                  </motion.div>
                </button>
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ 
                    height: openFAQ === index ? 'auto' : 0,
                    opacity: openFAQ === index ? 1 : 0
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="bg-blue-50 dark:bg-gray-700 p-6 rounded-b-2xl">
                    <p className="text-gray-700 dark:text-gray-300">{faq.answer}</p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Security & Privacy Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <img src={securityPrivacy} alt="الأمان والخصوصية" className="w-32 h-32 mx-auto mb-8 rounded-2xl" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800 dark:text-white">
              الأمان والخصوصية
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              بياناتك في أمان تام مع أعلى معايير الحماية
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-center p-8 bg-gradient-to-br from-green-50 to-green-100 dark:from-gray-700 dark:to-gray-600 rounded-2xl"
            >
              <Shield className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-white">تشفير متقدم</h3>
              <p className="text-gray-600 dark:text-gray-300">
                جميع البيانات محمية بتشفير AES-256 لضمان أقصى درجات الأمان
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-center p-8 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-700 dark:to-gray-600 rounded-2xl"
            >
              <Eye className="w-16 h-16 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-white">خصوصية كاملة</h3>
              <p className="text-gray-600 dark:text-gray-300">
                لا نجمع أي بيانات شخصية غير ضرورية ولا نشاركها مع أطراف ثالثة
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-center p-8 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-gray-700 dark:to-gray-600 rounded-2xl"
            >
              <Lock className="w-16 h-16 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-white">معايير دولية</h3>
              <p className="text-gray-600 dark:text-gray-300">
                نلتزم بمعايير GDPR وجميع القوانين الدولية لحماية البيانات
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              حمّل نورك الآن – مجانًا
            </h2>
            <p className="text-xl mb-12 text-blue-100">
              ابدأ رحلتك الروحية مع نورك اليوم
            </p>

            <motion.button
              whileHover={{ scale: 1.05, rotate: [0, -1, 1, 0] }}
              whileTap={{ scale: 0.95 }}
              type="button"
              className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 px-12 py-6 rounded-full font-bold text-xl mb-8 hover:from-yellow-300 hover:to-yellow-400 transition-all duration-300 shadow-2xl"
            >
              <Download className="w-8 h-8 inline-block mr-3" />
              حمّل التطبيق الآن
            </motion.button>

            <div className="flex justify-center items-center gap-4 flex-wrap">
              <img src={appStoreBadges} alt="App Store Badges" className="h-16" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-gray-800 dark:text-white">
              من نحن
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              نورك هو مشروع تطبيقي إسلامي مستقل، هدفه التيسير والتذكير، مبني بحب من مطورين عرب.
              نسعى لجعل العبادة أسهل وأكثر تنظيماً في حياة المسلم المعاصر. نؤمن بأن التكنولوجيا يجب أن تخدم
              الإنسان في جميع جوانب حياته، بما في ذلك الجانب الروحي والديني.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="text-center">
                <Target className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2 text-gray-800 dark:text-white">رؤيتنا</h3>
                <p className="text-gray-600 dark:text-gray-300">أن نكون التطبيق الإسلامي الأول عالمياً</p>
              </div>
              <div className="text-center">
                <Heart className="w-12 h-12 text-red-600 mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2 text-gray-800 dark:text-white">رسالتنا</h3>
                <p className="text-gray-600 dark:text-gray-300">تسهيل العبادة وتقريب المسلم من ربه</p>
              </div>
              <div className="text-center">
                <Users className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2 text-gray-800 dark:text-white">قيمنا</h3>
                <p className="text-gray-600 dark:text-gray-300">الجودة، الأمانة، والخدمة المجانية</p>
              </div>
            </div>
            <div className="text-lg text-gray-500 dark:text-gray-400">
              <p>تطوير: <span className="font-bold text-blue-600 dark:text-blue-400">Attia Nedal</span></p>
              <p className="mt-2">مع فريق من المطورين والمصممين المتخصصين</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Support Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <img src={supportHelp} alt="الدعم والمساعدة" className="w-32 h-32 mx-auto mb-8 rounded-2xl" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800 dark:text-white">
              الدعم والمساعدة
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              نحن هنا لمساعدتك في أي وقت
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg"
            >
              <Headphones className="w-16 h-16 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-white">دعم فني 24/7</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                فريق الدعم الفني متاح على مدار الساعة لحل أي مشكلة تقنية
              </p>
              <button className="text-blue-600 hover:text-blue-800 font-medium">
                تواصل معنا <ArrowRight className="w-4 h-4 inline mr-2" />
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg"
            >
              <MessageCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-white">دردشة مباشرة</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                تحدث مع فريق الدعم مباشرة عبر الدردشة المباشرة في التطبيق
              </p>
              <button className="text-green-600 hover:text-green-800 font-medium">
                ابدأ المحادثة <ArrowRight className="w-4 h-4 inline mr-2" />
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg"
            >
              <HelpCircle className="w-16 h-16 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-white">مركز المساعدة</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                مكتبة شاملة من المقالات والفيديوهات التعليمية
              </p>
              <button className="text-purple-600 hover:text-purple-800 font-medium">
                تصفح المقالات <ArrowRight className="w-4 h-4 inline mr-2" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800 dark:text-white">
                تواصل معنا
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                نحب أن نسمع منك! شاركنا آراءك واقتراحاتك
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">معلومات التواصل</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Mail className="w-6 h-6 text-blue-600 mr-4" />
                    <div>
                      <p className="font-medium text-gray-800 dark:text-white">البريد الإلكتروني</p>
                      <p className="text-gray-600 dark:text-gray-300">a.ned.ata3t@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Phone className="w-6 h-6 text-green-600 mr-4" />
                    <div>
                      <p className="font-medium text-gray-800 dark:text-white">الهاتف</p>
                      <p className="text-gray-600 dark:text-gray-300">01002253265</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-6 h-6 text-red-600 mr-4" />
                    <div>
                      <p className="font-medium text-gray-800 dark:text-white">العنوان</p>
                      <p className="text-gray-600 dark:text-gray-300">مصر، الدقهلية، دكرنس</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <h4 className="text-lg font-bold mb-4 text-gray-800 dark:text-white">تابعنا على</h4>
                  <div className="flex space-x-4">
                    <a href="#" className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transition-colors">
                      <MessageCircle className="w-5 h-5" />
                    </a>
                    <a href="#" className="bg-green-600 text-white p-3 rounded-full hover:bg-green-700 transition-colors">
                      <Phone className="w-5 h-5" />
                    </a>
                    <a href="#" className="bg-red-600 text-white p-3 rounded-full hover:bg-red-700 transition-colors">
                      <Play className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>

              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    الاسم
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="اسمك الكامل"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    البريد الإلكتروني
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    نوع الرسالة
                  </label>
                  <select className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300">
                    <option>استفسار عام</option>
                    <option>مشكلة تقنية</option>
                    <option>اقتراح تحسين</option>
                    <option>شكوى</option>
                    <option>أخرى</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    رسالتك
                  </label>
                  <textarea
                    rows="5"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="اكتب رسالتك هنا..."
                  ></textarea>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg"
                >
                  إرسال الرسالة
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <img src={nourakLogo} alt="نورك" className="w-16 h-16 mb-4" />
              <h3 className="text-xl font-bold mb-4">نورك</h3>
              <p className="text-gray-400 mb-4">
                تطبيق إسلامي شامل يجمع كل ما يحتاجه المسلم في مكان واحد
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <MessageCircle className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Phone className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">الميزات</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">مواقيت الصلاة</a></li>
                <li><a href="#" className="hover:text-white transition-colors">القرآن الكريم</a></li>
                <li><a href="#" className="hover:text-white transition-colors">الأذكار</a></li>
                <li><a href="#" className="hover:text-white transition-colors">بوصلة القبلة</a></li>
                <li><a href="#" className="hover:text-white transition-colors">التقويم الهجري</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">الدعم</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">مركز المساعدة</a></li>
                <li><a href="#" className="hover:text-white transition-colors">الأسئلة الشائعة</a></li>
                <li><a href="#" className="hover:text-white transition-colors">تواصل معنا</a></li>
                <li><a href="#" className="hover:text-white transition-colors">الإبلاغ عن مشكلة</a></li>
                <li><a href="#" className="hover:text-white transition-colors">طلب ميزة جديدة</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">الشركة</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">من نحن</a></li>
                <li><a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a></li>
                <li><a href="#" className="hover:text-white transition-colors">شروط الاستخدام</a></li>
                <li><a href="#" className="hover:text-white transition-colors">الوظائف</a></li>
                <li><a href="#" className="hover:text-white transition-colors">الشراكات</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400 mb-4">
              © 2024 نورك. جميع الحقوق محفوظة.
            </p>
            <p className="text-sm text-gray-500">
              صُنع بـ ❤️ لخدمة المسلمين في جميع أنحاء العالم
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

