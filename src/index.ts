import readline from "node:readline";
import type { Interface } from "node:readline"; // Här importeras bara typer

type Question = {
  text: string;
  answer: string;
};

const rl: Interface = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(rl: readline.Interface, prompt: string): Promise<string> {
  return new Promise((resolve) => rl.question(prompt + " ", resolve));
}

function checkAnswer(question: Question, userAnswer: string): boolean {
  if (userAnswer.trim().toLowerCase() === question.answer.toLowerCase()) {
    console.log("Rätt svar");
    return true;
  } else {
    console.log("fel, rätt svar är:" + question.answer);
    return false;
  }
}

const questions: Question[] = [
  {
    text: "Finish the poem, Early to bed early to rise,",
    answer: "Keeps a man young wealthy and wise",
  },
  { text: "Finish the poem, Life is short but", answer: "the grave is long" },
  { text: "what is the capital of Japan", answer: "Tokyo" },
];

async function main() {
  let score = 0;

  
  for (const q of questions) {
    const userAnswer = await ask(rl, q.text);
    if (checkAnswer(q, userAnswer)) {
      score++;
    }
    console.log(""); 
  }

  console.log(`Du fick ${score} av ${questions.length} rätt! ✅`);
  rl.close();
}

main();
