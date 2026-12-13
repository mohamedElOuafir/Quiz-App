import { useMemo, useState } from 'react'
import questions from './questions.js'

const LETTERS = ['A', 'B', 'C', 'D']

function App() {
  const [started, setStarted] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [answers, setAnswers] = useState([])
  const [showResult, setShowResult] = useState(false)

  const current = questions[currentIndex]
  const total = questions.length
  const answeredCount = answers.filter((a) => a !== undefined).length
  const score = useMemo(
    () => answers.reduce((acc, answer, i) => (answer === questions[i].correctIndex ? acc + 1 : acc), 0),
    [answers],
  )
  const finished = started && showResult
  const answered = selectedIndex !== null

  const handleSelect = (optionIndex) => {
    if (answered) return

    setSelectedIndex(optionIndex)
    setAnswers((prev) => {
      const next = [...prev]
      next[currentIndex] = optionIndex
      return next
    })
  }

  const handleNext = () => {
    if (currentIndex < total - 1) {
      setCurrentIndex((i) => i + 1)
      setSelectedIndex(null)
    } else {
      setShowResult(true)
    }
  }

  const handleRestart = () => {
    setStarted(false)
    setCurrentIndex(0)
    setSelectedIndex(null)
    setAnswers([])
    setShowResult(false)
  }

  const percentage = Math.round((score / total) * 100)

  const resultMessage = () => {
    if (percentage === 100) return 'Parfait ! Sans faute 🏆'
    if (percentage >= 70) return 'Très bien joué ! 🎉'
    if (percentage >= 50) return 'Pas mal, continue à réviser 👍'
    return "Courage, tu vas y arriver 💪"
  }

  if (!started) {
    return (
      <main className="app">
        <section className="card intro">
          <span className="badge">Quiz React.js</span>
          <h1>Teste tes connaissances</h1>
          <p className="subtitle">
            {total} questions à choix multiples sur React. Une seule bonne réponse
            par question, et ton score est calculé automatiquement.
          </p>
          <ul className="intro-list">
            <li>{total} questions</li>
            <li>Feedback immédiat</li>
            <li>Score final détaillé</li>
          </ul>
          <button className="btn primary" onClick={() => setStarted(true)}>
            Commencer le quiz
          </button>
        </section>
      </main>
    )
  }

  if (finished) {
    return (
      <main className="app">
        <section className="card result">
          <p className="result-label">Quiz terminé</p>
          <div className="score-circle">
            <strong>{percentage}%</strong>
            <span>{score} / {total}</span>
          </div>
          <h2>{resultMessage()}</h2>
          <p className="subtitle">
            Tu as {score} bonne{score > 1 ? 's' : ''} réponse{score > 1 ? 's' : ''} sur {total}.
          </p>

          <div className="review">
            {questions.map((q, i) => {
              const given = answers[i]
              const isCorrect = given === q.correctIndex
              return (
                <div key={q.id} className={`review-item ${isCorrect ? 'ok' : 'ko'}`}>
                  <div className="review-head">
                    <span className="review-icon">{isCorrect ? '✓' : '✕'}</span>
                    <span>{q.question}</span>
                  </div>
                  {!isCorrect && (
                    <div className="review-detail">
                      <p>
                        Ta réponse : <em>{given !== undefined ? q.options[given] : 'Aucune'}</em>
                      </p>
                      <p>
                        Bonne réponse : <strong>{q.options[q.correctIndex]}</strong>
                      </p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <button className="btn primary" onClick={handleRestart}>
            Rejouer le quiz
          </button>
        </section>
      </main>
    )
  }

  return (
    <main className="app">
      <section className="card quiz">
        <header className="quiz-header">
          <div>
            <p className="eyebrow">Question {currentIndex + 1} / {total}</p>
            <p className="score-live">Score : {score}</p>
          </div>
          <span className="category">React.js</span>
        </header>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${(answeredCount / total) * 100}%` }}
          />
        </div>

        <h2 className="question">{current.question}</h2>

        <div className="options">
          {current.options.map((option, i) => {
            const isCorrect = i === current.correctIndex
            const isSelected = i === selectedIndex
            let className = 'option'

            if (answered && isCorrect) className += ' correct'
            else if (answered && isSelected && !isCorrect) className += ' wrong'
            else if (answered) className += ' faded'

            return (
              <button
                key={option}
                className={className}
                onClick={() => handleSelect(i)}
                disabled={answered}
              >
                <span className="letter">{LETTERS[i]}</span>
                <span className="option-text">{option}</span>
                {answered && isCorrect && <span className="mark">✓</span>}
                {answered && isSelected && !isCorrect && <span className="mark">✕</span>}
              </button>
            )
          })}
        </div>

        {answered && (
          <div className={`feedback ${selectedIndex === current.correctIndex ? 'good' : 'bad'}`}>
            <strong>
              {selectedIndex === current.correctIndex ? 'Bonne réponse !' : 'Mauvaise réponse'}
            </strong>
            <p>{current.explanation}</p>
          </div>
        )}

        <footer className="quiz-footer">
          <span className="hint">
            {answered ? 'Bonne réponse surlignée en vert.' : 'Choisis une réponse.'}
          </span>
          <button
            className="btn primary"
            onClick={handleNext}
            disabled={!answered}
          >
            {currentIndex === total - 1 ? 'Voir mon score' : 'Question suivante'}
          </button>
        </footer>
      </section>
    </main>
  )
}

export default App
