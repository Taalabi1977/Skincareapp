import React, { useState, useEffect } from 'react';

// Skin Analysis App - Luxury Spa Aesthetic
const SkinAnalysisApp = () => {
  const [currentModule, setCurrentModule] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);

  // Survey Data Structure
  const surveyData = [
    {
      title: "Basic Profile",
      icon: "👤",
      questions: [
        {
          id: "q1_age",
          question: "What is your age range?",
          type: "single",
          options: ["Under 18", "18-25", "26-35", "36-45", "46-55", "56+"]
        },
        {
          id: "q2_skin_tone",
          question: "What is your skin tone?",
          subtitle: "This helps us recommend appropriate products for hyperpigmentation and sun protection",
          type: "single",
          options: [
            { label: "Fair", desc: "Burns easily, rarely tans (Fitzpatrick I-II)", color: "#FDEBD0" },
            { label: "Light to Medium", desc: "Burns moderately, tans gradually (Fitzpatrick III-IV)", color: "#E5BE97" },
            { label: "Tan to Deep", desc: "Rarely burns, tans easily (Fitzpatrick V-VI)", color: "#A0785D" }
          ],
          hasColorSwatches: true
        },
        {
          id: "q3_gender",
          question: "What is your gender identity?",
          subtitle: "Helps account for hormonal differences",
          type: "single",
          options: ["Female", "Male", "Non-binary/Other", "Prefer not to say"]
        },
        {
          id: "q4_pregnancy",
          question: "Are you currently pregnant, breastfeeding, or trying to conceive?",
          subtitle: "Critical for ingredient safety",
          type: "single",
          options: ["Yes, currently pregnant", "Yes, currently breastfeeding", "Yes, trying to conceive", "No", "Prefer not to say"],
          warning: "If YES → We'll exclude retinoids, high-dose salicylic acid, hydroquinone, and certain essential oils from your recommendations"
        }
      ]
    },
    {
      title: "Skin Type Diagnostics",
      icon: "🔬",
      questions: [
        {
          id: "q5_midday",
          question: "The Mid-Day Check: By 3 PM (without touching your face since morning), how does your skin look and feel?",
          type: "single",
          options: [
            { label: "The Oil Slick", desc: "Shiny all over, especially forehead and cheeks", icon: "💧" },
            { label: "The Desert", desc: "Tight, rough, or flaky; uncomfortable", icon: "🏜️" },
            { label: "The Thirsty One", desc: "Oily on surface but feels tight underneath (dehydrated)", icon: "🥤" },
            { label: "The Hybrid", desc: "Shiny T-zone but dry/normal cheeks", icon: "⚖️" },
            { label: "The Balanced", desc: "Comfortable, no extreme oil or dryness", icon: "✨" },
            { label: "The Reactive", desc: "Redness, stinging, or irritation is the main issue", icon: "🔴" }
          ],
          hasIcons: true
        },
        {
          id: "q6_post_cleanse",
          question: "After washing with a gentle cleanser (no products), how does your skin feel after 30 minutes?",
          type: "single",
          options: [
            "Tight, dry, or visibly flaky",
            "Comfortable and soft",
            "Oily or greasy to the touch",
            "Shiny in T-zone only, comfortable elsewhere",
            "Burning, itchy, or irritated"
          ]
        },
        {
          id: "q7_blot_test",
          question: "When you blot your face with tissue at midday, what do you see?",
          type: "single",
          options: [
            "No oil, possibly some flakes",
            "Minimal, even oil transfer",
            "Significant oil from entire face",
            "Oil only from T-zone",
            "I avoid touching my face; it reacts unpredictably"
          ]
        },
        {
          id: "q8_pores",
          question: "How visible are your pores in natural lighting?",
          type: "single",
          options: [
            "Very fine, barely noticeable",
            "Small and scattered",
            "Large and visible, especially on nose and inner cheeks",
            "Large in T-zone, small elsewhere",
            "Hard to tell; redness or texture hides them"
          ]
        },
        {
          id: "q9_breakouts",
          question: "How often do you experience new breakouts?",
          type: "single",
          options: [
            "Rarely (1-2 times per month)",
            "Frequently (weekly blackheads or whiteheads)",
            "Constantly (active acne is my main concern)",
            "Cyclical (related to menstrual cycle or stress)",
            "Zone-specific only (e.g., jawline, chin, forehead)",
            "Product or stress-triggered, not constant"
          ]
        },
        {
          id: "q10_sensitivity",
          question: "How does your skin typically react to new products?",
          type: "single",
          options: [
            { label: "Resilient", desc: "Rarely any reactions" },
            { label: "Moderately Sensitive", desc: "Occasional redness or stinging" },
            { label: "Very Sensitive", desc: "Often gets red, itchy, or burns" },
            { label: "Medical Condition", desc: "Diagnosed rosacea, eczema, or psoriasis" }
          ],
          hasIcons: true
        }
      ]
    },
    {
      title: "Concerns & Conditions",
      icon: "🎯",
      questions: [
        {
          id: "q11_primary_goal",
          question: "What is your PRIMARY skin goal?",
          subtitle: "Choose the most important one",
          type: "single",
          options: [
            "Control acne and congestion",
            "Repair dryness and flaking",
            "Reduce excess oil and shine",
            "Calm redness and sensitivity",
            "Fade dark spots and hyperpigmentation",
            "Reduce fine lines and wrinkles",
            "Improve firmness and elasticity",
            "Achieve overall healthy, balanced skin"
          ]
        },
        {
          id: "q12_secondary",
          question: "What are your SECONDARY concerns?",
          subtitle: "Select up to 3",
          type: "multi",
          maxSelect: 3,
          options: [
            "Acne/breakouts",
            "Blackheads/clogged pores",
            "Dryness/flakiness",
            "Excess oil/shine",
            "Enlarged pores",
            "Fine lines/wrinkles",
            "Dark spots/uneven tone",
            "Redness/rosacea",
            "Loss of firmness/sagging",
            "Dullness/lack of radiance",
            "Under-eye concerns",
            "Texture/rough skin"
          ]
        },
        {
          id: "q13_conditions",
          question: "Do you have any diagnosed skin conditions?",
          type: "multi",
          options: [
            "Eczema/Atopic Dermatitis",
            "Rosacea",
            "Psoriasis",
            "Seborrheic Dermatitis",
            "Perioral Dermatitis",
            "Melasma",
            "Acne (diagnosed by dermatologist)",
            "None"
          ]
        },
        {
          id: "q14_allergies",
          question: "Are you allergic to or have had adverse reactions to any ingredients?",
          type: "multi",
          options: [
            "Fragrances/Parfum",
            "Essential oils",
            "Vitamin C (L-Ascorbic Acid)",
            "Retinol/Retinoids",
            "AHAs (Glycolic, Lactic Acid)",
            "BHAs (Salicylic Acid)",
            "Niacinamide",
            "Benzoyl Peroxide",
            "Sunscreen filters",
            "Silicones",
            "No known allergies"
          ]
        }
      ]
    },
    {
      title: "Lifestyle & Environment",
      icon: "🌍",
      questions: [
        {
          id: "q15_work_env",
          question: "What is your primary work environment?",
          type: "single",
          options: [
            "Indoor office with AC/heating",
            "Remote/Work from home",
            "Outdoor or field work",
            "Industrial/high-pollution environment",
            "Healthcare/lab (frequent mask-wearing)",
            "Hybrid/variable"
          ]
        },
        {
          id: "q16_sun",
          question: "How much sun exposure do you get daily?",
          type: "single",
          options: [
            "Minimal (mostly indoors, commute only)",
            "Moderate (1-2 hours outdoors)",
            "High (outdoor job or lifestyle)",
            "Variable (weekday vs weekend differs)"
          ]
        },
        {
          id: "q17_climate",
          question: "What climate do you live in most of the year?",
          type: "single",
          options: [
            "Dry/Arid (humidity below 40%)",
            "Humid/Tropical (humidity above 60%)",
            "Temperate/Mild (moderate year-round)",
            "Seasonal variation (dry winters, humid summers)",
            "High altitude or extreme conditions"
          ]
        },
        {
          id: "q18_stress",
          question: "How would you describe your daily stress level?",
          type: "single",
          options: [
            "Low — Generally relaxed",
            "Moderate — Occasional stress",
            "High — Frequent or chronic stress",
            "Variable — Stress comes in waves"
          ]
        },
        {
          id: "q19_sleep",
          question: "How much sleep do you typically get?",
          type: "single",
          options: [
            "Less than 5 hours",
            "5-7 hours",
            "7-9 hours",
            "More than 9 hours"
          ]
        },
        {
          id: "q20_screen",
          question: "How much daily screen time do you have?",
          subtitle: "Computers, phones, tablets",
          type: "single",
          options: [
            "Less than 4 hours",
            "4-8 hours",
            "More than 8 hours"
          ]
        }
      ]
    },
    {
      title: "Routine Preferences",
      icon: "⏰",
      questions: [
        {
          id: "q21_time",
          question: "How much time can you spend on MORNING skincare?",
          type: "single",
          options: [
            "Under 2 minutes (2-3 products max)",
            "2-5 minutes (4-5 products)",
            "5-10 minutes (full routine with serums)",
            "10+ minutes (I enjoy a complete ritual)"
          ]
        },
        {
          id: "q22_current",
          question: "What does your CURRENT skincare routine look like?",
          type: "single",
          options: [
            "None/Inconsistent — No routine",
            "Basic — Cleanser + moisturizer (maybe SPF)",
            "Essential — 3-4 products including 1 treatment",
            "Comprehensive — 5-7 products with serums",
            "Advanced — 8+ products, multi-step routine"
          ]
        },
        {
          id: "q23_treatments",
          question: "Are you currently using any of these treatments?",
          subtitle: "Important for avoiding over-exfoliation or interactions",
          type: "multi",
          options: [
            "Prescription retinoids (Tretinoin, Adapalene)",
            "Over-the-counter retinol",
            "Chemical peels (professional or at-home)",
            "Laser treatments",
            "Microneedling",
            "Oral acne medications (Isotretinoin/Accutane)",
            "None of the above"
          ]
        },
        {
          id: "q24_texture",
          question: "What are your preferred product textures?",
          subtitle: "Select your top preferences",
          type: "multi",
          maxSelect: 3,
          options: [
            "Lightweight gels/watery essences",
            "Silky lotions/fluid moisturizers",
            "Rich creams/balms",
            "Facial oils",
            "Foaming cleansers",
            "Cream/milk cleansers",
            "No preference"
          ]
        }
      ]
    },
    {
      title: "Values & Preferences",
      icon: "💚",
      questions: [
        {
          id: "q25_philosophy",
          question: "What is your ingredient philosophy?",
          type: "single",
          options: [
            { label: "Results-driven", desc: "Most effective actives regardless of source" },
            { label: "Natural/Organic", desc: "Plant-based, naturally-derived ingredients" },
            { label: "Hybrid", desc: "Effective actives from natural sources when possible" },
            { label: "Clean Beauty", desc: "Fragrance-free, minimal ingredients" },
            { label: "No preference", desc: "Results matter most" }
          ],
          hasIcons: true
        },
        {
          id: "q26_certifications",
          question: "Which certifications or values are important?",
          type: "multi",
          options: [
            "Halal-certified",
            "Kosher-certified",
            "Cruelty-free (no animal testing)",
            "Vegan (no animal-derived ingredients)",
            "Organic certified",
            "Fragrance-free",
            "Paraben-free",
            "Sustainable packaging",
            "No specific requirements"
          ]
        },
        {
          id: "q27_fragrance",
          question: "What fragrance preference do you have?",
          type: "single",
          options: [
            "Fragrance-free only",
            "Light natural scents are okay",
            "Pleasant fragrance is a plus",
            "No preference"
          ]
        },
        {
          id: "q28_budget",
          question: "What is your monthly skincare budget?",
          type: "single",
          options: [
            "Under $30",
            "$30-$75",
            "$75-$150",
            "$150-$250",
            "$250+ (invested in premium skincare)"
          ]
        }
      ]
    }
  ];

  const totalQuestions = surveyData.reduce((acc, module) => acc + module.questions.length, 0);
  
  const getGlobalQuestionNumber = () => {
    let count = 0;
    for (let i = 0; i < currentModule; i++) {
      count += surveyData[i].questions.length;
    }
    return count + currentQuestion + 1;
  };

  const progress = (getGlobalQuestionNumber() / totalQuestions) * 100;

  const handleAnswer = (questionId, answer, isMulti = false, maxSelect = null) => {
    if (isMulti) {
      const currentAnswers = answers[questionId] || [];
      let newAnswers;
      
      if (currentAnswers.includes(answer)) {
        newAnswers = currentAnswers.filter(a => a !== answer);
      } else {
        if (maxSelect && currentAnswers.length >= maxSelect) {
          return;
        }
        newAnswers = [...currentAnswers, answer];
      }
      setAnswers({ ...answers, [questionId]: newAnswers });
    } else {
      setAnswers({ ...answers, [questionId]: answer });
    }
  };

  const canProceed = () => {
    const currentQ = surveyData[currentModule].questions[currentQuestion];
    const answer = answers[currentQ.id];
    if (currentQ.type === 'multi') {
      return answer && answer.length > 0;
    }
    return answer !== undefined;
  };

  const nextQuestion = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      if (currentQuestion < surveyData[currentModule].questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else if (currentModule < surveyData.length - 1) {
        setCurrentModule(currentModule + 1);
        setCurrentQuestion(0);
      } else {
        setShowResults(true);
      }
      setIsTransitioning(false);
    }, 300);
  };

  const prevQuestion = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      if (currentQuestion > 0) {
        setCurrentQuestion(currentQuestion - 1);
      } else if (currentModule > 0) {
        setCurrentModule(currentModule - 1);
        setCurrentQuestion(surveyData[currentModule - 1].questions.length - 1);
      }
      setIsTransitioning(false);
    }, 300);
  };

  // Skin Type Algorithm
  const calculateSkinType = () => {
    const midday = answers.q5_midday;
    const postCleanse = answers.q6_post_cleanse;
    const blotTest = answers.q7_blot_test;
    const sensitivity = answers.q10_sensitivity;
    
    // Check for sensitive first
    if (midday?.label === "The Reactive" || 
        sensitivity?.label === "Very Sensitive" || 
        sensitivity?.label === "Medical Condition") {
      return { type: "Sensitive", emoji: "🌸", color: "#F8E8E8" };
    }
    
    // Check for oily
    if ((midday?.label === "The Oil Slick" || midday === "The Oil Slick") &&
        (postCleanse?.includes("Oily") || blotTest?.includes("Significant"))) {
      return { type: "Oily", emoji: "💧", color: "#E8F4F8" };
    }
    
    // Check for dry
    if ((midday?.label === "The Desert" || midday === "The Desert") &&
        (postCleanse?.includes("Tight") || blotTest?.includes("No oil"))) {
      return { type: "Dry", emoji: "🏜️", color: "#FDF5E6" };
    }
    
    // Check for dehydrated
    if (midday?.label === "The Thirsty One" || midday === "The Thirsty One") {
      return { type: "Dehydrated", emoji: "🥤", color: "#E8F0F8" };
    }
    
    // Check for combination
    if ((midday?.label === "The Hybrid" || midday === "The Hybrid") ||
        postCleanse?.includes("T-zone") || blotTest?.includes("T-zone")) {
      return { type: "Combination", emoji: "⚖️", color: "#F0F8E8" };
    }
    
    // Default to normal
    return { type: "Normal", emoji: "✨", color: "#F8F8E8" };
  };

  // Generate Routine Recommendations
  const generateRoutine = (skinType) => {
    const isPregnant = answers.q4_pregnancy?.includes("Yes");
    const allergies = answers.q14_allergies || [];
    const concerns = answers.q12_secondary || [];
    const primaryGoal = answers.q11_primary_goal;
    const budget = answers.q28_budget;
    const climate = answers.q17_climate;
    
    const routines = {
      Oily: {
        am: [
          { step: "Cleanser", product: "Gentle foaming or gel cleanser", ingredient: "Salicylic acid, Niacinamide" },
          { step: "Toner", product: "Balancing toner", ingredient: "Witch hazel, Green tea" },
          { step: "Serum", product: "Oil-control serum", ingredient: "Niacinamide 10%, Zinc" },
          { step: "Moisturizer", product: "Lightweight gel moisturizer", ingredient: "Hyaluronic acid, Aloe" },
          { step: "Sunscreen", product: "Mattifying SPF 30+", ingredient: "Zinc oxide or chemical filters" }
        ],
        pm: [
          { step: "Cleanser", product: "Oil-based cleanser (1st)", ingredient: "Jojoba oil, Squalane" },
          { step: "Cleanser", product: "Foaming cleanser (2nd)", ingredient: "Salicylic acid" },
          { step: "Treatment", product: "BHA exfoliant (2-3x/week)", ingredient: "Salicylic acid 2%" },
          { step: "Serum", product: "Pore-minimizing serum", ingredient: "Niacinamide, Retinol" },
          { step: "Moisturizer", product: "Light night gel", ingredient: "Centella Asiatica, Hyaluronic acid" }
        ]
      },
      Dry: {
        am: [
          { step: "Cleanser", product: "Cream or milk cleanser", ingredient: "Ceramides, Glycerin" },
          { step: "Toner", product: "Hydrating essence", ingredient: "Hyaluronic acid, Rose water" },
          { step: "Serum", product: "Hydrating serum", ingredient: "Hyaluronic acid, Vitamin E" },
          { step: "Moisturizer", product: "Rich cream moisturizer", ingredient: "Shea butter, Ceramides" },
          { step: "Sunscreen", product: "Hydrating SPF 30+", ingredient: "Physical filters with moisturizing base" }
        ],
        pm: [
          { step: "Cleanser", product: "Cleansing balm or oil", ingredient: "Sweet almond oil, Vitamin E" },
          { step: "Cleanser", product: "Cream cleanser (2nd)", ingredient: "Ceramides" },
          { step: "Treatment", product: "Hydrating mask (2x/week)", ingredient: "Honey, Hyaluronic acid" },
          { step: "Serum", product: "Repair serum", ingredient: "Ceramides, Peptides" },
          { step: "Moisturizer", product: "Night cream or sleeping mask", ingredient: "Squalane, Shea butter" },
          { step: "Face Oil", product: "Nourishing facial oil", ingredient: "Rosehip, Marula oil" }
        ]
      },
      Combination: {
        am: [
          { step: "Cleanser", product: "Gentle gel cleanser", ingredient: "Green tea, Centella" },
          { step: "Toner", product: "Balancing toner", ingredient: "Niacinamide, Hyaluronic acid" },
          { step: "Serum", product: "Balancing serum", ingredient: "Niacinamide, Zinc" },
          { step: "Moisturizer", product: "Lightweight lotion", ingredient: "Hyaluronic acid, Squalane" },
          { step: "Sunscreen", product: "Light SPF 30+", ingredient: "Hybrid formula" }
        ],
        pm: [
          { step: "Cleanser", product: "Oil cleanser (1st)", ingredient: "Grape seed oil" },
          { step: "Cleanser", product: "Gel cleanser (2nd)", ingredient: "Centella Asiatica" },
          { step: "Treatment", product: "Zone-specific treatment", ingredient: "BHA for T-zone, Hydrating for cheeks" },
          { step: "Serum", product: "Multi-benefit serum", ingredient: "Niacinamide, Peptides" },
          { step: "Moisturizer", product: "Balanced night cream", ingredient: "Ceramides, Centella" }
        ]
      },
      Sensitive: {
        am: [
          { step: "Cleanser", product: "Ultra-gentle cream cleanser", ingredient: "Oat extract, Chamomile" },
          { step: "Toner", product: "Calming mist", ingredient: "Centella Asiatica, Aloe" },
          { step: "Serum", product: "Soothing serum", ingredient: "Centella Asiatica, Madecassoside" },
          { step: "Moisturizer", product: "Barrier repair cream", ingredient: "Ceramides, Panthenol" },
          { step: "Sunscreen", product: "Mineral SPF 30+", ingredient: "Zinc oxide only" }
        ],
        pm: [
          { step: "Cleanser", product: "Micellar water or milk cleanser", ingredient: "No fragrance, Oat" },
          { step: "Serum", product: "Calming serum", ingredient: "Centella Asiatica, Allantoin" },
          { step: "Moisturizer", product: "Rich barrier cream", ingredient: "Ceramides, Cholesterol, Fatty acids" },
          { step: "Treatment", product: "Calming mask (1-2x/week)", ingredient: "Oat, Centella, Aloe" }
        ]
      },
      Dehydrated: {
        am: [
          { step: "Cleanser", product: "Hydrating gel cleanser", ingredient: "Hyaluronic acid, Glycerin" },
          { step: "Toner", product: "Hydrating toner (7-skin method)", ingredient: "Hyaluronic acid layers" },
          { step: "Serum", product: "Hydration booster", ingredient: "Hyaluronic acid, B5" },
          { step: "Moisturizer", product: "Water-gel moisturizer", ingredient: "Hyaluronic acid, Squalane" },
          { step: "Sunscreen", product: "Hydrating SPF 30+", ingredient: "Dewy finish formula" }
        ],
        pm: [
          { step: "Cleanser", product: "Oil cleanser (1st)", ingredient: "Squalane" },
          { step: "Cleanser", product: "Hydrating cleanser (2nd)", ingredient: "Hyaluronic acid" },
          { step: "Toner", product: "Layering toner", ingredient: "Hyaluronic acid, Centella" },
          { step: "Serum", product: "Intensive hydration serum", ingredient: "Multi-weight Hyaluronic acid" },
          { step: "Moisturizer", product: "Sleeping mask", ingredient: "Honey, Propolis, Ceramides" }
        ]
      },
      Normal: {
        am: [
          { step: "Cleanser", product: "Gentle gel cleanser", ingredient: "Green tea, Vitamin E" },
          { step: "Serum", product: "Antioxidant serum", ingredient: "Vitamin C, Vitamin E" },
          { step: "Moisturizer", product: "Light moisturizer", ingredient: "Hyaluronic acid, Niacinamide" },
          { step: "Sunscreen", product: "SPF 30+", ingredient: "Your preferred formula" }
        ],
        pm: [
          { step: "Cleanser", product: "Oil cleanser (1st)", ingredient: "Jojoba oil" },
          { step: "Cleanser", product: "Gel cleanser (2nd)", ingredient: "Green tea" },
          { step: "Treatment", product: "Active treatment (2-3x/week)", ingredient: "Retinol or AHA" },
          { step: "Serum", product: "Repair serum", ingredient: "Peptides, Niacinamide" },
          { step: "Moisturizer", product: "Night cream", ingredient: "Ceramides, Squalane" }
        ]
      }
    };

    // Modify for pregnancy safety
    let routine = routines[skinType.type] || routines.Normal;
    
    if (isPregnant) {
      routine = {
        am: routine.am.map(step => ({
          ...step,
          ingredient: step.ingredient.replace(/Retinol|Salicylic acid 2%|Hydroquinone/gi, 'Azelaic acid (pregnancy-safe)')
        })),
        pm: routine.pm.filter(step => !step.ingredient.toLowerCase().includes('retinol'))
          .map(step => ({
            ...step,
            ingredient: step.ingredient.replace(/Retinol|Salicylic acid|BHA/gi, 'Glycolic acid (low %)')
          }))
      };
    }

    return routine;
  };

  // Generate ingredient recommendations
  const getIngredientRecs = (skinType) => {
    const allergies = answers.q14_allergies || [];
    const isPregnant = answers.q4_pregnancy?.includes("Yes");
    
    const recommendations = {
      seek: [],
      avoid: []
    };

    // Add based on skin type
    const typeRecs = {
      Oily: {
        seek: ["Niacinamide", "Salicylic Acid (BHA)", "Zinc", "Green Tea", "Clay", "Centella Asiatica"],
        avoid: ["Heavy oils", "Coconut oil", "Petroleum-based products"]
      },
      Dry: {
        seek: ["Ceramides", "Hyaluronic Acid", "Squalane", "Shea Butter", "Glycerin", "Centella Asiatica"],
        avoid: ["Alcohol denat", "Strong acids", "Harsh sulfates"]
      },
      Combination: {
        seek: ["Niacinamide", "Hyaluronic Acid", "Centella Asiatica", "Light oils (Squalane)"],
        avoid: ["Heavy creams on T-zone", "Pore-clogging oils"]
      },
      Sensitive: {
        seek: ["Centella Asiatica", "Oat Extract", "Allantoin", "Ceramides", "Panthenol"],
        avoid: ["Fragrance", "Essential oils", "Alcohol", "Strong actives"]
      },
      Dehydrated: {
        seek: ["Hyaluronic Acid (multi-weight)", "Glycerin", "Squalane", "Centella Asiatica", "Honey"],
        avoid: ["Alcohol denat", "Over-exfoliation", "Mattifying products"]
      },
      Normal: {
        seek: ["Vitamin C", "Niacinamide", "Retinol", "Peptides", "Centella Asiatica"],
        avoid: ["Over-treatment", "Unnecessary harsh products"]
      }
    };

    recommendations.seek = typeRecs[skinType.type]?.seek || typeRecs.Normal.seek;
    recommendations.avoid = [...(typeRecs[skinType.type]?.avoid || []), ...allergies.filter(a => a !== "No known allergies")];

    if (isPregnant) {
      recommendations.avoid.push("Retinoids", "High-dose Salicylic Acid", "Hydroquinone", "Chemical sunscreen filters");
      recommendations.seek = recommendations.seek.filter(i => !i.toLowerCase().includes('retinol'));
      recommendations.seek.push("Azelaic Acid (pregnancy-safe)", "Vitamin C", "Glycolic Acid (low %)");
    }

    return recommendations;
  };

  // Welcome Screen
  if (showWelcome) {
    return (
      <div style={styles.container}>
        <div style={styles.welcomeCard}>
          <div style={styles.welcomeLogo}>🌿</div>
          <h1 style={styles.welcomeTitle}>Welcome to Your Personalized Skin Analysis</h1>
          <p style={styles.welcomeText}>
            In the next 5 minutes, we'll learn about your unique skin profile, lifestyle, 
            and preferences to create a customized skincare regimen just for you.
          </p>
          <div style={styles.welcomeFeatures}>
            <div style={styles.featureItem}>
              <span style={styles.featureIcon}>🔬</span>
              <span>Scientific skin type analysis</span>
            </div>
            <div style={styles.featureItem}>
              <span style={styles.featureIcon}>📋</span>
              <span>Personalized AM/PM routine</span>
            </div>
            <div style={styles.featureItem}>
              <span style={styles.featureIcon}>🧴</span>
              <span>Ingredient recommendations</span>
            </div>
            <div style={styles.featureItem}>
              <span style={styles.featureIcon}>⚠️</span>
              <span>Safety-first approach</span>
            </div>
          </div>
          <p style={styles.disclaimer}>
            <em>Important: This assessment provides general recommendations and does not replace professional dermatological advice.</em>
          </p>
          <button style={styles.startButton} onClick={() => setShowWelcome(false)}>
            Let's Begin →
          </button>
        </div>
      </div>
    );
  }

  // Results Screen
  if (showResults) {
    const skinType = calculateSkinType();
    const routine = generateRoutine(skinType);
    const ingredients = getIngredientRecs(skinType);
    const certifications = answers.q26_certifications || [];
    
    return (
      <div style={styles.container}>
        <div style={styles.resultsContainer}>
          <div style={styles.resultsHeader}>
            <h1 style={styles.resultsTitle}>Your Skin Analysis Results</h1>
            <p style={styles.resultsSubtitle}>Based on your 28-point assessment</p>
          </div>

          {/* Skin Type Card */}
          <div style={{...styles.skinTypeCard, backgroundColor: skinType.color}}>
            <div style={styles.skinTypeEmoji}>{skinType.emoji}</div>
            <h2 style={styles.skinTypeName}>{skinType.type} Skin</h2>
            <p style={styles.skinTypeDesc}>
              {skinType.type === "Oily" && "Your skin produces excess sebum, leading to shine and potentially clogged pores. Focus on oil control without over-stripping."}
              {skinType.type === "Dry" && "Your skin lacks natural oils and may feel tight or flaky. Focus on nourishing and protecting your skin barrier."}
              {skinType.type === "Combination" && "You have both oily and dry areas. Your T-zone needs oil control while cheeks need hydration."}
              {skinType.type === "Sensitive" && "Your skin reacts easily to products and environment. Focus on gentle, soothing ingredients and minimal routines."}
              {skinType.type === "Dehydrated" && "Your skin lacks water (not oil). You may be oily on the surface but feel tight. Focus on deep hydration."}
              {skinType.type === "Normal" && "Your skin is well-balanced! Focus on maintenance and prevention with antioxidants and sun protection."}
            </p>
          </div>

          {/* Values & Certifications */}
          {certifications.length > 0 && !certifications.includes("No specific requirements") && (
            <div style={styles.valuesCard}>
              <h3 style={styles.sectionTitle}>🏷️ Your Values</h3>
              <div style={styles.tagContainer}>
                {certifications.map((cert, i) => (
                  <span key={i} style={styles.valueTag}>{cert}</span>
                ))}
              </div>
              <p style={styles.valuesNote}>All product recommendations will respect these preferences.</p>
            </div>
          )}

          {/* Morning Routine */}
          <div style={styles.routineCard}>
            <h3 style={styles.routineTitle}>☀️ Morning Routine (AM)</h3>
            <div style={styles.routineSteps}>
              {routine.am.map((step, index) => (
                <div key={index} style={styles.routineStep}>
                  <div style={styles.stepNumber}>{index + 1}</div>
                  <div style={styles.stepContent}>
                    <div style={styles.stepName}>{step.step}</div>
                    <div style={styles.stepProduct}>{step.product}</div>
                    <div style={styles.stepIngredient}>Key: {step.ingredient}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Evening Routine */}
          <div style={styles.routineCard}>
            <h3 style={styles.routineTitle}>🌙 Evening Routine (PM)</h3>
            <div style={styles.routineSteps}>
              {routine.pm.map((step, index) => (
                <div key={index} style={styles.routineStep}>
                  <div style={styles.stepNumber}>{index + 1}</div>
                  <div style={styles.stepContent}>
                    <div style={styles.stepName}>{step.step}</div>
                    <div style={styles.stepProduct}>{step.product}</div>
                    <div style={styles.stepIngredient}>Key: {step.ingredient}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Ingredient Guide */}
          <div style={styles.ingredientCard}>
            <h3 style={styles.sectionTitle}>🧪 Your Ingredient Guide</h3>
            <div style={styles.ingredientColumns}>
              <div style={styles.ingredientColumn}>
                <h4 style={styles.seekTitle}>✓ Ingredients to Seek</h4>
                {ingredients.seek.map((ing, i) => (
                  <div key={i} style={styles.ingredientItem}>
                    <span style={styles.checkIcon}>✓</span> {ing}
                  </div>
                ))}
              </div>
              <div style={styles.ingredientColumn}>
                <h4 style={styles.avoidTitle}>✗ Ingredients to Avoid</h4>
                {ingredients.avoid.map((ing, i) => (
                  <div key={i} style={styles.ingredientItemAvoid}>
                    <span style={styles.xIcon}>✗</span> {ing}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pregnancy Warning if applicable */}
          {answers.q4_pregnancy?.includes("Yes") && (
            <div style={styles.warningCard}>
              <h4 style={styles.warningTitle}>⚠️ Pregnancy-Safe Modifications Applied</h4>
              <p style={styles.warningText}>
                Your routine has been adjusted to exclude retinoids, high-dose salicylic acid, 
                hydroquinone, and other ingredients not recommended during pregnancy. 
                Always consult your healthcare provider before starting any new skincare products.
              </p>
            </div>
          )}

          {/* Tips based on lifestyle */}
          <div style={styles.tipsCard}>
            <h3 style={styles.sectionTitle}>💡 Personalized Tips</h3>
            <ul style={styles.tipsList}>
              {answers.q17_climate?.includes("Humid") && (
                <li>In humid climates, opt for lighter textures and gel-based products to prevent congestion.</li>
              )}
              {answers.q17_climate?.includes("Dry") && (
                <li>In dry climates, add a humidifier and layer hydrating products.</li>
              )}
              {answers.q20_screen?.includes("More than 8") && (
                <li>High screen time exposure: Consider antioxidant serums with Vitamin C and E for blue light protection.</li>
              )}
              {answers.q18_stress?.includes("High") && (
                <li>High stress can trigger breakouts and sensitivity. Consider adaptogenic ingredients like Centella Asiatica.</li>
              )}
              {answers.q19_sleep?.includes("Less than 5") && (
                <li>Limited sleep affects skin repair. Use a rich night cream with peptides to support overnight recovery.</li>
              )}
              {answers.q15_work_env?.includes("mask") && (
                <li>Frequent mask-wearing can cause "maskne." Keep routine simple in the mask zone and use non-comedogenic products.</li>
              )}
            </ul>
          </div>

          {/* Disclaimer */}
          <div style={styles.finalDisclaimer}>
            <p>
              <strong>Disclaimer:</strong> This assessment provides general skincare recommendations based on your responses. 
              It does not replace professional dermatological advice. If you have persistent skin concerns or 
              diagnosed conditions, please consult a qualified dermatologist.
            </p>
          </div>

          <button style={styles.restartButton} onClick={() => {
            setShowWelcome(true);
            setShowResults(false);
            setCurrentModule(0);
            setCurrentQuestion(0);
            setAnswers({});
          }}>
            Start New Assessment
          </button>
        </div>
      </div>
    );
  }

  // Question Screen
  const currentModuleData = surveyData[currentModule];
  const currentQuestionData = currentModuleData.questions[currentQuestion];

  return (
    <div style={styles.container}>
      {/* Progress Bar */}
      <div style={styles.progressContainer}>
        <div style={styles.progressBar}>
          <div style={{...styles.progressFill, width: `${progress}%`}} />
        </div>
        <div style={styles.progressText}>
          Question {getGlobalQuestionNumber()} of {totalQuestions}
        </div>
      </div>

      {/* Module Header */}
      <div style={styles.moduleHeader}>
        <span style={styles.moduleIcon}>{currentModuleData.icon}</span>
        <span style={styles.moduleName}>{currentModuleData.title}</span>
      </div>

      {/* Question Card */}
      <div style={{...styles.questionCard, opacity: isTransitioning ? 0 : 1}}>
        <h2 style={styles.questionText}>{currentQuestionData.question}</h2>
        {currentQuestionData.subtitle && (
          <p style={styles.questionSubtitle}>{currentQuestionData.subtitle}</p>
        )}
        {currentQuestionData.warning && (
          <div style={styles.questionWarning}>
            <span>⚠️</span> {currentQuestionData.warning}
          </div>
        )}

        {/* Options */}
        <div style={styles.optionsContainer}>
          {currentQuestionData.options.map((option, index) => {
            const isObject = typeof option === 'object';
            const label = isObject ? option.label : option;
            const desc = isObject ? option.desc : null;
            const color = isObject ? option.color : null;
            const icon = isObject ? option.icon : null;
            
            const isSelected = currentQuestionData.type === 'multi'
              ? (answers[currentQuestionData.id] || []).includes(label)
              : answers[currentQuestionData.id] === label || answers[currentQuestionData.id]?.label === label;

            return (
              <button
                key={index}
                style={{
                  ...styles.optionButton,
                  ...(isSelected ? styles.optionSelected : {}),
                  ...(currentQuestionData.hasColorSwatches ? styles.optionWithSwatch : {})
                }}
                onClick={() => handleAnswer(
                  currentQuestionData.id, 
                  isObject ? option : label,
                  currentQuestionData.type === 'multi',
                  currentQuestionData.maxSelect
                )}
              >
                {currentQuestionData.hasColorSwatches && color && (
                  <div style={{...styles.colorSwatch, backgroundColor: color}} />
                )}
                {icon && <span style={styles.optionIcon}>{icon}</span>}
                <div style={styles.optionContent}>
                  <div style={styles.optionLabel}>{label}</div>
                  {desc && <div style={styles.optionDesc}>{desc}</div>}
                </div>
                {currentQuestionData.type === 'multi' && (
                  <div style={{...styles.checkbox, ...(isSelected ? styles.checkboxSelected : {})}}>
                    {isSelected && "✓"}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {currentQuestionData.maxSelect && (
          <p style={styles.maxSelectNote}>
            Selected: {(answers[currentQuestionData.id] || []).length} / {currentQuestionData.maxSelect}
          </p>
        )}
      </div>

      {/* Navigation */}
      <div style={styles.navigation}>
        <button 
          style={{...styles.navButton, ...styles.navButtonPrev}}
          onClick={prevQuestion}
          disabled={currentModule === 0 && currentQuestion === 0}
        >
          ← Back
        </button>
        <button 
          style={{
            ...styles.navButton, 
            ...styles.navButtonNext,
            ...(canProceed() ? {} : styles.navButtonDisabled)
          }}
          onClick={nextQuestion}
          disabled={!canProceed()}
        >
          {currentModule === surveyData.length - 1 && currentQuestion === currentModuleData.questions.length - 1 
            ? "See Results →" 
            : "Next →"}
        </button>
      </div>
    </div>
  );
};

// Styles
const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #F5F0EB 0%, #E8E0D8 50%, #F0EBE5 100%)',
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    padding: '20px',
    boxSizing: 'border-box',
  },
  
  // Welcome Screen
  welcomeCard: {
    maxWidth: '600px',
    margin: '40px auto',
    background: 'white',
    borderRadius: '24px',
    padding: '50px 40px',
    boxShadow: '0 20px 60px rgba(139, 115, 85, 0.15)',
    textAlign: 'center',
    animation: 'fadeIn 0.8s ease',
  },
  welcomeLogo: {
    fontSize: '64px',
    marginBottom: '20px',
  },
  welcomeTitle: {
    fontSize: '32px',
    fontWeight: '600',
    color: '#5D4E37',
    marginBottom: '20px',
    lineHeight: '1.3',
  },
  welcomeText: {
    fontSize: '18px',
    color: '#7A6B5A',
    lineHeight: '1.7',
    marginBottom: '30px',
  },
  welcomeFeatures: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '15px',
    marginBottom: '30px',
    textAlign: 'left',
  },
  featureItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '12px 15px',
    background: '#F9F7F5',
    borderRadius: '12px',
    fontSize: '14px',
    color: '#5D4E37',
  },
  featureIcon: {
    fontSize: '20px',
  },
  disclaimer: {
    fontSize: '13px',
    color: '#9A8B7A',
    marginBottom: '30px',
    padding: '15px',
    background: '#FDF9F5',
    borderRadius: '12px',
    borderLeft: '3px solid #D4C4B0',
  },
  startButton: {
    background: 'linear-gradient(135deg, #8B7355 0%, #6B5A45 100%)',
    color: 'white',
    border: 'none',
    padding: '18px 50px',
    fontSize: '18px',
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontWeight: '600',
    borderRadius: '50px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 8px 25px rgba(107, 90, 69, 0.3)',
  },

  // Progress
  progressContainer: {
    maxWidth: '700px',
    margin: '0 auto 20px',
  },
  progressBar: {
    height: '6px',
    background: '#E0D5C8',
    borderRadius: '3px',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #8B7355 0%, #A69076 100%)',
    borderRadius: '3px',
    transition: 'width 0.5s ease',
  },
  progressText: {
    textAlign: 'center',
    fontSize: '14px',
    color: '#8B7355',
    marginTop: '8px',
  },

  // Module Header
  moduleHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    marginBottom: '20px',
  },
  moduleIcon: {
    fontSize: '24px',
  },
  moduleName: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#8B7355',
    textTransform: 'uppercase',
    letterSpacing: '2px',
  },

  // Question Card
  questionCard: {
    maxWidth: '700px',
    margin: '0 auto',
    background: 'white',
    borderRadius: '24px',
    padding: '40px',
    boxShadow: '0 15px 50px rgba(139, 115, 85, 0.1)',
    transition: 'opacity 0.3s ease',
  },
  questionText: {
    fontSize: '24px',
    fontWeight: '600',
    color: '#3D3428',
    marginBottom: '10px',
    lineHeight: '1.4',
  },
  questionSubtitle: {
    fontSize: '15px',
    color: '#8B7355',
    marginBottom: '15px',
    fontStyle: 'italic',
  },
  questionWarning: {
    background: '#FFF8E7',
    border: '1px solid #E8D5A3',
    borderRadius: '12px',
    padding: '12px 15px',
    fontSize: '13px',
    color: '#8B6914',
    marginBottom: '20px',
    display: 'flex',
    gap: '8px',
    alignItems: 'flex-start',
  },

  // Options
  optionsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginTop: '25px',
  },
  optionButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    padding: '18px 20px',
    background: '#FAFAF8',
    border: '2px solid #E8E0D8',
    borderRadius: '16px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    textAlign: 'left',
    fontFamily: "'Cormorant Garamond', Georgia, serif",
  },
  optionSelected: {
    background: '#F5EDE5',
    borderColor: '#8B7355',
    boxShadow: '0 4px 15px rgba(139, 115, 85, 0.15)',
  },
  optionWithSwatch: {
    paddingLeft: '15px',
  },
  colorSwatch: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    border: '3px solid white',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    flexShrink: 0,
  },
  optionIcon: {
    fontSize: '28px',
    flexShrink: 0,
  },
  optionContent: {
    flex: 1,
  },
  optionLabel: {
    fontSize: '17px',
    fontWeight: '600',
    color: '#3D3428',
  },
  optionDesc: {
    fontSize: '14px',
    color: '#7A6B5A',
    marginTop: '4px',
  },
  checkbox: {
    width: '24px',
    height: '24px',
    borderRadius: '6px',
    border: '2px solid #D4C4B0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '14px',
    color: 'white',
    flexShrink: 0,
  },
  checkboxSelected: {
    background: '#8B7355',
    borderColor: '#8B7355',
  },
  maxSelectNote: {
    textAlign: 'center',
    fontSize: '14px',
    color: '#8B7355',
    marginTop: '15px',
  },

  // Navigation
  navigation: {
    display: 'flex',
    justifyContent: 'space-between',
    maxWidth: '700px',
    margin: '30px auto 0',
    gap: '15px',
  },
  navButton: {
    padding: '15px 30px',
    fontSize: '16px',
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontWeight: '600',
    borderRadius: '50px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  navButtonPrev: {
    background: 'transparent',
    border: '2px solid #D4C4B0',
    color: '#8B7355',
  },
  navButtonNext: {
    background: 'linear-gradient(135deg, #8B7355 0%, #6B5A45 100%)',
    border: 'none',
    color: 'white',
    boxShadow: '0 6px 20px rgba(107, 90, 69, 0.25)',
  },
  navButtonDisabled: {
    opacity: 0.5,
    cursor: 'not-allowed',
    boxShadow: 'none',
  },

  // Results
  resultsContainer: {
    maxWidth: '800px',
    margin: '0 auto',
    paddingBottom: '50px',
  },
  resultsHeader: {
    textAlign: 'center',
    marginBottom: '40px',
  },
  resultsTitle: {
    fontSize: '36px',
    fontWeight: '600',
    color: '#3D3428',
    marginBottom: '10px',
  },
  resultsSubtitle: {
    fontSize: '18px',
    color: '#8B7355',
  },
  skinTypeCard: {
    borderRadius: '24px',
    padding: '40px',
    textAlign: 'center',
    marginBottom: '25px',
    boxShadow: '0 10px 40px rgba(139, 115, 85, 0.1)',
  },
  skinTypeEmoji: {
    fontSize: '72px',
    marginBottom: '15px',
  },
  skinTypeName: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#3D3428',
    marginBottom: '15px',
  },
  skinTypeDesc: {
    fontSize: '17px',
    color: '#5D4E37',
    lineHeight: '1.7',
    maxWidth: '500px',
    margin: '0 auto',
  },
  valuesCard: {
    background: 'white',
    borderRadius: '20px',
    padding: '25px 30px',
    marginBottom: '25px',
    boxShadow: '0 8px 30px rgba(139, 115, 85, 0.08)',
  },
  sectionTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#3D3428',
    marginBottom: '15px',
  },
  tagContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
  },
  valueTag: {
    background: '#F0EBE5',
    color: '#6B5A45',
    padding: '8px 16px',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: '500',
  },
  valuesNote: {
    fontSize: '13px',
    color: '#8B7355',
    marginTop: '15px',
    fontStyle: 'italic',
  },
  routineCard: {
    background: 'white',
    borderRadius: '20px',
    padding: '30px',
    marginBottom: '25px',
    boxShadow: '0 8px 30px rgba(139, 115, 85, 0.08)',
  },
  routineTitle: {
    fontSize: '22px',
    fontWeight: '600',
    color: '#3D3428',
    marginBottom: '25px',
    paddingBottom: '15px',
    borderBottom: '2px solid #F0EBE5',
  },
  routineSteps: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  routineStep: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '15px',
    padding: '15px',
    background: '#FAFAF8',
    borderRadius: '12px',
  },
  stepNumber: {
    width: '32px',
    height: '32px',
    background: 'linear-gradient(135deg, #8B7355 0%, #A69076 100%)',
    color: 'white',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '600',
    fontSize: '14px',
    flexShrink: 0,
  },
  stepContent: {
    flex: 1,
  },
  stepName: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#3D3428',
    marginBottom: '4px',
  },
  stepProduct: {
    fontSize: '15px',
    color: '#5D4E37',
  },
  stepIngredient: {
    fontSize: '13px',
    color: '#8B7355',
    marginTop: '6px',
    fontStyle: 'italic',
  },
  ingredientCard: {
    background: 'white',
    borderRadius: '20px',
    padding: '30px',
    marginBottom: '25px',
    boxShadow: '0 8px 30px rgba(139, 115, 85, 0.08)',
  },
  ingredientColumns: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '30px',
    marginTop: '20px',
  },
  ingredientColumn: {
    padding: '20px',
    borderRadius: '16px',
  },
  seekTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#2E7D32',
    marginBottom: '15px',
    paddingBottom: '10px',
    borderBottom: '2px solid #C8E6C9',
  },
  avoidTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#C62828',
    marginBottom: '15px',
    paddingBottom: '10px',
    borderBottom: '2px solid #FFCDD2',
  },
  ingredientItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '10px 0',
    fontSize: '15px',
    color: '#3D3428',
    borderBottom: '1px solid #E8F5E9',
  },
  ingredientItemAvoid: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '10px 0',
    fontSize: '15px',
    color: '#3D3428',
    borderBottom: '1px solid #FFEBEE',
  },
  checkIcon: {
    color: '#2E7D32',
    fontWeight: 'bold',
  },
  xIcon: {
    color: '#C62828',
    fontWeight: 'bold',
  },
  warningCard: {
    background: '#FFF8E7',
    border: '2px solid #E8D5A3',
    borderRadius: '16px',
    padding: '25px',
    marginBottom: '25px',
  },
  warningTitle: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#8B6914',
    marginBottom: '10px',
  },
  warningText: {
    fontSize: '15px',
    color: '#6B5A14',
    lineHeight: '1.6',
  },
  tipsCard: {
    background: 'white',
    borderRadius: '20px',
    padding: '30px',
    marginBottom: '25px',
    boxShadow: '0 8px 30px rgba(139, 115, 85, 0.08)',
  },
  tipsList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  finalDisclaimer: {
    background: '#F5F0EB',
    borderRadius: '16px',
    padding: '20px 25px',
    marginBottom: '30px',
    fontSize: '14px',
    color: '#6B5A45',
    lineHeight: '1.6',
  },
  restartButton: {
    display: 'block',
    width: '100%',
    maxWidth: '300px',
    margin: '0 auto',
    padding: '18px 40px',
    background: 'linear-gradient(135deg, #8B7355 0%, #6B5A45 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '50px',
    fontSize: '17px',
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontWeight: '600',
    cursor: 'pointer',
    boxShadow: '0 8px 25px rgba(107, 90, 69, 0.3)',
  },
};

// Add CSS keyframes
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&display=swap');
  
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  * {
    box-sizing: border-box;
  }
  
  button:hover {
    transform: translateY(-2px);
  }
  
  button:active {
    transform: translateY(0);
  }
  
  ul li {
    padding: 12px 0;
    border-bottom: 1px solid #E8E0D8;
    font-size: 15px;
    color: #5D4E37;
    line-height: 1.6;
  }
  
  ul li:last-child {
    border-bottom: none;
  }
`;
document.head.appendChild(styleSheet);

export default SkinAnalysisApp;
