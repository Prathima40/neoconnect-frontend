"use client";
import { useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

interface Poll {
  question: string;
  options: string[];
  votes: number[];
}

export default function Polls() {
  const [polls, setPolls] = useState<Poll[]>([]);
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", ""]);

  const createPoll = () => {
    if (question && options.filter((o) => o).length >= 2) {
      setPolls([
        ...polls,
        {
          question,
          options: options.filter((o) => o),
          votes: new Array(options.filter((o) => o).length).fill(0),
        },
      ]);
      setQuestion("");
      setOptions(["", ""]);
    }
  };

  const vote = (pollIndex: number, optionIndex: number) => {
    const newPolls = [...polls];
    newPolls[pollIndex].votes[optionIndex]++;
    setPolls(newPolls);
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Polls</h1>

      <h2>Create Poll</h2>
      <input
        type="text"
        placeholder="Question"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />
      <br />
      {options.map((opt, i) => (
        <div key={i}>
          <input
            type="text"
            placeholder={`Option ${i + 1}`}
            value={opt}
            onChange={(e) => {
              const newOpts = [...options];
              newOpts[i] = e.target.value;
              setOptions(newOpts);
            }}
          />
          {options.length > 2 && (
            <button
              onClick={() => setOptions(options.filter((_, idx) => idx !== i))}
            >
              Remove
            </button>
          )}
        </div>
      ))}
      <button onClick={() => setOptions([...options, ""])}>Add Option</button>
      <br />
      <button onClick={createPoll}>Create Poll</button>

      <h2>Polls</h2>
      {polls.map((poll, i) => (
        <div key={i} style={{ marginBottom: "20px" }}>
          <h3>{poll.question}</h3>
          {poll.options.map((opt, j) => (
            <button key={j} onClick={() => vote(i, j)}>
              {opt} ({poll.votes[j]})
            </button>
          ))}
          <Bar
            data={{
              labels: poll.options,
              datasets: [
                {
                  label: "Votes",
                  data: poll.votes,
                  backgroundColor: "rgba(75, 192, 192, 0.6)",
                },
              ],
            }}
          />
        </div>
      ))}
    </div>
  );
}
