import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Target, BarChart, Heart, Globe, AlertCircle, Check, FileText, Info } from 'lucide-react';

const LetterDashboard = () => {
  const [expandedSection, setExpandedSection] = useState(null);
  const [selectedReason, setSelectedReason] = useState(null);
  const [showFrames, setShowFrames] = useState(false);
  const [hoveredSentence, setHoveredSentence] = useState(null);
  const [checkedItems, setCheckedItems] = useState({});
  const [eldMode, setEldMode] = useState(false);

  const toggleSection = (section) => {
    if (expandedSection === section) {
      setExpandedSection(null);
    } else {
      setExpandedSection(section);
      // Auto-scroll to the expanded section after a brief delay for the content to render
      setTimeout(() => {
        const element = document.getElementById(`paragraph-${section}`);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          // Add a bit of offset to account for any fixed headers
          window.scrollBy(0, -20);
        }
      }, 100);
    }
  };

  const paragraphs = [
    {
      id: 1,
      title: "Paragraph 1: Introduction",
      titleES: "Párrafo 1: Introducción",
      wordRange: "40-50 words",
      wordRangeELD: "20-30 words",
      sentences: "3 sentences",
      sentencesELD: "2-3 sentences",
      color: "bg-gradient-to-r from-blue-500 to-blue-600",
      lightColor: "bg-blue-50 border-blue-200",
      icon: <FileText className="w-5 h-5" />,
      content: {
        purpose: "Introduce yourself and state your proposal clearly",
        purposeES: "Preséntate y di qué comida quieres",
        structure: [
          {
            num: 1,
            text: "Introduce yourself: Include your name, grade, and school",
            textES: "Preséntate: Di tu nombre, grado y escuela",
            emoji: "👋",
            frame: [
              "My name is ___ and I am a ___ grade student at ___.",
              "I am ___, a student in ___ grade at ___."
            ],
            frameELD: [
              "My name is ___. 👋",
              "I am in grade ___. 📚",
              "I go to ___ school. 🏫"
            ],
            frameES: [
              "Mi nombre es ___.",
              "Estoy en grado ___.",
              "Voy a la escuela ___."
            ]
          },
          {
            num: 2,
            text: "State your purpose: Tell them exactly what food you want added",
            textES: "Di qué comida quieres",
            emoji: "🍽️",
            frame: [
              "I am writing to propose that our cafeteria add ___ to the lunch menu.",
              "I would like to suggest adding ___ as a new cafeteria option."
            ],
            frameELD: [
              "I want ___ for lunch. 🍴",
              "Please add ___ to the menu. ➕",
              "Can we have ___? 🙏"
            ],
            frameES: [
              "Quiero ___ para el almuerzo.",
              "Por favor agreguen ___ al menú.",
              "¿Podemos tener ___?"
            ]
          },
          {
            num: 3,
            text: "Preview the benefit: Mention ONE main reason (save details for later)",
            textES: "Di POR QUÉ es buena idea",
            emoji: "💡",
            frame: [
              "This would ___ [benefit] and ___ [another benefit].",
              "Adding this food would help ___ while also ___."
            ],
            frameELD: [
              "___ is good because ___. 👍",
              "___ is healthy. 🥗",
              "Students like ___. 😊"
            ],
            frameES: [
              "___ es bueno porque ___.",
              "___ es saludable.",
              "A los estudiantes les gusta ___."
            ]
          }
        ],
        tips: "Be direct and professional. No extra details yet!",
        tipsELD: "Keep it simple! Just tell them who you are and what food you want. 😊",
        wordBank: {
          label: "Word Bank / Banco de Palabras",
          words: [
            { en: "name", es: "nombre", emoji: "📝" },
            { en: "grade", es: "grado", emoji: "📚" },
            { en: "school", es: "escuela", emoji: "🏫" },
            { en: "want", es: "quiero", emoji: "💭" },
            { en: "please", es: "por favor", emoji: "🙏" },
            { en: "lunch", es: "almuerzo", emoji: "🍴" },
            { en: "good", es: "bueno", emoji: "👍" },
            { en: "healthy", es: "saludable", emoji: "🥗" }
          ]
        },
        foodBank: {
          label: "Food Ideas / Ideas de Comida",
          foods: ["🍕 pizza", "🌮 tacos", "🍎 fruit/fruta", "🥗 salad/ensalada", "🍗 chicken/pollo", "🍚 rice/arroz", "🥙 sandwich"]
        }
      }
    },
    {
      id: 2,
      title: "Paragraph 2: Survey Evidence",
      titleES: "Párrafo 2: Evidencia de la Encuesta",
      wordRange: "70-80 words",
      wordRangeELD: "30-40 words",
      sentences: "4-5 sentences",
      sentencesELD: "2-3 sentences",
      color: "bg-gradient-to-r from-green-500 to-green-600",
      lightColor: "bg-green-50 border-green-200",
      icon: <BarChart className="w-5 h-5" />,
      content: {
        purpose: "Use survey data to prove there's a problem",
        purposeES: "Usa números de la encuesta para apoyar tu idea",
        structure: [
          {
            num: 1,
            text: "Lead with your strongest statistic about the problem (food waste or dissatisfaction)",
            textES: "Usa un número de la encuesta",
            emoji: "📊",
            frame: [
              "According to our class survey, ___% of students...",
              "Our recent survey revealed that ___ out of ___ students...",
              "The data shows that ___% of students..."
            ],
            frameELD: [
              "___% of students want ___. 📊",
              "___ students like ___. 👥",
              "Many students want ___. 💭"
            ],
            frameES: [
              "___% de estudiantes quieren ___.",
              "___ estudiantes les gusta ___.",
              "Muchos estudiantes quieren ___."
            ]
          },
          {
            num: 2,
            text: "Add another data point that supports your argument",
            textES: "Conecta esto con tu comida",
            emoji: "🔗",
            frame: [
              "Additionally, ___% of students said they want...",
              "Also, the data shows that ___% of students...",
              "In fact, ___% of students..."
            ],
            frameELD: [
              "This means ___ is a good choice. ✅",
              "___ would make students happy. 😊",
              "Students need ___. 💪"
            ],
            frameES: [
              "Esto significa que ___ es una buena opción.",
              "___ haría felices a los estudiantes.",
              "Los estudiantes necesitan ___."
            ]
          },
          {
            num: 3,
            text: "Connect the data to YOUR specific food proposal",
            textES: "OPCIONAL: Añade otro detalle",
            emoji: "➕",
            frame: [
              "This means that [your food] would...",
              "Because of this, [your food] would solve...",
              "As a result, adding [your food] could..."
            ],
            frameELD: [
              "Also, ___ is ___. 👍",
              "___ tastes good. 😋"
            ],
            frameES: [
              "También, ___ es ___.",
              "___ sabe bien."
            ]
          }
        ],
        tips: "This is your LONGEST paragraph - pack it with data!",
        tipsELD: "Use at least ONE number from our survey! Numbers are strong! 💪",
        transitions: {
          label: "🔗 Useful transitions for this paragraph:",
          words: ["According to our survey", "The data shows", "Additionally", "Also", "In fact", "This means that", "Because of this", "As a result"]
        },
        wordBank: {
          label: "Word Bank / Banco de Palabras",
          words: [
            { en: "students", es: "estudiantes", emoji: "👥" },
            { en: "want", es: "quieren", emoji: "💭" },
            { en: "need", es: "necesitan", emoji: "💪" },
            { en: "like", es: "les gusta", emoji: "❤️" },
            { en: "survey", es: "encuesta", emoji: "📊" },
            { en: "many", es: "muchos", emoji: "📈" },
            { en: "healthy", es: "saludable", emoji: "🥗" },
            { en: "good", es: "bueno", emoji: "👍" }
          ]
        }
      }
    },
    {
      id: 3,
      title: "Paragraph 3: One Strong Supporting Reason",
      titleES: "Párrafo 3: Una Razón Fuerte",
      wordRange: "70-80 words",
      wordRangeELD: "30-40 words",
      sentences: "4-5 sentences",
      sentencesELD: "2-3 sentences",
      color: "bg-gradient-to-r from-orange-500 to-orange-600",
      lightColor: "bg-orange-50 border-orange-200",
      icon: <Target className="w-5 h-5" />,
      content: {
        purpose: "Choose ONE angle to develop fully",
        purposeES: "Escoge UNA razón para explicar",
        options: [
          {
            type: "Practical/Easy",
            typeES: "Práctico/Fácil",
            icon: "⚙️",
            text: "Focus on: How can it be made? What equipment do we have? Is it affordable? Do other schools do this? Can it be made in large batches?",
            textELD: "Tell why it's EASY to make",
            textES: "Di por qué es FÁCIL de hacer",
            frame: [
              "[Food] is practical for our cafeteria because...",
              "Our cafeteria can easily make [food] since...",
              "For example, [food] only requires..."
            ],
            frameELD: [
              "___ is easy to make. ⚙️",
              "The cafeteria can make ___. 👨‍🍳",
              "___ does not cost a lot. 💵"
            ],
            frameES: [
              "___ es fácil de hacer.",
              "La cafetería puede hacer ___.",
              "___ no cuesta mucho."
            ]
          },
          {
            type: "Nutrition",
            typeES: "Nutrición",
            icon: "🥗",
            text: "Focus on: What nutrients does it provide? How does it compare to current options? How will it help students? What are the health benefits?",
            textELD: "Tell why it's HEALTHY",
            textES: "Di por qué es SALUDABLE",
            frame: [
              "[Food] is healthier than current options because...",
              "From a nutritional standpoint, [food] provides...",
              "Specifically, [food] contains..."
            ],
            frameELD: [
              "___ is healthy. 🥗",
              "___ has vitamins. 💪",
              "___ gives us energy. ⚡"
            ],
            frameES: [
              "___ es saludable.",
              "___ tiene vitaminas.",
              "___ nos da energía."
            ]
          },
          {
            type: "Cultural",
            typeES: "Cultural",
            icon: "🌎",
            text: "Focus on: How many students share this culture? Why does representation matter? How does food connect to identity? What message does this send?",
            textELD: "Tell why it represents YOUR CULTURE",
            textES: "Di por qué representa TU CULTURA",
            frame: [
              "[Food] represents the culture of many students because...",
              "Serving [food] would show our diverse community that...",
              "In particular, this food is important because..."
            ],
            frameELD: [
              "___ is from my culture. 🌎",
              "Many students eat ___ at home. 🏠",
              "___ is important to us. ❤️"
            ],
            frameES: [
              "___ es de mi cultura.",
              "Muchos estudiantes comen ___ en casa.",
              "___ es importante para nosotros."
            ]
          }
        ],
        tips: "Pick ONE angle only - don't try to cover everything!",
        tipsELD: "Pick ONE reason: Is it easy? ⚙️ Healthy? 🥗 Or from your culture? 🌎",
        transitions: {
          label: "🔗 Useful transitions for giving examples:",
          words: ["For example", "Specifically", "In particular", "This means that"]
        },
        wordBank: {
          label: "Word Bank / Banco de Palabras",
          words: [
            { en: "easy", es: "fácil", emoji: "⚙️" },
            { en: "healthy", es: "saludable", emoji: "🥗" },
            { en: "culture", es: "cultura", emoji: "🌎" },
            { en: "make", es: "hacer", emoji: "👨‍🍳" },
            { en: "vitamins", es: "vitaminas", emoji: "💪" },
            { en: "energy", es: "energía", emoji: "⚡" },
            { en: "home", es: "casa", emoji: "🏠" },
            { en: "important", es: "importante", emoji: "❤️" }
          ]
        }
      }
    },
    {
      id: 4,
      title: "Paragraph 4: Conclusion",
      titleES: "Párrafo 4: Conclusión",
      wordRange: "50-60 words",
      wordRangeELD: "20-30 words",
      sentences: "3 sentences",
      sentencesELD: "2 sentences",
      color: "bg-gradient-to-r from-purple-500 to-purple-600",
      lightColor: "bg-purple-50 border-purple-200",
      icon: <Check className="w-5 h-5" />,
      content: {
        purpose: "Address concerns and close professionally",
        purposeES: "Termina tu carta de manera profesional",
        structure: [
          {
            num: 1,
            text: "Acknowledge ONE concern Chef might have (cost, time, allergies, equipment)",
            textES: "OPCIONAL: Responde a una preocupación",
            emoji: "💭",
            frame: [
              "I understand ___ might be a concern, but...",
              "While ___ could be a challenge, we can...",
              "Although ___ is important, ..."
            ],
            frameELD: [
              "I know ___ might be hard, but... 💭",
              "___ is important to students. 💪"
            ],
            frameES: [
              "Sé que ___ puede ser difícil, pero...",
              "___ es importante para los estudiantes."
            ]
          },
          {
            num: 2,
            text: "Thank them professionally for considering your idea",
            textES: "Di gracias",
            emoji: "🙏",
            frame: [
              "Thank you for considering this proposal to add ___ to our menu.",
              "I appreciate your time in reviewing this suggestion for ___.",
              "In conclusion, I hope you will consider adding ___."
            ],
            frameELD: [
              "Thank you for reading. 🙏",
              "Please think about adding ___. 💭",
              "Thank you! 😊"
            ],
            frameES: [
              "Gracias por leer.",
              "Por favor piense en agregar ___.",
              "¡Gracias!"
            ]
          }
        ],
        tips: "Keep it brief and professional - you're almost done!",
        tipsELD: "End with 'thank you' - be polite! 🙏",
        transitions: {
          label: "🔗 Useful transitions for addressing concerns:",
          words: ["I understand", "Although", "While", "However", "Despite this", "Even so", "Thank you for", "In conclusion"]
        },
        wordBank: {
          label: "Word Bank / Banco de Palabras",
          words: [
            { en: "thank you", es: "gracias", emoji: "🙏" },
            { en: "please", es: "por favor", emoji: "💭" },
            { en: "think about", es: "piense en", emoji: "💡" },
            { en: "important", es: "importante", emoji: "💪" },
            { en: "students", es: "estudiantes", emoji: "👥" },
            { en: "hope", es: "espero", emoji: "✨" }
          ]
        }
      }
    }
  ];

  return (
    <div className="max-w-6xl mx-auto p-4 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold text-gray-800">
            📝 Persuasive Letter Dashboard
          </h1>
          {/* ELD Mode Toggle */}
          <button
            onClick={() => setEldMode(!eldMode)}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2 ${
              eldMode
                ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg hover:shadow-xl'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <Globe className="w-5 h-5" />
            <span>{eldMode ? 'ELD Mode (Español Support) ✓' : 'Switch to ELD Mode'}</span>
          </button>
        </div>
        <div className="flex items-center gap-6 text-sm flex-wrap">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-blue-600" />
            <span className="font-semibold">
              Goal: {eldMode ? '100-140 words total' : '250-300 words total'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-green-600" />
            <span className="font-semibold">Format: 4 paragraphs + closing</span>
          </div>
          {eldMode && (
            <div className="flex items-center gap-2 bg-green-50 px-3 py-1 rounded-full">
              <span className="text-green-700 font-semibold">🌟 Simplified for ELD learners</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Paragraph Structure */}
        <div className="lg:col-span-2 space-y-4">
          {paragraphs.map((para) => (
            <div key={para.id} id={`paragraph-${para.id}`} className={`${para.lightColor} border-2 rounded-lg overflow-visible relative transition-all duration-300 hover:shadow-lg hover:-translate-y-1`}>
              {/* Paragraph Header */}
              <div
                className={`${para.color} text-white p-4 cursor-pointer flex items-center justify-between transition-all duration-300 hover:shadow-md`}
                onClick={() => toggleSection(para.id)}
              >
                <div className="flex items-center gap-3">
                  {para.icon}
                  <div>
                    <h2 className="font-bold text-lg">
                      {eldMode && para.titleES ? para.titleES : para.title}
                    </h2>
                    <div className="flex gap-4 text-sm opacity-90">
                      <span>📏 {eldMode ? para.wordRangeELD : para.wordRange}</span>
                      <span>✏️ {eldMode ? para.sentencesELD : para.sentences}</span>
                    </div>
                  </div>
                </div>
                {expandedSection === para.id ? <ChevronUp className="transition-transform duration-300" /> : <ChevronDown className="transition-transform duration-300" />}
              </div>

              {/* Expanded Content */}
              {expandedSection === para.id && (
                <div className="p-4 space-y-4 overflow-visible relative animate-slideDown">
                  <div className="bg-white rounded p-3">
                    <p className="font-semibold text-gray-700 mb-2">📎 Purpose / Propósito:</p>
                    <p className="text-gray-600">{eldMode && para.content.purposeES ? para.content.purposeES : para.content.purpose}</p>
                  </div>

                  {/* Food Bank for Paragraph 1 in ELD Mode */}
                  {eldMode && para.id === 1 && para.content.foodBank && (
                    <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-300 rounded p-3">
                      <p className="font-semibold text-gray-800 mb-2">🍽️ {para.content.foodBank.label}</p>
                      <div className="flex flex-wrap gap-2">
                        {para.content.foodBank.foods.map((food, idx) => (
                          <span key={idx} className="bg-white px-3 py-1 rounded-full text-sm font-medium border border-yellow-200">
                            {food}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Word Bank for ELD Mode */}
                  {eldMode && para.content.wordBank && (
                    <div className="bg-blue-50 border-2 border-blue-200 rounded p-3">
                      <p className="font-semibold text-blue-800 mb-2">📚 {para.content.wordBank.label}</p>
                      <div className="grid grid-cols-2 gap-2">
                        {para.content.wordBank.words.map((word, idx) => (
                          <div key={idx} className="bg-white p-2 rounded border border-blue-100">
                            <span className="text-lg mr-2">{word.emoji}</span>
                            <span className="font-semibold text-gray-800">{word.en}</span>
                            <span className="text-gray-500 text-sm"> / {word.es}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {para.content.structure && (
                    <div className="bg-white rounded p-3 overflow-visible">
                      <div className="flex items-center gap-2 mb-3">
                        <p className="font-semibold text-gray-700">📝 Sentence Structure / Estructura:</p>
                        <span className="text-xs text-gray-500 italic">(hover for help / pasa el ratón para ayuda)</span>
                      </div>
                      <div className="space-y-3">
                        {para.content.structure.map((sentence, sentenceIdx) => (
                          <div key={sentence.num} className="relative">
                            <div
                              className="flex gap-2"
                              onMouseEnter={() => sentence.frame && setHoveredSentence(`${para.id}-${sentence.num}`)}
                              onMouseLeave={() => setHoveredSentence(null)}
                            >
                              <span className="text-2xl flex-shrink-0 mt-0.5">
                                {sentence.emoji}
                              </span>
                              <span className="bg-gray-200 text-gray-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">
                                {sentence.num}
                              </span>
                              <p className="text-gray-600 cursor-help hover:text-gray-800 transition-colors flex-1">
                                {eldMode && sentence.textES ? sentence.textES : sentence.text}
                                {sentence.frame && (
                                  <span className="ml-1 text-gray-400 hover:text-gray-600 transition-colors">
                                    💡
                                  </span>
                                )}
                              </p>
                            </div>
                            {sentence.frame && hoveredSentence === `${para.id}-${sentence.num}` && (
                              <div
                                className={`absolute z-[9999] w-96 p-3 bg-gray-900 text-white text-sm rounded-lg shadow-2xl animate-fadeIn ${
                                  // For sentence 3 and 4, position above
                                  sentenceIdx >= 2
                                    ? 'bottom-full mb-2 left-8'
                                    : 'top-full mt-2 left-8'
                                }`}
                                style={{
                                  maxHeight: '300px',
                                  overflowY: 'auto'
                                }}
                              >
                                <div className={`absolute left-4 w-0 h-0 border-l-4 border-r-4 border-transparent ${
                                  sentenceIdx >= 2
                                    ? '-bottom-2 border-t-4 border-t-gray-900'
                                    : '-top-2 border-b-4 border-b-gray-900'
                                }`}></div>
                                <p className="font-semibold mb-2 text-yellow-300">
                                  {eldMode ? 'English sentence starters:' : 'Choose a sentence starter:'}
                                </p>
                                {Array.isArray(eldMode && sentence.frameELD ? sentence.frameELD : sentence.frame) ? (
                                  <div className="space-y-2">
                                    {(eldMode && sentence.frameELD ? sentence.frameELD : sentence.frame).map((option, idx) => (
                                      <div key={idx} className="bg-gray-800 p-2 rounded">
                                        <span className="text-yellow-200 font-bold mr-2">Option {idx + 1}:</span>
                                        <span className="italic text-gray-100">{option}</span>
                                      </div>
                                    ))}
                                  </div>
                                ) : (
                                  <p className="italic bg-gray-800 p-2 rounded text-gray-100">
                                    {eldMode && sentence.frameELD ? sentence.frameELD : sentence.frame}
                                  </p>
                                )}
                                {/* Spanish translations in ELD mode */}
                                {eldMode && sentence.frameES && (
                                  <>
                                    <p className="font-semibold mt-3 mb-2 text-green-300">En español:</p>
                                    {Array.isArray(sentence.frameES) ? (
                                      <div className="space-y-2">
                                        {sentence.frameES.map((option, idx) => (
                                          <div key={idx} className="bg-gray-800 p-2 rounded">
                                            <span className="text-green-200 font-bold mr-2">Opción {idx + 1}:</span>
                                            <span className="italic text-gray-100">{option}</span>
                                          </div>
                                        ))}
                                      </div>
                                    ) : (
                                      <p className="italic bg-gray-800 p-2 rounded text-gray-100">{sentence.frameES}</p>
                                    )}
                                  </>
                                )}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {para.content.options && (
                    <div className="bg-white rounded p-3">
                      <p className="font-semibold text-gray-700 mb-3">🎯 Choose ONE Angle / Escoge UNA razón:</p>
                      <div className="space-y-3">
                        {para.content.options.map((option, idx) => (
                          <div
                            key={idx}
                            className={`border-2 rounded p-3 cursor-pointer transition-colors ${
                              selectedReason === idx
                                ? 'border-orange-500 bg-orange-50'
                                : 'border-gray-200 hover:border-orange-300'
                            }`}
                            onClick={() => setSelectedReason(idx)}
                          >
                            <div className="font-semibold text-gray-700 mb-2">
                              <span className="text-xl mr-2">{option.icon}</span>
                              {eldMode && option.typeES ? `${option.type} / ${option.typeES}` : option.type}
                            </div>
                            <p className="text-sm text-gray-600 mb-2">
                              <strong>{eldMode ? '💭 Think about / Piensa en:' : 'Think about:'}</strong> {eldMode && option.textELD ? option.textELD : option.text}
                            </p>
                            <div className="text-xs text-gray-500 italic bg-gray-50 p-2 rounded">
                              <p className="font-semibold mb-1 not-italic">
                                {eldMode ? 'English sentence starters:' : 'Sentence starters:'}
                              </p>
                              {Array.isArray(eldMode && option.frameELD ? option.frameELD : option.frame) ? (
                                <div className="space-y-1">
                                  {(eldMode && option.frameELD ? option.frameELD : option.frame).map((starter, i) => (
                                    <div key={i}>
                                      <span className="text-orange-600 font-bold mr-1">•</span>
                                      {starter}
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <p>{eldMode && option.frameELD ? option.frameELD : option.frame}</p>
                              )}
                              {eldMode && option.frameES && (
                                <>
                                  <p className="font-semibold mt-2 mb-1 not-italic text-green-700">En español:</p>
                                  {Array.isArray(option.frameES) ? (
                                    <div className="space-y-1">
                                      {option.frameES.map((starter, i) => (
                                        <div key={i}>
                                          <span className="text-green-600 font-bold mr-1">•</span>
                                          {starter}
                                        </div>
                                      ))}
                                    </div>
                                  ) : (
                                    <p>{option.frameES}</p>
                                  )}
                                </>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {para.content.transitions && (
                    <div className="bg-blue-50 border border-blue-200 rounded p-3">
                      <p className="font-semibold text-blue-800 mb-2 text-sm">{para.content.transitions.label}</p>
                      <div className="flex flex-wrap gap-2">
                        {para.content.transitions.words.map((word, idx) => (
                          <span key={idx} className="bg-white px-3 py-1 rounded-full text-xs font-medium text-blue-700 border border-blue-200">
                            {word}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="bg-yellow-50 border border-yellow-200 rounded p-3 flex items-start gap-2">
                    <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                    <p className="text-sm text-gray-700">
                      <strong>Remember / Recuerda:</strong> {eldMode && para.content.tipsELD ? para.content.tipsELD : para.content.tips}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Formal Closing */}
          <div className="bg-teal-50 border-2 border-teal-200 rounded-lg overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            {/* Header */}
            <div
              className="bg-gradient-to-r from-teal-400 to-teal-500 text-white p-4 cursor-pointer flex items-center justify-between transition-all duration-300 hover:shadow-md"
              onClick={() => toggleSection('closing')}
            >
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <h3 className="font-bold text-lg">Formal Closing</h3>
                  <p className="text-sm opacity-90">(not counted in word count)</p>
                </div>
              </div>
              {expandedSection === 'closing' ? <ChevronUp className="transition-transform duration-300" /> : <ChevronDown className="transition-transform duration-300" />}
            </div>
            {/* Content */}
            {expandedSection === 'closing' && (
              <div className="p-4 animate-slideDown">
                <div className="bg-white rounded p-4 space-y-3">
                  <p className="text-gray-700">Respectfully,</p>
                  <div className="pt-4 pb-2">
                    <div className="border-b-2 border-gray-300 w-48"></div>
                    <p className="text-sm text-gray-500 italic mt-1">(Your signature)</p>
                  </div>
                  <p className="text-gray-700 font-medium">Your Name Here</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Tools */}
        <div className="space-y-4">
          {/* Visual Word Guide */}
          <div className="bg-white rounded-lg shadow-md p-4 transition-all duration-300 hover:shadow-xl">
            <h3 className="font-bold text-gray-700 mb-3">📊 Paragraph Balance {eldMode && '/ Balance'}</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-sm w-20">Intro:</span>
                <div className="flex-1 bg-gray-200 rounded-full h-6 relative">
                  <div className="bg-blue-500 h-full rounded-full" style={{width: eldMode ? '25%' : '45%'}}></div>
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold">
                    {eldMode ? '25' : '45'} words
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm w-20">Evidence:</span>
                <div className="flex-1 bg-gray-200 rounded-full h-6 relative">
                  <div className="bg-green-500 h-full rounded-full" style={{width: eldMode ? '35%' : '75%'}}></div>
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold">
                    {eldMode ? '35' : '75'} words
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm w-20">Support:</span>
                <div className="flex-1 bg-gray-200 rounded-full h-6 relative">
                  <div className="bg-orange-500 h-full rounded-full" style={{width: eldMode ? '35%' : '75%'}}></div>
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold">
                    {eldMode ? '35' : '75'} words
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm w-20">Conclude:</span>
                <div className="flex-1 bg-gray-200 rounded-full h-6 relative">
                  <div className="bg-purple-500 h-full rounded-full" style={{width: eldMode ? '25%' : '55%'}}></div>
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold">
                    {eldMode ? '25' : '55'} words
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-3 text-center font-bold text-green-600">
              Total: {eldMode ? '120' : '250'} words ✓
            </div>
          </div>

          {/* Quick Checklist */}
          <div className="bg-white rounded-lg shadow-md p-4 transition-all duration-300 hover:shadow-xl">
            <h3 className="font-bold text-gray-700 mb-3">✅ Quick Checklist {eldMode && '/ Lista Rápida'}</h3>
            <div className="space-y-2">
              {(eldMode ? [
                "👋 Your name & school / Tu nombre y escuela",
                "🍽️ Say what food you want / Di qué comida quieres",
                "📊 Include 1 number from survey / Incluye 1 número de la encuesta",
                "💪 Give 1 reason (easy, healthy, or cultural) / Da 1 razón (fácil, saludable, o cultural)",
                "🙏 Say thank you / Di gracias",
                "📝 100-140 total words / palabras totales"
              ] : [
                "Greeting with your name & school",
                "State your food proposal clearly",
                "Include 1 survey statistic",
                "Include 1 strong supporting reason with evidence (nutrition, practical, or cultural)",
                "Address a concern with evidence",
                "Professional closing",
                "250-300 total words"
              ]).map((item, idx) => (
                <label key={idx} className="flex items-center gap-2 text-sm cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors duration-200">
                  <input
                    type="checkbox"
                    className="w-4 h-4 cursor-pointer transition-transform duration-200 hover:scale-110"
                    checked={checkedItems[idx] || false}
                    onChange={(e) => {
                      setCheckedItems({...checkedItems, [idx]: e.target.checked});
                    }}
                  />
                  <span className={`text-gray-600 transition-all duration-300 ${checkedItems[idx] ? 'line-through opacity-60' : ''}`}>{item}</span>
                  {checkedItems[idx] && <span className="ml-auto text-green-500 animate-fadeIn">✓</span>}
                </label>
              ))}
            </div>
          </div>

          {/* Optional Sentence Frames */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 transition-all duration-300 hover:shadow-lg">
            <div
              className="flex items-center justify-between cursor-pointer"
              onClick={() => setShowFrames(!showFrames)}
            >
              <h3 className="font-bold text-yellow-800">🏗️ Need Help Starting?</h3>
              {showFrames ? <ChevronUp className="text-yellow-800" /> : <ChevronDown className="text-yellow-800" />}
            </div>
            {showFrames && (
              <div className="mt-3 space-y-3 text-sm">
                <div className="bg-white p-2 rounded">
                  <p className="font-semibold text-gray-700 mb-1">Paragraph 1:</p>
                  <p className="text-gray-600">My name is ___ and I am ___. I am writing to ___. This would ___.</p>
                </div>
                <div className="bg-white p-2 rounded">
                  <p className="font-semibold text-gray-700 mb-1">Paragraph 2:</p>
                  <p className="text-gray-600">According to our survey, ___% of students ___. Additionally, ___% ___. ___ would solve this because ___.</p>
                </div>
                <div className="bg-white p-2 rounded">
                  <p className="font-semibold text-gray-700 mb-1">Paragraph 3:</p>
                  <p className="text-gray-600">[Food] is [practical/healthy/cultural] because ___. It ___. Also, ___.</p>
                </div>
                <div className="bg-white p-2 rounded">
                  <p className="font-semibold text-gray-700 mb-1">Paragraph 4:</p>
                  <p className="text-gray-600">I understand ___ might be a concern, but ___. Our survey shows ___. Thank you for ___.</p>
                </div>
              </div>
            )}
          </div>

          {/* Tips */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 transition-all duration-300 hover:shadow-lg">
            <h3 className="font-bold text-blue-800 mb-2 flex items-center gap-2">
              <Info className="w-5 h-5" />
              Pro Tips
            </h3>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Every word counts - no fluff!</li>
              <li>• Use specific percentages, not "many"</li>
              <li>• One complete idea per sentence</li>
              <li>• Professional tone throughout</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LetterDashboard;