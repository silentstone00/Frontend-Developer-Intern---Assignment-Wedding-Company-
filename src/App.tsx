import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from "framer-motion"
import SmartAnimateTransition from './SmartAnimateTransition'

interface RollingCounterProps {
  targetScore: number
}

const RollingCounter: React.FC<RollingCounterProps> = ({ targetScore }) => {
  const [currentScore, setCurrentScore] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    if (targetScore === 0) {
      setCurrentScore(0)
      setIsComplete(true)
      return
    }

    setIsComplete(false)
    let score = 0
    
    const interval = setInterval(() => {
      if (score < targetScore) {
        score += 1
        setCurrentScore(score)
      } else {
        clearInterval(interval)
        setIsComplete(true)
      }
    }, 50) // Speed of counting (50ms per increment)

    return () => clearInterval(interval)
  }, [targetScore])

  return (
    <div style={{ display: 'inline-block' }}>
      <AnimatePresence mode="wait">
        <motion.span
          key={currentScore}
          className="score-number"
          initial={{ y: -10, opacity: 0.8 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ 
            duration: 0.1,
            ease: "easeOut"
          }}
        >
          {currentScore}
        </motion.span>
      </AnimatePresence>
    </div>
  )
}



type Question = {
  id: number
  prompt: string
  options: string[]
  answer: string
}

const questions: Question[] = [
  {
    id: 1,
    prompt: 'What sound does a cat make?',
    options: ['Bhau-Bhau', 'Meow-Meow', 'Oink-Oink'],
    answer: 'Meow-Meow',
  },
  {
    id: 2,
    prompt: 'What would you probably find in your fridge?',
    options: ['Shoes', 'Ice Cream', 'Books'],
    answer: 'Ice Cream',
  },
  {
    id: 3,
    prompt: 'What color are bananas?',
    options: ['Blue', 'Yellow', 'Red'],
    answer: 'Yellow',
  },
  {
    id: 4,
    prompt: 'How many stars are in the sky?',
    options: ['Two', 'Infinite', 'One Hundred'],
    answer: 'Infinite',
  },
]

const pawGif = '/cat-paw.gif' // place your local paw GIF in public/cat-paw.gif


function App() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [showResults, setShowResults] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const prevIndexRef = useRef(currentIndex)
  const direction =
    currentIndex > prevIndexRef.current ? 'forward' : currentIndex < prevIndexRef.current ? 'backward' : 'forward'

  useEffect(() => {
    prevIndexRef.current = currentIndex
  }, [currentIndex])

  const currentQuestion = questions[currentIndex]

  const score = useMemo(() => {
    const correct = questions.filter((q) => answers[q.id] === q.answer).length
    return Math.round((correct / questions.length) * 100) || 0
  }, [answers])

  const handleSelect = (choice: string) => {
    setAnswers((prev) => {
      const currentAnswer = prev[currentQuestion.id]
      if (currentAnswer === choice) {
        // Deselect if clicking the same option
        const newAnswers = { ...prev }
        delete newAnswers[currentQuestion.id]
        return newAnswers
      } else {
        // Select the new option
        return { ...prev, [currentQuestion.id]: choice }
      }
    })
  }

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1)
    } else {
      setShowResults(true)
    }
  }

  const handlePrev = () => {
    setCurrentIndex((i) => Math.max(i - 1, 0))
  }

  const restart = () => {
    // Trigger Smart Animate transition
    setIsTransitioning(true)
  }

  const handleTransitionComplete = () => {
    // Reset state after animation completes
    setAnswers({})
    setCurrentIndex(0)
    setShowResults(false)
    setIsTransitioning(false)
  }

  const renderProgress = () => (
    <div className="flex items-center">
      {questions.map((q, idx) => {
        const isCompleted = idx < currentIndex
        const isActive = idx === currentIndex && !showResults
        const isThick = isCompleted || isActive
        
        return (
          <div key={q.id} className="flex items-center">
            <div 
              style={{ 
                width: isThick ? '212px' : '216px',
                height: '0px',
                borderTop: isThick ? '8px solid #15313D' : '2px solid #E3E3E3',
                borderRadius: isThick ? '9999px' : '0px',
                transition: 'all 320ms ease'
              }}
            />
            {idx < questions.length - 1 && (
              <div style={{ width: isThick ? '18px' : '11px' }} />
            )}
          </div>
        )
      })}
    </div>
  )

  const renderOptions = () => (
    <div className="flex flex-col items-center" style={{ gap: '14px' }}>
      {currentQuestion.options.map((option) => {
        const isActive = answers[currentQuestion.id] === option
        return (
          <button
            key={option}
            onClick={() => handleSelect(option)}
            className={`option-pattern flex h-[78px] w-[896px] items-center justify-center text-[20px] font-semibold transition-all duration-200 ${
              isActive ? 'option-selected' : ''
            }`}
          >
            {option}
          </button>
        )
      })}
    </div>
  )

  const renderResultsPage = () => {
    console.log('Rendering results page with score:', score)
    
    return (
      <div style={{ 
        width: '1920px', 
        height: '1080px', 
        backgroundColor: '#F4FDFF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Keep Learning Badge - NO SHADOW */}
          <div style={{ 
            width: '198px',
            height: '45px',
            borderRadius: '8px',
            backgroundColor: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'Manrope, sans-serif',
            fontSize: '20px',
            color: '#15313D',
            margin: '0 auto'
            // NO box-shadow - no shadow
          }}>
            Keep Learning!
          </div>
          
          {/* Score Section */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="final-score-text">
              <h2>Your Final score is</h2>
            </div>
            <div className="score-container">
              <RollingCounter targetScore={score} />
              <span className="score-percent">%</span>
            </div>
          </div>
          
          {/* Start Again Button */}
          <button
            onClick={restart}
            style={{ 
              width: '200px',
              height: '50px',
              margin: '0 auto', 
              display: 'block', 
              borderRadius: '10px', 
              background: 'linear-gradient(to right, #C6E9F7 0%, #E5F8FF 100%)', // Same as submit button
              fontSize: '22px', 
              fontWeight: '600', // Semi-bold
              fontFamily: 'Inter, sans-serif',
              color: '#15313D', 
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Start Again
          </button>
        </div>
      </div>
    )
  }

  const renderQuizPage = () => {
    const isFirstQuestion = currentIndex === 0
    const onLastQuestion = currentIndex === questions.length - 1

    return (
      <div className="page-shell">
        <div className="screen-frame relative w-full max-w-[1624px]">
          <div className="inner-panel relative">
            <div className="flex flex-col items-center text-center overflow-visible">
              <div className="title-container" style={{ marginTop: '15px' }}>
                <h1 className="title-gradient">
                  Test Your Knowledge
                </h1>
              </div>
              <div style={{ marginTop: '4px' }}>
                <p className="results-badge">
                  Answer all questions to see your results
                </p>
              </div>
              <div style={{ marginTop: '53px' }} className="flex w-full justify-center">
                <div className="flex justify-center">
                  {renderProgress()}
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center" style={{ gap: '14px', marginTop: '53px' }}>
              <div className="question-bar flex h-[78px] w-[896px] items-center justify-center text-center text-[19px] font-semibold text-[#0f2f44]">
                {currentQuestion.id}. {currentQuestion.prompt}
              </div>
              {renderOptions()}
            </div>

            <div className="flex w-full items-center justify-center" style={{ marginTop: '38px' }}>
              <div className="flex w-[896px] items-center justify-end gap-3">
              {onLastQuestion ? (
                <button
                  onClick={handleNext}
                  className="nav-button"
                  style={{
                    width: '141px',
                    height: '50px',
                    fontSize: '22px',
                    fontWeight: '600',
                    fontFamily: 'Inter, sans-serif',
                    color: '#15313D'
                  }}
                >
                  Submit
                </button>
              ) : (
                <>
                  <button
                    onClick={handlePrev}
                    disabled={isFirstQuestion}
                    className={`h-11 w-11 ${
                      isFirstQuestion ? 'nav-button-prev-disabled' : 'nav-button-prev-active'
                    }`}
                    aria-label="Previous question"
                  >
                    <span style={{ fontSize: '16px', lineHeight: '16px', width: '16px', height: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>←</span>
                  </button>
                  <button
                    onClick={handleNext}
                    className="nav-button h-11 w-11"
                    aria-label="Next question"
                  >
                    <span style={{ fontSize: '16px', lineHeight: '16px', width: '16px', height: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>→</span>
                  </button>
                </>
              )}
              </div>
            </div>

            {isFirstQuestion && (
              <>
                <img
                  src="/Group.svg"
                  alt="Group"
                  className="pointer-events-none absolute z-10 object-contain"
                  style={{ 
                    bottom: '146.94px',
                    left: 'calc(50% - 865.91px)',
                    width: '196.51px',
                    height: '96.06px'
                  }}
                  onError={(e) => {
                    const target = e.currentTarget
                    target.style.display = 'none'
                  }}
                />
              <div className="pointer-events-none absolute left-[50px] bottom-0 z-10">
                <img
                  src={pawGif}
                  alt="Paw waving"
                  className="h-[173.45px] w-[173.45px] object-contain"
                  onError={(e) => {
                    const target = e.currentTarget
                    target.style.display = 'none'
                  }}
                />
              </div>
              </>
            )}
          </div>
        </div>
      </div>
    )
  }
  // Wrap entire app with Smart Animate transition
  return (
    <SmartAnimateTransition 
      isAnimating={isTransitioning} 
      onAnimationComplete={handleTransitionComplete}
    >
      {showResults ? renderResultsPage() : renderQuizPage()}
    </SmartAnimateTransition>
  )
}

export default App
