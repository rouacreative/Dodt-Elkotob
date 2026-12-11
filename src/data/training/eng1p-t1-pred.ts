// بنك توقعات eng1p-t1-pred — مستخرج من فيديو مراجعة على يوتيوب، مربوط ببنك eng1p-t1.
// متعدّلش بإيدك: scripts/new-pred-bank.mjs هو اللي بيولّد الشكل ده.
import type { TrainingSet } from './index';

const Q1: TrainingSet['questions'] = [
        {"id":"eng1p-t1-pred-1","unit":"Unit 3: Role Models","lesson":"Lesson 1: An Egyptian Hero","topic":"توقعات","text":"Dr. Sameera Moussa was a famous Egyptian ...","explain":"المعلم قال الإجابة: scientist. (1:19–1:35)","source":"predictions","options":["pilot","scientist","singer","footballer"],"answer":1},
        {"id":"eng1p-t1-pred-2","unit":"Unit 3: Role Models","lesson":"Lesson 1: An Egyptian Hero","topic":"توقعات","text":"She was a ... for many people because she wanted to help patients.","explain":"المعلم قال الإجابة: hero. (1:49–1:58)","source":"predictions","options":["surgeon","athlete","hero","writer"],"answer":2},
        {"id":"eng1p-t1-pred-3","unit":"Unit 3: Role Models","lesson":"Lesson 1: An Egyptian Hero","topic":"توقعات","text":"She studied nuclear science at ...","explain":"المعلم قال الإجابة: Cairo University. (1:58–2:07)","source":"predictions","options":["Alexandria University","Oxford University","Ain Shams University","Cairo University"],"answer":3},
        {"id":"eng1p-t1-pred-4","unit":"Unit 3: Role Models","lesson":"Lesson 1: An Egyptian Hero","topic":"توقعات","text":"Her ... in science are still remembered today.","explain":"المعلم قال الإجابة: achievements. (2:07–2:18)","source":"predictions","options":["achievements","awards","decisions","choices"],"answer":0},
        {"id":"eng1p-t1-pred-5","unit":"Unit 4: Smart Choices","lesson":"Lesson 1: Think Before You Choose","topic":"توقعات","text":"A ... is a choice you make after deep or careful thinking.","explain":"المعلم قال الإجابة: decision. (5:04–5:20)","source":"predictions","options":["prefix","decision","consequence","risk"],"answer":1},
        {"id":"eng1p-t1-pred-6","unit":"Unit 4: Smart Choices","lesson":"Lesson 2: Decisions and Consequences","topic":"توقعات","text":"Your friends ... your decisions, whether good or bad.","explain":"المعلم قال الإجابة: affect. (5:37–5:45)","source":"predictions","options":["achieve","decide","affect","recover"],"answer":2},
        {"id":"eng1p-t1-pred-7","unit":"Unit 4: Smart Choices","lesson":"Lesson 2: Decisions and Consequences","topic":"توقعات","text":"«Consequence» means the result or ...","explain":"المعلم قال الإجابة: the effect. (5:52–6:08)","source":"predictions","options":["the choice","the risk","the advice","the effect"],"answer":3},
        {"id":"eng1p-t1-pred-8","unit":"Unit 4: Smart Choices","lesson":"Lesson 1: Think Before You Choose","topic":"توقعات","text":"We make many choices every day, so we must be ...","explain":"المعلم قال الإجابة: responsible. (6:14–6:31)","source":"predictions","options":["responsible","careless","afraid","late"],"answer":0},
        {"id":"eng1p-t1-pred-9","unit":"Unit 5: Future Dreams","lesson":"Lesson 1: Discover Your Future!","topic":"توقعات","text":"A person who is good at sports like swimming and football is a ...","explain":"المعلم قال الإجابة: sportsman. (8:56–9:13)","source":"predictions","options":["scientist","sportsman","surgeon","writer"],"answer":1},
        {"id":"eng1p-t1-pred-10","unit":"Unit 6: Global Citizens","lesson":"Lesson 1: Being a Global Citizen","topic":"توقعات","text":"The prefix that gives the opposite of «kind» is ...","explain":"المعلم قال الإجابة: un-. (9:13–9:21)","source":"predictions","options":["im-","re-","un-","dis-"],"answer":2},
        {"id":"eng1p-t1-pred-11","unit":"Unit 3: Role Models","lesson":"Lesson 2: Heroes and Role Models","topic":"توقعات","text":"«Brave» means ...","explain":"المعلم قال الإجابة: courageous. (9:21–9:37)","source":"predictions","options":["afraid","careless","weak","courageous"],"answer":3},
        {"id":"eng1p-t1-pred-12","unit":"Unit 3: Role Models","lesson":"Lesson 1: An Egyptian Hero","topic":"توقعات","text":"Dr. Gamal Hamdan was a great Egyptian. He was a famous ...","explain":"المعلم قال الإجابة: writer. (9:48–10:22)","source":"predictions","options":["writer","surgeon","athlete","pilot"],"answer":0},
        {"id":"eng1p-t1-pred-13","unit":"Unit 3: Role Models","lesson":"Lesson 2: Heroes and Role Models","topic":"توقعات","text":"The opposite of «careful» is ...","explain":"المعلم قال الإجابة: careless. (13:07–13:17)","source":"predictions","options":["proud","careless","brave","responsible"],"answer":1},
];

export const SETS: TrainingSet[] = [
    {
        bankId: "eng1p-t1",
        unit: "",
        questions: Q1,
    },
];
