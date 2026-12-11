// بنك توقعات ita2p-t1-pred — مستخرج من فيديو مراجعة على يوتيوب، مربوط ببنك ita2p-t1.
// متعدّلش بإيدك: scripts/new-pred-bank.mjs هو اللي بيولّد الشكل ده.
import type { TrainingSet } from './index';

const Q1: TrainingSet['questions'] = [
        {"id":"ita2p-t1-pred-1","unit":"Unità 3: Gatto o cane?","lesson":"Unità 3: Gatto o cane?","topic":"توقعات","text":"Come si dice «الأرنب» in italiano?","explain":"المعلم: coniglio. (0:40–0:48).","source":"predictions","options":["pappagallo","coniglio","cane","gatto"],"answer":1},
        {"id":"ita2p-t1-pred-2","unit":"Unità 3: Gatto o cane?","lesson":"Unità 3: Gatto o cane?","topic":"توقعات","text":"Come si dice «السمكة الحمراء» in italiano?","explain":"المعلم: pesce rosso. (0:40–0:48).","source":"predictions","options":["coniglio","gatto","pesce rosso","tartaruga"],"answer":2},
        {"id":"ita2p-t1-pred-3","unit":"Unità 3: Gatto o cane?","lesson":"Unità 3: Gatto o cane?","topic":"توقعات","text":"Come si dice «الببغاء» in italiano?","explain":"المعلم: pappagallo. (0:40–0:56).","source":"predictions","options":["coniglio","pesce rosso","cane","pappagallo"],"answer":3},
        {"id":"ita2p-t1-pred-4","unit":"Unità 3: Gatto o cane?","lesson":"Unità 3: Gatto o cane?","topic":"توقعات","text":"Come si dice «السلحفاة» in italiano?","explain":"المعلم: tartaruga. (0:48–1:04).","source":"predictions","options":["tartaruga","gatto","cane","pappagallo"],"answer":0},
        {"id":"ita2p-t1-pred-5","unit":"Unità 3: Gatto o cane?","lesson":"Unità 3: Gatto o cane?","topic":"توقعات","text":"Nel titolo dell'unità «Gatto o cane?» la parola «cane» significa ...","explain":"المعلم: كلب. (1:04–1:10).","source":"predictions","options":["سمكة","كلب","قط","أرنب"],"answer":1},
        {"id":"ita2p-t1-pred-6","unit":"Unità 1: Tempo libero e interessi","lesson":"Unità 1: Tempo libero e interessi","topic":"توقعات","text":"Il femminile di «amico» è ...","explain":"المعلم: amica. (5:26–5:39).","source":"predictions","options":["amici","amico","amica","amiche"],"answer":2},
        {"id":"ita2p-t1-pred-7","unit":"Unità 1: Tempo libero e interessi","lesson":"Unità 1: Tempo libero e interessi","topic":"توقعات","text":"Il plurale maschile di «amico» è ...","explain":"المعلم: amici. (5:39–5:47).","source":"predictions","options":["amiche","amica","amico","amici"],"answer":3},
        {"id":"ita2p-t1-pred-8","unit":"Unità 1: Tempo libero e interessi","lesson":"Unità 1: Tempo libero e interessi","topic":"توقعات","text":"Il plurale femminile di «amica» è ...","explain":"المعلم: amiche. (5:47–6:07).","source":"predictions","options":["amiche","amici","amica","amico"],"answer":0},
        {"id":"ita2p-t1-pred-9","unit":"Unità 1: Tempo libero e interessi","lesson":"Unità 1: Tempo libero e interessi","topic":"توقعات","text":"Le parole italiane finiscono sempre con ...","explain":"المعلم: حرف متحرك (a, e, i, o, u). (4:35–5:00).","source":"predictions","options":["حرف o فقط","حرف متحرك (a, e, i, o, u)","حرف ساكن","حرف e فقط"],"answer":1},
        {"id":"ita2p-t1-pred-10","unit":"Unità 2: Ti piace lo sport?","lesson":"Unità 2: Ti piace lo sport?","topic":"توقعات","text":"noi + essere = ...","explain":"المعلم: siamo. (9:51–10:17).","source":"predictions","options":["sono","siamo stati","siamo","siete"],"answer":2},
        {"id":"ita2p-t1-pred-11","unit":"Unità 2: Ti piace lo sport?","lesson":"Unità 2: Ti piace lo sport?","topic":"توقعات","text":"loro + essere = ...","explain":"المعلم: sono. (10:24–10:34).","source":"predictions","options":["siamo","siete","sei","sono"],"answer":3},
];

export const SETS: TrainingSet[] = [
    {
        bankId: "ita2p-t1",
        unit: "",
        questions: Q1,
    },
];
