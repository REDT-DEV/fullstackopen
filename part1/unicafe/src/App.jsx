import { useState } from "react";
function StaticLine({ text, value }) {
   return (
      <tr>
         <td>{text}</td>
         <td>
            {value} {text === "Positive" ? "%" : ""}
         </td>
      </tr>
   );
}

function Statics(props) {
   const feedback = props.feedback;
   const total = feedback.good + feedback.neutral + feedback.bad;
   const noFeedback = total === 0;

   return (
      <>
         <h1>Statistics</h1>
         {noFeedback ? (
            <p>No feedback given</p>
         ) : (
            <table>
               <tbody>
                  <StaticLine text="good" value={feedback.good} />
                  <StaticLine text="neutral" value={feedback.neutral} />
                  <StaticLine text="bad" value={feedback.bad} />
                  <StaticLine text="all" value={total} />
                  <StaticLine
                     text="average"
                     value={(feedback.good - feedback.bad) / total || 0}
                  />
                  <StaticLine
                     text="positive"
                     value={((feedback.good / total || 0) * 100).toFixed(1)}
                  />
               </tbody>
            </table>
         )}
      </>
   );
}
function App() {
   const [feedback, setFeedback] = useState({
      good: 0,
      neutral: 0,
      bad: 0,
   });

   return (
      <>
         <h1>give feedback</h1>
         <button
            onClick={() =>
               setFeedback({ ...feedback, good: feedback.good + 1 })
            }
         >
            good
         </button>
         <button
            onClick={() =>
               setFeedback({ ...feedback, neutral: feedback.neutral + 1 })
            }
         >
            neutral
         </button>
         <button
            onClick={() => setFeedback({ ...feedback, bad: feedback.bad + 1 })}
         >
            bad
         </button>
         <Statics feedback={feedback} />
      </>
   );
}

export default App;
