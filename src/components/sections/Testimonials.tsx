import React from 'react';
import { Quote, Users, Code2,UserPlus, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';
import { useThemeStore } from '../../store/themeStore';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
}

interface Metric {
  icon: React.ReactNode;
  value: string;
  label: string;
}

// Testimonials data
const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Aravind Kumar",
    role: "GameFlix – Recommendation System",
    company: "Chennai, Tamil Nadu, India",
    content: "Hardy did an excellent job bringing our recommendation system to life. The platform delivers relevant game suggestions with a smooth user experience. His understanding of AI and attention to detail really impressed us. Highly recommended!"
  },
  {
    id: 2,
    name: "Nivetha Raj",
    role: "Smart Canteen – Attendance System",
    company: "Coimbatore, Tamil Nadu, India",
    content: "Working with Hardy was a great experience. He transformed our canteen management concept into a smart and efficient system. The implementation was smooth, and the final result exceeded our expectations. Truly appreciate his dedication!"
  },
  {
    id: 3,
    name: "Daniel Williams",
    role: "Portfolio Pro (Hardy)",
    company: "London, United Kingdom",
    content: "I was impressed by the creativity and technical expertise behind Hardy's work. The portfolio design is modern, visually engaging, and incredibly smooth. He has a great eye for detail and knows how to turn ideas into reality."
  },
  {
    id: 4,
    name: "Michael Anderson",
    role: "Business Plus (All Is Well)",
    company: "Toronto, Canada",
    content: "Hardy delivered a professional website that perfectly represents our business. The design is clean, responsive, and easy to navigate. Communication and execution were excellent throughout the process. I would definitely recommend his work!"
  }
];

// Metrics data
const metrics: Metric[] = [
  {
    icon: <Users className="w-8 h-8" />,
    value: "20+",
    label: "Happy Clients"
  },
  {
    icon: <Code2 className="w-8 h-8" />,
    value: "20+",
    label: "Projects Completed"
  },
  {
  icon: <UserPlus className="w-8 h-8" />,
  value: "15+",
  label: "Team Members"
},
  {
    icon: <Briefcase className="w-8 h-8" />,
    value: "3+",
    label: "Years Experience"
  }
];

// Metrics Component
const MetricsSection: React.FC = () => {
  const isDarkMode = useThemeStore((state) => state.isDarkMode);

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h2 className={`inline-block text-3xl md:text-4xl font-bold ${
          isDarkMode ? 'text-white' : 'text-gray-900'
        } mb-3 font-[Poppins] relative`}>
          Our <span className="text-blue-400">Impact</span>
          <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-transparent"></span>
        </h2>
        <p className={`max-w-3xl mx-auto ${
          isDarkMode ? 'text-gray-300' : 'text-gray-600'
        } text-lg`}>
          The numbers behind our success story
        </p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {metrics.map((metric, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`${
              isDarkMode 
                ? 'bg-gradient-to-br from-[#121330] to-[#0a0a1a]' 
                : 'bg-white'
            } rounded-xl p-6 text-center group hover:shadow-xl transition-all duration-300`}
          >
            <div className="flex justify-center mb-4">
              <div className={`${
                isDarkMode ? 'text-blue-400' : 'text-blue-600'
              } transform group-hover:rotate-12 transition-transform duration-300`}>
                {metric.icon}
              </div>
            </div>
            <h3 className={`text-3xl font-bold mb-2 ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              {metric.value}
            </h3>
            <p className={`${
              isDarkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              {metric.label}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// Testimonials Component
const TestimonialsSection: React.FC = () => {
  const isDarkMode = useThemeStore((state) => state.isDarkMode);

  return (
    <div className="container mx-auto px-4 relative z-10 pt-16">
      <div className="text-center mb-16">
        <h2 className={`inline-block text-3xl md:text-4xl font-bold ${
          isDarkMode ? 'text-white' : 'text-gray-900'
        } mb-3 font-[Poppins] relative`}>
          Client <span className="text-blue-400">Testimonials</span>
          <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-transparent"></span>
        </h2>
        <p className={`max-w-3xl mx-auto ${
          isDarkMode ? 'text-gray-300' : 'text-gray-600'
        } text-lg`}>
          Hear what our clients have to say about their experience working with us.
        </p>
      </div>

      <Swiper
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={1}
        spaceBetween={30}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          640: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          },
        }}
        modules={[Autoplay]}
        className="testimonials-swiper"
      >
        {testimonials.map((testimonial) => (
          <SwiperSlide key={testimonial.id}>
            <div
              className={`${
                isDarkMode 
                  ? 'bg-gradient-to-br from-[#121330] to-[#0a0a1a]' 
                  : 'bg-white'
              } rounded-xl p-6 relative h-full shadow-md`}
            >
              <div className="absolute -top-4 -right-4">
                <Quote className={`w-8 h-8 ${
                  isDarkMode ? 'text-blue-400/20' : 'text-blue-200'
                } transform rotate-180`} />
              </div>

              <div className="flex items-center mb-6">
                <div className="w-16 h-16 rounded-full mr-4 flex-shrink-0 flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-xl font-bold">
                  {testimonial.name.split(' ').map((w) => w[0]).join('')}
                </div>
                <div>
                  <h3 className={`font-bold ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>{testimonial.name}</h3>
                  <p className="text-blue-400 text-sm">{testimonial.role}</p>
                  <p className={`text-sm ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>{testimonial.company}</p>
                </div>
              </div>

              <p className={`mb-6 ${
                isDarkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>{testimonial.content}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

// Combined Component
const AchievementsAndTestimonials: React.FC = () => {
  const isDarkMode = useThemeStore((state) => state.isDarkMode);

  return (
    <section id="achievements-testimonials" className={`py-20 ${isDarkMode ? 'bg-[#070720]' : 'bg-gray-50'} relative overflow-hidden`}>
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className={`absolute top-0 left-0 w-full h-64 ${
          isDarkMode ? 'bg-gradient-to-b from-blue-900/5' : 'bg-gradient-to-b from-blue-100/50'
        } to-transparent`}></div>
        <div className={`absolute bottom-0 right-0 w-64 h-64 rounded-full ${
          isDarkMode ? 'bg-blue-900/5' : 'bg-blue-100/50'
        } filter blur-3xl`}></div>
        <div className={`absolute top-1/2 left-1/4 w-32 h-32 rounded-full ${
          isDarkMode ? 'bg-purple-900/5' : 'bg-purple-100/50'
        } filter blur-2xl`}></div>
      </div>
      
      {/* Testimonials Section */}
      <TestimonialsSection />
      
      {/* Divider */}
      <div className="container mx-auto px-4 py-8">
        <div className={`h-px w-full ${isDarkMode ? 'bg-gray-800' : 'bg-gray-200'}`}></div>
      </div>
      
      {/* Metrics Section */}
      <MetricsSection />
    </section>
  );
};

export default AchievementsAndTestimonials;