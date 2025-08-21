"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_readline_1 = __importDefault(require("node:readline"));
const rl = node_readline_1.default.createInterface({
    input: process.stdin,
    output: process.stdout,
});
function ask(rl, prompt) {
    return new Promise((resolve) => rl.question(prompt + " ", resolve));
}
function checkAnswer(question, userAnswer) {
    if (userAnswer.trim().toLowerCase() === question.answer.toLowerCase()) {
        console.log("Rätt svar");
        return true;
    }
    else {
        console.log("fel, rätt svar är:" + question.answer);
        return false;
    }
}
const questions = [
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
