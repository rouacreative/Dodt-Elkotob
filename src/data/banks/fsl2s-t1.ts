import type { Bank } from '../types';

export const bank: Bank = {
    id: "fsl2s-t1",
    stage: "المرحلة الثانوية",
    grade: "الصف الثاني الثانوي",
    subject: "اللغة الفرنسية (لغة ثانية)",
    term: "الترم الأول",
    unit: "Unité 1 : Le Club des citadins",
    note: "أسئلة من إعداد دودة الكتب على كتاب اللغة الفرنسية (لغة ثانية) (الصف الثاني الثانوي) — الترم الأول. الصفحات: PDF ١١–٢٤ (Unité 1 : Le Club des citadins). الإجابات والشروح من إعداد دودة الكتب وليست منشورة من الوزارة. أسئلة/دروس متخطّاة: التمارين القائمة على الاستماع (Avant l'écoute، Pistes 03-08) لا نص مطبوع كامل لها فلم أضع عليها أسئلة، ووضعت أسئلة في المفردات والقواعد والحوار المكتوب | أنشطة النطق (le son [u] et [y]) تعتمد على الصوت فقط فلم أضع عليها أسئلة | الأنشطة الحرة والمشروعات (Fais une liste de ton quartier، parle des professions، le projet final) لا إجابة واحدة لها | الوحدة صفر (Révisions) صفحة ٦-٩ مراجعة لما سبق فلم أبْنِ عليها ملفًا منفصلًا، واكتفيت بالوحدة الأولى",
    questions: [
        {
            id: "fr2nd2s-1",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 1 : Décrire son quartier et sa ville",
            topic: "la circulation",
            level: "سهل",
            text: "Où est-ce que les piétons marchent ?",
            options: [
                "au feu tricolore",
                "sur le rond-point",
                "sur la piste cyclable",
                "sur le trottoir"
            ],
            answer: 3,
            explain: "المشاة بيمشوا على الرصيف (le trottoir)، أما العجل فله ممر خاص (la piste cyclable)."
        },
        {
            id: "fr2nd2s-2",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 1 : Décrire son quartier et sa ville",
            topic: "la circulation",
            level: "سهل",
            text: "Par où est-ce que les vélos roulent ?",
            options: [
                "sur le passage piéton",
                "sur le trottoir",
                "sur la piste cyclable",
                "sur la place"
            ],
            answer: 2,
            explain: "ممر العجل (la piste cyclable) هو اللي بيمشي عليه أصحاب العجل."
        },
        {
            id: "fr2nd2s-3",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 1 : Décrire son quartier et sa ville",
            topic: "la circulation",
            level: "سهل",
            text: "Qu'est-ce qui règle la circulation et change de couleur ?",
            options: [
                "le rond-point",
                "le feu tricolore",
                "la rue piétonne",
                "le trottoir"
            ],
            answer: 1,
            explain: "الإشارة الضوئية (le feu tricolore) هي اللي بتنظم المرور وبتغير لونها."
        },
        {
            id: "fr2nd2s-4",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 1 : Décrire son quartier et sa ville",
            topic: "la circulation",
            level: "متوسط",
            text: "Comment appelle-t-on une rue où les voitures ne passent pas ?",
            options: [
                "une rue piétonne",
                "une piste cyclable",
                "un passage piéton",
                "un rond-point"
            ],
            answer: 0,
            explain: "الشارع المخصص للمشاة اللي ممنوع فيه العربيات اسمه une rue piétonne."
        },
        {
            id: "fr2nd2s-5",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 1 : Décrire son quartier et sa ville",
            topic: "la circulation",
            level: "متوسط",
            text: "Quel verbe signifie « aller d'un côté de la rue à l'autre » ?",
            options: [
                "avancer",
                "tourner",
                "marcher",
                "traverser"
            ],
            answer: 3,
            explain: "traverser معناها يعدي الشارع من ناحية للناحية التانية."
        },
        {
            id: "fr2nd2s-6",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 1 : Décrire son quartier et sa ville",
            topic: "la circulation",
            level: "سهل",
            text: "Complète : À l'intersection, la voiture … à droite.",
            options: [
                "traverse",
                "avance",
                "tourne",
                "marche"
            ],
            answer: 2,
            explain: "tourner معناها يلف، فبنقول la voiture tourne à droite عند التقاطع."
        },
        {
            id: "fr2nd2s-7",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 1 : Décrire son quartier et sa ville",
            topic: "les prépositions de lieu",
            level: "سهل",
            text: "Complète : La voiture est … le passage piéton. (devant le passage)",
            options: [
                "sur",
                "devant",
                "sous",
                "derrière"
            ],
            answer: 1,
            explain: "السيارة قدام ممر المشاة، فبنستخدم devant، وده اللي المثال في الكتاب بيوضحه."
        },
        {
            id: "fr2nd2s-8",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 1 : Décrire son quartier et sa ville",
            topic: "les articles contractés",
            level: "متوسط",
            text: "Complète : Le ballon est à gauche … porte-clés.",
            options: [
                "du",
                "de le",
                "des",
                "de la"
            ],
            answer: 0,
            explain: "de + le بتدغم وتبقى du، فبنقول à gauche du porte-clés."
        },
        {
            id: "fr2nd2s-9",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 1 : Décrire son quartier et sa ville",
            topic: "les articles contractés",
            level: "متوسط",
            text: "Complète : La balle de tennis est à côté … ballons.",
            options: [
                "de la",
                "de les",
                "du",
                "des"
            ],
            answer: 3,
            explain: "de + les بتدغم وتبقى des، فبنقول à côté des ballons."
        },
        {
            id: "fr2nd2s-10",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 2 : Indiquer un itinéraire",
            topic: "les lieux de la ville",
            level: "سهل",
            text: "Où est-ce qu'on prend le train ?",
            options: [
                "au musée",
                "au stade",
                "à la gare",
                "à la piscine"
            ],
            answer: 2,
            explain: "محطة القطر (la gare) هي المكان اللي بناخد منه القطر."
        },
        {
            id: "fr2nd2s-11",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 2 : Indiquer un itinéraire",
            topic: "les lieux de la ville",
            level: "سهل",
            text: "Où est-ce qu'on peut nager ?",
            options: [
                "au zoo",
                "à la piscine",
                "à la bibliothèque",
                "au cinéma"
            ],
            answer: 1,
            explain: "بنعوم في حمام السباحة (la piscine)."
        },
        {
            id: "fr2nd2s-12",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 2 : Indiquer un itinéraire",
            topic: "les lieux de la ville",
            level: "سهل",
            text: "Où est-ce qu'on voit des animaux ?",
            options: [
                "au zoo",
                "au musée",
                "au restaurant",
                "à la gare"
            ],
            answer: 0,
            explain: "حديقة الحيوان (le zoo) هي المكان اللي بنشوف فيه الحيوانات."
        },
        {
            id: "fr2nd2s-13",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 2 : Indiquer un itinéraire",
            topic: "les lieux de la ville",
            level: "متوسط",
            text: "Où est-ce qu'on peut voir des œuvres d'art ?",
            options: [
                "à la patinoire",
                "au lycée",
                "au stade",
                "au musée"
            ],
            answer: 3,
            explain: "المتحف (le musée) هو المكان اللي بنشوف فيه الأعمال الفنية."
        },
        {
            id: "fr2nd2s-14",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 2 : Indiquer un itinéraire",
            topic: "l'impératif",
            level: "متوسط",
            text: "Mets à l'impératif (vous) : Tourner à gauche.",
            options: [
                "Tourne à gauche.",
                "Tournons à gauche.",
                "Tournez à gauche.",
                "Vous tournez à gauche."
            ],
            answer: 2,
            explain: "صيغة الأمر مع vous من tourner هي Tournez، وده المثال اللي في الدرس."
        },
        {
            id: "fr2nd2s-15",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 2 : Indiquer un itinéraire",
            topic: "l'impératif",
            level: "متوسط",
            text: "Mets à la forme négative : Tournez à gauche.",
            options: [
                "Vous ne tournez pas à gauche.",
                "Ne tournez pas à gauche.",
                "Ne pas tournez à gauche.",
                "Tournez ne pas à gauche."
            ],
            answer: 1,
            explain: "النفي في الأمر بنحط ne قبل الفعل و pas بعده: Ne tournez pas à gauche."
        },
        {
            id: "fr2nd2s-16",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 2 : Indiquer un itinéraire",
            topic: "l'impératif",
            level: "متوسط",
            text: "Mets à l'impératif (tu) : Prendre la première rue à droite.",
            options: [
                "Prends la première rue à droite.",
                "Prenons la première rue à droite.",
                "Prenez la première rue à droite.",
                "Prend la première rue à droite."
            ],
            answer: 0,
            explain: "صيغة الأمر مع tu من prendre هي Prends، وده اللي بنقوله وإحنا بنشرح الطريق."
        },
        {
            id: "fr2nd2s-17",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 2 : Indiquer un itinéraire",
            topic: "l'impératif",
            level: "صعب",
            text: "Mets à l'impératif (tu) : Aller devant le zoo.",
            options: [
                "Allons devant le zoo.",
                "Vas devant le zoo.",
                "Allez devant le zoo.",
                "Va devant le zoo."
            ],
            answer: 3,
            explain: "فعل aller في الأمر مع tu شاذ: Va من غير حرف s."
        },
        {
            id: "fr2nd2s-18",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 2 : Indiquer un itinéraire",
            topic: "les adjectifs numéraux ordinaux",
            level: "سهل",
            text: "Comment dit-on l'ordinal de « un » au masculin ?",
            options: [
                "première",
                "second",
                "premier",
                "unème"
            ],
            answer: 2,
            explain: "العدد الترتيبي للأول مذكر هو premier، ومؤنثه première."
        },
        {
            id: "fr2nd2s-19",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 2 : Indiquer un itinéraire",
            topic: "les adjectifs numéraux ordinaux",
            level: "متوسط",
            text: "Complète : Prends la … rue à droite. (ordinal de trois)",
            options: [
                "troisème",
                "troisième",
                "trois",
                "trentième"
            ],
            answer: 1,
            explain: "العدد الترتيبي من trois هو troisième، بنضيف ième ونشيل الحرف الأخير."
        },
        {
            id: "fr2nd2s-20",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 2 : Indiquer un itinéraire",
            topic: "les adjectifs numéraux ordinaux",
            level: "متوسط",
            text: "Quel est l'ordinal de « cinq » ?",
            options: [
                "cinquième",
                "cinqième",
                "cinquème",
                "cinquante"
            ],
            answer: 0,
            explain: "من cinq بنعمل cinquième، بنضيف u بعد الحرف q وبعدها ième."
        },
        {
            id: "fr2nd2s-21",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 2 : Indiquer un itinéraire",
            topic: "l'impératif",
            level: "متوسط",
            text: "Complète : Pour aller au musée, … la deuxième rue à gauche.",
            options: [
                "prend",
                "prenez",
                "prenons",
                "prends"
            ],
            answer: 3,
            explain: "بنوجه الكلام لشخص واحد (tu)، فبنستخدم prends في الأمر."
        },
        {
            id: "fr2nd2s-22",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 3 : Parler des professions",
            topic: "les professions",
            level: "سهل",
            text: "Quelle est la profession d'une personne qui travaille dans une pharmacie ?",
            options: [
                "un boulanger",
                "un coiffeur",
                "un pharmacien",
                "un vétérinaire"
            ],
            answer: 2,
            explain: "الصيدلي (un pharmacien) هو اللي بيشتغل في الصيدلية."
        },
        {
            id: "fr2nd2s-23",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 3 : Parler des professions",
            topic: "les professions",
            level: "سهل",
            text: "Qui soigne les animaux ?",
            options: [
                "un infirmier",
                "un vétérinaire",
                "un médecin",
                "un cuisinier"
            ],
            answer: 1,
            explain: "الطبيب البيطري (un vétérinaire) هو اللي بيعالج الحيوانات."
        },
        {
            id: "fr2nd2s-24",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 3 : Parler des professions",
            topic: "les professions",
            level: "سهل",
            text: "Qui prépare les repas dans un restaurant ?",
            options: [
                "un cuisinier",
                "un vendeur",
                "un journaliste",
                "un acteur"
            ],
            answer: 0,
            explain: "الطباخ (un cuisinier) هو اللي بيحضر الأكل في المطعم."
        },
        {
            id: "fr2nd2s-25",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 3 : Parler des professions",
            topic: "le féminin des professions",
            level: "متوسط",
            text: "Mets au féminin : Il est vendeur.",
            options: [
                "Elle est vendeur",
                "Elle est vendeure",
                "Elle est vendrice",
                "Elle est vendeuse"
            ],
            answer: 3,
            explain: "الأسماء اللي بتخلص بـ eur بتتحول في المؤنث لـ euse: vendeur ← vendeuse."
        },
        {
            id: "fr2nd2s-26",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 3 : Parler des professions",
            topic: "le féminin des professions",
            level: "متوسط",
            text: "Mets au féminin : Il est boulanger.",
            options: [
                "Elle est boulangeuse",
                "Elle est boulanger",
                "Elle est boulangère",
                "Elle est boulangére"
            ],
            answer: 2,
            explain: "الأسماء اللي بتخلص بـ er بتتحول في المؤنث لـ ère: boulanger ← boulangère."
        },
        {
            id: "fr2nd2s-27",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 3 : Parler des professions",
            topic: "le féminin des professions",
            level: "متوسط",
            text: "Mets au féminin : Il est acteur.",
            options: [
                "Elle est actrisse",
                "Elle est actrice",
                "Elle est acteuse",
                "Elle est acteure"
            ],
            answer: 1,
            explain: "الأسماء اللي بتخلص بـ teur بتتحول لـ trice: acteur ← actrice."
        },
        {
            id: "fr2nd2s-28",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 3 : Parler des professions",
            topic: "le féminin des professions",
            level: "صعب",
            text: "Quel nom de profession ne change pas au féminin ?",
            options: [
                "médecin",
                "vendeur",
                "acteur",
                "boulanger"
            ],
            answer: 0,
            explain: "الكتاب بيذكر أن أسماء زي médecin و pompier و photographe و vétérinaire بتفضل زي ما هي في المؤنث."
        },
        {
            id: "fr2nd2s-29",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 3 : Parler des professions",
            topic: "le verbe faire",
            level: "متوسط",
            text: "Complète : Qu'est-ce que tu … ce week-end ?",
            options: [
                "fait",
                "faites",
                "faisons",
                "fais"
            ],
            answer: 3,
            explain: "تصريف faire مع tu هو fais: Qu'est-ce que tu fais ?"
        },
        {
            id: "fr2nd2s-30",
            unit: "Unité 1 : Le Club des citadins",
            lesson: "Leçon 3 : Parler des professions",
            topic: "le verbe prendre",
            level: "متوسط",
            text: "Complète : Ils … le bus tous les matins.",
            options: [
                "prenons",
                "prenez",
                "prennent",
                "prend"
            ],
            answer: 2,
            explain: "تصريف prendre مع ils هو prennent، بضاعف حرف n."
        }
    ]
};
