import React, { useState, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Coffee, Flower2, Salad, Wind, Sun, Moon, Flame, Heart, Compass, BookOpen, Music } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const scheduleData = {
  "Arrival Day": [
    { time: "02:00 PM", title: "Check-in & Welcome", desc: "Arrive at the retreat center, settle into your accommodation, and enjoy fresh herbal tea.", icon: <Coffee className="w-5 h-5" /> },
    { time: "04:00 PM", title: "Opening Circle", desc: "Gather with fellow guests to set intentions and learn about the retreat flow.", icon: <Heart className="w-5 h-5" /> },
    { time: "05:30 PM", title: "Gentle Evening Flow", desc: "A soft, grounding yoga practice to release travel tension.", icon: <Flower2 className="w-5 h-5" /> },
    { time: "07:00 PM", title: "Welcome Dinner", desc: "A nourishing, plant-based communal dinner.", icon: <Salad className="w-5 h-5" /> },
    { time: "08:30 PM", title: "Yoga Nidra", desc: "Guided deep relaxation for a restful first night.", icon: <Moon className="w-5 h-5" /> }
  ],
  "Deep Immersion": [
    { time: "05:30 AM", title: "Wake up & Herbal Tea", desc: "Start the day gently with warm water, lemon, and fresh highland herbs.", icon: <Coffee className="w-5 h-5" /> },
    { time: "06:00 AM", title: "Mysore Ashtanga Practice", desc: "Silent self-led practice in the main Shala as the sun rises over the valley.", icon: <Flower2 className="w-5 h-5" /> },
    { time: "08:30 AM", title: "Ayurvedic Breakfast", desc: "Nourishing plant-based meal designed to balance the doshas.", icon: <Salad className="w-5 h-5" /> },
    { time: "10:30 AM", title: "Breathwork Lab", desc: "Guided pranayama techniques followed by silent seated meditation.", icon: <Wind className="w-5 h-5" /> },
    { time: "01:00 PM", title: "Lunch & Free Time", desc: "A hearty organic lunch, followed by time to rest, read, or explore the trails.", icon: <Sun className="w-5 h-5" /> },
    { time: "04:30 PM", title: "Restorative Yin Yoga", desc: "Long-held postures to release deep connective tissue and calm the nervous system.", icon: <Compass className="w-5 h-5" /> },
    { time: "07:00 PM", title: "Dinner & Satsang", desc: "Light dinner followed by a community gathering and philosophy discussion.", icon: <Flame className="w-5 h-5" /> }
  ],
  "Day of Silence": [
    { time: "05:30 AM", title: "Silent Morning & Tea", desc: "Wake up in Mauna (noble silence). Enjoy herbal tea without speaking.", icon: <Coffee className="w-5 h-5" /> },
    { time: "06:30 AM", title: "Vipassana Meditation", desc: "1-hour guided and silent meditation in the forest pavilion.", icon: <Wind className="w-5 h-5" /> },
    { time: "08:30 AM", title: "Silent Breakfast", desc: "Practicing mindful eating, chewing slowly, and tasting fully.", icon: <Salad className="w-5 h-5" /> },
    { time: "10:00 AM", title: "Mindful Forest Walk", desc: "A slow, deliberate walk through the ancient pines. Noticing nature deeply.", icon: <Sun className="w-5 h-5" /> },
    { time: "01:00 PM", title: "Silent Lunch & Journaling", desc: "Meal followed by personal reflection time.", icon: <BookOpen className="w-5 h-5" /> },
    { time: "05:00 PM", title: "Sound Bath Healing", desc: "Letting vibrations from Tibetan bowls break the silence.", icon: <Music className="w-5 h-5" /> },
    { time: "07:00 PM", title: "Dinner & Breaking Silence", desc: "A joyful evening meal where we slowly integrate back into speech.", icon: <Heart className="w-5 h-5" /> }
  ]
};

type DayKey = keyof typeof scheduleData;

export function ScheduleSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const [activeDay, setActiveDay] = useState<DayKey>("Deep Immersion");

  useGSAP(() => {
    // Reveal headers and sticky sidebar
    gsap.fromTo(".schedule-header", 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.2, scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%"
      }}
    );

    // Draw the vertical line ONCE for the entire section
    gsap.fromTo(".timeline-line",
      { height: "0%" },
      { 
        height: "100%", 
        ease: "none",
        scrollTrigger: {
          trigger: timelineRef.current,
          start: "top 70%",
          end: "bottom 80%",
          scrub: true
        }
      }
    );
  }, { scope: sectionRef });

  // Handle item animations cleanly when activeDay changes
  useGSAP(() => {
    const items = gsap.utils.toArray('.timeline-item') as HTMLElement[];
    
    items.forEach((item) => {
      gsap.fromTo(item, 
        { opacity: 0, y: 40 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8, 
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
          }
        }
      );
    });
  }, { scope: timelineRef, dependencies: [activeDay] });

  return (
    <section ref={sectionRef} id="schedule" className="py-12 px-6 sm:px-8 bg-[#f9f8f6] relative border-t border-[rgba(15,78,40,0.05)]">
      <div className="max-w-6xl mx-auto">
        
        {/* Top Header */}
        <div className="text-center mb-10 md:mb-12">
          <span className="schedule-header inline-block text-[#619db0] font-['Inter',sans-serif] text-sm tracking-[0.12em] uppercase mb-2 opacity-0">
            A Day in the Life
          </span>
          <h2 className="schedule-header font-['Instrument_Serif',serif] text-[42px] md:text-[56px] leading-[1.05] tracking-[-0.5px] text-[#0f4e28] opacity-0">
            Rhythm of the Retreat
          </h2>
          <p className="schedule-header font-['Inter',sans-serif] text-[17px] text-[#5a6b5e] max-w-2xl mx-auto mt-6 opacity-0">
            Our days are structured to harmonize with the natural world. While each retreat varies, this is a glimpse into the rhythm of your stay.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 relative">
          
          {/* Left Column: Sticky Day Selector */}
          <div className="lg:w-1/3 relative">
            <div className="sticky top-32">
              <div className="schedule-header opacity-0">
                <h3 className="font-['Instrument_Serif',serif] text-[28px] text-[#0f4e28] mb-6">Select a Phase</h3>
                <div className="flex flex-col gap-3">
                  {(Object.keys(scheduleData) as DayKey[]).map((day) => (
                    <button
                      key={day}
                      onClick={() => setActiveDay(day)}
                      className={`text-left px-6 py-4 rounded-2xl font-['Inter',sans-serif] text-[15px] tracking-tight transition-all duration-300 border ${
                        activeDay === day 
                        ? 'bg-[#0f4e28] border-[#0f4e28] text-white shadow-lg transform translate-x-2' 
                        : 'bg-white border-[#eaf2ee] text-[#5a6b5e] hover:border-[#619db0] hover:bg-[#f7f4ef]'
                      }`}
                    >
                      {day}
                    </button>
                  ))}
                </div>
                
                <div className="mt-10 p-6 bg-[#eaf2ee]/50 rounded-3xl border border-[#0f4e28]/10 hidden lg:block">
                  <p className="font-['Inter',sans-serif] text-[13px] leading-[1.6] text-[#4a6b5e]">
                    "The structure sets you free. When you no longer have to decide what to do next, you can finally just be."
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Timeline */}
          <div className="lg:w-2/3" ref={timelineRef}>
            <div className="relative pl-8 md:pl-12 py-4">
              
              {/* Vertical Line */}
              <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#dcedf5] rounded-full">
                <div className="timeline-line w-full bg-[#0f4e28] rounded-full origin-top" style={{ height: '0%' }} />
              </div>

              {/* Events */}
              <div className="space-y-6">
                {scheduleData[activeDay].map((event, index) => (
                  <div key={index} className="timeline-item relative opacity-0">
                    
                    {/* Timeline Dot */}
                    <div className="absolute -left-[41px] md:-left-[57px] top-1.5 w-5 h-5 rounded-full bg-white border-4 border-[#0f4e28] z-10 shadow-sm" />
                    
                    <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-start">
                      {/* Time & Icon */}
                      <div className="flex-shrink-0 flex items-center gap-3 md:w-[140px] pt-1">
                        <div className="text-[#619db0] bg-white p-2 rounded-full shadow-sm border border-[rgba(15,78,40,0.05)]">
                          {event.icon}
                        </div>
                        <span className="font-['Inter',sans-serif] text-[14px] font-semibold text-[#0f4e28] tracking-wider">
                          {event.time}
                        </span>
                      </div>
                      
                      {/* Content Card */}
                      <div className="bg-white rounded-2xl p-6 shadow-sm border border-[rgba(15,78,40,0.05)] flex-1 hover:shadow-md transition-shadow">
                        <h4 className="font-['Instrument_Serif',serif] text-[24px] text-[#0f4e28] mb-2">{event.title}</h4>
                        <p className="font-['Inter',sans-serif] text-[14px] leading-[1.6] text-[#5a6b5e]">
                          {event.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* End cap */}
              <div className="absolute left-[-5px] bottom-0 w-[12px] h-[12px] rounded-full bg-[#0f4e28] opacity-50" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
