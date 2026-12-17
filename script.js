const monthNames = ["April", "May", "June", "July", "September", "October", "November", "December", "January", "February"];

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

const persona3Answers = [
  { date: "4/8", month: "April", type: "class", topic: "Which phrase represents summer?", questions: ["Which of the three expressions is a symbol of summer?"], answers: ["Vivid Carp Streamers"] },
  { date: "4/18", month: "April", type: "class", topic: "Jomon-era middens", questions: ["What do we call the places where people discarded waste in the Jomon period?"], answers: ["Middens"] },
  { date: "4/27", month: "April", type: "class", topic: "Algebraic spirals", questions: ["Which option is not an algebraic spiral?"], answers: ["A"] },

  { date: "5/6", month: "May", type: "class", topic: "Train pantographs", questions: ["What device helps generate electric power for a train?"], answers: ["A pantograph"] },
  { date: "5/13", month: "May", type: "class", topic: "Foucault’s rotation experiment", questions: ["Which tool did Léon Foucault use to demonstrate Earth's rotation?"], answers: ["The pendulum"] },
  { date: "5/15", month: "May", type: "class", topic: "May sickness", questions: ["What is the casual name for “May sickness”?"], answers: ["May Blues"] },
  { date: "5/19", month: "May", type: "exam", topic: "Midterms: May sickness", questions: ["What is another common name for May sickness?"], answers: ["May Blues"] },
  { date: "5/20", month: "May", type: "exam", topic: "Midterms: Foucault’s experiment", questions: ["What did Foucault use in his experiment on Earth's rotation?"], answers: ["A pendulum"] },
  { date: "5/21", month: "May", type: "exam", topic: "Midterms: pantographs", questions: ["What does a pantograph generate?"], answers: ["Electricity"] },
  { date: "5/22", month: "May", type: "exam", topic: "Midterms: Jomon middens", questions: ["Which historical period used middens most commonly?"], answers: ["Jomon"] },

  { date: "6/15", month: "June", type: "class", topic: "Keen eye", questions: ["Which expression means being able to see things as they really are?"], answers: ["Keen Eye"] },
  { date: "6/17", month: "June", type: "class", topic: "Origins of magic", questions: ["Which early religious practice gave rise to magic?"], answers: ["Shamanism"] },
  { date: "6/22", month: "June", type: "class", topic: "The Witch of Agnesi", questions: ["What is another name for this curve?"], answers: ["Witch of Agnesi"] },
  { date: "6/25", month: "June", type: "class", topic: "The flutter effect", questions: ["What is the name for the vibration caused when bath bubbles hit your body?"], answers: ["The flutter effect"] },
  { date: "6/29", month: "June", type: "class", topic: "Finding water with natural magic", questions: ["Which form of natural magic is used to locate water?"], answers: ["Dowsing"] },

  { date: "7/3", month: "July", type: "class", topic: "A quote from The Tale of Genji", questions: ["What kind of tale is meant by the quoted line about not reciting a tale before the princess?"], answers: ["About romance"] },
  { date: "7/8", month: "July", type: "class", topic: "Comma splice", questions: ["Where does the comma splice occur in the example sentence?"], answers: ["Between “time” and “it’s”"] },
  { date: "7/9", month: "July", type: "class", topic: "Farmers and feudalism", questions: ["What serious problem arose for farmers during the development of feudalism?"], answers: ["Social disparity"] },
  { date: "7/10", month: "July", type: "class", topic: "Kabbalah", questions: ["What is the esoteric study of Jewish texts called?"], answers: ["Kabbalah"] },
  { date: "7/11", month: "July", type: "class", topic: "Taira no Masakado and the katana", questions: ["What weapon is said to have been prototyped by Taira no Masakado?"], answers: ["The Katana"] },
  { date: "7/14", month: "July", type: "exam", topic: "Finals: water divination", questions: ["Which form of magic is used to find water sources?"], answers: ["Dowsing"] },
  { date: "7/15", month: "July", type: "exam", topic: "Finals: the Witch of Agnesi", questions: ["How did the Witch of Agnesi get the first part of its name?"], answers: ["An error in translation"] },
  { date: "7/16", month: "July", type: "exam", topic: "Finals: the katana", questions: ["Who designed the katana's prototype?"], answers: ["Taira No Masakado"] },
  { date: "7/17", month: "July", type: "exam", topic: "Finals: sentence structure", questions: ["What kind of error appears in the sentence?"], answers: ["Comma splice"] },

  { date: "9/1", month: "September", type: "class", topic: "Superconductivity", questions: ["Which electrical property is relevant to superconductivity?"], answers: ["Resistance"] },
  { date: "9/10", month: "September", type: "class", topic: "“Spill the beans”", questions: ["What does the idiom “spill the beans” mean?"], answers: ["To reveal a secret"] },
  { date: "9/11", month: "September", type: "class", topic: "The Hermetica", questions: ["Which book helped advance magical studies during the Renaissance?"], answers: ["The Hermetica"] },
  { date: "9/14", month: "September", type: "class", topic: "“Better half”", questions: ["Who is someone’s “better half”?"], answers: ["Their soulmate"] },
  { date: "9/26", month: "September", type: "class", topic: "Numerology’s four holy numbers", questions: ["What is the collective name for the four sacred numbers in numerology?"], answers: ["Tetractys"] },

  { date: "10/7", month: "October", type: "class", topic: "Dopamine", questions: ["Which brain hormone is associated with a sense of accomplishment?"], answers: ["Dopamine"] },
  { date: "10/10", month: "October", type: "class", topic: "Theosophy", questions: ["Who founded Theosophy, which inspired other magical societies?"], answers: ["Helena Blavatsky"] },
  { date: "10/13", month: "October", type: "exam", topic: "Midterms: dopamine", questions: ["What can result from producing too much dopamine?"], answers: ["Addiction"] },
  { date: "10/14", month: "October", type: "exam", topic: "Midterms: numerology", questions: ["Who is often considered the first numerologist and namesake of a mathematical theorem?"], answers: ["Pythagoras"] },
  { date: "10/15", month: "October", type: "exam", topic: "Midterms: superconductivity", questions: ["What occurs when electrical resistance reaches zero?"], answers: ["Superconductivity"] },
  { date: "10/16", month: "October", type: "exam", topic: "Midterms: “spill the beans”", questions: ["What does “spill the beans” mean?"], answers: ["To reveal a secret"] },
  { date: "10/19", month: "October", type: "class", topic: "The origin of zero", questions: ["Where did the number zero originate?"], answers: ["India"] },
  { date: "10/22", month: "October", type: "class", topic: "The month of April", questions: ["Which Roman goddess may have inspired the name of April?"], answers: ["Venus"] },
  { date: "10/26", month: "October", type: "class", topic: "The month with gods", questions: ["Which Japanese region calls October the month with gods?"], answers: ["Izumo"] },
  { date: "10/30", month: "October", type: "class", topic: "Baked sweet potatoes", questions: ["Which enzyme helps bring out sweetness in baked sweet potatoes?"], answers: ["Beta-amylase"] },

  { date: "11/7", month: "November", type: "class", topic: "Ancient Indian texts", questions: ["Which ancient Indian magical text was mentioned in class?"], answers: ["The Upanishads"] },
  { date: "11/12", month: "November", type: "class", topic: "The Pillow Book", questions: ["What was Sei Shounagon describing with the phrase “Winter, early mornings”?"], answers: ["Her favorite time in winter"] },
  { date: "11/30", month: "November", type: "class", topic: "The Tale of Genji", questions: ["What did Genji compare Murasaki-no-Ue to in his poem?"], answers: ["The cherry blossom"] },

  { date: "12/7", month: "December", type: "class", topic: "The ozone layer", questions: ["What is the stratospheric layer made up of molecules containing three oxygen atoms called?"], answers: ["The ozone layer"] },
  { date: "12/9", month: "December", type: "class", topic: "Himiko’s magic", questions: ["What kind of sorcery was Himiko said to use?"], answers: ["Kido"] },
  { date: "12/11", month: "December", type: "class", topic: "Irregular plural nouns", questions: ["Which option is an irregular plural noun?"], answers: ["Lives"] },
  { date: "12/14", month: "December", type: "exam", topic: "Finals: the origin of zero", questions: ["Which item originated in India?"], answers: ["The number zero"] },
  { date: "12/15", month: "December", type: "exam", topic: "Finals: sweet potato enzymes", questions: ["Which disaccharide forms when beta-amylase reacts with starch in sweet potatoes?"], answers: ["Maltose"] },
  { date: "12/16", month: "December", type: "exam", topic: "Finals: the month of April", questions: ["Which Roman goddess may have inspired the name of April?"], answers: ["Venus"] },
  { date: "12/17", month: "December", type: "exam", topic: "Finals: The Tale of Genji", questions: ["Who did Hikaru Genji compare to cherry blossoms?"], answers: ["Murasaki-no-Ue"] },
  { date: "12/18", month: "December", type: "exam", topic: "Finals: plural nouns", questions: ["Which word is an incorrect plural form?"], answers: ["Geeses"] },
  { date: "12/22", month: "December", type: "class", topic: "Euphoria", questions: ["What is the feeling of joy after a near-death experience called?"], answers: ["Euphoria"] },

  { date: "1/8", month: "January", type: "class", topic: "A New Year’s quote", questions: ["Where is the destination described as the index of a New Year’s journey?"], answers: ["The underworld"] },
  { date: "1/18", month: "January", type: "class", topic: "Greek sorceresses", questions: ["Besides Medea, which other Greek sorceress was mentioned?"], answers: ["Circe"] },
];

const persona4Answers = [
  { date: "4/14", month: "April", type: "class", topic: "The year before 1 AD", questions: ["What is the year before 1 AD called?"], answers: ["1 BC"] },
  { date: "4/18", month: "April", type: "class", topic: "The origin of “alphabet”", questions: ["The word “alphabet” comes from “alpha” and what other word?"], answers: ["Beta"] },
  { date: "4/20", month: "April", type: "class", topic: "The Wind-Up Bird Chronicle", questions: ["How many parts are there in Murakami’s “The Wind-Up Bird Chronicle?”"], answers: ["Three"] },
  { date: "4/23", month: "April", type: "class", topic: "The first economic bubble", questions: ["What was the first economic bubble incident in the world?"], answers: ["Tulip mania"] },
  { date: "4/25", month: "April", type: "class", topic: "Muscle growth after exercise", questions: ["What is it called when you gain more muscle after getting sore through exercise?"], answers: ["Overcompensation"] },
  { date: "4/26", month: "April", type: "class", topic: "Types of whole numbers", questions: ["Which property of whole numbers doesn’t exist?"], answers: ["Marriage numbers"] },
  { date: "4/30", month: "April", type: "class", topic: "The solar system’s greatest canyon", questions: ["What is the greatest canyon in the solar system?"], answers: ["Valles Marineris"] },

  { date: "5/7", month: "May", type: "class", topic: "Soseki Natsume’s translation of “I love you”", questions: ["How did Soseki Natsume translate the English phrase “I love you” into Japanese?"], answers: ["“The moon is beautiful, isn’t it?”"] },
  { date: "5/9", month: "May", type: "exam", topic: "Midterms: exercise and the year before 1 AD", questions: ["What is it called when muscles grow after exercise?", "What is the year before 1 AD called?"], answers: ["Overcompensation", "1 BC"] },
  { date: "5/10", month: "May", type: "exam", topic: "Midterms: number types and Soseki Natsume", questions: ["Which type of numbers does not exist?", "Who translated “I love you” as “The moon is beautiful, isn’t it?”"], answers: ["Marriage numbers", "Soseki Natsume"] },
  { date: "5/11", month: "May", type: "exam", topic: "Midterms: Pythagoras and Olympus Mons", questions: ["Who said, “As soon as laws are necessary for men, they are no longer fit for freedom”?", "What is the highest mountain in the solar system?"], answers: ["Pythagoras", "Olympus Mons"] },
  { date: "5/26", month: "May", type: "class", topic: "How the pyramid slave theory was disproven", questions: ["How was the theory that the pyramids were built by slaves disproven?"], answers: ["Attendance logs"] },

  { date: "6/8", month: "June", type: "class", topic: "Heikin-dai", questions: ["What sport is “heikin-dai”?"], answers: ["Balance beam"] },
  { date: "6/13", month: "June", type: "class", topic: "Exercise that builds lactic acid", questions: ["What kind of exercise builds up lactic acid in the muscles?"], answers: ["Anaerobics"] },
  { date: "6/15", month: "June", type: "class", topic: "Morale", questions: ["What is morale?"], answers: ["Cheerfulness of a group"] },
  { date: "6/20", month: "June", type: "class", topic: "Japan’s first bonus pay", questions: ["In what period did Japan first implement bonus pay?"], answers: ["Meiji"] },
  { date: "6/27", month: "June", type: "class", topic: "Identity", questions: ["What is identity?"], answers: ["Individuality"] },
  { date: "6/30", month: "June", type: "class", topic: "A real river", questions: ["Which one of these is the name of a real river?"], answers: ["Pis Pis River"] },

  { date: "7/4", month: "July", type: "class", topic: "Pascal’s “thinking reed” quote", questions: ["Who said, “Man is but a reed, the most feeble thing in nature; but he is a thinking reed”?"], answers: ["Pascal"] },
  { date: "7/7", month: "July", type: "class", topic: "Gakumon no Susume", questions: ["What is the beginning of “Gakumon no Susume” a reference to?"], answers: ["The U.S. Declaration of Independence"] },
  { date: "7/13", month: "July", type: "class", topic: "The medical term for brain freeze", questions: ["What is the medical term for brain freeze?"], answers: ["Sphenopalatine ganglioneuralgia"] },
  { date: "7/14", month: "July", type: "class", topic: "Kukai’s kanji mistake", questions: ["Which famous Heian-era monk famously used a wrong version of this specific kanji?"], answers: ["Kukai"] },
  { date: "7/15", month: "July", type: "class", topic: "The path of a typhoon", questions: ["Which line can a typhoon never cross?"], answers: ["The equator"] },
  { date: "7/16", month: "July", type: "class", topic: "The king of hearts", questions: ["What makes the king of hearts look different from the other kings in a standard deck of cards?"], answers: ["He has no mustache"] },
  { date: "7/19", month: "July", type: "exam", topic: "Finals: morale and heikin-dai", questions: ["What is morale?", "What sport is “heikin-dai”?"], answers: ["Cheerfulness in a group", "Balance beam"] },
  { date: "7/20", month: "July", type: "exam", topic: "Finals: Kukai’s kanji and bonus pay", questions: ["Which kanji did Kobo make a mistake on?", "In which period did Japan first implement bonus pay?"], answers: ["The first option", "Meiji"] },
  { date: "7/21", month: "July", type: "exam", topic: "Finals: the king of hearts and Pascal", questions: ["Which king in a deck of cards is missing a mustache?", "Who said, “Man is but a reed, the most feeble thing in nature; but he is a thinking reed”?"], answers: ["King of hearts", "Pascal"] },
  { date: "7/22", month: "July", type: "exam", topic: "Finals: a real river and Gakumon no Susume", questions: ["Which one of these is the name of a real river?", "What is the beginning of “Gakumon no Susume” a reference to?"], answers: ["Pis Pis River", "The U.S. Declaration of Independence"] },

  { date: "9/1", month: "September", type: "class", topic: "Venison", questions: ["“Venison” is the meat of what animal?"], answers: ["All of the above"] },
  { date: "9/5", month: "September", type: "class", topic: "Kigo for fall", questions: ["Which of the following is a kigo for fall?"], answers: ["Brisk"] },
  { date: "9/17", month: "September", type: "class", topic: "History’s shortest war", questions: ["How short was history’s shortest war?"], answers: ["40 minutes"] },
  { date: "9/20", month: "September", type: "class", topic: "A person aged 90 to 99", questions: ["What do you call somebody who’s between ninety and one hundred years old?"], answers: ["A nonagenarian"] },
  { date: "9/28", month: "September", type: "class", topic: "The Adam’s apple", questions: ["What part of the human body has an apple in it?"], answers: ["Throat"] },

  { date: "10/4", month: "October", type: "class", topic: "Sports that use an anchor", questions: ["Which of these sports also uses an anchor?"], answers: ["Tug-of-war"] },
  { date: "10/5", month: "October", type: "class", topic: "Japan on foreign maps", questions: ["Where would you find Japan on a map made in a foreign country?"], answers: ["The right edge"] },
  { date: "10/8", month: "October", type: "class", topic: "A bird whose name means coward", questions: ["What bird’s name means “coward” in English?"], answers: ["Chicken"] },
  { date: "10/11", month: "October", type: "class", topic: "Napoleon’s invention", questions: ["What did Napoleon have invented?"], answers: ["Glass jars"] },
  { date: "10/12", month: "October", type: "class", topic: "The first jack-o’-lantern", questions: ["What vegetable was used to make the first jack-o’-lantern?"], answers: ["Turnips"] },
  { date: "10/13", month: "October", type: "class", topic: "The fish mentioned in class", questions: ["What kind of fish was the teacher talking about?"], answers: ["Ojisan"] },
  { date: "10/14", month: "October", type: "exam", topic: "Midterms: the Adam’s apple and Japan on maps", questions: ["What part of the body contains the Adam’s apple?", "Where would you find Japan on a map made in a foreign country?"], answers: ["Throat", "The right edge"] },
  { date: "10/15", month: "October", type: "exam", topic: "Midterms: the shortest war and venison", questions: ["How short was history’s shortest war?", "“Venison” is the meat of what animal?"], answers: ["40 minutes", "All of the above"] },
  { date: "10/17", month: "October", type: "exam", topic: "Midterms: pandas and ostriches", questions: ["What is the Japanese name for “panda”?", "Which bird is falsely known for being cowardly in the phrase “to stick one’s head in the sand”?"], answers: ["Black and white bears", "Ostrich"] },
  { date: "10/18", month: "October", type: "exam", topic: "Midterms: Edo math and Napoleon", questions: ["What was the name of the Wasan textbook that came out in the Edo period?", "What did Napoleon have invented?"], answers: ["Math Girl", "Glass jars"] },
  { date: "10/19", month: "October", type: "exam", topic: "Midterms: kigo and dragon’s blood", questions: ["Which season is the adjective “brisk” a kigo for?", "What is “Dragon’s Blood”?"], answers: ["Fall", "Plant resin"] },

  { date: "11/1", month: "November", type: "class", topic: "Figure skating", questions: ["What does the “figure” in “figure skating” refer to?"], answers: ["Geometric shapes"] },
  { date: "11/4", month: "November", type: "class", topic: "Kanko-dori", questions: ["What kind of bird is a kanko-dori?"], answers: ["A cuckoo"] },
  { date: "11/7", month: "November", type: "class", topic: "The South Pole", questions: ["Which country do you think the South Pole belongs to?"], answers: ["No country"] },
  { date: "11/11", month: "November", type: "class", topic: "Welwitschia’s desert", questions: ["What desert is the Welwitschia from?"], answers: ["Namib"] },
  { date: "11/17", month: "November", type: "class", topic: "The origin of “bridal”", questions: ["Alcohol has to do with the roots of the word “bridal.” Do you know how?"], answers: ["Bride ale"] },
  { date: "11/22", month: "November", type: "class", topic: "An atlas", questions: ["What is an “atlas”?"], answers: ["A book of maps"] },
  { date: "11/24", month: "November", type: "class", topic: "The Fibonacci sequence", questions: ["What is the sequence 0, 1, 1, 2, 3, 5, 8, 13... called?"], answers: ["Fibonacci sequence"] },
  { date: "11/25", month: "November", type: "class", topic: "The largest Egyptian pyramid", questions: ["Who is buried in the biggest pyramid in Egypt?"], answers: ["Khufu"] },
  { date: "11/26", month: "November", type: "class", topic: "Rice cakes", questions: ["Which of these is considered a rice cake?"], answers: ["Mochi"] },
  { date: "11/28", month: "November", type: "exam", topic: "Finals: French food and figure skating", questions: ["What does French food stem from?", "What does the “figure” in “figure skating” refer to?"], answers: ["Italian food", "Geometric shapes"] },
  { date: "11/29", month: "November", type: "exam", topic: "Finals: Khufu and atlases", questions: ["Who is buried in the biggest pyramid in Egypt?", "What is a book of maps called?"], answers: ["Khufu", "Atlas"] },
  { date: "11/30", month: "November", type: "exam", topic: "Finals: bridal and kanko-dori", questions: ["What word has the words “bride ale” as its roots?", "What kind of bird is a kanko-dori?"], answers: ["Bridal", "A cuckoo"] },

  { date: "12/1", month: "December", type: "exam", topic: "Finals: the South Pole and Fibonacci", questions: ["Which country does the South Pole belong to?", "What is the sequence 0, 1, 1, 2, 3, 5, 8, 13... called?"], answers: ["No country", "The Fibonacci sequence"] },
  { date: "12/2", month: "December", type: "exam", topic: "Finals: the Welwitschia and rice cakes", questions: ["What desert is the Welwitschia found in?", "Which of these is considered a rice cake?"], answers: ["Namib", "Mochi"] },
  { date: "12/9", month: "December", type: "class", topic: "A polar bear’s fur", questions: ["What color is a fuzzy-wuzzy polar bear’s fur really?"], answers: ["Transparent"] },
  { date: "12/10", month: "December", type: "class", topic: "Curly or straight hair", questions: ["What determines whether a hair grows curly or straight?"], answers: ["The cross-section"] },
  { date: "12/17", month: "December", type: "class", topic: "Compassion", questions: ["What is the intent behind the phrase, “Compassion is not for the good of others”?"], answers: ["Compassion makes you look better"] },
  { date: "12/21", month: "December", type: "class", topic: "Cleopatra", questions: ["Which Cleopatra was known as one of the three most beautiful women in the world?"], answers: ["VII"] },

  { date: "1/10", month: "January", type: "class", topic: "Kagami mochi", questions: ["What are you supposed to put on top of a kagami mochi?"], answers: ["An orange"] },
  { date: "1/14", month: "January", type: "class", topic: "Toso", questions: ["“Toso” is a traditional New Year’s drink, but what does the name mean?"], answers: ["Bury the demons"] },
  { date: "1/19", month: "January", type: "class", topic: "The Thai and Vietnamese zodiac", questions: ["In the Thai and Vietnamese zodiacs, which animal is used in place of the rabbit?"], answers: ["Cat"] },
  { date: "1/25", month: "January", type: "class", topic: "European spring snow", questions: ["What color is the snow that falls in Europe in the spring?"], answers: ["Red"] },
  { date: "1/30", month: "January", type: "class", topic: "Measurement after a terabyte", questions: ["What is the next unit of measurement up from a terabyte?"], answers: ["Petabyte"] },

  { date: "2/1", month: "February", type: "class", topic: "The pyramids’ original color", questions: ["What color were the pyramids originally?"], answers: ["White"] },
  { date: "2/6", month: "February", type: "exam", topic: "Advanced exams: the alphabet and pyramid theory", questions: ["The word “alphabet” comes from “alpha” and what other word?", "How was the theory that the pyramids were built by slaves disproven?"], answers: ["Beta", "Attendance logs"] },
  { date: "2/7", month: "February", type: "exam", topic: "Advanced exams: toso and brain freeze", questions: ["What drink name means “bury demons”?", "What is the medical term for brain freeze?"], answers: ["Toso", "Sphenopalatine ganglioneuralgia"] },
  { date: "2/8", month: "February", type: "exam", topic: "Advanced exams: the zodiac and jack-o’-lanterns", questions: ["What is the Japanese zodiac equivalent to the cat in the Thai and Vietnamese zodiacs?", "What vegetable was used to make the first jack-o’-lanterns?"], answers: ["Rabbit", "Turnips"] },
  { date: "2/9", month: "February", type: "exam", topic: "Advanced exams: pyramid color and red snow", questions: ["What color were the pyramids when they were first built?", "What gets mixed with snow in Europe that sometimes causes it to turn red?"], answers: ["White", "The Sahara Desert sand"] },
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

const persona3AskersByDate = {
  "4/8": "Ms. Toriumi",
  "4/18": "Mr. Ono",
  "4/27": "Ms. Miyahara",
  "5/6": "Ms. Ounishi",
  "5/13": "Mr. Takenozuka",
  "5/15": "Mrs. Terauchi",
  "5/19": "Exam paper",
  "5/20": "Exam paper",
  "5/21": "Exam paper",
  "5/22": "Exam paper",
  "6/15": "Ms. Toriumi",
  "6/17": "Mr. Edogawa",
  "6/22": "Mrs. Terauchi",
  "6/25": "Mr. Takenozuka",
  "6/29": "Mr. Edogawa",
  "7/3": "Mr. Ekoda",
  "7/8": "Ms. Toriumi",
  "7/9": "Mr. Ono",
  "7/10": "Mr. Edogawa",
  "7/11": "Mr. Ono",
  "7/14": "Exam paper",
  "7/15": "Exam paper",
  "7/16": "Exam paper",
  "7/17": "Exam paper",
  "9/1": "Mr. Takenozuka",
  "9/10": "Mrs. Terauchi",
  "9/11": "Mr. Edogawa",
  "9/14": "Mrs. Terauchi",
  "9/26": "Mr. Edogawa",
  "10/7": "Ms. Ounishi",
  "10/10": "Mr. Edogawa",
  "10/13": "Exam paper",
  "10/14": "Exam paper",
  "10/15": "Exam paper",
  "10/16": "Exam paper",
  "10/19": "Ms. Miyahara",
  "10/22": "Mrs. Terauchi",
  "10/26": "Ms. Toriumi",
  "10/30": "Ms. Ounishi",
  "11/7": "Mr. Edogawa",
  "11/12": "Mr. Ekoda",
  "11/30": "Mr. Ekoda",
  "12/7": "Ms. Ounishi",
  "12/9": "Mr. Edogawa",
  "12/11": "Ms. Toriumi",
  "12/14": "Exam paper",
  "12/15": "Exam paper",
  "12/16": "Exam paper",
  "12/17": "Exam paper",
  "12/18": "Exam paper",
  "12/22": "Mr. Edogawa",
  "1/8": "Ms. Toriumi",
  "1/18": "Mr. Edogawa",
};

const datesMissingAskers = answers.filter((entry) => !askersByDate[entry.date]);
if (datesMissingAskers.length > 0) {
  throw new Error(`Missing question asker for: ${datesMissingAskers.map((entry) => entry.date).join(", ")}`);
}
const persona3DatesMissingAskers = persona3Answers.filter((entry) => !persona3AskersByDate[entry.date]);
if (persona3DatesMissingAskers.length > 0) {
  throw new Error(`Missing Persona 3 Reload question asker for: ${persona3DatesMissingAskers.map((entry) => entry.date).join(", ")}`);
}
const persona4AskersByDate = Object.fromEntries(persona4Answers.map((entry) => [
  entry.date,
  entry.type === "exam" ? "Exam paper" : "Classroom teacher",
]));

const searchInput = document.querySelector("#search-input");
const cardList = document.querySelector("#answer-cards");
const monthNav = document.querySelector("#month-nav");
const resultCount = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const gameButtons = [...document.querySelectorAll(".game-button")];
let activeMonth = "All";
let activeType = "all";
let activeGame = "persona5";

const gameSettings = {
  persona5: {
    title: "Persona 5 Royal",
    brand: "ROYAL",
    mark: "P5",
    eyebrow: "TOKYO · SHUJIN ACADEMY",
    stamp: "THE PHANTOM",
    symbol: "★",
    source: "https://www.polygon.com/persona-5-royal-guide-walkthrough/2020/3/31/21192788/questions-answers-quizzes-exams-midterm-final-classroom/",
    answerSource: "https://www.polygon.com/persona-5-royal-guide-walkthrough/2020/3/31/21192788/questions-answers-quizzes-exams-midterm-final-classroom/",
    total: answers.length,
    footer: "Fan-made study reference. Persona 5 Royal is a game by ATLUS.",
  },
  persona3: {
    title: "Persona 3 Reload",
    brand: "RELOAD",
    mark: "P3",
    eyebrow: "IWATODAI · GEKKOUKAN HIGH",
    stamp: "S.E.E.S.",
    symbol: "◒",
    source: "https://www.polygon.com/guides/24048300/persona-3-reload-classroom-answers-questions-quizzes-exams-midterm-final-classroom-p3r/",
    answerSource: "https://www.polygon.com/guides/24048300/persona-3-reload-classroom-answers-questions-quizzes-exams-midterm-final-classroom-p3r/",
    total: persona3Answers.length,
    footer: "Fan-made study reference. Persona 3 Reload is a game by ATLUS.",
  },
  persona4: {
    title: "Persona 4 Golden",
    brand: "GOLDEN",
    mark: "P4",
    eyebrow: "INABA · YASOGAMI HIGH",
    stamp: "INVESTIGATION",
    symbol: "◆",
    source: "https://www.polygon.com/guides/21279165/persona-4-golden-pc-questions-answers-quizzes-exams-midterm-final-classroom/",
    answerSource: "https://www.polygon.com/guides/21279165/persona-4-golden-pc-questions-answers-quizzes-exams-midterm-final-classroom/",
    total: persona4Answers.length,
    footer: "Fan-made study reference. Persona 4 Golden is a game by ATLUS.",
  },
};

function getActiveAnswers() {
  if (activeGame === "persona3") return persona3Answers;
  if (activeGame === "persona4") return persona4Answers;
  return answers;
}

function setActiveGame(game) {
  activeGame = game;
  const settings = gameSettings[game];
  document.body.classList.toggle("persona-3", game === "persona3");
  document.body.classList.toggle("persona-4", game === "persona4");
  document.title = `Classroom Answers — ${settings.title}`;
  document.querySelector("#brand-title").textContent = settings.brand;
  document.querySelectorAll(".footer-brand-title").forEach((element) => {
    element.textContent = settings.brand;
  });
  document.querySelectorAll(".game-mark").forEach((element) => {
    element.textContent = settings.mark;
  });
  document.querySelector("#hero-eyebrow").textContent = settings.eyebrow;
  document.querySelector("#stamp-top").textContent = settings.stamp;
  document.querySelector("#stamp-symbol").textContent = settings.symbol;
  document.querySelector("#hero-index").textContent = `01 — ${settings.total}`;
  document.querySelector("#source-link").href = settings.source;
  document.querySelector("#footer-source").href = settings.answerSource;
  document.querySelector("#footer-description").textContent = settings.footer;
  document.querySelector("#teacher-source").hidden = game === "persona4";
  document.querySelector("#theme-color").content = game === "persona3" ? "#091421" : game === "persona4" ? "#17140a" : "#111216";
  gameButtons.forEach((button) => {
    const selected = button.dataset.game === game;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });

  searchInput.value = "";
  activeMonth = "All";
  activeType = "all";
  filterButtons.forEach((button) => {
    const selected = button.dataset.filter === "all";
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  makeMonthNavigation();
  renderAnswers();
}

function makeMonthNavigation() {
  const availableMonths = monthNames.filter((month) => getActiveAnswers().some((entry) => entry.month === month));
  const months = ["All", ...availableMonths];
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
  return getActiveAnswers().filter((entry) => {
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
    const askerMap = activeGame === "persona3"
      ? persona3AskersByDate
      : activeGame === "persona4"
        ? persona4AskersByDate
        : askersByDate;
    const askerInfo = `<div class="asker-info">
        <span class="asker-label">${entry.type === "exam" ? "Question source" : "Asked by"}</span>
        <span class="asker-name">${askerMap[entry.date]}</span>
      </div>`;

    return `${heading}
      <article class="answer-card">
        <div class="date-block">
          <span class="date">${entry.date}</span>
          <span class="date-label">${entry.month} ${entry.date.split("/")[1]}</span>
          ${askerInfo}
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

gameButtons.forEach((button) => {
  button.addEventListener("click", () => setActiveGame(button.dataset.game));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

makeMonthNavigation();
renderAnswers();
