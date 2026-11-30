(function () {
  "use strict";

  var ART = window.ART;
  ART.snakeCover = "art/snake-cover.jpg";
  ART.snakeEgg = "art/snake-egg.jpg";
  ART.snakeHatch = "art/snake-hatch.jpg";
  ART.snakeApple = "art/snake-apple.jpg";
  ART.snakeBerries = "art/snake-berries.jpg";
  ART.snakeMushrooms = "art/snake-mushrooms.jpg";
  ART.snakePeas = "art/snake-peas.jpg";
  ART.snakeCherries = "art/snake-cherries.jpg";
  ART.snakeFeast = "art/snake-feast.jpg";
  ART.snakeTummy = "art/snake-tummy.jpg";
  ART.snakeRest = "art/snake-rest.jpg";
  ART.snakeShed = "art/snake-shed.jpg";
  ART.snakeHome = "art/snake-home.jpg";
  ART.listen = ART.listen || "art/listen.jpg";

  window.STORIES.push({
    id: "hungry-snake",
    title: "The Very Hungry Snake",
    level: 2,
    pages: [
      { art: "snakeCover", text: "The Very Hungry Snake." },
      {
        art: "snakeEgg",
        text: "On Sunday morning, a tiny egg sat on a warm stone.",
        word: { tiny: "very, very small" }
      },
      {
        type: "predict",
        art: "listen",
        text: "What do you think will hatch from the egg?",
        answer: "A snake. (Any thoughtful guess is good.)",
        hint: "Look back at the title if he wants a clue."
      },
      {
        art: "snakeHatch",
        text: "On Monday the egg cracked. Out came a snake no bigger than a pea."
      },
      {
        art: "snakeApple",
        text: "He was hungry. On Monday he ate one sweet apple."
      },
      {
        art: "snakeBerries",
        text: "On Tuesday he ate two plump blueberries.",
        word: { plump: "round and full" }
      },
      {
        art: "snakeMushrooms",
        text: "On Wednesday he ate three soft mushrooms."
      },
      {
        type: "question",
        kind: "recall",
        art: "listen",
        q: "What did the snake eat on Tuesday?",
        answer: "Two blueberries.",
        hint: "The blue ones."
      },
      {
        art: "snakePeas",
        text: "On Thursday he ate four round peas."
      },
      {
        art: "snakeCherries",
        text: "On Friday he ate five ripe cherries."
      },
      {
        type: "predict",
        art: "listen",
        text: "He is still hungry. What might he do on Saturday?",
        answer: "Eat even more. Tomorrow is the feast.",
        hint: "He has eaten more each day."
      },
      {
        art: "snakeFeast",
        text: "On Saturday he ate an enormous feast: a leaf, a plum, a bean, and a whole cucumber.",
        word: { enormous: "very, very big" }
      },
      {
        type: "question",
        kind: "vocabulary",
        art: "snakeFeast",
        q: "What does enormous mean?",
        answer: "Very, very big.",
        hint: "Think of the size of the feast."
      },
      {
        art: "snakeTummy",
        text: "That night his tummy ached. He had eaten far too much."
      },
      {
        type: "question",
        kind: "inference",
        art: "snakeTummy",
        q: "Why did his tummy hurt?",
        answer: "Because he ate too much at the feast.",
        hint: "Think about Saturday."
      },
      {
        art: "snakeRest",
        text: "On Sunday he rested on a cool stone and sipped a drop of dew."
      },
      {
        art: "snakeShed",
        text: "After a long rest he felt better. He had slipped out of his old skin.",
        word: { slipped: "slid out, gently" }
      },
      {
        type: "question",
        kind: "sequence",
        art: "listen",
        q: "What came first — the feast, the egg, or the new skin?",
        answer: "The egg.",
        hint: "The story starts on a stone."
      },
      {
        type: "question",
        kind: "feelings",
        art: "snakeShed",
        q: "How do you think the snake felt when his new skin showed?",
        answer: "Proud, glad, surprised — any feeling with a reason is good.",
        hint: "Ask why he thinks that."
      },
      {
        art: "snakeHome",
        text: "He was not a tiny snake any more. He had learned to listen to his tummy."
      },
      {
        type: "retell",
        arts: ["snakeEgg", "snakeFeast", "snakeTummy", "snakeShed"],
        text: "Look at the pictures. Tell the story in the right order.",
        answer: "Egg, then the feast, then the sore tummy, then the new skin.",
        hint: "He can point as he talks. Press A after he finishes."
      },
      {
        art: "snakeHome",
        text: "The snake slid slowly home, full, and glad."
      }
    ]
  });
})();
