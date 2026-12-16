const monthNames = ["April", "May", "June", "July", "September", "October", "November", "December", "January"];

const answers = [
  { date: "4/12", month: "April", type: "class", topic: "Devil's Dictionary", answers: ["Villains"] },
  { date: "4/19", month: "April", type: "class", topic: "Comparing line lengths", answers: ["They’re the same"] },
  { date: "4/23", month: "April", type: "class", topic: "Nero at the Olympics", answers: ["All of them"] },
  { date: "4/25", month: "April", type: "class", topic: "Meaning of “my country, right or wrong”", questions: ["What does the phrase “my country, right or wrong” mean to convey?"], answers: ["You unquestionably support it", "You have a duty to correct it"] },
  { date: "4/27", month: "April", type: "class", topic: "Theorem associated with the number four", answers: ["Four color theorem"] },
  { date: "4/30", month: "April", type: "class", topic: "Meaning of “wunderkind”", questions: ["What does “wunder” mean?", "What does “kind” mean?", "What does “kind” mean when referring to a young person like you?"], answers: ["Wonder", "Child", "A prodigy"] },

  { date: "5/7", month: "May", type: "class", topic: "Literal translation of “femme fatale”", answers: ["Fatal woman"] },
  { date: "5/10", month: "May", type: "class", topic: "Yoshitsune’s era", answers: ["The Heian period"] },
  { date: "5/11", month: "May", type: "exam", topic: "Exam: historical figures and the phrase “favoring the magistrate”", questions: ["Which historical figure inspired the idea of “favoring the magistrate”?", "What was Yoshitsune’s brother’s name?", "Which brother won when they came into conflict?", "Who do people tend to sympathize with more than those in power?"], answers: ["Minamoto no Yoshitsune", "Minamoto no Yoritomo", "Yoritomo won", "The weak"] },
  { date: "5/12", month: "May", type: "exam", topic: "Exam: visual illusion and map coloring", questions: ["Which brain function is responsible for seeing an illusion in the figure?", "Which maps can be painted without adjacent areas sharing a color?"], answers: ["Cognition", "Both"] },
  { date: "5/13", month: "May", type: "exam", topic: "Exam: Devil’s Dictionary and character archetypes", questions: ["Which book defined “male factor” as the main driver of human progress?", "What archetype describes a mysterious, seductive woman with ulterior motives?"], answers: ["The Devil’s Dictionary", "Femme Fatale"] },
  { date: "5/16", month: "May", type: "class", topic: "Belief improving a treatment’s effect", answers: ["The placebo effect"] },
  { date: "5/19", month: "May", type: "class", topic: "Edo artist known for moving often", answers: ["Katsushika Hokusai"] },
  { date: "5/21", month: "May", type: "class", topic: "The silver ratio", answers: ["1:1.414"] },
  { date: "5/23", month: "May", type: "class", topic: "Meaning of “synesthesia”", questions: ["What does the prefix “syn” mean?", "What does “aisthesis” mean?", "What does the full word “synesthesia” mean?"], answers: ["Together", "Senses", "Senses coming together"] },
  { date: "5/26", month: "May", type: "class", topic: "Author Leblanc borrowed from", answers: ["Arthur Conan Doyle"] },
  { date: "5/31", month: "May", type: "class", topic: "Pirate icon inspired by a peg-legged character", answers: ["John Silver"] },

  { date: "6/4", month: "June", type: "class", topic: "Positive trait influencing overall impressions", answers: ["The halo effect"] },
  { date: "6/7", month: "June", type: "class", topic: "Biological difference between king and hermit crabs", answers: ["The number of legs"] },
  { date: "6/8", month: "June", type: "class", topic: "What totalitarianism controls", answers: ["Public thought"] },
  { date: "6/13", month: "June", type: "class", topic: "Hair washed with copper turns what color", answers: ["Green"] },
  { date: "6/15", month: "June", type: "class", topic: "Which currency is issued by the government", answers: ["Coins"] },
  { date: "6/20", month: "June", type: "class", topic: "Object containing minor metals", answers: ["Smartphone"] },
  { date: "6/23", month: "June", type: "class", topic: "Historical woman's position", answers: ["A pope"] },
  { date: "6/27", month: "June", type: "class", topic: "Animal in an English weather idiom", answers: ["Dogs"] },
  { date: "6/29", month: "June", type: "class", topic: "Back of the shogi piece", answers: ["Gold"] },

  { date: "7/1", month: "July", type: "class", topic: "Original meaning of the dumpling name", answers: ["Barbarian’s head"] },
  { date: "7/4", month: "July", type: "class", topic: "Namesakes of July and August", answers: ["Julius and Augustus"] },
  { date: "7/7", month: "July", type: "class", topic: "Tanabata: star-crossing and traditional food", questions: ["What does the starry sky the gods cross to reunite each year refer to?", "What traditional food is eaten for Tanabata?"], answers: ["The Milky Way", "Soumen noodles"] },
  { date: "7/9", month: "July", type: "class", topic: "Shape in the classroom question", answers: ["A triangle"] },
  { date: "7/11", month: "July", type: "class", topic: "Long-term memory", questions: ["What is long-term memory?", "How much information could long-term memory store?", "How long could memories be retained if storage were infinite?"], answers: ["Memories that last a long time", "Infinite", "Forever"] },
  { date: "7/12", month: "July", type: "class", topic: "What the historical figure did", answers: ["Thievery"] },
  { date: "7/13", month: "July", type: "exam", topic: "Exam: angles and the origin of baozi", questions: ["If angle C is 28° and angles A and D are 88°, what are angles B and E?", "Who invented baozi, according to Romance of the Three Kingdoms?", "What was offered to calm the river?", "Why did the strategist make baozi?"], answers: ["64 degrees", "Zhuge Liang", "Barbarians’ heads", "To offer them instead of heads"] },
  { date: "7/14", month: "July", type: "exam", topic: "Exam: red king crab and Japan’s first currencies", questions: ["What are the name and genus of the organism?", "What happened when Japan first issued paper and hard currencies?"], answers: ["Red king crab (Paralithodes)", "It caused confusion in the economy"] },
  { date: "7/15", month: "July", type: "exam", topic: "Exam: idiom and Tanabata noodles", questions: ["What is the English equivalent of the Norwegian idiom “raining witches”?", "What is another name for the noodles traditionally eaten for Tanabata?"], answers: ["Raining cats and dogs", "Demon guts"] },

  { date: "9/3", month: "September", type: "class", topic: "Meaning of the statue’s right hand", answers: ["Prosperity"] },
  { date: "9/6", month: "September", type: "class", topic: "Apparent pause of a clock’s second hand", answers: ["Chronostasis"] },
  { date: "9/14", month: "September", type: "class", topic: "What a pawn shop offers", answers: ["Money loans for collateral"] },
  { date: "9/17", month: "September", type: "class", topic: "Proposed origin of “cat got your tongue?”", answers: ["Cats eating human tongues"] },
  { date: "9/21", month: "September", type: "class", topic: "Where the Czech Republic is located", answers: ["Central Europe"] },
  { date: "9/24", month: "September", type: "class", topic: "White and black patches on a soccer ball", answers: ["20 white, 12 black"] },
  { date: "9/28", month: "September", type: "class", topic: "Meaning of the abbreviation PVS", questions: ["What does the “P” in PVS stand for?", "What does the “V” in “phantom...” stand for?", "What does the “S” in PVS stand for?"], answers: ["Phantom", "Vibration", "Syndrome"] },
  { date: "9/29", month: "September", type: "class", topic: "Sector employing Nagaragawa cormorant fishermen", answers: ["Imperial Household Agency"] },

  { date: "10/3", month: "October", type: "class", topic: "What “three watermelons in the sun” represent", answers: ["Stars"] },
  { date: "10/6", month: "October", type: "class", topic: "Person associated with inventing the guillotine", answers: ["Joseph-Ignace Guillotin"] },
  { date: "10/11", month: "October", type: "class", topic: "Name commonly given to shape B", answers: ["Bouba"] },
  { date: "10/17", month: "October", type: "exam", topic: "Exam: soccer-ball surfaces and early broadcasts", questions: ["How many black and white surfaces does a soccer ball have in total?", "What was different about the number of colors used on soccer balls in the past?", "What kind of picture were soccer games broadcast in?"], answers: ["32 surfaces", "It used to be one color", "Black-and-white picture"] },
  { date: "10/18", month: "October", type: "exam", topic: "Exam: executioner and Nagaragawa fishing", questions: ["Who conducted executions using this device?", "Why can’t most people become commercial fishermen on the Nagaragawa?"], answers: ["Charles-Henri Sanson", "It’s a hereditary profession"] },
  { date: "10/19", month: "October", type: "exam", topic: "Exam: origin of “robot” and stellar density", questions: ["What does “robota,” the root of “robot,” mean?", "Which option describes the density of stars in outer space?"], answers: ["Slave labor", "Three bees in all of Europe"] },
  { date: "10/22", month: "October", type: "class", topic: "Total of each column in the magic square", answers: ["15"] },
  { date: "10/24", month: "October", type: "class", topic: "Psychological reason memories differ from reality", answers: ["Memory bias"] },

  { date: "11/2", month: "November", type: "class", topic: "Meaning of “wack” in thieves’ slang", answers: ["A share of stolen goods"] },
  { date: "11/4", month: "November", type: "class", topic: "What a spade represents in playing cards", answers: ["A sword"] },
  { date: "11/8", month: "November", type: "class", topic: "Minimum age to attend a trial", answers: ["Any age"] },
  { date: "11/10", month: "November", type: "class", topic: "Why the character for crow is missing a certain mark", answers: ["Crow eyes are hard to see"] },
  { date: "11/12", month: "November", type: "class", topic: "Why voices sound different over the phone", answers: ["Because the voice is synthetic"] },
  { date: "11/14", month: "November", type: "class", topic: "Why the sun appears to rise over Mt. Fuji", answers: ["Because of high altitude"] },
  { date: "11/15", month: "November", type: "class", topic: "Punishment of the thief Nezumi Kozo", answers: ["His head was put on display"] },
  { date: "11/17", month: "November", type: "class", topic: "Name of the snail-related graph", answers: ["Cochleoid"] },

  { date: "12/20", month: "December", type: "exam", topic: "Exam: graph, famous thief, and public punishment", questions: ["Which graph is named after the Chinese diabolo yoyo?", "How much money did the famous Edo-period thief steal?", "What punishment was he sentenced to?", "What were famous criminals paraded around for?"], answers: ["D", "Over one billion yen", "Having his head displayed", "A performance"] },
  { date: "12/21", month: "December", type: "exam", topic: "Exam: card suit and courtroom attendance", questions: ["Which card suit represents the Holy Grail?", "What can even an infant do in court under Japanese judicial law?"], answers: ["Hearts", "Attend"] },
  { date: "12/22", month: "December", type: "exam", topic: "Exam: “prime minister in black” and “dokyuu”", questions: ["Which country calls a behind-the-scenes political controller a “prime minister in black”?", "Which English word inspired the “do” in the Japanese word “dokyuu”?"], answers: ["Japan", "Dreadnought"] },

  { date: "1/11", month: "January", type: "class", topic: "Shinto phrase describing the number of gods", questions: ["What does the phrase illustrate about the Shinto gods?", "What is the phrase for how many gods there are in Shinto?"], answers: ["How numerous they are", "The Eight Million Gods"] },
  { date: "1/14", month: "January", type: "class", topic: "Real-world model for the fictional land of Ihatov", answers: ["Iwate"] },
  { date: "1/18", month: "January", type: "class", topic: "Original meaning of “awful”", answers: ["Impressive"] },
  { date: "1/20", month: "January", type: "class", topic: "What the figure is stepping on", answers: ["A snake"] },
  { date: "1/24", month: "January", type: "class", topic: "Meaning and connotation of “sweet” and “salty”", questions: ["What does “sweet” mean when describing a person?", "What connotation does “salty” have in that context?", "Given that connotation, what does “salty” probably mean?"], answers: ["Kind-hearted", "Negative", "Resentful"] },
  { date: "1/27", month: "January", type: "class", topic: "How far personal happiness can spread", answers: ["To friends of friends of friends"] },
];

const askersByDate = {
  "4/12": "Mr. Ushimaru",
  "4/19": "Mr. Hiruta",
  "4/23": "Mr. Inui",
  "4/25": "Ann",
  "4/27": "Ms. Usami",
  "4/30": "Morgana",
  "5/7": "Ms. Kawakami",
  "5/10": "Mr. Inui",
  "5/11": "Exam paper",
  "5/12": "Exam paper",
  "5/13": "Exam paper",
  "5/16": "Dr. Maruki",
  "5/19": "Mr. Inui",
  "5/21": "Ms. Usami",
  "5/23": "Ms. Chouno",
  "5/26": "Ms. Kawakami",
  "5/31": "Mr. Inui",
  "6/4": "Dr. Maruki",
  "6/7": "Mr. Hiruta",
  "6/8": "Dr. Maruki",
  "6/13": "Mr. Inui",
  "6/15": "Mr. Ushimaru",
  "6/20": "Ms. Usami",
  "6/23": "Mr. Inui",
  "6/27": "Ms. Chouno",
  "6/29": "Ms. Kawakami",
  "7/1": "Mr. Inui",
  "7/4": "Ms. Chouno",
  "7/7": "Ms. Kawakami",
  "7/9": "Ms. Usami",
  "7/11": "Dr. Maruki",
  "7/12": "Mr. Inui",
  "7/13": "Exam paper",
  "7/14": "Exam paper",
  "7/15": "Exam paper",
  "9/3": "Mr. Inui",
  "9/6": "Dr. Maruki",
  "9/14": "Mr. Inui",
  "9/17": "Ms. Chouno",
  "9/21": "Ms. Kawakami",
  "9/24": "Ms. Usami",
  "9/28": "Morgana",
  "9/29": "Mr. Ushimaru",
  "10/3": "Mr. Hiruta",
  "10/6": "Mr. Inui",
  "10/11": "Ms. Usami",
  "10/17": "Exam paper",
  "10/18": "Exam paper",
  "10/19": "Exam paper",
  "10/22": "Ms. Usami",
  "10/24": "Dr. Maruki",
  "11/2": "Mr. Inui",
  "11/4": "Ms. Chouno",
  "11/8": "Mr. Ushimaru",
  "11/10": "Ms. Kawakami",
  "11/12": "Mr. Hiruta",
  "11/14": "Mr. Ushimaru",
  "11/15": "Mr. Inui",
  "11/17": "Ms. Usami",
  "12/20": "Exam paper",
  "12/21": "Exam paper",
  "12/22": "Exam paper",
  "1/11": "Mr. Inui",
  "1/14": "Ms. Kawakami",
  "1/18": "Mr. Inui",
  "1/20": "Mr. Ushimaru",
  "1/24": "Ms. Chouno",
  "1/27": "Mr. Hiruta",
};

const datesMissingAskers = answers.filter((entry) => !askersByDate[entry.date]);
if (datesMissingAskers.length > 0) {
  throw new Error(`Missing question asker for: ${datesMissingAskers.map((entry) => entry.date).join(", ")}`);
}

const searchInput = document.querySelector("#search-input");
const cardList = document.querySelector("#answer-cards");
const monthNav = document.querySelector("#month-nav");
const resultCount = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");
const filterButtons = [...document.querySelectorAll(".filter-button")];
let activeMonth = "All";
let activeType = "all";

function makeMonthNavigation() {
  const months = ["All", ...monthNames];
  monthNav.innerHTML = months
    .map((month) => `<button class="month-button${month === activeMonth ? " is-active" : ""}" type="button" data-month="${month}" aria-pressed="${month === activeMonth}">${month}</button>`)
    .join("");
}

monthNav.addEventListener("click", (event) => {
  const button = event.target.closest("[data-month]");
  if (!button) return;
  activeMonth = button.dataset.month;
  makeMonthNavigation();
  renderAnswers();
});

function getVisibleAnswers() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  return answers.filter((entry) => {
    const matchesMonth = activeMonth === "All" || entry.month === activeMonth;
    const matchesType = activeType === "all" || entry.type === activeType;
    const searchableText = `${entry.date} ${entry.month} ${entry.topic} ${(entry.questions || []).join(" ")} ${entry.answers.join(" ")}`.toLocaleLowerCase();
    return matchesMonth && matchesType && searchableText.includes(query);
  });
}

function renderAnswers() {
  const visibleAnswers = getVisibleAnswers();
  let lastMonth = "";
  const markup = visibleAnswers.map((entry) => {
    const heading = entry.month !== lastMonth ? `<h3 class="month-heading">${entry.month}</h3>` : "";
    lastMonth = entry.month;
    const questionAnswerPairs = entry.questions
      ? entry.questions.length === entry.answers.length
        ? entry.questions.map((question, index) => ({ question, answers: [entry.answers[index]] }))
        : [{ question: entry.questions[0], answers: entry.answers }]
      : [{ question: entry.topic, answers: entry.answers }];
    const questionAnswerMarkup = questionAnswerPairs.map((pair, index) => {
      const answersMarkup = pair.answers
        .map((answer, answerIndex) => `<li>${pair.answers.length > 1 ? `<span class="answer-number">Answer ${answerIndex + 1}</span>` : ""}${answer}</li>`)
        .join("");
      return `<div class="qa-row">
        <div class="qa-block question-block">
          <span class="qa-label">Question${questionAnswerPairs.length > 1 ? ` ${index + 1}` : ""}</span>
          <p class="question-text">${pair.question}</p>
        </div>
        <div class="qa-block answer-block">
          <span class="qa-label">${pair.answers.length > 1 ? "Answers" : "Answer"}</span>
          <ul class="answer-items">${answersMarkup}</ul>
        </div>
      </div>`;
    }).join("");

    return `${heading}
      <article class="answer-card">
        <div class="date-block">
          <span class="date">${entry.date}</span>
          <span class="date-label">${entry.month} ${entry.date.split("/")[1]}</span>
          <div class="asker-info">
            <span class="asker-label">${entry.type === "exam" ? "Question source" : "Asked by"}</span>
            <span class="asker-name">${askersByDate[entry.date]}</span>
          </div>
        </div>
        <div class="qa-content">${questionAnswerMarkup}</div>
        <span class="type-badge${entry.type === "exam" ? " exam" : ""}">${entry.type === "exam" ? "Exam" : "Class"}</span>
      </article>`;
  }).join("");

  cardList.innerHTML = markup;
  resultCount.textContent = `${visibleAnswers.length} ${visibleAnswers.length === 1 ? "date" : "dates"}`;
  emptyState.hidden = visibleAnswers.length !== 0;
  cardList.hidden = visibleAnswers.length === 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeType = button.dataset.filter;
    filterButtons.forEach((filterButton) => {
      const selected = filterButton === button;
      filterButton.classList.toggle("is-active", selected);
      filterButton.setAttribute("aria-pressed", String(selected));
    });
    renderAnswers();
  });
});

searchInput.addEventListener("input", renderAnswers);

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

makeMonthNavigation();
renderAnswers();
