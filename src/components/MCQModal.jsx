import { useState } from 'react';
import { X, CheckCircle, XCircle, RotateCcw } from 'lucide-react';
import './MCQModal.css';

const MCQModal = ({ course, onClose }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [selectedOption, setSelectedOption] = useState('');
  const [isAnswered, setIsAnswered] = useState(false);

  const questions = course.questions;

  const handleOptionSelect = (option) => {
    if (isAnswered) return;
    
    setSelectedOption(option);
    setIsAnswered(true);

    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption('');
      setIsAnswered(false);
    } else {
      setShowResults(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResults(false);
    setSelectedOption('');
    setIsAnswered(false);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>
          <X size={24} />
        </button>

        <div className="modal-header">
          <h3>{course.title} Assessment</h3>
        </div>

        {!showResults ? (
          <div className="quiz-container">
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
            <p className="question-counter">Question {currentQuestion + 1} of {questions.length}</p>
            
            <div className="question-card">
              <h4>{questions[currentQuestion].q}</h4>
              
              <div className="options-grid">
                {questions[currentQuestion].options.map((option, index) => {
                  let optionClass = "";
                  if (isAnswered) {
                    if (option === questions[currentQuestion].answer) {
                      optionClass = "correct";
                    } else if (option === selectedOption) {
                      optionClass = "incorrect";
                    }
                  } else if (option === selectedOption) {
                    optionClass = "selected";
                  }

                  return (
                    <button 
                      key={index}
                      className={`option-btn ${optionClass}`}
                      onClick={() => handleOptionSelect(option)}
                      disabled={isAnswered}
                    >
                      {option}
                      {isAnswered && option === questions[currentQuestion].answer && <CheckCircle size={18} className="icon-correct" />}
                      {isAnswered && option === selectedOption && option !== questions[currentQuestion].answer && <XCircle size={18} className="icon-incorrect" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="modal-footer">
              <button 
                className="btn btn-primary" 
                onClick={handleNext}
                disabled={!isAnswered}
              >
                {currentQuestion + 1 === questions.length ? 'Finish' : 'Next Question'}
              </button>
            </div>
          </div>
        ) : (
          <div className="results-container">
            <div className="score-circle">
              <h2>{score}/{questions.length}</h2>
              <p>Score</p>
            </div>
            
            <h3 className="result-message">
              {score === questions.length ? 'Outstanding!' : 
               score >= questions.length / 2 ? 'Good Job!' : 'Keep Practicing!'}
            </h3>
            <p className="result-detail">
              You correctly answered {score} out of {questions.length} questions for {course.title}.
            </p>

            <div className="result-actions">
              <button className="btn btn-outline" onClick={resetQuiz}>
                <RotateCcw size={18} /> Retake Quiz
              </button>
              <button className="btn btn-primary" onClick={onClose}>
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MCQModal;
