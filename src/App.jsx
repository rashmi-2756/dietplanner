import { useState, useEffect, useRef } from "react";
import Groq from "groq-sdk";

// ─── BMI Calculator Hook ───────────────────────────────────────────────────
function useBMI(height, weight) {
  const bmi = parseFloat((weight / ((height / 100) ** 2)).toFixed(1));
  let category = "";
  let desc = "";
  let markerLeft = "0%";
  let offset = 350;

  if (bmi < 18.5) {
    category = "Underweight";
    desc = "You are below the healthy weight range. Consider consulting a nutritionist to build a plan for healthy weight gain.";
    markerLeft = "8%";
    offset = 480;
  } else if (bmi < 25) {
    category = "Healthy Weight";
    desc = "You are in a healthy weight range for your height. Maintain this with a balanced diet and regular exercise.";
    markerLeft = "35%";
    offset = 350;
  } else if (bmi < 30) {
    category = "Overweight";
    desc = "You are slightly above the healthy range. A combination of dietary changes and increased activity can help.";
    markerLeft = "62%";
    offset = 200;
  } else {
    category = "Obese";
    desc = "Your BMI indicates obesity. We strongly recommend consulting a healthcare professional for a personalised plan.";
    markerLeft = "88%";
    offset = 80;
  }

  return { bmi, category, desc, markerLeft, offset };
}

// ─── Navbar ───────────────────────────────────────────────────────────────
function Navbar() {
  return (
    <nav className="bg-white/70 backdrop-blur-md sticky top-0 z-50 border-b border-white/20 shadow-[0px_4px_20px_rgba(0,0,0,0.05)]">
      <div className="flex justify-between items-center h-20 px-10 max-w-[1280px] mx-auto w-full">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[#006c49] text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>nutrition</span>
          <span className="font-bold text-xl text-[#006c49]" style={{ fontFamily: "Sora" }}>NutriAI</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a className="text-sm font-medium text-[#3c4a42] hover:text-[#006c49] transition-colors duration-300" href="#">Features</a>
          <a className="text-sm font-bold text-[#006c49] border-b-2 border-[#006c49]" href="#">Tips &amp; Tools</a>
          <a className="text-sm font-medium text-[#3c4a42] hover:text-[#006c49] transition-colors duration-300" href="#">AI Plan</a>
          <a className="text-sm font-medium text-[#3c4a42] hover:text-[#006c49] transition-colors duration-300" href="#">Community</a>
        </div>
        <div className="flex items-center gap-4">
          <button className="hidden md:block text-sm font-semibold text-[#006c49] px-4 py-2 rounded-xl hover:bg-emerald-50 transition-all">Log In</button>
          <button className="bg-[#006c49] text-white text-sm font-medium px-6 py-3 rounded-xl shadow-lg hover:scale-105 active:scale-95 transition-all">Get Started</button>
        </div>
      </div>
    </nav>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative pt-16 pb-12 px-4 md:px-10 max-w-[1280px] mx-auto overflow-hidden">
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#6ffbbe]/20 rounded-full blur-3xl -z-10"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#c3ecd7]/30 rounded-full blur-3xl -z-10"></div>
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-6">
          <span className="inline-block px-4 py-1.5 bg-emerald-50 text-[#006c49] text-xs font-semibold rounded-full tracking-wide uppercase">Clinical Intelligence</span>
          <h1 className="text-4xl md:text-5xl font-bold text-[#141b2b] leading-tight" style={{ fontFamily: "Sora" }}>
            Master Your Health with{" "}
            <span className="text-gradient-primary">Precision Tools</span>
          </h1>
          <p className="text-lg text-[#3c4a42] max-w-xl" style={{ fontFamily: "Inter" }}>
            Unlock science-backed insights and interactive calculators designed to simplify your wellness journey. Empower your lifestyle with NutriAI's clinical-grade resources.
          </p>
        </div>
        <div className="relative flex justify-center items-center">
          <div className="w-full aspect-square max-w-[480px] rounded-3xl overflow-hidden glass-card p-4 shadow-xl border border-white/50">
            <img
              className="w-full h-full object-cover rounded-2xl"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZlVU5ZtkryfNa1qdDJfWR27Ee3JmRMuLLflZbavI5FnzmVRkgnye1mRDYwWfakf8Tbnw0pkK_HQ4YJSM_pjmk0hWjHDW5ZBucdGepeW2Sn2qv-oV3wDa7bCXwiBStvmQnfB96TsMGUjlNZai0Cjm1cvs4xK4IzDWucdN7Q3h39CRkjveXGhn0nNmEv_m1ZM9pqQ7FK1bK9t83vO4mvHWi0BSHpWRb-Z9R_Qb3td9kg2zjhF7vjo5LTSIih53W_m6ZP5tTydx0Cvo"
              alt="DNA helix and vitamin molecules in a minimalist laboratory"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── BMI Calculator Section ───────────────────────────────────────────────
function BMICalculator() {
  const [height, setHeight] = useState(175);
  const [weight, setWeight] = useState(70);
  const { bmi, category, desc, markerLeft, offset } = useBMI(height, weight);

  return (
    <section className="py-12 px-4 md:px-10 max-w-[1280px] mx-auto">
      <div className="glass-card rounded-[32px] p-8 md:p-12 shadow-xl border border-white/40">
        <div className="grid md:grid-cols-5 gap-12">
          {/* Controls */}
          <div className="md:col-span-2 space-y-8">
            <div>
              <h2 className="text-3xl font-semibold text-[#141b2b] mb-4" style={{ fontFamily: "Sora" }}>BMI Calculator</h2>
              <p className="text-sm text-[#3c4a42]">Quickly assess your Body Mass Index to understand your weight status relative to your height.</p>
            </div>
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-[#141b2b]">Height (cm)</label>
                  <span className="text-lg font-semibold text-[#006c49]">{height} cm</span>
                </div>
                <input className="bmi-slider w-full h-2 bg-[#c3ecd7] rounded-lg appearance-none cursor-pointer" type="range" min="100" max="220" value={height} onChange={e => setHeight(Number(e.target.value))} />
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-[#141b2b]">Weight (kg)</label>
                  <span className="text-lg font-semibold text-[#006c49]">{weight} kg</span>
                </div>
                <input className="bmi-slider w-full h-2 bg-[#c3ecd7] rounded-lg appearance-none cursor-pointer" type="range" min="30" max="150" value={weight} onChange={e => setWeight(Number(e.target.value))} />
              </div>
            </div>
          </div>
          {/* Result */}
          <div className="md:col-span-3 bg-[#f1f3ff]/50 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-6 border border-[#bbcabf]/30">
            <div className="relative w-48 h-48 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle className="text-[#bbcabf]/20" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeWidth="12"></circle>
                <circle className="text-[#006c49] transition-all duration-500 ease-out" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeDasharray="552.92" strokeDashoffset={offset} strokeWidth="12"></circle>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-[#141b2b]" style={{ fontFamily: "Sora" }}>{bmi}</span>
                <span className="text-xs font-semibold text-[#3c4a42] uppercase tracking-widest">BMI Score</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-xl font-semibold text-[#006c49]" style={{ fontFamily: "Sora" }}>{category}</div>
              <p className="text-sm text-[#3c4a42] max-w-sm">{desc}</p>
            </div>
            <div className="w-full h-2 bg-gradient-to-r from-blue-400 via-emerald-400 to-red-400 rounded-full relative overflow-hidden">
              <div className="absolute top-0 bottom-0 w-1 bg-[#141b2b] transition-all duration-300 shadow-[0_0_10px_rgba(0,0,0,0.5)]" style={{ left: markerLeft }}></div>
            </div>
            <div className="w-full flex justify-between text-[10px] font-semibold text-[#3c4a42] uppercase">
              <span>Underweight</span><span>Normal</span><span>Overweight</span><span>Obese</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Health Tips Bento Grid ───────────────────────────────────────────────
function HealthTips() {
  return (
    <section className="py-20 px-4 md:px-10 max-w-[1280px] mx-auto">
      <div className="flex flex-col items-center text-center mb-12 space-y-4">
        <h2 className="text-3xl font-semibold text-[#141b2b]" style={{ fontFamily: "Sora" }}>Science-Backed Wellness Tips</h2>
        <p className="text-base text-[#3c4a42] max-w-2xl">Small changes lead to major breakthroughs. Explore our daily recommendations for a holistic lifestyle upgrade.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6">
        {/* Big card — Nutrition */}
        <div className="md:col-span-2 md:row-span-2 glass-card rounded-[24px] overflow-hidden group hover:shadow-2xl transition-all duration-500 flex flex-col">
          <div className="h-64 relative overflow-hidden">
            <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdcuA3HkZXPUqrLvPqRp3THxCCm_7cAAtHIfPuIpnbuWgAK0KHmrMBwf6qt-YxTJwz1HeiwH2Q1a6N9UW1Y-9aHs4MQzyf1jxOl2VEQdGkojFzwiEpCBSm9SQEFOyEDyNWhKybdWRNzoxKP5fbc7CkParpg_bAcxOh7OWC_IRPLfccwCfbs-blnCrRJbk3faYHXUNHnUC_IyroFotgZIAcH1yFZZM-_n9p7Ah_dch39xHFSa4JZrVD_EJbsg4o8oKnqbscPCwVr_U"
              alt="Mediterranean salad bowl" />
            <div className="absolute top-4 left-4 bg-[#006c49] text-white px-3 py-1 rounded-full text-sm font-semibold">Nutrition</div>
          </div>
          <div className="p-8 space-y-4 flex-grow">
            <h3 className="text-2xl font-semibold text-[#141b2b]" style={{ fontFamily: "Sora" }}>Macro-Balanced Dieting</h3>
            <p className="text-sm text-[#3c4a42] leading-relaxed">Learn how to balance protein, healthy fats, and complex carbohydrates to maintain steady energy levels and muscle synthesis throughout the day.</p>
            <ul className="space-y-2 pt-2">
              <li className="flex items-center gap-2 text-[#141b2b]">
                <span className="material-symbols-outlined text-[#006c49] text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                <span className="text-sm">Aim for 0.8g protein per kg of bodyweight</span>
              </li>
              <li className="flex items-center gap-2 text-[#141b2b]">
                <span className="material-symbols-outlined text-[#006c49] text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                <span className="text-sm">Prioritize fiber-rich whole foods</span>
              </li>
            </ul>
          </div>
        </div>
        {/* Hydration */}
        <div className="md:col-span-2 glass-card rounded-[24px] p-8 flex items-center gap-6 group hover:border-emerald-200 transition-all">
          <div className="w-20 h-20 shrink-0 bg-[#c3ecd7]/30 rounded-2xl flex items-center justify-center">
            <span className="material-symbols-outlined text-[#006c49] text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>water_drop</span>
          </div>
          <div className="space-y-1">
            <h3 className="text-xl font-semibold text-[#141b2b]" style={{ fontFamily: "Sora" }}>Hydration Logic</h3>
            <p className="text-sm text-[#3c4a42]">Drink 500ml of water immediately after waking up to jumpstart your metabolic rate and cognitive function.</p>
          </div>
        </div>
        {/* Sleep */}
        <div className="glass-card rounded-[24px] p-6 group hover:bg-[#00422b] hover:text-white transition-all duration-300">
          <div className="mb-4 w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center group-hover:bg-white/20 transition-all">
            <span className="material-symbols-outlined text-[#006c49] text-2xl group-hover:text-white" style={{ fontVariationSettings: "'FILL' 1" }}>bedtime</span>
          </div>
          <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: "Sora" }}>Sleep Hygiene</h3>
          <p className="text-sm text-[#3c4a42] group-hover:text-white/80">Maintain a consistent 18°C temperature in your bedroom for optimal REM cycles.</p>
        </div>
        {/* Lifestyle */}
        <div className="glass-card rounded-[24px] p-6 group hover:bg-[#416656] transition-all duration-300">
          <div className="mb-4 w-12 h-12 bg-[#c3ecd7]/30 rounded-xl flex items-center justify-center group-hover:bg-white/20 transition-all">
            <span className="material-symbols-outlined text-[#416656] text-2xl group-hover:text-white" style={{ fontVariationSettings: "'FILL' 1" }}>self_improvement</span>
          </div>
          <h3 className="text-lg font-semibold mb-2 group-hover:text-white" style={{ fontFamily: "Sora" }}>Active Rest</h3>
          <p className="text-sm text-[#3c4a42] group-hover:text-white/80">Low-intensity movement like walking reduces cortisol levels better than total rest.</p>
        </div>
      </div>
    </section>
  );
}

// ─── FAQ Accordion ────────────────────────────────────────────────────────
const faqs = [
  {
    q: "How often should I recalculate my BMI?",
    a: "We recommend recalculating your BMI every 4–6 weeks as you progress through your fitness or nutrition plan. This allows enough time for measurable physiological changes to occur while keeping your plan aligned with your current body composition.",
  },
  {
    q: "Is BMI accurate for athletes?",
    a: "BMI is a screening tool, not a diagnostic one. Since it doesn't distinguish between muscle mass and fat, highly muscular individuals or athletes may receive an 'overweight' classification despite having low body fat. In these cases, we recommend body fat percentage tracking.",
  },
  {
    q: "What is the best time to eat protein?",
    a: "Distributing protein intake evenly across meals (every 3–4 hours) maximises muscle protein synthesis. A serving of 25–40g within 2 hours post-workout is especially beneficial for recovery and muscle growth.",
  },
  {
    q: "How does NutriAI generate diet plans?",
    a: "NutriAI uses a large-language AI model (Llama 3.3 70B) combined with clinical nutrition guidelines. It takes your personal details — age, weight, goal, activity level, and dietary preference — to generate a fully personalised, science-backed meal plan.",
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <section className="py-20 bg-[#f1f3ff] px-4 md:px-10">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold text-[#141b2b] mb-4" style={{ fontFamily: "Sora" }}>Frequently Asked Questions</h2>
          <p className="text-base text-[#3c4a42]">Expert answers to common nutritional and fitness queries.</p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className={`glass-card rounded-2xl border border-[#bbcabf]/20 overflow-hidden ${openIndex === i ? "active" : ""}`}>
              <button
                className="w-full px-8 py-6 flex justify-between items-center text-left focus:outline-none"
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
              >
                <span className="font-semibold text-[#141b2b]" style={{ fontFamily: "Sora" }}>{faq.q}</span>
                <span className={`material-symbols-outlined chevron-icon transition-transform duration-300 ${openIndex === i ? "rotate-180" : ""}`}>expand_more</span>
              </button>
              <div className={`accordion-content px-8 ${openIndex === i ? "pb-6" : ""}`} style={{ maxHeight: openIndex === i ? "200px" : "0" }}>
                <p className="text-sm text-[#3c4a42]">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── AI Diet Planner Section ──────────────────────────────────────────────
function AIDietPlanner() {
  const [dietPlan, setDietPlan] = useState("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    age: "20",
    weight: "69",
    goal: "Muscle Gain",
    country: "India",
    activity: "Gym 5 days per week",
    diet: "Vegetarian",
  });
  const outputRef = useRef(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const generateDietPlan = async () => {
    setLoading(true);
    setDietPlan("");
    try {
      const groq = new Groq({
        apiKey: import.meta.env.VITE_GROQ_API_KEY,
        dangerouslyAllowBrowser: true,
      });
      const chatCompletion = await groq.chat.completions.create({
        messages: [
          {
            role: "user",
            content: `Generate a healthy ${form.diet} diet plan.

Details:
- Age: ${form.age}
- Weight: ${form.weight} kg
- Goal: ${form.goal}
- Country: ${form.country}
- Activity Level: ${form.activity}

Provide:
1. Daily calorie target
2. Macronutrients
3. Breakfast
4. Lunch
5. Evening Snack
6. Pre-Workout Meal
7. Post-Workout Meal
8. Dinner
9. Hydration Tips`,
          },
        ],
        model: "llama-3.3-70b-versatile",
      });
      setDietPlan(chatCompletion.choices[0]?.message?.content || "No response received.");
    } catch (error) {
      console.error(error);
      setDietPlan("Error generating diet plan. Please check your API key.");
    }
    setLoading(false);
  };

  useEffect(() => {
    if (dietPlan && outputRef.current) {
      outputRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [dietPlan]);

  const goals = ["Muscle Gain", "Weight Loss", "Maintain Weight", "Endurance", "Flexibility"];
  const diets = ["Vegetarian", "Vegan", "Non-Vegetarian", "Keto", "Mediterranean"];
  const activities = ["Sedentary", "Light exercise 1-2 days/week", "Gym 3 days per week", "Gym 5 days per week", "Athlete (daily training)"];

  return (
    <section className="py-20 px-4 md:px-10 max-w-[1280px] mx-auto">
      <div className="flex flex-col items-center text-center mb-12 space-y-4">
        <span className="inline-block px-4 py-1.5 bg-emerald-50 text-[#006c49] text-xs font-semibold rounded-full tracking-wide uppercase">Powered by Llama 3.3</span>
        <h2 className="text-3xl font-semibold text-[#141b2b]" style={{ fontFamily: "Sora" }}>AI-Generated Diet Plan</h2>
        <p className="text-base text-[#3c4a42] max-w-2xl">Fill in your details and let NutriAI craft a personalised, science-backed meal plan tailored to your goals.</p>
      </div>
      <div className="glass-card rounded-[32px] p-8 md:p-12 shadow-xl border border-white/40 max-w-3xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          {/* Age */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#141b2b]">Age</label>
            <input name="age" value={form.age} onChange={handleChange} type="number" min="10" max="100"
              className="w-full rounded-xl border border-[#bbcabf] bg-white/80 px-4 py-3 text-sm text-[#141b2b] focus:outline-none focus:ring-2 focus:ring-[#006c49]" />
          </div>
          {/* Weight */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#141b2b]">Weight (kg)</label>
            <input name="weight" value={form.weight} onChange={handleChange} type="number" min="20" max="200"
              className="w-full rounded-xl border border-[#bbcabf] bg-white/80 px-4 py-3 text-sm text-[#141b2b] focus:outline-none focus:ring-2 focus:ring-[#006c49]" />
          </div>
          {/* Country */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#141b2b]">Country</label>
            <input name="country" value={form.country} onChange={handleChange} type="text"
              className="w-full rounded-xl border border-[#bbcabf] bg-white/80 px-4 py-3 text-sm text-[#141b2b] focus:outline-none focus:ring-2 focus:ring-[#006c49]" />
          </div>
          {/* Diet Type */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#141b2b]">Diet Type</label>
            <select name="diet" value={form.diet} onChange={handleChange}
              className="w-full rounded-xl border border-[#bbcabf] bg-white/80 px-4 py-3 text-sm text-[#141b2b] focus:outline-none focus:ring-2 focus:ring-[#006c49]">
              {diets.map(d => <option key={d}>{d}</option>)}
            </select>
          </div>
          {/* Goal */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#141b2b]">Goal</label>
            <select name="goal" value={form.goal} onChange={handleChange}
              className="w-full rounded-xl border border-[#bbcabf] bg-white/80 px-4 py-3 text-sm text-[#141b2b] focus:outline-none focus:ring-2 focus:ring-[#006c49]">
              {goals.map(g => <option key={g}>{g}</option>)}
            </select>
          </div>
          {/* Activity */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#141b2b]">Activity Level</label>
            <select name="activity" value={form.activity} onChange={handleChange}
              className="w-full rounded-xl border border-[#bbcabf] bg-white/80 px-4 py-3 text-sm text-[#141b2b] focus:outline-none focus:ring-2 focus:ring-[#006c49]">
              {activities.map(a => <option key={a}>{a}</option>)}
            </select>
          </div>
        </div>
        <button
          onClick={generateDietPlan}
          disabled={loading}
          className="w-full bg-[#006c49] text-white font-semibold py-4 rounded-xl shadow-lg hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
              </svg>
              Generating your plan…
            </>
          ) : (
            <>
              <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
              Generate My Diet Plan
            </>
          )}
        </button>
      </div>

      {/* Output */}
      {dietPlan && (
        <div ref={outputRef} className="mt-10 max-w-3xl mx-auto glass-card rounded-[24px] p-8 shadow-lg border border-white/40">
          <div className="flex items-center gap-3 mb-6">
            <span className="material-symbols-outlined text-[#006c49] text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>restaurant_menu</span>
            <h3 className="text-xl font-semibold text-[#141b2b]" style={{ fontFamily: "Sora" }}>Your Personalised Plan</h3>
          </div>
          <pre className="whitespace-pre-wrap text-sm text-[#3c4a42] leading-relaxed font-sans">{dietPlan}</pre>
        </div>
      )}
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="bg-[#141b2b] text-white py-12 px-4 md:px-10">
      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[#4edea3] text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>nutrition</span>
          <span className="font-bold text-lg text-white" style={{ fontFamily: "Sora" }}>NutriAI</span>
        </div>
        <p className="text-sm text-[#9ca3af] text-center">
          © 2026 NutriAI. Built with React &amp; Groq AI. Not a substitute for professional medical advice.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-sm text-[#9ca3af] hover:text-[#4edea3] transition-colors">Privacy</a>
          <a href="#" className="text-sm text-[#9ca3af] hover:text-[#4edea3] transition-colors">Terms</a>
          <a href="#" className="text-sm text-[#9ca3af] hover:text-[#4edea3] transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}

// ─── Root App ─────────────────────────────────────────────────────────────
function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="relative flex-grow">
        <Hero />
        <BMICalculator />
        <HealthTips />
        <AIDietPlanner />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;
