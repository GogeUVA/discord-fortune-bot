const fortunes = [
  "You will discover a 6/10 anime that becomes your entire personality.",
  "An overpowered protagonist cannot save you from tomorrow's embarrassment.",
  "You will say 'one more episode' and regret it deeply.",
  "A trash isekai will unexpectedly heal your soul.",
  "Your anime backlog will grow faster than humanly possible.",
  "You are destined to defend a controversial seasonal anime.",
  "A filler episode will emotionally destroy you.",
  "The anime girl in your profile picture blesses your semester.",
  "You will accidentally stay up until 4 AM watching anime clips.",
  "Your next favorite character has less than 20 minutes of screentime."
];

export function getRandomFortune() {
  return fortunes[Math.floor(Math.random() * fortunes.length)];
}