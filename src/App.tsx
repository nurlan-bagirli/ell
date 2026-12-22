import { useMemo, useState } from 'react'
import type { ReactNode, CSSProperties } from 'react'
import { Activity, Award, BookOpen, Brain, Check, ChevronDown, ChevronRight, CircleHelp, Clock3, Flame, LayoutDashboard, Menu, Moon, PenLine, Search, Settings, Sparkles, Sun, Target, TrendingUp, X, Zap, BookMarked, RotateCcw } from 'lucide-react'

type Page = 'Overview' | 'Grammar Lab' | 'Practice Lab' | 'Sentence Builder' | 'Vocabulary' | 'Mistake Journal' | 'Smart Review' | 'Progress'
type Question = { id:number; prompt:string; options:string[]; answer:string; explanation:string; unit:string }
const questions:Question[] = [
 {
  "id": 1,
  "unit": "Present Continuous",
  "prompt": "Look! The children ___ in the garden.",
  "options": [
   "are playing",
   "play",
   "plays"
  ],
  "answer": "are playing",
  "explanation": "Look! hazırda baş verən hərəkəti göstərir: are + verb-ing."
 },
 {
  "id": 2,
  "unit": "Present Continuous",
  "prompt": "I ___ my English right now.",
  "options": [
   "am studying",
   "study",
   "studies"
  ],
  "answer": "am studying",
  "explanation": "Right now indiki anda davam edən hərəkətdir."
 },
 {
  "id": 3,
  "unit": "Present Continuous",
  "prompt": "They ___ TV at the moment.",
  "options": [
   "are watching",
   "watch",
   "watches"
  ],
  "answer": "are watching",
  "explanation": "They ilə are + verb-ing işlənir."
 },
 {
  "id": 4,
  "unit": "Present Continuous",
  "prompt": "She ___ dinner now.",
  "options": [
   "is making",
   "makes",
   "make"
  ],
  "answer": "is making",
  "explanation": "She ilə is + verb-ing."
 },
 {
  "id": 5,
  "unit": "Present Continuous",
  "prompt": "Why ___ you laughing?",
  "options": [
   "are",
   "do",
   "is"
  ],
  "answer": "are",
  "explanation": "You ilə Present Continuous sualında are işlənir."
 },
 {
  "id": 6,
  "unit": "Present Continuous",
  "prompt": "___ he working today?",
  "options": [
   "Is",
   "Does",
   "Are"
  ],
  "answer": "Is",
  "explanation": "He ilə sual forması Is he working? olur."
 },
 {
  "id": 7,
  "unit": "Present Continuous",
  "prompt": "I ___ not sleeping.",
  "options": [
   "am",
   "is",
   "are"
  ],
  "answer": "am",
  "explanation": "I ilə am not işlənir."
 },
 {
  "id": 8,
  "unit": "Present Continuous",
  "prompt": "My phone ___ charging.",
  "options": [
   "is",
   "are",
   "am"
  ],
  "answer": "is",
  "explanation": "My phone təkdir; is charging."
 },
 {
  "id": 9,
  "unit": "Present Continuous",
  "prompt": "Please be quiet. The baby ___.",
  "options": [
   "is sleeping",
   "sleeps",
   "sleep"
  ],
  "answer": "is sleeping",
  "explanation": "Hazırda davam edən hərəkət: is sleeping."
 },
 {
  "id": 10,
  "unit": "Present Continuous",
  "prompt": "What ___ she reading?",
  "options": [
   "is",
   "does",
   "are"
  ],
  "answer": "is",
  "explanation": "She ilə is işlənir."
 },
 {
  "id": 11,
  "unit": "Present Continuous",
  "prompt": "You ___ too fast. Please slow down.",
  "options": [
   "are driving",
   "drive",
   "drives"
  ],
  "answer": "are driving",
  "explanation": "Danışıq anında davam edən hərəkət."
 },
 {
  "id": 12,
  "unit": "Present Continuous",
  "prompt": "The students ___ an exam now.",
  "options": [
   "are taking",
   "take",
   "takes"
  ],
  "answer": "are taking",
  "explanation": "The students cəmdir: are taking."
 },
 {
  "id": 13,
  "unit": "Present Continuous",
  "prompt": "I ___ my car today.",
  "options": [
   "am not driving",
   "don't driving",
   "isn't driving"
  ],
  "answer": "am not driving",
  "explanation": "I ilə inkar am not + driving."
 },
 {
  "id": 14,
  "unit": "Present Continuous",
  "prompt": "Look! The bus ___.",
  "options": [
   "is coming",
   "comes",
   "come"
  ],
  "answer": "is coming",
  "explanation": "Look! hazırda baş verən hadisəyə işarə edir."
 },
 {
  "id": 15,
  "unit": "Present Continuous",
  "prompt": "We ___ for the bus at the moment.",
  "options": [
   "are waiting",
   "wait",
   "waits"
  ],
  "answer": "are waiting",
  "explanation": "At the moment Present Continuous siqnalıdır."
 },
 {
  "id": 16,
  "unit": "Present Continuous",
  "prompt": "He ___ to music now.",
  "options": [
   "is listening",
   "listens",
   "listen"
  ],
  "answer": "is listening",
  "explanation": "He ilə is + listening."
 },
 {
  "id": 17,
  "unit": "Present Continuous",
  "prompt": "___ you waiting for someone?",
  "options": [
   "Are",
   "Do",
   "Is"
  ],
  "answer": "Are",
  "explanation": "You ilə sual Are you waiting? olur."
 },
 {
  "id": 18,
  "unit": "Present Continuous",
  "prompt": "The dog ___ under the table now.",
  "options": [
   "is sitting",
   "sits",
   "sit"
  ],
  "answer": "is sitting",
  "explanation": "The dog təkdir və hərəkət indi gedir."
 },
 {
  "id": 19,
  "unit": "Present Continuous",
  "prompt": "My parents ___ in Baku this month.",
  "options": [
   "are staying",
   "stay",
   "stays"
  ],
  "answer": "are staying",
  "explanation": "This month müvəqqəti vəziyyəti göstərir."
 },
 {
  "id": 20,
  "unit": "Present Continuous",
  "prompt": "I ___ dinner, so I can't talk.",
  "options": [
   "am cooking",
   "cook",
   "cooks"
  ],
  "answer": "am cooking",
  "explanation": "Hazırda davam edən fəaliyyət: am cooking."
 },
 {
  "id": 21,
  "unit": "Present Continuous",
  "prompt": "It ___ getting dark.",
  "options": [
   "is",
   "are",
   "does"
  ],
  "answer": "is",
  "explanation": "It ilə is işlənir."
 },
 {
  "id": 22,
  "unit": "Present Continuous",
  "prompt": "Why ___ they running?",
  "options": [
   "are",
   "do",
   "is"
  ],
  "answer": "are",
  "explanation": "They ilə are işlənir."
 },
 {
  "id": 23,
  "unit": "Present Continuous",
  "prompt": "She ___ a blue jacket today.",
  "options": [
   "is wearing",
   "wears",
   "wear"
  ],
  "answer": "is wearing",
  "explanation": "Today müvəqqəti hazırkı geyimi təsvir edir."
 },
 {
  "id": 24,
  "unit": "Present Continuous",
  "prompt": "The workers ___ the road this week.",
  "options": [
   "are repairing",
   "repair",
   "repairs"
  ],
  "answer": "are repairing",
  "explanation": "This week müvəqqəti davam edən prosesi göstərir."
 },
 {
  "id": 25,
  "unit": "Present Continuous",
  "prompt": "I ___ this question.",
  "options": [
   "don't understand",
   "am not understanding",
   "doesn't understand"
  ],
  "answer": "don't understand",
  "explanation": "Understand adətən state verb-dir; Present Simple işlənir."
 },
 {
  "id": 26,
  "unit": "Present Simple",
  "prompt": "My father ___ to work every morning.",
  "options": [
   "drives",
   "drive",
   "is drive"
  ],
  "answer": "drives",
  "explanation": "Every morning vərdişdir; my father ilə drive + s."
 },
 {
  "id": 27,
  "unit": "Present Simple",
  "prompt": "We ___ English three times a week.",
  "options": [
   "study",
   "studies",
   "are study"
  ],
  "answer": "study",
  "explanation": "We ilə feil ilkin formada qalır."
 },
 {
  "id": 28,
  "unit": "Present Simple",
  "prompt": "She ___ coffee.",
  "options": [
   "doesn't drink",
   "don't drink",
   "isn't drink"
  ],
  "answer": "doesn't drink",
  "explanation": "She ilə inkar doesn't + feil-in ilkin formasıdır."
 },
 {
  "id": 29,
  "unit": "Present Simple",
  "prompt": "___ your brother play football?",
  "options": [
   "Does",
   "Do",
   "Is"
  ],
  "answer": "Does",
  "explanation": "Your brother üçün sualda does işlənir."
 },
 {
  "id": 30,
  "unit": "Present Simple",
  "prompt": "I usually ___ up at seven.",
  "options": [
   "get",
   "gets",
   "am get"
  ],
  "answer": "get",
  "explanation": "I ilə Present Simple: get."
 },
 {
  "id": 31,
  "unit": "Present Simple",
  "prompt": "Water ___ at 100°C.",
  "options": [
   "boils",
   "boil",
   "is boiling"
  ],
  "answer": "boils",
  "explanation": "Ümumi fakt Present Simple ilə ifadə olunur."
 },
 {
  "id": 32,
  "unit": "Present Simple",
  "prompt": "They ___ near the city centre.",
  "options": [
   "live",
   "lives",
   "are live"
  ],
  "answer": "live",
  "explanation": "They ilə live işlənir."
 },
 {
  "id": 33,
  "unit": "Present Simple",
  "prompt": "He ___ TV every evening.",
  "options": [
   "watches",
   "watch",
   "watching"
  ],
  "answer": "watches",
  "explanation": "He ilə watch → watches."
 },
 {
  "id": 34,
  "unit": "Present Simple",
  "prompt": "How often ___ you exercise?",
  "options": [
   "do",
   "does",
   "are"
  ],
  "answer": "do",
  "explanation": "You ilə sual köməkçisi do-dur."
 },
 {
  "id": 35,
  "unit": "Present Simple",
  "prompt": "My sister ___ in a bank.",
  "options": [
   "works",
   "work",
   "working"
  ],
  "answer": "works",
  "explanation": "My sister = she; works."
 },
 {
  "id": 36,
  "unit": "Present Simple",
  "prompt": "We ___ meat every day.",
  "options": [
   "don't eat",
   "doesn't eat",
   "aren't eat"
  ],
  "answer": "don't eat",
  "explanation": "We ilə inkar don't + eat."
 },
 {
  "id": 37,
  "unit": "Present Simple",
  "prompt": "The shop ___ at nine o'clock.",
  "options": [
   "opens",
   "open",
   "is open"
  ],
  "answer": "opens",
  "explanation": "Müntəzəm iş saatı Present Simple ilə verilir."
 },
 {
  "id": 38,
  "unit": "Present Simple",
  "prompt": "He ___ understand this rule.",
  "options": [
   "doesn't",
   "don't",
   "isn't"
  ],
  "answer": "doesn't",
  "explanation": "He ilə doesn't; əsas feil understand qalır."
 },
 {
  "id": 39,
  "unit": "Present Simple",
  "prompt": "___ they speak Russian?",
  "options": [
   "Do",
   "Does",
   "Are"
  ],
  "answer": "Do",
  "explanation": "They ilə sualda do işlənir."
 },
 {
  "id": 40,
  "unit": "Present Simple",
  "prompt": "My train ___ at 8:30 every day.",
  "options": [
   "leaves",
   "leave",
   "is leave"
  ],
  "answer": "leaves",
  "explanation": "Cədvəl üzrə təkrarlanan vaxt: leaves."
 },
 {
  "id": 41,
  "unit": "Present Simple",
  "prompt": "I never ___ breakfast late.",
  "options": [
   "have",
   "has",
   "am having"
  ],
  "answer": "have",
  "explanation": "I ilə have; never vərdiş bildirir."
 },
 {
  "id": 42,
  "unit": "Present Simple",
  "prompt": "She ___ to the gym on Mondays.",
  "options": [
   "goes",
   "go",
   "is go"
  ],
  "answer": "goes",
  "explanation": "She ilə go → goes."
 },
 {
  "id": 43,
  "unit": "Present Simple",
  "prompt": "Where ___ your parents work?",
  "options": [
   "do",
   "does",
   "are"
  ],
  "answer": "do",
  "explanation": "Your parents cəmdir; do işlənir."
 },
 {
  "id": 44,
  "unit": "Present Simple",
  "prompt": "The Earth ___ around the Sun.",
  "options": [
   "moves",
   "move",
   "is move"
  ],
  "answer": "moves",
  "explanation": "Ümumi fakt Present Simple ilə ifadə olunur."
 },
 {
  "id": 45,
  "unit": "Present Simple",
  "prompt": "He ___ his car on Sundays.",
  "options": [
   "washes",
   "wash",
   "washing"
  ],
  "answer": "washes",
  "explanation": "He ilə wash → washes."
 },
 {
  "id": 46,
  "unit": "Present Simple",
  "prompt": "I ___ what you mean.",
  "options": [
   "know",
   "am knowing",
   "knows"
  ],
  "answer": "know",
  "explanation": "Know state verb-dir; I know işlənir."
 },
 {
  "id": 47,
  "unit": "Present Simple",
  "prompt": "My friends ___ football after work.",
  "options": [
   "play",
   "plays",
   "are play"
  ],
  "answer": "play",
  "explanation": "My friends cəmdir; play."
 },
 {
  "id": 48,
  "unit": "Present Simple",
  "prompt": "What time ___ the film start?",
  "options": [
   "does",
   "do",
   "is"
  ],
  "answer": "does",
  "explanation": "The film təkdir; does + start."
 },
 {
  "id": 49,
  "unit": "Present Simple",
  "prompt": "We usually ___ the bus to work.",
  "options": [
   "take",
   "takes",
   "are take"
  ],
  "answer": "take",
  "explanation": "We ilə take; usually vərdiş bildirir."
 },
 {
  "id": 50,
  "unit": "Present Simple",
  "prompt": "You ___ very good English.",
  "options": [
   "speak",
   "speaks",
   "are speak"
  ],
  "answer": "speak",
  "explanation": "You ilə speak; əlavə -s yoxdur."
 },
 {
  "id": 51,
  "unit": "Mixed practice",
  "prompt": "I usually walk to work, but today I ___.",
  "options": [
   "am driving",
   "drive",
   "drives"
  ],
  "answer": "am driving",
  "explanation": "Usually vərdişdir, today isə bugünkü müvəqqəti hərəkətdir."
 },
 {
  "id": 52,
  "unit": "Mixed practice",
  "prompt": "He ___ every day, but he ___ today.",
  "options": [
   "works / isn't working",
   "is working / doesn't work",
   "work / not working"
  ],
  "answer": "works / isn't working",
  "explanation": "Every day Present Simple, today üçün Present Continuous."
 },
 {
  "id": 53,
  "unit": "Mixed practice",
  "prompt": "Listen! Somebody ___ at the door.",
  "options": [
   "is knocking",
   "knocks",
   "knock"
  ],
  "answer": "is knocking",
  "explanation": "Listen! hazırda baş verən səsi bildirir."
 },
 {
  "id": 54,
  "unit": "Mixed practice",
  "prompt": "She ___ in London, but this month she ___ with us.",
  "options": [
   "lives / is staying",
   "is living / stays",
   "live / stay"
  ],
  "answer": "lives / is staying",
  "explanation": "Daimi yaşayış lives, müvəqqəti qalmaq is staying."
 },
 {
  "id": 55,
  "unit": "Mixed practice",
  "prompt": "I ___ spicy food.",
  "options": [
   "don't like",
   "am not liking",
   "doesn't like"
  ],
  "answer": "don't like",
  "explanation": "Like state verb-dir; I don't like."
 },
 {
  "id": 56,
  "unit": "Mixed practice",
  "prompt": "Why ___ you ___ a coat indoors?",
  "options": [
   "are / wearing",
   "do / wear",
   "is / wearing"
  ],
  "answer": "are / wearing",
  "explanation": "Hazırkı geyim: are you wearing."
 },
 {
  "id": 57,
  "unit": "Mixed practice",
  "prompt": "He ___ usually ___ coffee at night.",
  "options": [
   "doesn't / drink",
   "don't / drinks",
   "isn't / drinking"
  ],
  "answer": "doesn't / drink",
  "explanation": "Present Simple inkar: doesn't + drink."
 },
 {
  "id": 58,
  "unit": "Mixed practice",
  "prompt": "They ___ a meeting every Monday.",
  "options": [
   "have",
   "are having",
   "has"
  ],
  "answer": "have",
  "explanation": "Every Monday təkrarlanan rutin: have."
 },
 {
  "id": 59,
  "unit": "Mixed practice",
  "prompt": "They ___ a meeting right now.",
  "options": [
   "are having",
   "have",
   "has"
  ],
  "answer": "are having",
  "explanation": "Right now: are having."
 },
 {
  "id": 60,
  "unit": "Mixed practice",
  "prompt": "___ your mother working today?",
  "options": [
   "Is",
   "Does",
   "Are"
  ],
  "answer": "Is",
  "explanation": "Your mother = she; Is your mother working?"
 },
 {
  "id": 61,
  "unit": "Mixed practice",
  "prompt": "What ___ your mother do?",
  "options": [
   "does",
   "is",
   "do"
  ],
  "answer": "does",
  "explanation": "What does she do? peşə və ya iş soruşur."
 },
 {
  "id": 62,
  "unit": "Mixed practice",
  "prompt": "What ___ your mother doing now?",
  "options": [
   "is",
   "does",
   "do"
  ],
  "answer": "is",
  "explanation": "Now hərəkəti soruşur: What is she doing?"
 },
 {
  "id": 63,
  "unit": "Mixed practice",
  "prompt": "I ___ my keys. Do you know where they are?",
  "options": [
   "can't find",
   "am not finding",
   "doesn't find"
  ],
  "answer": "can't find",
  "explanation": "Find burada vəziyyət bildirir."
 },
 {
  "id": 64,
  "unit": "Mixed practice",
  "prompt": "Please don't make noise. I ___.",
  "options": [
   "am trying to concentrate",
   "try to concentrate",
   "tries concentrating"
  ],
  "answer": "am trying to concentrate",
  "explanation": "Hazırda davam edən cəhd: am trying."
 },
 {
  "id": 65,
  "unit": "Mixed practice",
  "prompt": "He ___ to work by bus, but this week he ___ a taxi.",
  "options": [
   "usually goes / is taking",
   "is usually going / takes",
   "go / taking"
  ],
  "answer": "usually goes / is taking",
  "explanation": "Adət: usually goes; müvəqqəti seçim: is taking."
 },
 {
  "id": 66,
  "unit": "Mixed practice",
  "prompt": "The children ___ outside every afternoon.",
  "options": [
   "play",
   "are playing",
   "plays"
  ],
  "answer": "play",
  "explanation": "Every afternoon rutin bildirir."
 },
 {
  "id": 67,
  "unit": "Mixed practice",
  "prompt": "The children ___ outside now.",
  "options": [
   "are playing",
   "play",
   "plays"
  ],
  "answer": "are playing",
  "explanation": "Now davam edən hərəkətdir."
 },
 {
  "id": 68,
  "unit": "Mixed practice",
  "prompt": "I ___ what you ___.",
  "options": [
   "don't understand / are saying",
   "am not understanding / say",
   "doesn't understand / says"
  ],
  "answer": "don't understand / are saying",
  "explanation": "Understand state verb-dir; are saying hazırda deyilənləri bildirir."
 },
 {
  "id": 69,
  "unit": "Mixed practice",
  "prompt": "My car ___ well these days.",
  "options": [
   "isn't running",
   "doesn't running",
   "not runs"
  ],
  "answer": "isn't running",
  "explanation": "These days müvəqqəti vəziyyət: isn't running."
 },
 {
  "id": 70,
  "unit": "Mixed practice",
  "prompt": "She ___ three languages.",
  "options": [
   "speaks",
   "is speaking",
   "speak"
  ],
  "answer": "speaks",
  "explanation": "Bacarıq və fakt Present Simple: speaks."
 },
 {
  "id": 71,
  "unit": "Mixed practice",
  "prompt": "She ___ to a customer at the moment.",
  "options": [
   "is speaking",
   "speaks",
   "speak"
  ],
  "answer": "is speaking",
  "explanation": "At the moment: is speaking."
 },
 {
  "id": 72,
  "unit": "Mixed practice",
  "prompt": "We ___ the answer.",
  "options": [
   "don't know",
   "aren't knowing",
   "doesn't know"
  ],
  "answer": "don't know",
  "explanation": "Know state verb-dir; we don't know."
 },
 {
  "id": 73,
  "unit": "Mixed practice",
  "prompt": "The bus ___ at 7:15 tomorrow morning.",
  "options": [
   "leaves",
   "is leave",
   "leave"
  ],
  "answer": "leaves",
  "explanation": "Rəsmi cədvəl üzrə vaxt Present Simple ilə verilə bilər."
 },
 {
  "id": 74,
  "unit": "Mixed practice",
  "prompt": "I ___ my dentist tomorrow at 10. It's arranged.",
  "options": [
   "am seeing",
   "see usually",
   "am see"
  ],
  "answer": "am seeing",
  "explanation": "Razılaşdırılmış gələcək görüş üçün Present Continuous işlənir."
 },
 {
  "id": 75,
  "unit": "Mixed practice",
  "prompt": "She ___ at home today because she is ill.",
  "options": [
   "is staying",
   "stays",
   "stay"
  ],
  "answer": "is staying",
  "explanation": "Today müvəqqəti vəziyyətdir."
 },
 {
  "id": 76,
  "unit": "Mixed practice",
  "prompt": "He ___ his emails every morning.",
  "options": [
   "checks",
   "is checking",
   "check"
  ],
  "answer": "checks",
  "explanation": "Every morning rutin bildirir."
 },
 {
  "id": 77,
  "unit": "Mixed practice",
  "prompt": "He ___ an email now.",
  "options": [
   "is writing",
   "writes",
   "write"
  ],
  "answer": "is writing",
  "explanation": "Now davam edən hərəkətdir."
 },
 {
  "id": 78,
  "unit": "Mixed practice",
  "prompt": "___ you need any help?",
  "options": [
   "Do",
   "Are",
   "Does"
  ],
  "answer": "Do",
  "explanation": "Need state verb-dir; Do you need?"
 },
 {
  "id": 79,
  "unit": "Mixed practice",
  "prompt": "___ you waiting for the doctor?",
  "options": [
   "Are",
   "Do",
   "Does"
  ],
  "answer": "Are",
  "explanation": "Waiting hərəkətinə görə Present Continuous sualıdır."
 },
 {
  "id": 80,
  "unit": "Mixed practice",
  "prompt": "Which sentence is correct?",
  "options": [
   "Does he work here?",
   "Does he works here?",
   "Is he work here?"
  ],
  "answer": "Does he work here?",
  "explanation": "Does köməkçi feili gəldikdə əsas feil work formasında qalır."
 },
 {
  "id": 81,
  "unit": "Mixed practice",
  "prompt": "Which sentence is correct?",
  "options": [
   "I am not working today.",
   "I don't working today.",
   "I not am working today."
  ],
  "answer": "I am not working today.",
  "explanation": "Present Continuous inkarı am not + verb-ing."
 },
 {
  "id": 82,
  "unit": "Mixed practice",
  "prompt": "Choose the correct negative: She ___ now.",
  "options": [
   "isn't studying",
   "doesn't studying",
   "not studies"
  ],
  "answer": "isn't studying",
  "explanation": "She ilə isn't + studying."
 },
 {
  "id": 83,
  "unit": "Mixed practice",
  "prompt": "Choose the correct question: ___ they live here?",
  "options": [
   "Do",
   "Are",
   "Does"
  ],
  "answer": "Do",
  "explanation": "Live daimi yaşayış faktıdır; Do they live?"
 },
 {
  "id": 84,
  "unit": "Mixed practice",
  "prompt": "Choose the correct question: ___ they living here this month?",
  "options": [
   "Are",
   "Do",
   "Does"
  ],
  "answer": "Are",
  "explanation": "Living müvəqqəti vəziyyətdir; Are they living?"
 },
 {
  "id": 85,
  "unit": "Mixed practice",
  "prompt": "He ___ a shower every morning.",
  "options": [
   "has",
   "is having",
   "have"
  ],
  "answer": "has",
  "explanation": "Every morning rutin: has a shower."
 },
 {
  "id": 86,
  "unit": "Mixed practice",
  "prompt": "He ___ a shower at the moment.",
  "options": [
   "is having",
   "has",
   "have"
  ],
  "answer": "is having",
  "explanation": "At the moment: is having a shower."
 },
 {
  "id": 87,
  "unit": "Mixed practice",
  "prompt": "I ___ from Azerbaijan.",
  "options": [
   "come",
   "am coming",
   "comes"
  ],
  "answer": "come",
  "explanation": "Mənşə/fakt Present Simple: come."
 },
 {
  "id": 88,
  "unit": "Mixed practice",
  "prompt": "I ___ home now. See you soon!",
  "options": [
   "am coming",
   "come",
   "comes"
  ],
  "answer": "am coming",
  "explanation": "İndi hərəkət: am coming."
 },
 {
  "id": 89,
  "unit": "Mixed practice",
  "prompt": "My wife ___ dinner on weekdays.",
  "options": [
   "cooks",
   "is cooking",
   "cook"
  ],
  "answer": "cooks",
  "explanation": "On weekdays təkrarlanan rutin; cooks."
 },
 {
  "id": 90,
  "unit": "Mixed practice",
  "prompt": "My wife ___ dinner now.",
  "options": [
   "is cooking",
   "cooks",
   "cook"
  ],
  "answer": "is cooking",
  "explanation": "Now davam edən hərəkət; is cooking."
 },
 {
  "id": 91,
  "unit": "Mixed practice",
  "prompt": "The sun ___ in the east.",
  "options": [
   "rises",
   "is rising",
   "rise"
  ],
  "answer": "rises",
  "explanation": "Ümumi fakt Present Simple: rises."
 },
 {
  "id": 92,
  "unit": "Mixed practice",
  "prompt": "Look at the sky! The sun ___.",
  "options": [
   "is setting",
   "sets",
   "set"
  ],
  "answer": "is setting",
  "explanation": "Look at the sky hazırda müşahidə edilən hərəkətdir."
 },
 {
  "id": 93,
  "unit": "Mixed practice",
  "prompt": "I ___ this phone is reliable.",
  "options": [
   "think",
   "am thinking",
   "thinks"
  ],
  "answer": "think",
  "explanation": "Think fikir bildirdikdə Present Simple işlənir."
 },
 {
  "id": 94,
  "unit": "Mixed practice",
  "prompt": "I ___ about changing my job these days.",
  "options": [
   "am thinking",
   "think",
   "thinks"
  ],
  "answer": "am thinking",
  "explanation": "Hazırda düşünmə prosesi: am thinking."
 },
 {
  "id": 95,
  "unit": "Mixed practice",
  "prompt": "She ___ two brothers.",
  "options": [
   "has",
   "is having",
   "have"
  ],
  "answer": "has",
  "explanation": "Sahiblik bildirən have Present Simple işlənir."
 },
 {
  "id": 96,
  "unit": "Mixed practice",
  "prompt": "She ___ lunch with a friend now.",
  "options": [
   "is having",
   "has",
   "have"
  ],
  "answer": "is having",
  "explanation": "Have lunch fəaliyyət mənasındadır; indi baş verir."
 },
 {
  "id": 97,
  "unit": "Mixed practice",
  "prompt": "How often ___ he visit his parents?",
  "options": [
   "does",
   "do",
   "is"
  ],
  "answer": "does",
  "explanation": "He ilə sualda does; visit ilkin formada qalır."
 },
 {
  "id": 98,
  "unit": "Mixed practice",
  "prompt": "What ___ you doing this evening?",
  "options": [
   "are",
   "do",
   "does"
  ],
  "answer": "are",
  "explanation": "Planlaşdırılmış fəaliyyət üçün are you doing."
 },
 {
  "id": 99,
  "unit": "Mixed practice",
  "prompt": "I ___ usually ___ late.",
  "options": [
   "don't / get up",
   "am not / getting up",
   "doesn't / gets up"
  ],
  "answer": "don't / get up",
  "explanation": "I ilə Present Simple inkar: don't get up."
 },
 {
  "id": 100,
  "unit": "Mixed practice",
  "prompt": "She ___ at the moment, can you call later?",
  "options": [
   "is driving",
   "drives",
   "drive"
  ],
  "answer": "is driving",
  "explanation": "At the moment: is driving."
 }
]


type StageQuestion = Question & { mode?: 'choice' | 'writing'; acceptedAnswers?: string[] }
const writingQuestions: Record<'Present Continuous'|'Present Simple', StageQuestion[]> = {
 'Present Continuous': [
  {id:101,unit:'Present Continuous',mode:'writing',prompt:'Tərcümə et: Mən indi maşın sürürəm.',options:[],answer:'I am driving now.',acceptedAnswers:['i am driving now','i am driving'],explanation:'I + am + driving. Hazırda davam edən hərəkət.'},
  {id:102,unit:'Present Continuous',mode:'writing',prompt:'Tərcümə et: O, hazırda yemək bişirmir.',options:[],answer:"She isn't cooking at the moment.",acceptedAnswers:["she isn't cooking at the moment","she is not cooking at the moment","she isn't cooking","she is not cooking"],explanation:'She + is not + cooking.'},
  {id:103,unit:'Present Continuous',mode:'writing',prompt:'Tərcümə et: Sən mənə qulaq asırsan?',options:[],answer:'Are you listening to me?',acceptedAnswers:['are you listening to me'],explanation:'Sualda are mübtədadan əvvəl gəlir; listen to ifadəsini unutma.'},
  {id:104,unit:'Present Continuous',mode:'writing',prompt:'Tərcümə et: Onlar hazırda işləyirlər.',options:[],answer:'They are working now.',acceptedAnswers:['they are working now','they are working'],explanation:'They + are + working.'},
  {id:105,unit:'Present Continuous',mode:'writing',prompt:'Tərcümə et: Mən bu gün maşın sürmürəm.',options:[],answer:"I am not driving today.",acceptedAnswers:["i am not driving today","i'm not driving today","i am not driving","i'm not driving"],explanation:'I ilə inkar am not + verb-ing formasındadır.'},
  {id:106,unit:'Present Continuous',mode:'writing',prompt:'Tərcümə et: O, nə oxuyur?',options:[],answer:'What is she reading?',acceptedAnswers:['what is she reading'],explanation:'What + is + she + reading?'},
  {id:107,unit:'Present Continuous',mode:'writing',prompt:'Tərcümə et: Biz avtobus gözləyirik.',options:[],answer:'We are waiting for the bus.',acceptedAnswers:['we are waiting for the bus'],explanation:'Wait for ifadəsi işlənir: waiting for the bus.'},
  {id:108,unit:'Present Continuous',mode:'writing',prompt:'Tərcümə et: Uşaqlar bağda oynayırlar.',options:[],answer:'The children are playing in the garden.',acceptedAnswers:['the children are playing in the garden','the children are playing in the garden'],explanation:'The children cəmdir: are playing.'},
  {id:109,unit:'Present Continuous',mode:'writing',prompt:'Tərcümə et: Telefonum enerji yığır.',options:[],answer:'My phone is charging.',acceptedAnswers:['my phone is charging'],explanation:'My phone təkdir: is charging.'},
  {id:110,unit:'Present Continuous',mode:'writing',prompt:'Tərcümə et: Sən indi nə edirsən?',options:[],answer:'What are you doing now?',acceptedAnswers:['what are you doing now','what are you doing'],explanation:'What + are + you + doing?'}
 ],
 'Present Simple': [
  {id:111,unit:'Present Simple',mode:'writing',prompt:'Tərcümə et: Mən hər səhər saat 8-də maşın sürürəm.',options:[],answer:'I drive at 8 every morning.',acceptedAnswers:['i drive at 8 every morning','i drive at eight every morning'],explanation:'Every morning vərdiş bildirir; I drive.'},
  {id:112,unit:'Present Simple',mode:'writing',prompt:'Tərcümə et: O, qəhvə içmir.',options:[],answer:"She doesn't drink coffee.",acceptedAnswers:["she doesn't drink coffee","she does not drink coffee"],explanation:'She + does not + feil-in ilkin forması.'},
  {id:113,unit:'Present Simple',mode:'writing',prompt:'Tərcümə et: Sən ingiliscə danışırsan?',options:[],answer:'Do you speak English?',acceptedAnswers:['do you speak english'],explanation:'You ilə sual köməkçisi do-dur.'},
  {id:114,unit:'Present Simple',mode:'writing',prompt:'Tərcümə et: Atam hər gün işləyir.',options:[],answer:'My father works every day.',acceptedAnswers:['my father works every day'],explanation:'My father = he; work feilinə -s artırılır.'},
  {id:115,unit:'Present Simple',mode:'writing',prompt:'Tərcümə et: Onlar Bakıda yaşayırlar.',options:[],answer:'They live in Baku.',acceptedAnswers:['they live in baku'],explanation:'They ilə feil ilkin formada qalır: live.'},
  {id:116,unit:'Present Simple',mode:'writing',prompt:'Tərcümə et: O, harada işləyir?',options:[],answer:'Where does she work?',acceptedAnswers:['where does she work','where does he work'],explanation:'Does-dan sonra əsas feil work formasında qalır.'},
  {id:117,unit:'Present Simple',mode:'writing',prompt:'Tərcümə et: Mən qəhvə içmirəm.',options:[],answer:"I don't drink coffee.",acceptedAnswers:["i don't drink coffee","i do not drink coffee"],explanation:'I ilə inkar do not + drink.'},
  {id:118,unit:'Present Simple',mode:'writing',prompt:'Tərcümə et: O, bazar ertəsi idman zalına gedir.',options:[],answer:'She goes to the gym on Mondays.',acceptedAnswers:['she goes to the gym on mondays','she goes to the gym on monday'],explanation:'She ilə go → goes.'},
  {id:119,unit:'Present Simple',mode:'writing',prompt:'Tərcümə et: Su 100°C-də qaynayır.',options:[],answer:'Water boils at 100°C.',acceptedAnswers:['water boils at 100°c','water boils at 100 degrees c'],explanation:'Ümumi fakt Present Simple ilə verilir.'},
  {id:120,unit:'Present Simple',mode:'writing',prompt:'Tərcümə et: Sən nə qədər tez-tez məşq edirsən?',options:[],answer:'How often do you exercise?',acceptedAnswers:['how often do you exercise','how often do you work out'],explanation:'How often ilə Present Simple sualı: do you + feil.'}
 ]
}
const finalQuestions: Record<'Present Continuous'|'Present Simple', StageQuestion[]> = {
 'Present Continuous': [
  {id:121,unit:'Present Continuous',prompt:'Choose the correct sentence.',options:['I am knowing the answer.','I know the answer.','I knowing the answer.'],answer:'I know the answer.',explanation:'Know adətən vəziyyət bildirən feildir və Continuous işlənmir.'},
  {id:122,unit:'Present Continuous',prompt:'Temporary situation: My parents ___ with us this week.',options:['stay','are staying','stays'],answer:'are staying',explanation:'This week müvəqqəti vəziyyəti bildirir.'},
  {id:123,unit:'Present Continuous',prompt:'Choose the correct question.',options:['What you are doing?','What are you doing?','What do you doing?'],answer:'What are you doing?',explanation:'Present Continuous sualında are mübtədadan əvvəl gəlir.'},
  {id:124,unit:'Present Continuous',prompt:'Which sentence is correct?',options:['She is writeing.','She writing.','She is writing.'],answer:'She is writing.',explanation:'Write sözündə son e düşür: writing.'},
  {id:125,unit:'Present Continuous',prompt:'I usually walk, but today I ___.',options:['am taking the bus','take the bus every day','takes the bus'],answer:'am taking the bus',explanation:'Today kontekstdə müvəqqəti, hazırkı seçimdir.'}
 ],
 'Present Simple': [
  {id:126,unit:'Present Simple',prompt:'Choose the correct question.',options:['Does she works here?','Does she work here?','Do she work here?'],answer:'Does she work here?',explanation:'Does-dan sonra feil ilkin formada olur.'},
  {id:127,unit:'Present Simple',prompt:'He ___ to work every weekday.',options:['go','goes','is go'],answer:'goes',explanation:'He ilə go → goes.'},
  {id:128,unit:'Present Simple',prompt:'Which sentence describes a general fact?',options:['The sun rises in the east.','The sun is rising every day.','The sun rise in the east.'],answer:'The sun rises in the east.',explanation:'Ümumi fakt Present Simple ilə ifadə olunur.'},
  {id:129,unit:'Present Simple',prompt:'My brother ___ meat.',options:["don't eat","doesn't eats","doesn't eat"],answer:"doesn't eat",explanation:'Does not-dan sonra eat ilkin formada qalır.'},
  {id:130,unit:'Present Simple',prompt:'How often ___ your train leave?',options:['do','does','is'],answer:'does',explanation:'Your train təkdir; does işlənir.'}
 ]
}
const stageNames = ['İlkin yoxlama','Əsas məşq','Çətin tapşırıqlar','Sərbəst cümlə qurma','Yekun yoxlama']
function buildStageQuestions(unit:'Present Continuous'|'Present Simple', stage:number): StageQuestion[] {
 const own = questions.filter(q=>q.unit===unit)
 const mixed = questions.filter(q=>q.unit==='Mixed practice')
 const assignedMixed = unit==='Present Continuous' ? mixed.slice(0,25) : mixed.slice(25,50)
 if(stage===0) return own.slice(0,10)
 if(stage===1) return [...own.slice(10,25),...assignedMixed.slice(0,5)]
 if(stage===2) return assignedMixed.slice(5,20)
 if(stage===3) return writingQuestions[unit]
 return [...assignedMixed.slice(20,25),...finalQuestions[unit]]
}

const nav:{label:Page;icon:typeof LayoutDashboard;group:string}[]=[
 {label:'Overview',icon:LayoutDashboard,group:'LEARN'},{label:'Grammar Lab',icon:BookOpen,group:'LEARN'},{label:'Practice Lab',icon:Zap,group:'LEARN'},{label:'Sentence Builder',icon:PenLine,group:'LEARN'},{label:'Vocabulary',icon:BookMarked,group:'LEARN'},{label:'Mistake Journal',icon:Brain,group:'IMPROVE'},{label:'Smart Review',icon:RotateCcw,group:'IMPROVE'},{label:'Progress',icon:TrendingUp,group:'IMPROVE'}
]
const vocab=[
 {word:'improve',type:'verb',meaning:'yaxşılaşdırmaq, inkişaf etdirmək',example:'I want to improve my English.'},
 {word:'although',type:'conjunction',meaning:'baxmayaraq ki',example:'Although it was late, I kept studying.'},
 {word:'appointment',type:'noun',meaning:'görüş, təyin olunmuş vaxt',example:'I have an appointment tomorrow.'},
 {word:'instead',type:'adverb',meaning:'əvəzinə',example:'I walked instead of taking a taxi.'},
 {word:'reliable',type:'adjective',meaning:'etibarlı',example:'This is a reliable source.'}
]
function App(){
 const [page,setPage]=useState<Page>('Overview'),[dark,setDark]=useState(true),[mobileOpen,setMobileOpen]=useState(false)
 const [unit,setUnit]=useState<'Present Continuous'|'Present Simple'>('Present Continuous')
 const [qIndex,setQIndex]=useState(0),[selected,setSelected]=useState(''),[answered,setAnswered]=useState(false)
 const [stage,setStage]=useState(0),[stageCorrect,setStageCorrect]=useState(0),[stageAnswered,setStageAnswered]=useState(0),[writingValue,setWritingValue]=useState('')
 const [stageProgress,setStageProgress]=useState<Record<string,number>>(()=>JSON.parse(localStorage.getItem('ell-stage-progress')||'{}'))
 const stageQuestions=useMemo(()=>buildStageQuestions(unit,stage),[unit,stage])
 const current=stageQuestions[qIndex]
 const [correct,setCorrect]=useState<number[]>(()=>JSON.parse(localStorage.getItem('ell-correct')||'[]'))
 const [attempts,setAttempts]=useState<{questionId:number;correct:boolean;selected:string;at:string}[]>(()=>JSON.parse(localStorage.getItem('ell-attempts')||'[]'))
 const [mistakes,setMistakes]=useState<{questionId:number;prompt:string;selected:string;answer:string;explanation:string;at:string}[]>(()=>JSON.parse(localStorage.getItem('ell-mistakes')||'[]'))
 const [completed,setCompleted]=useState<string[]>(()=>JSON.parse(localStorage.getItem('ell-completed')||'[]'))
 const [sentence,setSentence]=useState(''),[search,setSearch]=useState('')
 const [reviewDone,setReviewDone]=useState<string[]>(()=>JSON.parse(localStorage.getItem('ell-review')||'[]'))
 const [vocabKnown,setVocabKnown]=useState<string[]>(()=>JSON.parse(localStorage.getItem('ell-vocab')||'[]'))
 const [showSettings,setShowSettings]=useState(false)
 const filteredVocab=useMemo(()=>vocab.filter(v=>(v.word+v.meaning).toLowerCase().includes(search.toLowerCase())),[search])
 const accuracy=attempts.length?Math.round(attempts.filter(a=>a.correct).length/attempts.length*100):0
 function go(next:Page){setPage(next);setMobileOpen(false)}
 function checkAnswer(){
  if(answered)return
  const normalized=(v:string)=>v.toLowerCase().trim().replace(/[’']/g,"'").replace(/[.!?]/g,'').replace(/\\s+/g,' ')
  if(current.mode==='writing'&&!writingValue.trim())return
  if(current.mode!=='writing'&&!selected)return
  const chosen=current.mode==='writing'?writingValue:selected
  const isCorrect=current.mode==='writing' ? (current.acceptedAnswers||[]).some(a=>normalized(a)===normalized(chosen)) : chosen===current.answer
  const at=new Date().toISOString()
  const attempt={questionId:current.id,correct:isCorrect,selected:chosen,at}
  const nextAttempts=[...attempts,attempt]
  setAttempts(nextAttempts);localStorage.setItem('ell-attempts',JSON.stringify(nextAttempts))
  if(isCorrect){const next=[...new Set([...correct,current.id])];setCorrect(next);localStorage.setItem('ell-correct',JSON.stringify(next))}
  else {const nextMistakes=[{questionId:current.id,prompt:current.prompt,selected:chosen,answer:current.answer,explanation:current.explanation,at},...mistakes];setMistakes(nextMistakes);localStorage.setItem('ell-mistakes',JSON.stringify(nextMistakes))}
  const nextCorrect=stageCorrect+(isCorrect?1:0), nextAnswered=stageAnswered+1
  setStageCorrect(nextCorrect);setStageAnswered(nextAnswered);setAnswered(true)
  if(nextAnswered===stageQuestions.length){
   const passed=Math.round(nextCorrect/nextAnswered*100)>=90
   if(passed){const key=unit+'-'+stage;const next={...stageProgress,[key]:Math.max(stageProgress[key]||0,Math.round(nextCorrect/nextAnswered*100))};setStageProgress(next);localStorage.setItem('ell-stage-progress',JSON.stringify(next))}
  }
 }
 function completeUnit(name:string){const next=[...new Set([...completed,name])];setCompleted(next);localStorage.setItem('ell-completed',JSON.stringify(next))}
 return <div className={dark?'app dark':'app light'}>
  <aside className={mobileOpen?'sidebar open':'sidebar'}>
   <div className="brand"><div className="brand-mark">E</div><div><b>ELL</b><span>ENGLISH LEARNING LAB</span></div><button className="icon-btn mobile-close" onClick={()=>setMobileOpen(false)}><X size={18}/></button></div>
   <div className="profile"><div className="avatar">N</div><div><b>My learning space</b><span>Personal workspace</span></div><ChevronDown size={15}/></div>
   <div className="nav-label">LEARNING SPACE</div>
   {nav.map((item,i)=><div key={item.label}>{(i===0||nav[i-1].group!==item.group)&&<div className="nav-label group-label">{item.group}</div>}<button className={page===item.label?'nav-item active':'nav-item'} onClick={()=>go(item.label)}><item.icon size={17}/><span>{item.label}</span>{item.label==='Smart Review'&&<em>3</em>}</button></div>)}
   <div className="sidebar-bottom"><div className="streak-mini"><Flame size={17}/><div><b>Keep the rhythm</b><span>Small steps, every day.</span></div></div><button className="nav-item" onClick={()=>setShowSettings(true)}><Settings size={17}/>Settings</button></div>
  </aside>
  <main className="main">
   <header className="topbar"><button className="icon-btn menu-btn" onClick={()=>setMobileOpen(true)}><Menu size={20}/></button><div className="breadcrumb">Workspace <ChevronRight size={14}/><b>{page}</b></div><div className="top-actions"><div className="today"><span className="live-dot"/> PERSONAL MODE</div><button className="icon-btn" onClick={()=>setDark(v=>!v)}>{dark?<Sun size={18}/>:<Moon size={18}/>}</button><button className="avatar small" onClick={()=>setShowSettings(true)}>N</button></div></header>
   <div className="content">
   {page==='Overview'&&<><div className="welcome-row"><div><div className="eyebrow"><Sparkles size={14}/> YOUR PERSONAL LEARNING SPACE</div><h1>Make progress.<br/><span>One sentence at a time.</span></h1><p className="subhead">Bugünkü kiçik addımlar sabahkı sərbəst danışığın təməlidir.</p></div><div className="date-chip"><span>YOUR FOCUS</span><b>Consistency over intensity</b><small>Learn · Practice · Review</small></div></div>
    <div className="stats-grid"><Stat icon={<Target/>} label="Practice accuracy" value={attempts.length?accuracy+'%':'—'} note={attempts.length+' attempts'} tone="violet"/><Stat icon={<BookOpen/>} label="Units completed" value={completed.length+'/2'} note="First learning stage" tone="blue"/><Stat icon={<Zap/>} label="Correct answers" value={String(correct.length)} note="Saved results" tone="green"/><Stat icon={<Flame/>} label="Learning streak" value="—" note="Tracking planned" tone="orange"/></div>
    <div className="dashboard-grid"><section className="panel focus-panel"><div className="panel-head"><div><span className="eyebrow">CONTINUE LEARNING</span><h2>Today’s focus</h2></div><span className="soft-tag">15–20 MIN</span></div><Focus icon={<BookOpen/>} label="GRAMMAR · UNIT 1" title="Present Continuous" desc="Actions happening now and around now." action="Continue lesson" onClick={()=>{setUnit('Present Continuous');go('Grammar Lab')}}/><Focus icon={<Clock3/>} label="REVIEW · 5 QUESTIONS" title="Quick practice" desc="Yadda qalan qaydaları yoxla və möhkəmləndir." action="Start practice" onClick={()=>go('Practice Lab')}/></section>
    <section className="panel progress-panel"><div className="panel-head"><div><span className="eyebrow">YOUR JOURNEY</span><h2>Learning progress</h2></div><Activity size={18} className="muted"/></div><div className="progress-ring-wrap"><div className="progress-ring" style={{'--progress':completed.length*180} as CSSProperties}><div><b>{completed.length*50}%</b><span>FOUNDATION</span></div></div><div className="progress-summary"><b>Build your foundation</b><p>İlk iki qrammatika mövzusunu tamamla, sonra qarışıq məşqlərə keç.</p><span className="status-line"><i/>{completed.length} of 2 units completed</span></div></div><div className="unit-progress"><div><span>Unit 1 · Present Continuous</span><b>{completed.includes('Present Continuous')?'Completed':'In progress'}</b></div><div className="bar"><i style={{width:completed.includes('Present Continuous')?'100%':'35%'}}/></div><div><span>Unit 2 · Present Simple</span><b>{completed.includes('Present Simple')?'Completed':'Not started'}</b></div><div className="bar"><i style={{width:completed.includes('Present Simple')?'100%':'0%'}}/></div></div></section></div>
    <section className="panel bottom-panel"><div className="panel-head"><div><span className="eyebrow">LEARNING PRINCIPLE</span><h2>Understand first. Automate next.</h2></div><Brain size={19} className="muted"/></div><p className="principle">ELL sadəcə düzgün cavabı yadda saxlamaq üçün deyil. Məqsəd qaydanı anlamaq, onu fərqli situasiyalarda tətbiq etmək və zamanla düşünmədən düzgün cümlə qurmaqdır.</p><div className="principle-tags"><span><Check size={13}/> Understand</span><span><Check size={13}/> Practice</span><span><Check size={13}/> Review</span><span><Check size={13}/> Apply</span></div></section></>}
   {page==='Grammar Lab'&&<><Heading eyebrow="KNOW THE RULES" title="Grammar Lab" desc="Qaydanı anla, nümunələrdə gör və öz cümlələrində tətbiq et."/><div className="tabs"><button className={unit==='Present Continuous'?'selected':''} onClick={()=>setUnit('Present Continuous')}>Unit 1 · Present Continuous</button><button className={unit==='Present Simple'?'selected':''} onClick={()=>setUnit('Present Simple')}>Unit 2 · Present Simple</button></div>{unit==='Present Continuous'?<GrammarContinuous/>:<GrammarSimple/>}<div className="complete-row"><span>{completed.includes(unit)?'Bu mövzu tamamlanıb.':'Mövzunu bitirdikdən sonra tamamlandı kimi işarələ.'}</span><button className="primary-btn" disabled={completed.includes(unit)} onClick={()=>completeUnit(unit)}>{completed.includes(unit)?'✓ Completed':'Mark as completed'}</button></div></>}
   {page==='Practice Lab'&&<><Heading eyebrow="MASTER EACH TOPIC" title="Practice Lab" desc="Hər mövzu 5 mərhələyə bölünüb. Növbəti mərhələ üçün ən azı 90% nəticə tələb olunur."/>
    <div className="tabs"><button className={unit==='Present Continuous'?'selected':''} onClick={()=>{setUnit('Present Continuous');setStage(0);setQIndex(0);setSelected('');setWritingValue('');setAnswered(false);setStageCorrect(0);setStageAnswered(0)}}>Unit 1 · Present Continuous</button><button className={unit==='Present Simple'?'selected':''} onClick={()=>{setUnit('Present Simple');setStage(0);setQIndex(0);setSelected('');setWritingValue('');setAnswered(false);setStageCorrect(0);setStageAnswered(0)}}>Unit 2 · Present Simple</button></div>
    <div className="panel" style={{padding:18,marginBottom:18}}><div className="panel-head"><div><span className="eyebrow">LEARNING PATH</span><h2>{unit}</h2></div><span className="soft-tag">{Object.keys(stageProgress).filter(k=>k.startsWith(unit+'-')).length}/5 MƏRHƏLƏ</span></div><div className="tabs" style={{flexWrap:'wrap'}}>{stageNames.map((name,i)=>{const done=stageProgress[unit+'-'+i]!==undefined;const unlocked=i===0||stageProgress[unit+'-'+(i-1)]!==undefined;return <button key={name} disabled={!unlocked} className={stage===i?'selected':''} onClick={()=>{setStage(i);setQIndex(0);setSelected('');setWritingValue('');setAnswered(false);setStageCorrect(0);setStageAnswered(0)}}>{done?'✓ ':unlocked?'':'🔒 '}{i+1}. {name}</button>})}</div><p className="muted" style={{marginBottom:0}}>Mərhələ üzrə {buildStageQuestions(unit,stage).length} tapşırıq · Keçid həddi 90%</p></div>
    <div className="practice-layout"><section className="panel question-panel"><div className="question-meta"><span className="soft-tag">{stageNames[stage]}</span><span>SUAl {(qIndex+1)} / {stageQuestions.length}</span></div><div className="question-progress"><i style={{width:((qIndex+1)/stageQuestions.length*100)+'%'}}/></div><h2>{current.prompt}</h2>
    {current.mode==='writing'?<><textarea value={writingValue} onChange={e=>setWritingValue(e.target.value)} placeholder="Write your English sentence here..." rows={3} disabled={answered}/><p className="muted">Cümləni özün qur. Cavabını yoxladıqdan sonra düzgün nümunə və izah görünəcək.</p></>:<div className="options">{current.options.map((option,i)=><button key={option} disabled={answered} className={'option '+(answered&&option===current.answer?'is-correct':'')+(answered&&selected===option&&option!==current.answer?' is-wrong':'')+(selected===option?' chosen':'')} onClick={()=>setSelected(option)}><span className="option-radio">{answered&&option===current.answer?<Check size={15}/>:String.fromCharCode(65+i)}</span>{option}</button>)}</div>}
    {answered&&<div className={((current.mode==='writing'?(current.acceptedAnswers||[]).some(a=>a.toLowerCase()===writingValue.toLowerCase().trim()):selected===current.answer))?'feedback good':'feedback bad'}><b>{((current.mode==='writing'?(current.acceptedAnswers||[]).some(a=>a.toLowerCase()===writingValue.toLowerCase().trim()):selected===current.answer))?'Düzgün cavab!':'Cavabın üzərində işləməliyik.'}</b><p>{current.mode==='writing'?'Nümunə cavab: '+current.answer+' — ':''}{current.explanation}</p></div>}
    <div className="question-footer"><span>{stageCorrect} düzgün · {stageAnswered}/{stageQuestions.length} cavab</span>{answered?<button className="primary-btn" onClick={()=>{if(qIndex+1<stageQuestions.length){setQIndex(v=>v+1);setSelected('');setWritingValue('');setAnswered(false)}else{const score=Math.round(stageCorrect/stageAnswered*100);if(score>=90){if(stage<4){setStage(v=>v+1);setQIndex(0);setSelected('');setWritingValue('');setAnswered(false);setStageCorrect(0);setStageAnswered(0)}else{completeUnit(unit);setStage(0);setQIndex(0);setSelected('');setWritingValue('');setAnswered(false);setStageCorrect(0);setStageAnswered(0)}}else{setQIndex(0);setSelected('');setWritingValue('');setAnswered(false);setStageCorrect(0);setStageAnswered(0)}}}}>{qIndex+1<stageQuestions.length?'Növbəti sual':Math.round(stageCorrect/stageAnswered*100)>=90?(stage===4?'Mövzunu tamamla':'Növbəti mərhələ'):'Yenidən cəhd et'} <ChevronRight size={16}/></button>:<button className="primary-btn" disabled={current.mode==='writing'?!writingValue.trim():!selected} onClick={checkAnswer}>Cavabı yoxla</button>}</div>
    {answered&&qIndex===stageQuestions.length-1&&<p className="muted">Mərhələ nəticəsi: {Math.round(stageCorrect/stageAnswered*100)}%. Keçid üçün minimum 90% lazımdır.</p>}</section><aside className="panel practice-aside"><div className="aside-icon"><Target/></div><h3>Öyrənmə meyarı</h3><p>Əvvəl qaydanı xatırla, sonra cavab ver. Səhvlər Mistake Journal-da saxlanılır.</p><div className="mini-stat"><span>Bu mərhələdə düzgün</span><b>{stageCorrect}</b></div><div className="mini-stat"><span>Ümumi cəhdlər</span><b>{attempts.length}</b></div><div className="mini-stat"><span>Keçid balı</span><b>90%</b></div></aside></div></>}
   {page==='Sentence Builder'&&<><Heading eyebrow="BUILD YOUR OWN SENTENCES" title="Sentence Builder" desc="Tərcümə et, sərbəst cümlə qur və fikrini ingiliscə ifadə et."/><section className="panel builder-panel"><span className="soft-tag">TRANSLATION · MIXED TENSES</span><h2>Bu gün adətən maşın sürürəm, amma hazırda evdəyəm.</h2><p className="muted">Cümləni ingilis dilində yaz. Hələlik cavabını özün yoxla; AI qiymətləndirməsi sonrakı mərhələdə əlavə olunacaq.</p><textarea value={sentence} onChange={e=>setSentence(e.target.value)} placeholder="Write your sentence here..." rows={4}/><div className="builder-footer"><span>{sentence.trim()?sentence.trim().split(/\s+/).length:0} words</span><button className="secondary-btn" onClick={()=>setSentence('')}><RotateCcw size={15}/> Clear</button></div><div className="hint-box"><CircleHelp size={17}/><div><b>Hint</b><p>Adətən təkrarlanan hərəkət üçün Present Simple, hazırkı vəziyyət üçün Present Simple + be istifadə oluna bilər.</p></div></div></section></>}
   {page==='Vocabulary'&&<><Heading eyebrow="GROW YOUR WORD POWER" title="Vocabulary Lab" desc="Sözləri tək yox, mənası və real cümlədə istifadəsi ilə öyrən."/><div className="search-box"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search words or meanings..."/></div><div className="vocab-list">{filteredVocab.map(v=><div className="panel vocab-card" key={v.word}><div className="vocab-main"><div><h3>{v.word}</h3><span className="word-type">{v.type}</span></div><p>{v.meaning}</p></div><div className="vocab-example">“{v.example}”</div><button className={vocabKnown.includes(v.word)?'known-btn done':'known-btn'} onClick={()=>setVocabKnown(old=>{const next=old.includes(v.word)?old.filter(x=>x!==v.word):[...old,v.word];localStorage.setItem('ell-vocab',JSON.stringify(next));return next})}>{vocabKnown.includes(v.word)?'✓ Learned':'Mark as learned'}</button></div>)}</div></>}
   {page==='Mistake Journal'&&<><Heading eyebrow="LEARN FROM YOUR ERRORS" title="Mistake Journal" desc="Practice Lab-da səhv etdiyin suallar burada avtomatik saxlanılır."/>{mistakes.length===0?<Empty title="No mistakes recorded yet" desc="Practice Lab-da cavabları yoxla. Səhv cavabların sualı, seçimin və düzgün izahı burada görünəcək." action="Go to Practice Lab" onClick={()=>go('Practice Lab')}/>:<div className="review-list">{mistakes.map(m=><div className="panel review-card" key={m.questionId+'-'+m.at}><div className="review-symbol"><X/></div><div className="review-copy"><span>QUESTION {m.questionId} · {m.at.slice(0,10)}</span><b>{m.prompt}</b><small>Seçdiyin: {m.selected} · Düzgün: {m.answer}</small><small>{m.explanation}</small></div></div>)}</div>}</>}
   {page==='Smart Review'&&<><Heading eyebrow="SPACED REPETITION" title="Smart Review" desc="Öyrəndiklərini unutmamaq üçün qısa və planlı təkrarlar."/><div className="review-list">{[{t:'Present Continuous · am / is / are',d:'1 günlük təkrar',tag:'GRAMMAR'},{t:'Present Simple · do / does',d:'3 günlük təkrar',tag:'GRAMMAR'},{t:'Vocabulary · daily expressions',d:'7 günlük təkrar',tag:'VOCABULARY'}].map(item=><div className="panel review-card" key={item.t}><div className="review-symbol"><RotateCcw/></div><div className="review-copy"><span>{item.tag}</span><b>{item.t}</b><small>{item.d}</small></div><button className={reviewDone.includes(item.t)?'known-btn done':'secondary-btn'} onClick={()=>setReviewDone(old=>{const next=old.includes(item.t)?old:[...old,item.t];localStorage.setItem('ell-review',JSON.stringify(next));return next})}>{reviewDone.includes(item.t)?'✓ Reviewed':'Mark reviewed'}</button></div>)}</div></>}
   {page==='Progress'&&<><Heading eyebrow="MEASURE YOUR DEVELOPMENT" title="Progress Analytics" desc="Öyrənmə nəticələrini izləmək üçün şəffaf və real göstəricilər."/><div className="stats-grid"><Stat icon={<Check/>} label="Correct answers" value={String(correct.length)} note="Saved correct answers" tone="green"/><Stat icon={<BookOpen/>} label="Units completed" value={String(completed.length)} note="First two units" tone="blue"/><Stat icon={<BookMarked/>} label="Words learned" value={String(vocabKnown.length)} note="Vocabulary Lab" tone="violet"/><Stat icon={<Activity/>} label="Review sessions" value={String(reviewDone.length)} note="Marked reviews" tone="orange"/></div><div className="panel analytics-note"><h2>Honest progress tracking</h2><p>ELL yalnız real istifadəçi fəaliyyətini hesablayır. Hələ ölçülməyən bacarıqlar üçün süni faiz və CEFR səviyyəsi göstərilmir.</p></div></>}
   </div>
  </main>
  {showSettings&&<div className="modal-backdrop" onClick={()=>setShowSettings(false)}><div className="settings-modal panel" onClick={e=>e.stopPropagation()}><div className="panel-head"><h2>Settings</h2><button className="icon-btn" onClick={()=>setShowSettings(false)}><X size={18}/></button></div><p>Personal learning preferences</p><div className="setting-row"><div><b>Appearance</b><small>Switch between dark and light themes</small></div><button className="secondary-btn" onClick={()=>setDark(v=>!v)}>{dark?<Sun size={15}/>:<Moon size={15}/>}{dark?'Light':'Dark'}</button></div><div className="setting-row"><div><b>Reset local data</b><small>Clear saved practice and unit progress</small></div><button className="danger-btn" onClick={()=>{localStorage.removeItem('ell-correct');localStorage.removeItem('ell-completed');localStorage.removeItem('ell-attempts');localStorage.removeItem('ell-mistakes');localStorage.removeItem('ell-vocab');localStorage.removeItem('ell-review');localStorage.removeItem('ell-stage-progress');setStageProgress({});setCorrect([]);setCompleted([]);setAttempts([]);setMistakes([]);setVocabKnown([]);setReviewDone([])}}>Reset data</button></div><small className="muted">ELL v1.0 · Personal workspace</small></div></div>}
 </div>
}
function Stat({icon,label,value,note,tone}:{icon:ReactNode;label:string;value:string;note:string;tone:string}){return <div className="panel stat-card"><div className={'stat-icon '+tone}>{icon}</div><span>{label}</span><strong>{value}</strong><small>{note}</small></div>}
function Heading({eyebrow,title,desc}:{eyebrow:string;title:string;desc:string}){return <div className="page-heading"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{desc}</p></div>}
function Focus({icon,label,title,desc,action,onClick}:{icon:ReactNode;label:string;title:string;desc:string;action:string;onClick:()=>void}){return <div className="focus-card"><div className="focus-icon">{icon}</div><div className="focus-copy"><span>{label}</span><h3>{title}</h3><p>{desc}</p><button className="text-link" onClick={onClick}>{action} <ChevronRight size={15}/></button></div></div>}
function Empty({title,desc,action,onClick}:{title:string;desc:string;action:string;onClick:()=>void}){return <div className="empty-state panel"><div className="empty-icon"><Brain/></div><h2>{title}</h2><p>{desc}</p><button className="secondary-btn" onClick={onClick}>{action} <ChevronRight size={15}/></button></div>}
function GrammarContinuous(){return <div className="grammar-grid"><section className="panel lesson-panel"><span className="soft-tag">UNIT 1 · PRESENT CONTINUOUS</span><h2>What is happening now?</h2><p>Present Continuous danışıq anında və ya indiki dövrdə davam edən hərəkətləri ifadə edir.</p><div className="formula"><span>SUBJECT</span><b>+</b><span>AM / IS / ARE</span><b>+</b><span>VERB-ING</span></div><h3>1. Positive</h3><Example a="I am working." b="Mən işləyirəm."/><Example a="She is reading." b="O, kitab oxuyur."/><Example a="They are playing." b="Onlar oynayırlar."/><h3>2. Negative</h3><Example a="I am not working." b="Mən işləmirəm."/><Example a="He isn't sleeping." b="O, yatmır."/><h3>3. Questions</h3><Example a="Are you listening?" b="Sən qulaq asırsan?"/><Example a="Is she working?" b="O, işləyir?"/><div className="tip-box"><Sparkles size={17}/><p><b>Yadda saxla:</b> am / is / are + verb-ing. Sualda am / is / are mübtədadan əvvəl gəlir.</p></div></section><Aside title="When do we use it?" points={['İndi baş verən hərəkətlər','Müvəqqəti vəziyyətlər','Hazırkı dövrdə davam edən proseslər']} times={['now','right now','at the moment','today','currently']} wrong="I am work." right="I am working." note="Continuous quruluşunda əsas feil -ing formasında olmalıdır."/></div>}
function GrammarSimple(){return <div className="grammar-grid"><section className="panel lesson-panel"><span className="soft-tag">UNIT 2 · PRESENT SIMPLE</span><h2>Habits, routines and facts</h2><p>Present Simple təkrarlanan hərəkətlər, gündəlik vərdişlər və ümumi faktlar üçün istifadə olunur.</p><div className="formula"><span>SUBJECT</span><b>+</b><span>BASE VERB</span><small>He / She / It → verb + s</small></div><h3>1. Positive</h3><Example a="I work every day." b="Mən hər gün işləyirəm."/><Example a="She works every day." b="O, hər gün işləyir."/><h3>2. Negative</h3><Example a="I don't drink coffee." b="Mən qəhvə içmirəm."/><Example a="He doesn't work here." b="O, burada işləmir."/><h3>3. Questions</h3><Example a="Do you speak English?" b="Sən ingiliscə danışırsan?"/><Example a="Does she drive?" b="O, maşın sürür?"/><div className="tip-box"><Sparkles size={17}/><p><b>Yadda saxla:</b> Does gəldikdə əsas feil ilkin formada qalır: Does she work? — Does she works? deyil.</p></div></section><Aside title="When do we use it?" points={['Gündəlik vərdişlər','Təkrarlanan hərəkətlər','Ümumi faktlar','Cədvəl və rutinlər']} times={['always','usually','often','sometimes','never','every day']} wrong="Does she works?" right="Does she work?" note="Does köməkçi feili 3-cü şəxsin -s xüsusiyyətini artıq daşıyır."/></div>}
function Example({a,b}:{a:string;b:string}){return <div className="example-line"><b>{a}</b><span>{b}</span></div>}
function Aside({title,points,times,wrong,right,note}:{title:string;points:string[];times:string[];wrong:string;right:string;note:string}){return <aside className="panel side-lesson"><h3>{title}</h3><ul>{points.map(p=><li key={p}>{p}</li>)}</ul><h3>Time expressions</h3><div className="chip-wrap">{times.map(t=><span key={t}>{t}</span>)}</div><div className="warning-box"><b>Common mistake</b><p>❌ {wrong}</p><p>✓ {right}</p><small>{note}</small></div></aside>}
export default App
