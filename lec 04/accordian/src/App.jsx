
import { useState } from "react";
import "./App.css";

function App() {
  const [activeIndex, setActiveIndex] = useState(null);

  const accordionData = [
    {
      title: "What is React?",
      content:
        "React is a JavaScript library developed by Meta for building interactive user interfaces."
    },
    {
      title: "What is JSX?",
      content:
        "JSX is a syntax extension that allows you to write HTML-like code inside JavaScript."
    },
    {
      title: "What are React Components?",
      content:
        "Components are reusable building blocks of a React application. They help divide the UI into smaller parts."
    },
    {
      title: "What is useState Hook?",
      content:
        "useState is a React Hook that allows functional components to store and update state."
    },
    {
      title: "What is useEffect Hook?",
      content:
        "useEffect is used to perform side effects such as fetching data, timers, and subscriptions in React."
    }
  ];

  const toggleAccordion = (index) => {
    setActiveIndex((currentIndex) =>
      currentIndex === index ? null : index
    );
  };

  return (
    <div className="app">
      <div className="accordion-container">
        <div className="heading">
          <span className="tag">REACT COMPONENT</span>
          <h1>Frequently Asked Questions</h1>
          <p>
            Learn React concepts with this interactive accordion.
          </p>
        </div>

        <div className="accordion">
          {accordionData.map((item, index) => (
            <div
              className={`accordion-item ${
                activeIndex === index ? "active" : ""
              }`}
              key={item.title}
            >
              <button
                className="accordion-question"
                onClick={() => toggleAccordion(index)}
                aria-expanded={activeIndex === index}
                aria-controls={`panel-${index}`}
              >
                <span className="number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="question-text">
                  {item.title}
                </span>

                <span className="icon">
                  {activeIndex === index ? "−" : "+"}
                </span>
              </button>

              <div
                id={`panel-${index}`}
                className="accordion-answer"
                hidden={activeIndex !== index}
              >
                <p>{item.content}</p>
              </div>
            </div>
          ))}
        </div>

        <footer>
          Made with <span>♥</span> using React
        </footer>
      </div>
    </div>
  );
}

export default App;
