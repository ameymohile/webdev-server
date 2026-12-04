// marks each question right or wrong and adds up the points
export default function grade(quiz, answers) {
  const results = {};
  let score = 0;
  let total = 0;
  for (const q of quiz.questions) {
    const answer = answers[q._id];
    let right = false;
    if (q.type === "MC") {
      right = q.choices.some((c) => c._id === answer && c.correct);
    } else if (q.type === "TF") {
      right = answer !== undefined && String(answer) === String(q.correct);
    } else if (q.type === "FILL") {
      const typed = String(answer ?? "").trim().toLowerCase();
      right = typed !== "" &&
        q.answers.some((a) => a.trim().toLowerCase() === typed);
    }
    results[q._id] = right;
    total += q.points || 0;
    if (right) score += q.points || 0;
  }
  return { score, total, results };
}
