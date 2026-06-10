import React, { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Activity, Flame, HeartPulse, Scale, PersonStanding, Droplets, Heart, Apple } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const AnimatedNumber = ({ value, format = true }: { value: number, format?: boolean }) => {
  const nodeRef = useRef<HTMLSpanElement>(null);
  
  useEffect(() => {
    if (!nodeRef.current) return;
    const obj = { val: parseFloat(nodeRef.current.innerText.replace(/,/g, '')) || 0 };
    gsap.to(obj, {
      val: value,
      duration: 0.6,
      ease: "power3.out",
      onUpdate: () => {
        if (nodeRef.current) {
          nodeRef.current.innerText = format ? Math.round(obj.val).toLocaleString() : Math.round(obj.val).toString();
        }
      }
    });
  }, [value, format]);

  return <span ref={nodeRef}>{format ? value.toLocaleString() : value}</span>;
};

const AnimatedFloat = ({ value }: { value: string }) => {
  const nodeRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!nodeRef.current) return;
    const obj = { val: parseFloat(nodeRef.current.innerText) || 0 };
    gsap.to(obj, {
      val: parseFloat(value),
      duration: 0.6,
      ease: "power3.out",
      onUpdate: () => {
        if (nodeRef.current) {
          nodeRef.current.innerText = obj.val.toFixed(1);
        }
      }
    });
  }, [value]);
  return <span ref={nodeRef}>{value}</span>;
};

export function HealthCalculator() {
  const sectionRef = useRef<HTMLElement>(null);
  
  // State
  const [gender, setGender] = useState<"male" | "female">("female");
  const [age, setAge] = useState(30);
  const [weight, setWeight] = useState(65); // kg
  const [height, setHeight] = useState(165); // cm
  const [activityMultiplier, setActivityMultiplier] = useState(1.375);

  const activities = [
    { label: "Sedentary", desc: "Little/no exercise", value: 1.2 },
    { label: "Light", desc: "1-3 days/week", value: 1.375 },
    { label: "Moderate", desc: "3-5 days/week", value: 1.55 },
    { label: "Active", desc: "6-7 days/week", value: 1.725 },
    { label: "Very Active", desc: "Physical job", value: 1.9 },
  ];

  // Calculations (Mifflin-St Jeor)
  const calculateBMR = () => {
    let bmr = 10 * weight + 6.25 * height - 5 * age;
    bmr += gender === "male" ? 5 : -161;
    return Math.round(bmr);
  };

  const bmr = calculateBMR();
  const tdee = Math.round(bmr * activityMultiplier);
  const weightLoss = tdee - 500;
  const weightGain = tdee + 500;

  // BMI Calculation
  const bmiValue = (weight / Math.pow(height / 100, 2));
  const bmi = bmiValue.toFixed(1);
  let bmiCategory = "Normal";
  if (bmiValue < 18.5) bmiCategory = "Underweight";
  else if (bmiValue >= 25 && bmiValue < 30) bmiCategory = "Overweight";
  else if (bmiValue >= 30) bmiCategory = "Obese";

  // Water Calculation (approx 35ml per kg, plus extra for activity)
  const baseWaterLiters = (weight * 35) / 1000;
  const extraWater = (activityMultiplier - 1.2) * 2; 
  const totalWater = (baseWaterLiters + extraWater).toFixed(1);

  // Heart Rate Zones
  const maxHR = 220 - age;
  const yogaHR = `${Math.round(maxHR * 0.5)} - ${Math.round(maxHR * 0.6)}`;
  const cardioHR = `${Math.round(maxHR * 0.7)} - ${Math.round(maxHR * 0.85)}`;

  // Macros (50% Carbs, 20% Protein, 30% Fat based on TDEE)
  const protein = Math.round((tdee * 0.20) / 4);
  const carbs = Math.round((tdee * 0.50) / 4);
  const fat = Math.round((tdee * 0.30) / 9);

  // Animations
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      }
    });

    tl.fromTo(".calc-label", 
      { opacity: 0, y: 15 }, 
      { opacity: 1, y: 0, duration: 0.6 }
    )
    .fromTo(".calc-heading",
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
      "-=0.4"
    )
    .fromTo(".calc-card",
      { opacity: 0, y: 40, filter: "blur(8px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 1, stagger: 0.2, ease: "power3.out" },
      "-=0.4"
    );
  }, { scope: sectionRef });

  return (
    <section id="health" ref={sectionRef} className="py-24 px-6 sm:px-8 bg-white relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#eaf2ee] rounded-full blur-[120px] opacity-60 pointer-events-none transform translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#dcedf5] rounded-full blur-[100px] opacity-40 pointer-events-none transform -translate-x-1/3 translate-y-1/3" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="calc-label inline-block text-[#619db0] font-['Inter',sans-serif] text-sm tracking-[0.12em] uppercase mb-4 opacity-0">
            Vitality Metrics
          </span>
          <h2 className="calc-heading font-['Instrument_Serif',serif] text-[42px] md:text-[52px] leading-[1.05] tracking-[-0.5px] text-[#0f4e28] opacity-0">
            Health & Energy Calculator
          </h2>
          <p className="calc-heading font-['Inter',sans-serif] text-[17px] text-[#5a6b5e] max-w-2xl mx-auto mt-4 opacity-0">
            Understand your body's daily energy needs to better align your nutrition with your lifestyle and practice.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Input Panel */}
          <div className="calc-card lg:col-span-7 bg-white/60 backdrop-blur-xl border border-[rgba(15,78,40,0.08)] shadow-[0_20px_40px_-12px_rgba(0,0,0,0.05)] rounded-[32px] p-8 md:p-10 opacity-0">
            <h3 className="font-['Instrument_Serif',serif] text-[28px] text-[#0f4e28] mb-8 flex items-center gap-3">
              <PersonStanding className="w-6 h-6 text-[#619db0]" />
              Your Profile
            </h3>

            {/* Gender Toggle */}
            <div className="mb-8">
              <label className="block font-['Inter',sans-serif] text-[13px] font-semibold tracking-wider uppercase text-[#5a6b5e] mb-3">
                Biological Sex
              </label>
              <div className="flex bg-[#f7f4ef] rounded-full p-1 border border-[rgba(15,78,40,0.05)]">
                <button
                  onClick={() => setGender("female")}
                  className={`flex-1 py-2.5 rounded-full font-['Inter',sans-serif] text-[15px] transition-all duration-300 active:scale-95 ${gender === 'female' ? 'bg-white shadow-sm text-[#0f4e28] font-medium' : 'text-[#5a6b5e] hover:text-[#0f4e28]'}`}
                >
                  Female
                </button>
                <button
                  onClick={() => setGender("male")}
                  className={`flex-1 py-2.5 rounded-full font-['Inter',sans-serif] text-[15px] transition-all duration-300 active:scale-95 ${gender === 'male' ? 'bg-white shadow-sm text-[#0f4e28] font-medium' : 'text-[#5a6b5e] hover:text-[#0f4e28]'}`}
                >
                  Male
                </button>
              </div>
            </div>

            {/* Sliders Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
              {/* Age */}
              <div className="group">
                <div className="flex justify-between items-end mb-3">
                  <label className="font-['Inter',sans-serif] text-[13px] font-semibold tracking-wider uppercase text-[#5a6b5e] group-hover:text-[#0f4e28] transition-colors">Age</label>
                  <span className="font-['Instrument_Serif',serif] text-[24px] text-[#0f4e28]"><AnimatedNumber value={age} format={false} /> <span className="text-[16px] text-[#619db0] font-['Inter',sans-serif]">yrs</span></span>
                </div>
                <input 
                  type="range" min="15" max="100" value={age} onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full h-1.5 bg-[#d4e8d8] rounded-lg appearance-none cursor-pointer accent-[#0f4e28] hover:accent-[#1a6e3a] transition-all"
                />
              </div>
              
              {/* Height */}
              <div className="group">
                <div className="flex justify-between items-end mb-3">
                  <label className="font-['Inter',sans-serif] text-[13px] font-semibold tracking-wider uppercase text-[#5a6b5e] group-hover:text-[#0f4e28] transition-colors">Height</label>
                  <span className="font-['Instrument_Serif',serif] text-[24px] text-[#0f4e28]"><AnimatedNumber value={height} format={false} /> <span className="text-[16px] text-[#619db0] font-['Inter',sans-serif]">cm</span></span>
                </div>
                <input 
                  type="range" min="120" max="220" value={height} onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full h-1.5 bg-[#d4e8d8] rounded-lg appearance-none cursor-pointer accent-[#0f4e28] hover:accent-[#1a6e3a] transition-all"
                />
              </div>

              {/* Weight */}
              <div className="sm:col-span-2 group">
                <div className="flex justify-between items-end mb-3">
                  <label className="font-['Inter',sans-serif] text-[13px] font-semibold tracking-wider uppercase text-[#5a6b5e] group-hover:text-[#0f4e28] transition-colors">Weight</label>
                  <span className="font-['Instrument_Serif',serif] text-[24px] text-[#0f4e28]"><AnimatedNumber value={weight} format={false} /> <span className="text-[16px] text-[#619db0] font-['Inter',sans-serif]">kg</span></span>
                </div>
                <input 
                  type="range" min="30" max="150" value={weight} onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full h-1.5 bg-[#d4e8d8] rounded-lg appearance-none cursor-pointer accent-[#0f4e28] hover:accent-[#1a6e3a] transition-all"
                />
              </div>
            </div>

            {/* Activity Level */}
            <div>
              <label className="block font-['Inter',sans-serif] text-[13px] font-semibold tracking-wider uppercase text-[#5a6b5e] mb-4">
                Weekly Activity Level
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
                {activities.map((act) => (
                  <button
                    key={act.label}
                    onClick={() => setActivityMultiplier(act.value)}
                    className={`flex flex-col items-center text-center p-3 rounded-2xl border transition-all duration-300 active:scale-95 ${
                      activityMultiplier === act.value 
                      ? 'bg-[#0f4e28] border-[#0f4e28] text-white shadow-md transform -translate-y-1' 
                      : 'bg-white border-[#eaf2ee] text-[#5a6b5e] hover:border-[#619db0] hover:bg-[#f7f4ef] hover:-translate-y-0.5'
                    }`}
                  >
                    <span className="font-['Inter',sans-serif] text-[13px] font-medium mb-1">{act.label}</span>
                    <span className={`font-['Inter',sans-serif] text-[10px] ${activityMultiplier === act.value ? 'text-[#8cc5a8]' : 'text-[#889d90]'}`}>{act.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="calc-card lg:col-span-5 bg-[#0f4e28] text-white rounded-[32px] p-6 md:p-8 relative overflow-hidden shadow-[0_24px_48px_-12px_rgba(15,78,40,0.4)] opacity-0 h-full flex flex-col">
            {/* Background flourish */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3 pointer-events-none" />
            
            <h3 className="font-['Instrument_Serif',serif] text-[28px] mb-6 relative z-10">Your Results</h3>

            <div className="space-y-4 flex-1 relative z-10">
              {/* BMR */}
              <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-5 transition-all hover:bg-white/15">
                <div className="flex items-center gap-3 mb-1 text-[#8cc5a8]">
                  <HeartPulse className="w-4 h-4" />
                  <span className="font-['Inter',sans-serif] text-[12px] font-semibold tracking-wider uppercase">Basal Metabolic Rate</span>
                </div>
                <div className="flex items-end gap-2">
                  <span className="font-['Instrument_Serif',serif] text-[36px] leading-none"><AnimatedNumber value={bmr} /></span>
                  <span className="font-['Inter',sans-serif] text-[13px] text-white/70 mb-1">kcal / day</span>
                </div>
                <p className="font-['Inter',sans-serif] text-[12px] text-white/60 mt-1">
                  Calories burned at absolute rest.
                </p>
              </div>

              {/* TDEE */}
              <div className="bg-white border border-white rounded-2xl p-5 shadow-[0_8px_24px_rgba(0,0,0,0.1)] transition-all transform hover:-translate-y-1">
                <div className="flex items-center gap-3 mb-1 text-[#619db0]">
                  <Activity className="w-4 h-4" />
                  <span className="font-['Inter',sans-serif] text-[12px] font-semibold tracking-wider uppercase text-[#0f4e28]">Maintenance (TDEE)</span>
                </div>
                <div className="flex items-end gap-2 text-[#0f4e28]">
                  <span className="font-['Instrument_Serif',serif] text-[36px] leading-none"><AnimatedNumber value={tdee} /></span>
                  <span className="font-['Inter',sans-serif] text-[13px] text-[#5a6b5e] mb-1">kcal / day</span>
                </div>
                <p className="font-['Inter',sans-serif] text-[12px] text-[#5a6b5e] mt-1">
                  Daily calories needed to maintain your current weight.
                </p>
              </div>
            </div>

            {/* Expanded Health Metrics */}
            <div className="mt-6 pt-5 border-t border-white/10 relative z-10">
              
              {/* Macros */}
              <div className="mb-4">
                <div className="flex items-center gap-2 text-[#8cc5a8] mb-3">
                  <Apple className="w-3.5 h-3.5" />
                  <span className="font-['Inter',sans-serif] text-[11px] tracking-[0.1em] uppercase">Daily Nutrition Target</span>
                </div>
                <div className="bg-white/5 rounded-2xl p-4 grid grid-cols-3 gap-2 text-center divide-x divide-white/10">
                  <div className="hover:bg-white/5 rounded-xl transition-colors cursor-default py-1">
                    <div className="font-['Instrument_Serif',serif] text-[24px] text-white"><AnimatedNumber value={protein} format={false} /><span className="text-[12px] font-['Inter',sans-serif] text-white/50 ml-1">g</span></div>
                    <div className="font-['Inter',sans-serif] text-[11px] text-[#8cc5a8] transition-colors">Protein</div>
                  </div>
                  <div className="hover:bg-white/5 rounded-xl transition-colors cursor-default py-1">
                    <div className="font-['Instrument_Serif',serif] text-[24px] text-white"><AnimatedNumber value={carbs} format={false} /><span className="text-[12px] font-['Inter',sans-serif] text-white/50 ml-1">g</span></div>
                    <div className="font-['Inter',sans-serif] text-[11px] text-[#8cc5a8] transition-colors">Carbs</div>
                  </div>
                  <div className="hover:bg-white/5 rounded-xl transition-colors cursor-default py-1">
                    <div className="font-['Instrument_Serif',serif] text-[24px] text-white"><AnimatedNumber value={fat} format={false} /><span className="text-[12px] font-['Inter',sans-serif] text-white/50 ml-1">g</span></div>
                    <div className="font-['Inter',sans-serif] text-[11px] text-[#8cc5a8] transition-colors">Fat</div>
                  </div>
                </div>
              </div>

              {/* Grid Metrics */}
              <div className="grid grid-cols-2 gap-3">
                
                {/* Heart Rate */}
                <div className="bg-white/5 rounded-xl p-3 row-span-2 flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-white/80 mb-2">
                    <Heart className="w-3.5 h-3.5 text-[#ff8a8a]" />
                    <span className="font-['Inter',sans-serif] text-[12px]">Target Heart Rate</span>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <div className="text-[10px] text-white/50 uppercase tracking-wider mb-0.5">Yoga & Recovery</div>
                      <span className="font-['Instrument_Serif',serif] text-[20px]">{yogaHR} <span className="text-[11px] text-white/50 font-['Inter',sans-serif]">bpm</span></span>
                    </div>
                    <div className="h-px bg-white/10 w-full" />
                    <div>
                      <div className="text-[10px] text-white/50 uppercase tracking-wider mb-0.5">Active Cardio</div>
                      <span className="font-['Instrument_Serif',serif] text-[20px]">{cardioHR} <span className="text-[11px] text-white/50 font-['Inter',sans-serif]">bpm</span></span>
                    </div>
                  </div>
                </div>

                {/* BMI */}
                <div className="bg-white/5 rounded-xl p-3 hover:bg-white/10 transition-colors">
                  <div className="flex items-center gap-2 text-white/80 mb-1">
                    <PersonStanding className="w-3.5 h-3.5" />
                    <span className="font-['Inter',sans-serif] text-[12px]">BMI</span>
                  </div>
                  <div className="flex flex-col gap-0">
                    <span className="font-['Instrument_Serif',serif] text-[20px]"><AnimatedFloat value={bmi} /></span>
                    <span className="text-[10px] text-[#8cc5a8] font-['Inter',sans-serif] uppercase tracking-wider">{bmiCategory}</span>
                  </div>
                </div>
                
                {/* Daily Water */}
                <div className="bg-white/5 rounded-xl p-3 hover:bg-white/10 transition-colors">
                  <div className="flex items-center gap-2 text-white/80 mb-1">
                    <Droplets className="w-3.5 h-3.5 text-[#619db0]" />
                    <span className="font-['Inter',sans-serif] text-[12px]">Daily Water</span>
                  </div>
                  <span className="font-['Instrument_Serif',serif] text-[20px]"><AnimatedFloat value={totalWater} /> <span className="text-[12px] text-white/50 font-['Inter',sans-serif]">Liters</span></span>
                </div>

              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
