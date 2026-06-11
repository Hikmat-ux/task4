
// =========================================
// CINEMATIC LOADER
// =========================================

window.addEventListener('load', () => {

  const loader = document.getElementById('loader');

  setTimeout(() => {

    loader.style.opacity = '0';

    setTimeout(() => {

      loader.style.display = 'none';

    }, 400);

 }, 600);

});

// =========================================
// ENTER BUTTON
// =========================================

const enterBtn = document.getElementById('enterBtn');

enterBtn.addEventListener('click', () => {

  window.scrollTo({
    top: window.innerHeight,
    behavior: 'smooth'
  });

});

// =========================================
// QUIZ QUESTIONS
// =========================================

const questions = [

{
question:"Who founded the Mongol Empire?",
answers:[
"Genghis Khan",
"Julius Caesar",
"Napoleon",
"Suleiman"
],
correct:"Genghis Khan"
},

{
question:"Which empire built the Colosseum?",
answers:[
"Roman Empire",
"Ottoman Empire",
"Mongol Empire",
"British Empire"
],
correct:"Roman Empire"
},

{
question:"Which city fell in 1453?",
answers:[
"Rome",
"Paris",
"Constantinople",
"London"
],
correct:"Constantinople"
},

{
question:"Who was the famous Ottoman sultan?",
answers:[
"Suleiman",
"Alexander",
"Augustus",
"Charlemagne"
],
correct:"Suleiman"
},

{
question:"Where were pyramids built?",
answers:[
"China",
"India",
"Egypt",
"Persia"
],
correct:"Egypt"
},

{
question:"Largest contiguous empire?",
answers:[
"Mongol Empire",
"Roman Empire",
"Ottoman Empire",
"French Empire"
],
correct:"Mongol Empire"
},

{
question:"Who conquered Constantinople?",
answers:[
"Mehmed II",
"Napoleon",
"Caesar",
"Alexander"
],
correct:"Mehmed II"
},

{
question:"Which empire used gladiators?",
answers:[
"Roman Empire",
"British Empire",
"Mongol Empire",
"Ottoman Empire"
],
correct:"Roman Empire"
},

{
question:"Who was called the first emperor of Rome?",
answers:[
"Augustus",
"Nero",
"Caesar",
"Marcus Aurelius"
],
correct:"Augustus"
},

{
question:"Which empire ruled from Istanbul?",
answers:[
"Ottoman Empire",
"Roman Empire",
"Persian Empire",
"Mongol Empire"
],
correct:"Ottoman Empire"
},

{
question:"Which empire stretched from China to Europe?",
answers:[
"Mongol Empire",
"Roman Empire",
"French Empire",
"Persian Empire"
],
correct:"Mongol Empire"
},

{
question:"Who built the pyramids?",
answers:[
"Ancient Egyptians",
"Romans",
"Mongols",
"Ottomans"
],
correct:"Ancient Egyptians"
}

];

// =========================================
// QUIZ VARIABLES
// =========================================

let currentQuestion = 0;
let score = 0;
let shuffledQuestions = [];

// =========================================
// SHUFFLE QUESTIONS
// =========================================

function shuffle(array){

  return array.sort(() => Math.random() - 0.5);

}

// =========================================
// START QUIZ
// =========================================

function startQuiz(){

  shuffledQuestions = shuffle([...questions]).slice(0,10);

  currentQuestion = 0;

  score = 0;

  document.getElementById('quiz-result').innerHTML = '';

  loadQuestion();

}

// =========================================
// LOAD QUESTION
// =========================================

function loadQuestion(){

  const q = shuffledQuestions[currentQuestion];

  document.getElementById('question').innerHTML =
  `Question ${currentQuestion + 1}/10<br><br>${q.question}`;

  const answersDiv =
  document.querySelector('.answers');

  answersDiv.innerHTML = '';

  q.answers.forEach(answer => {

    const btn = document.createElement('button');

    btn.classList.add('answer');

    btn.innerText = answer;

    btn.onclick = () => checkAnswer(answer);

    answersDiv.appendChild(btn);

  });

}

// =========================================
// CHECK ANSWER
// =========================================

function checkAnswer(answer){

  const q = shuffledQuestions[currentQuestion];

  if(answer === q.correct){

    score++;

  }

  currentQuestion++;

  if(currentQuestion < shuffledQuestions.length){

    loadQuestion();

  } else {

    showFinalScore();

  }

}

// =========================================
// FINAL SCORE
// =========================================

function showFinalScore(){

  document.getElementById('question').innerHTML =
  `🏆 Quiz Completed`;

  document.querySelector('.answers').innerHTML =
  '';

  document.getElementById('quiz-result').innerHTML =
  `You answered ${score} out of ${shuffledQuestions.length} correctly.`;

}

// =========================================
// START QUIZ AUTOMATICALLY
// =========================================

startQuiz();

// =========================================
// PARALLAX EFFECT
// =========================================

window.addEventListener('scroll', () => {

  const scroll = window.scrollY;

  const hero = document.querySelector('.hero');

  hero.style.backgroundPositionY =
  scroll * 0.5 + 'px';

});

// =========================================
// CARD ANIMATION
// =========================================

const cards =
document.querySelectorAll('.empire-card');

window.addEventListener('scroll', () => {

  cards.forEach(card => {

    const cardTop =
    card.getBoundingClientRect().top;

    if(cardTop < window.innerHeight - 100){

      card.style.opacity = '1';

      card.style.transform =
      'translateY(0px)';

    }

  });

});

// =========================================
// INITIAL CARD STATE
// =========================================

cards.forEach(card => {

  card.style.opacity = '0';

  card.style.transform =
  'translateY(100px)';

  card.style.transition = '1s';

});

// =========================================
// MAP GLOW EFFECT
// =========================================

const maps =
document.querySelectorAll('.map-card');

maps.forEach(map => {

  map.addEventListener('mouseenter', () => {

    map.style.boxShadow =
    '0 0 40px rgba(185,152,91,0.5)';

  });

  map.addEventListener('mouseleave', () => {

    map.style.boxShadow = 'none';

  });

});

// =========================================
// ARCHIVE POPUP SYSTEM
// =========================================

const archiveButtons =
document.querySelectorAll('.archive-btn');

const archiveModal =
document.getElementById('archiveModal');

const archiveTitle =
document.getElementById('archiveTitle');

const archiveText =
document.getElementById('archiveText');

const closeArchive =
document.getElementById('closeArchive');

// =========================================

const archiveData = {

"Roman Empire":
`The Roman Empire became one of the most
powerful civilizations in history. It dominated
Europe, North Africa, and the Middle East for
centuries and left behind engineering,
architecture, military systems, and laws that
still influence the world today.`,

"Ottoman Empire":
`The Ottoman Empire ruled for more than
600 years and controlled territory across
Europe, Asia, and Africa. Constantinople
became the center of the empire after
1453 under Sultan Mehmed II.`,

"Mongol Empire":
`Founded by Genghis Khan, the Mongol Empire
became the largest contiguous empire in
human history. Their cavalry and military
strategy changed warfare forever.`,

"Ancient Egypt":
`Ancient Egypt flourished along the Nile River
for thousands of years. It is famous for
its pyramids, pharaohs, gods, hieroglyphs,
and advanced architecture.`
};

// =========================================

archiveButtons.forEach(button => {

  button.addEventListener('click', () => {

    const empire =
    button.dataset.empire;

    archiveTitle.innerText = empire;

    archiveText.innerText =
    archiveData[empire];

    archiveModal.style.display = 'flex';

  });

});

// =========================================

closeArchive.addEventListener('click', () => {

  archiveModal.style.display = 'none';

});

// =========================================

window.addEventListener('click', (e) => {

  if(e.target === archiveModal){

    archiveModal.style.display = 'none';

  }

});
