// قائمة المراحل والصفوف والمواد من كتب الوزارة الرسمية 2026-2027
// المصدر: المكتبة الإلكترونية بوزارة التربية والتعليم
import { banks as bankMeta } from './banks/meta';

export type ResourceKind = "book" | "models" | "assessments";
export type Resource = { label: string; url: string; kind: ResourceKind };
export type Subject = { id: string; name: string; edition?: string; resources: Resource[]; bankId?: string; predictions?: boolean };
export type Year = { id: string; name: string; short: string; subjects: Subject[]; extraSubjects?: string[]; officialLinks?: Resource[] };
export type Stage = { id: string; name: string; years: Year[] };

const BASE_STAGES: Stage[] = [
    {
        "id": "primary",
        "name": "المرحلة الابتدائية",
        "years": [
            {
                "id": "primary-1",
                "name": "الصف الأول الابتدائي",
                "short": "الأول",
                "subjects": [
                    {
                        "id": "اللغة-العربية",
                        "name": "اللغة العربية",
                    "bankId": "ar1-t1",
                        "resources": [
                            {
                                "label": "اللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary1/Term1/StudentBook/Arabic_language_prim1_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الإنجليزية",
                        "name": "اللغة الإنجليزية",
                    "bankId": "en1-t1",
                        "resources": [
                            {
                                "label": "اللغة الإنجليزية-لغة أجنبية أولى",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary1/Term1/StudentBook/English_language_prim1_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "الرياضيات",
                        "name": "الرياضيات",
                    "bankId": "math1-t1",
                        "resources": [
                            {
                                "label": "الرياضيات باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary1/Term1/StudentBook/Math_Ar_prim1_t1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الرياضيات باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary1/Term1/StudentBook/Math_EN_P1_T1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الرياضيات باللغة الفرنسية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary1/Term1/StudentBook/Math_FR_P1_T1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-الدينية-الإسلامية",
                        "name": "التربية الدينية الإسلامية",
                    "bankId": "rel1-t1",
                        "resources": [
                            {
                                "label": "التربية الدينية الإسلامية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary1/Term1/StudentBook/Islamic_religion_prim1_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-الدينية-المسيحية",
                        "name": "التربية الدينية المسيحية",
                    "bankId": "rc1-t1",
                        "resources": [
                            {
                                "label": "التربية الدينية المسيحية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary1/Term1/StudentBook/Cristian_religion_prim1_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    }
                ]
            },
            {
                "id": "primary-2",
                "name": "الصف الثاني الابتدائي",
                "short": "الثاني",
                "subjects": [
                    {
                        "id": "اللغة-العربية",
                        "name": "اللغة العربية",
                    "bankId": "ar2-t1",
                        "resources": [
                            {
                                "label": "اللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary2/Term1/StudentBook/Arabic_language_prim2_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الإنجليزية",
                        "name": "اللغة الإنجليزية",
                    "bankId": "en2-t1",
                        "resources": [
                            {
                                "label": "اللغة الإنجليزية-لغة أجنبية أولى",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary2/Term1/StudentBook/English_language_prim2_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "الرياضيات",
                        "name": "الرياضيات",
                    "bankId": "math2-t1",
                        "resources": [
                            {
                                "label": "الرياضيات باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary2/Term1/StudentBook/Math_Ar_prim2_t1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الرياضيات باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary2/Term1/StudentBook/Math_EN_P2_T1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-الدينية-الإسلامية",
                        "name": "التربية الدينية الإسلامية",
                    "bankId": "islamic2-t1",
                        "resources": [
                            {
                                "label": "التربية الدينية الإسلامية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary2/Term1/StudentBook/Islamic_religion_prim2_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-الدينية-المسيحية",
                        "name": "التربية الدينية المسيحية",
                    "bankId": "christian2-t1",
                        "resources": [
                            {
                                "label": "التربية الدينية المسيحية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary2/Term1/StudentBook/Cristian_religion_prim2_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    }
                ]
            },
            {
                "id": "primary-3",
                "name": "الصف الثالث الابتدائي",
                "short": "الثالث",
                "subjects": [
                    {
                        "id": "اللغة-العربية",
                        "name": "اللغة العربية",
                    "bankId": "ar3-t1",
                        "resources": [
                            {
                                "label": "اللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary3/Term1/StudentBook/Arabic_language_prim3_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الإنجليزية",
                        "name": "اللغة الإنجليزية",
                    "bankId": "en3-t1",
                        "resources": [
                            {
                                "label": "اللغة الإنجليزية-لغة أجنبية أولى",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary3/Term1/StudentBook/English_language_prim3_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "الرياضيات",
                        "name": "الرياضيات",
                        "resources": [
                            {
                                "label": "الرياضيات باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary3/Term1/StudentBook/Math_Ar_prim3_t1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الرياضيات باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary3/Term1/StudentBook/Math_EN_P3_T1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الرياضيات باللغة الفرنسية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary3/Term1/StudentBook/Math_FR_P3_T1.pdf",
                                "kind": "book"
                            }
                        ],
                        "bankId": "math3-t1",
                    },
                    {
                        "id": "التربية-الدينية-الإسلامية",
                        "name": "التربية الدينية الإسلامية",
                    "bankId": "islamic3-t1",
                        "resources": [
                            {
                                "label": "التربية الدينية الإسلامية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary3/Term1/StudentBook/Islamic_religion_prim3_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-الدينية-المسيحية",
                        "name": "التربية الدينية المسيحية",
                    "bankId": "christian3-t1",
                        "resources": [
                            {
                                "label": "التربية الدينية المسيحية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary3/Term1/StudentBook/Cristian_religion_prim3_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    }
                ]
            },
            {
                "id": "primary-4",
                "name": "الصف الرابع الابتدائي",
                "short": "الرابع",
                "subjects": [
                    {
                        "id": "اللغة-العربية",
                        "name": "اللغة العربية",
                    "bankId": "ar4-t1-u1",
                        "resources": [
                            {
                                "label": "اللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Arabic_language_prim4_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الإنجليزية",
                        "name": "اللغة الإنجليزية",
                    "bankId": "en4-t1",
                        "resources": [
                            {
                                "label": "اللغة الإنجليزية-لغة أجنبية أولى",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/English_language_prim4_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "الرياضيات",
                        "name": "الرياضيات",
                    "bankId": "mt4-t1",
                        "resources": [
                            {
                                "label": "الرياضيات باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Math_Ar_prim4_t1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الرياضيات باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Math_EN_P4_T1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الرياضيات باللغة الفرنسية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Math_FR_P4_T1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "العلوم",
                        "name": "العلوم",
                    "bankId": "science4-t1",
                        "resources": [
                            {
                                "label": "العلوم باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Science_Ar_prim4_t1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "العلوم باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Science_EN_PRIM4_Tr1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "العلوم باللغة الفرنسية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Science_FR_prim4_TR1.pdf",
                                "kind": "book"
                            }
                        ],
                    },
                    {
                        "id": "الدراسات-الاجتماعية",
                        "name": "الدراسات الاجتماعية",
                    "bankId": "soc4-t1",
                        "resources": [
                            {
                                "label": "الدراسات الاجتماعية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Social_studies_prim4_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-الدينية-الإسلامية",
                        "name": "التربية الدينية الإسلامية",
                    "bankId": "isl4-t1",
                        "resources": [
                            {
                                "label": "التربية الدينية الإسلامية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Islamic_religion_prim4_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-الدينية-المسيحية",
                        "name": "التربية الدينية المسيحية",
                    "bankId": "chr4-t1",
                        "resources": [
                            {
                                "label": "التربية الدينية المسيحية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Cristian_religion_prim4_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "تكنولوجيا-المعلومات-والاتصالات",
                        "name": "تكنولوجيا المعلومات والاتصالات",
                    "bankId": "ict4-t1",
                        "resources": [
                            {
                                "label": "تكنولوجيا المعلومات والاتصالات باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/ICT_ARABIC_Prim4_TR1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-المسرحية",
                        "name": "التربية المسرحية",
                    "bankId": "thr4-t1",
                        "resources": [
                            {
                                "label": "التربية المسرحية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Theater_prim4_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "المكتبات-ومهارات-البحث",
                        "name": "المكتبات ومهارات البحث",
                    "bankId": "lib4-t1",
                        "resources": [
                            {
                                "label": "المكتبات ومهارات البحث",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Libraries_prim4_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "مهارات-إدارة-الأسرة-وريادة-الأعمال",
                        "name": "مهارات إدارة الأسرة وريادة الأعمال",
                    "bankId": "fam4-t1",
                        "resources": [
                            {
                                "label": "مهارات إدارة الأسرة وريادة الأعمال",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Family_management_Prim4_TR1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "مهارات-الزراعة-وريادة-الأعمال",
                        "name": "مهارات الزراعة وريادة الأعمال",
                    "bankId": "farm4-t1",
                        "resources": [
                            {
                                "label": "مهارات الزراعة وريادة الأعمال",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Farming_skills_prim4_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    }
                ]
            },
            {
                "id": "primary-5",
                "name": "الصف الخامس الابتدائي",
                "short": "الخامس",
                "subjects": [
                    {
                        "id": "اللغة-العربية",
                        "name": "اللغة العربية",
                    "bankId": "ar5-t1",
                        "resources": [
                            {
                                "label": "اللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Arabic_langugae_prim5_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الإنجليزية",
                        "name": "اللغة الإنجليزية",
                    "bankId": "en5-t1",
                        "resources": [
                            {
                                "label": "اللغة الإنجليزية-لغة أجنبية أولى",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/English_language_prim5_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "الرياضيات",
                        "name": "الرياضيات",
                    "bankId": "ma5-t1",
                        "resources": [
                            {
                                "label": "الرياضيات باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Math_Ar_prim5_t1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الرياضيات باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Math_EN_prim5_t1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الرياضيات باللغة الفرنسية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Math_FR_prim5_TR1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "العلوم",
                        "name": "العلوم",
                    "bankId": "sc5-t1",
                        "resources": [
                            {
                                "label": "العلوم باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Science_Ar_prim5_t1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "العلوم باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Science_EN_Prim5_TR1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "العلوم باللغة الفرنسية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Science_FR_prim5_TR1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "الدراسات-الاجتماعية",
                        "name": "الدراسات الاجتماعية",
                    "bankId": "so5-t1",
                        "resources": [
                            {
                                "label": "الدراسات الاجتماعية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Social_studies_prim5_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-الدينية-الإسلامية",
                        "name": "التربية الدينية الإسلامية",
                    "bankId": "islamic5-t1",
                        "resources": [
                            {
                                "label": "التربية الدينية الإسلامية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Islamic_prim5_tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-الدينية-المسيحية",
                        "name": "التربية الدينية المسيحية",
                    "bankId": "ch5-t1",
                        "resources": [
                            {
                                "label": "التربية الدينية المسيحية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Cristian_reliogion_prim5_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "تكنولوجيا-المعلومات-والاتصالات",
                        "name": "تكنولوجيا المعلومات والاتصالات",
                    "bankId": "ict5-t1",
                        "resources": [
                            {
                                "label": "تكنولوجيا المعلومات والاتصالات باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/ICT_ARABIC_Prim5_TR1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-المسرحية",
                        "name": "التربية المسرحية",
                    "bankId": "th5-t1",
                        "resources": [
                            {
                                "label": "التربية المسرحية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Theater_prim5_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "المكتبات-ومهارات-البحث",
                        "name": "المكتبات ومهارات البحث",
                    "bankId": "lib5-t1",
                        "resources": [
                            {
                                "label": "المكتبات ومهارات البحث",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Libraries_prim5_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "مهارات-إدارة-الأسرة-وريادة-الأعمال",
                        "name": "مهارات إدارة الأسرة وريادة الأعمال",
                    "bankId": "fam5-t1",
                        "resources": [
                            {
                                "label": "مهارات إدارة الأسرة وريادة الأعمال",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Family_management_Prim5_TR1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "مهارات-الزراعة-وريادة-الأعمال",
                        "name": "مهارات الزراعة وريادة الأعمال",
                    "bankId": "farm5-t1",
                        "resources": [
                            {
                                "label": "مهارات الزراعة وريادة الأعمال",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Farming_skills_prim5_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    }
                ]
            },
            {
                "id": "primary-6",
                "name": "الصف السادس الابتدائي",
                "short": "السادس",
                "extraSubjects": ["امتحان مجمع متعدد التخصصات"],
                "subjects": [
                    {
                        "id": "اللغة-العربية",
                        "name": "اللغة العربية",
                    "bankId": "ar6-t1",
                        "resources": [
                            {
                                "label": "اللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Arabic_Primary6_T1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الإنجليزية",
                        "name": "اللغة الإنجليزية",
                    "bankId": "en6-t1",
                        "resources": [
                            {
                                "label": "اللغة الإنجليزية-لغة أجنبية أولى",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/English_Primary6_T1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "الرياضيات",
                        "name": "الرياضيات",
                        "resources": [
                            {
                                "label": "الرياضيات باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Math_Primary6_T1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الرياضيات باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Math_EN_P6_T1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الرياضيات باللغة الفرنسية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Math_FR_P6_T1.pdf",
                                "kind": "book"
                            }
                        ],
                        "bankId": "math6-t1",
                    },
                    {
                        "id": "العلوم",
                        "name": "العلوم",
                    "bankId": "sc6-t1",
                        "resources": [
                            {
                                "label": "العلوم باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Science_Primary6_T1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "العلوم باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Science_EN_prim6_TR1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "العلوم باللغة الفرنسية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Science_FR_prim6_TR1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "الدراسات-الاجتماعية",
                        "name": "الدراسات الاجتماعية",
                    "bankId": "soc6-t1",
                        "resources": [
                            {
                                "label": "الدراسات الاجتماعية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Social_Studies_Primary6_T1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-الدينية-الإسلامية",
                        "name": "التربية الدينية الإسلامية",
                    "bankId": "is6-t1",
                        "resources": [
                            {
                                "label": "التربية الدينية الإسلامية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Islamic_Education_Primary6_T1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-الدينية-المسيحية",
                        "name": "التربية الدينية المسيحية",
                    "bankId": "christ6-t1",
                        "resources": [
                            {
                                "label": "التربية الدينية المسيحية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Christian_Education_Primary6_T1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "تكنولوجيا-المعلومات-والاتصالات",
                        "name": "تكنولوجيا المعلومات والاتصالات",
                    "bankId": "ict6-t1",
                        "resources": [
                            {
                                "label": "تكنولوجيا المعلومات والاتصالات باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/ICT_ARABIC_Prim6_TR1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "الإعلام-التربوي",
                        "name": "الإعلام التربوي",
                    "bankId": "media6-t1",
                        "resources": [
                            {
                                "label": "الإعلام التربوى",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Educational_Media_prim6_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "المكتبات-ومهارات-البحث",
                        "name": "المكتبات ومهارات البحث",
                    "bankId": "lib6-t1",
                        "resources": [
                            {
                                "label": "المكتبات ومهارات البحث",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Libraries_prim6_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "مهارات-إدارة-الأسرة-وريادة-الأعمال",
                        "name": "مهارات إدارة الأسرة وريادة الأعمال",
                    "bankId": "fam6-t1",
                        "resources": [
                            {
                                "label": "مهارات إدارة الأسرة وريادة الأعمال",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Family_management_Prim6_TR1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "مهارات-الزراعة-وريادة-الأعمال",
                        "name": "مهارات الزراعة وريادة الأعمال",
                    "bankId": "farm6-t1",
                        "resources": [
                            {
                                "label": "مهارات الزراعة وريادة الأعمال",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Farming_skills_prim6_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        "id": "prep",
        "name": "المرحلة الإعدادية",
        "years": [
            {
                "id": "prep-1",
                "name": "الصف الأول الإعدادي",
                "short": "الأول",
                "subjects": [
                    {
                        "id": "اللغة-العربية",
                        "name": "اللغة العربية",
                    "bankId": "arp1-t1",
                        "resources": [
                            {
                                "label": "اللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/Arabic_Prep1_T1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الإنجليزية",
                        "name": "اللغة الإنجليزية",
                    "bankId": "eng1p-t1",
                        "resources": [
                            {
                                "label": "اللغة الإنجليزية-لغة أجنبية أولى",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/English_Prep1_T1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "الرياضيات",
                        "name": "الرياضيات",
                    "bankId": "math1p-t1",
                        "resources": [
                            {
                                "label": "الرياضيات باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/Math_Prep1_T1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الرياضيات باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/Math_EN_Prp1_T1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "العلوم",
                        "name": "العلوم",
                    "bankId": "sci1p-t1",
                        "resources": [
                            {
                                "label": "العلوم باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/Science_Prep1_T1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "العلوم باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/Science_EN_Prp1_TR1..pdf",
                                "kind": "book"
                            },
                            {
                                "label": "العلوم باللغة الفرنسية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/Science_FR_Prp1_TR1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "الدراسات-الاجتماعية",
                        "name": "الدراسات الاجتماعية",
                    "bankId": "soc1p-t1",
                        "resources": [
                            {
                                "label": "الدراسات الاجتماعية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/Social_Studies_Prep1_T1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-الدينية-الإسلامية",
                        "name": "التربية الدينية الإسلامية",
                    "bankId": "isl1p-t1",
                        "resources": [
                            {
                                "label": "التربية الدينية الإسلامية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/Islamic_Education_Prep1_T1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-الدينية-المسيحية",
                        "name": "التربية الدينية المسيحية",
                    "bankId": "chr1p-t1",
                        "resources": [
                            {
                                "label": "التربية الدينية المسيحية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/Christian_Education_Prep1_T1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "تكنولوجيا-المعلومات-والاتصالات",
                        "name": "تكنولوجيا المعلومات والاتصالات",
                    "bankId": "ict1p-t1",
                        "resources": [
                            {
                                "label": "الكمبيوتر وتكنولوجيا المعلومات والاتصالات باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/ICT_ARABIC_Prp1_TR1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "الإعلام-التربوي",
                        "name": "الإعلام التربوي",
                    "bankId": "edm1p-t1",
                        "resources": [
                            {
                                "label": "الإعلام التربوي",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/Educational_media_Pep1_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-المسرحية",
                        "name": "التربية المسرحية",
                    "bankId": "thr1p-t1",
                        "resources": [
                            {
                                "label": "التربية المسرحية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/Thetar_prep1_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الإنجليزية-لغة-ثانية",
                        "name": "اللغة الإنجليزية (لغة ثانية)",
                    "bankId": "esl1p-t1",
                        "resources": [
                            {
                                "label": "اللغة الإنجليزية-لغة أجنبية ثانية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/English_sec_lang_prep1_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الفرنسية-لغة-أولى",
                        "name": "اللغة الفرنسية (لغة أولى)",
                        "resources": []
                    },
                    {
                        "id": "اللغة-الفرنسية-لغة-ثانية",
                        "name": "اللغة الفرنسية (لغة ثانية)",
                        "resources": []
                    },
                    {
                        "id": "اللغة-الألمانية-لغة-ثانية",
                        "name": "اللغة الألمانية (لغة ثانية)",
                        "resources": []
                    },
                    {
                        "id": "اللغة-الإيطالية-لغة-ثانية",
                        "name": "اللغة الإيطالية (لغة ثانية)",
                        "resources": []
                    },
                    {
                        "id": "اللغة-الإسبانية-لغة-ثانية",
                        "name": "اللغة الإسبانية (لغة ثانية)",
                        "resources": []
                    },
                    {
                        "id": "اللغة-اليابانية-لغة-ثانية",
                        "name": "اللغة اليابانية (لغة ثانية)",
                    "bankId": "jpn1p-t1",
                        "resources": [
                            {
                                "label": "اللغة اليابانية-لغة أجنبية ثانية - كتاب الطالب",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/Japanese_language_Prep1_T1/TEXTBOOK.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "اللغة اليابانية-لغة أجنبية ثانية - كراسة التدريبات",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/Japanese_language_Prep1_T1/EJSWorkbook.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "اللغة اليابانية-لغة أجنبية ثانية - صوتيات",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/Japanese_language_Prep1_T1/EJS_G7_audio.rar",
                                "kind": "book"
                            },
                            {
                                "label": "اللغة اليابانية-لغة أجنبية ثانية - بطاقة هيراجانا/كاتاكانا",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/Japanese_language_Prep1_T1/Hiragana_Katakana_Card.xlsx",
                                "kind": "book"
                            },
                            {
                                "label": "اللغة اليابانية-لغة أجنبية ثانية - فيديو",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/Japanese_language_Prep1_T1/G7_Can_d0_Video.rar",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "المكتبات-ومهارات-البحث",
                        "name": "المكتبات ومهارات البحث",
                    "bankId": "lib1p-t1",
                        "resources": [
                            {
                                "label": "المكتبات ومهارات البحث",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/Librarie_research_skills_prep1_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "مهارات-الصناعة-وريادة-الأعمال",
                        "name": "مهارات الصناعة وريادة الأعمال",
                    "bankId": "ind1p-t1",
                        "resources": [
                            {
                                "label": "مهارات الصناعة وريادة الأعمال",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/Industry_Skills_prep1_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-الفنية",
                        "name": "التربية الفنية",
                        "resources": []
                    },
                    {
                        "id": "التربية-الموسيقية",
                        "name": "التربية الموسيقية",
                        "resources": []
                    },
                    {
                        "id": "مهارات-إدارة-الأسرة-وريادة-الأعمال",
                        "name": "مهارات إدارة الأسرة وريادة الأعمال",
                        "resources": []
                    },
                    {
                        "id": "مهارات-الزراعة-وريادة-الأعمال",
                        "name": "مهارات الزراعة وريادة الأعمال",
                        "resources": []
                    }
                ]
            },
            {
                "id": "prep-2",
                "name": "الصف الثاني الإعدادي",
                "short": "الثاني",
                "subjects": [
                    {
                        "id": "اللغة-العربية",
                        "name": "اللغة العربية",
                    "bankId": "arabic2p-t1",
                        "resources": [
                            {
                                "label": "اللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory2/Term1/StudentBook/Arabic_language_prep2_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الإنجليزية",
                        "name": "اللغة الإنجليزية",
                    "bankId": "eng2p-t1",
                        "resources": [
                            {
                                "label": "اللغة الإنجليزية-لغة أجنبية أولى",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory2/Term1/StudentBook/English_language_prep2_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "الرياضيات",
                        "name": "الرياضيات",
                    "bankId": "math2p-t1",
                        "resources": [
                            {
                                "label": "الرياضيات باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory2/Term1/StudentBook/Math_Ar_prep2_t1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الرياضيات باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory2/Term1/StudentBook/Math_EN_Prp2_T1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الرياضيات باللغة الفرنسية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory2/Term1/StudentBook/Math_FR_Prp2_T1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "العلوم",
                        "name": "العلوم",
                    "bankId": "sci2p-t1",
                        "resources": [
                            {
                                "label": "العلوم باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory2/Term1/StudentBook/Science_Ar_prep2_t1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "العلوم باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory2/Term1/StudentBook/Science_EN_Pep2_T1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "العلوم باللغة الفرنسية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory2/Term1/StudentBook/Science_FR_Pep2_T1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "الدراسات-الاجتماعية",
                        "name": "الدراسات الاجتماعية",
                    "bankId": "soc2p-t1",
                        "resources": [
                            {
                                "label": "الدراسات الاجتماعية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory2/Term1/StudentBook/Social_studies_prep2_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-الدينية-الإسلامية",
                        "name": "التربية الدينية الإسلامية",
                    "bankId": "isl2p-t1",
                        "resources": [
                            {
                                "label": "التربية الدينية الإسلامية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory2/Term1/StudentBook/Islamic_religion_prep2_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-الدينية-المسيحية",
                        "name": "التربية الدينية المسيحية",
                    "bankId": "christ2p-t1",
                        "resources": [
                            {
                                "label": "التربية الدينية المسيحية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory2/Term1/StudentBook/Cristian_religion_prep2_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "تكنولوجيا-المعلومات-والاتصالات",
                        "name": "تكنولوجيا المعلومات والاتصالات",
                    "bankId": "ict2p-t1",
                        "resources": [
                            {
                                "label": "الكمبيوتر وتكنولوجيا المعلومات والاتصالات باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory2/Term1/StudentBook/ICT_ARABIC_Prp2_TR1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الكمبيوتر وتكنولوجيا المعلومات والاتصالات باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory2/Term1/StudentBook/ICT_EN_Prp2_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الإنجليزية-لغة-ثانية",
                        "name": "اللغة الإنجليزية (لغة ثانية)",
                    "bankId": "esl2p-t1",
                        "resources": [
                            {
                                "label": "اللغة الإنجليزية-لغة أجنبية ثانية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory2/Term1/StudentBook/English_sec_lang_prep2_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الإيطالية-لغة-ثانية",
                        "name": "اللغة الإيطالية (لغة ثانية)",
                    "bankId": "ita2p-t1",
                        "resources": [
                            {
                                "label": "اللغة الإيطالية-لغة أجنبية ثانية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory2/Term1/StudentBook/Italiano_prep2_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الفرنسية-لغة-أولى",
                        "name": "اللغة الفرنسية-لغة أجنبية أولى",
                        "resources": []
                    },
                    {
                        "id": "اللغة-الفرنسية-لغة-ثانية",
                        "name": "اللغة الفرنسية-لغة أجنبية ثانية",
                        "resources": []
                    },
                    {
                        "id": "اللغة-الألمانية-لغة-ثانية",
                        "name": "اللغة الألمانية (لغة ثانية)",
                        "resources": []
                    },
                    {
                        "id": "اللغة-الإسبانية-لغة-ثانية",
                        "name": "اللغة الإسبانية-لغة أجنبية ثانية",
                        "resources": []
                    },
                    {
                        "id": "المكتبات-ومهارات-البحث",
                        "name": "المكتبات ومهارات البحث",
                    "bankId": "lib2p-t1",
                        "resources": [
                            {
                                "label": "المكتبات ومهارات البحث",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory2/Term1/StudentBook/Libraries_2prep_tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "مهارات-الزراعة-وريادة-الأعمال",
                        "name": "مهارات الزراعة وريادة الأعمال",
                    "bankId": "farm2p-t1",
                        "resources": [
                            {
                                "label": "مهارات الزراعة وريادة الأعمال",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory2/Term1/StudentBook/Agriculture_2_Preparatory_TR1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "مهارات-الصناعة-وريادة-الأعمال",
                        "name": "مهارات الصناعة وريادة الأعمال",
                    "bankId": "ind2p-t1",
                        "resources": [
                            {
                                "label": "مهارات الصناعة وريادة الأعمال",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory2/Term1/StudentBook/Industry_Prep2_T1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-الفنية",
                        "name": "التربية الفنية",
                        "resources": []
                    },
                    {
                        "id": "التربية-الموسيقية",
                        "name": "التربية الموسيقية",
                        "resources": []
                    },
                    {
                        "id": "مهارات-إدارة-الأسرة-وريادة-الأعمال",
                        "name": "مهارات إدارة الأسرة وريادة الأعمال",
                        "resources": []
                    }
                ]
            },
            {
                "id": "prep-3",
                "name": "الصف الثالث الإعدادي",
                "short": "الثالث",
                "extraSubjects": ["اللغة الصينية - لغة ثانية", "اللغة الألمانية - لغة أولى", "اللغة الألمانية - لغة ثانية", "اللغة الإيطالية - لغة ثانية", "اللغة الإسبانية - لغة ثانية", "اللغة الفرنسية - لغة أولى", "امتحان مجمع متعدد التخصصات"],
                "subjects": [
                    {
                        "id": "اللغة-العربية",
                        "name": "اللغة العربية",
                    "bankId": "ar3p-t1",
                        "resources": [
                            {
                                "label": "اللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory3/Term1/StudentBook/Arabic_language_prep3_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الإنجليزية",
                        "name": "اللغة الإنجليزية",
                    "bankId": "eng3p-t1",
                        "resources": [
                            {
                                "label": "اللغة الإنجليزية-لغة أجنبية أولى",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory3/Term1/StudentBook/English_language_prep3_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "الرياضيات",
                        "name": "الرياضيات",
                        "bankId": "math3p-t1",
                        "resources": [
                            {
                                "label": "الرياضيات باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory3/Term1/StudentBook/Math_Ar_prep3_t1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الرياضيات باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory3/Term1/StudentBook/Math_EN_prep3_t1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الرياضيات باللغة الفرنسية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory3/Term1/StudentBook/Math_fr_prep3_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "العلوم",
                        "name": "العلوم",
                        "resources": [
                            {
                                "label": "العلوم باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory3/Term1/StudentBook/Science_AR_Prp3_Tr1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "العلوم باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory3/Term1/StudentBook/Science_EN_Prp3_TR1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "العلوم باللغة الفرنسية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory3/Term1/StudentBook/Science_FR_Prp3_TR1.pdf",
                                "kind": "book"
                            }
                        ],
                        "bankId": "sci3prep-t1-l1"
                    },
                    {
                        "id": "الدراسات-الاجتماعية",
                        "name": "الدراسات الاجتماعية",
                    "bankId": "soc3p-t1",
                        "resources": [
                            {
                                "label": "الدراسات الاجتماعية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory3/Term1/StudentBook/Social_studies_prep3_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-الفنية",
                        "name": "التربية الفنية",
                    "bankId": "art3p-t1",
                        "resources": [
                            {
                                "label": "دليل تقويم الطالب — التربية الفنية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/content/prep/semester1/Grade3/pdf/dlil_tqoum_art_3prep_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "مهارات-الصناعة-وريادة-الأعمال",
                        "name": "مهارات الصناعة وريادة الأعمال",
                        "resources": []
                    },
                    {
                        "id": "مهارات-الزراعة-وريادة-الأعمال",
                        "name": "مهارات الزراعة وريادة الأعمال",
                        "resources": []
                    },
                    {
                        "id": "مهارات-إدارة-الأسرة-وريادة-الأعمال",
                        "name": "مهارات إدارة الأسرة وريادة الأعمال",
                        "resources": []
                    },
                    {
                        "id": "التربية-الموسيقية",
                        "name": "التربية الموسيقية",
                        "resources": []
                    },
                    {
                        "id": "التربية-الدينية-الإسلامية",
                        "name": "التربية الدينية الإسلامية",
                    "bankId": "islamic3p-t1",
                        "resources": [
                            {
                                "label": "التربية الدينية الإسلامية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory3/Term1/StudentBook/Islamic_religion_prep3_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-الدينية-المسيحية",
                        "name": "التربية الدينية المسيحية",
                    "bankId": "christian3p-t1",
                        "resources": [
                            {
                                "label": "التربية الدينية المسيحية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory3/Term1/StudentBook/Cristian_Prp3_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "تكنولوجيا-المعلومات-والاتصالات",
                        "name": "تكنولوجيا المعلومات والاتصالات",
                    "bankId": "ict3p-t1",
                        "resources": [
                            {
                                "label": "الكمبيوتر وتكنولوجيا المعلومات والاتصالات باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory3/Term1/StudentBook/ICT_ARABIC_Prp3_TR1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الكمبيوتر وتكنولوجيا المعلومات والاتصالات باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory3/Term1/StudentBook/ICT_EN_Prp3_TR1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "الإعلام-التربوي",
                        "name": "الإعلام التربوي",
                    "bankId": "media3p-t1",
                        "resources": [
                            {
                                "label": "الإعلام التربوى",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory3/Term1/StudentBook/Edu_media_prep3_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-المسرحية",
                        "name": "التربية المسرحية",
                    "bankId": "thr3p-t1",
                        "resources": [
                            {
                                "label": "التربية المسرحية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory3/Term1/StudentBook/Theatre_Edu_prep3_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الفرنسية-لغة-ثانية",
                        "name": "اللغة الفرنسية (لغة ثانية)",
                        "bankId": "fr3p-t1",
                        "resources": []
                    },
                    {
                        "id": "اللغة-الإيطالية-لغة-ثانية",
                        "name": "اللغة الإيطالية (لغة ثانية)",
                        "resources": []
                    },
                    {
                        "id": "اللغة-الألمانية-لغة-ثانية",
                        "name": "اللغة الألمانية (لغة ثانية)",
                        "resources": []
                    },
                    {
                        "id": "اللغة-الإسبانية-لغة-ثانية",
                        "name": "اللغة الإسبانية (لغة ثانية)",
                        "resources": []
                    },
                    {
                        "id": "اللغة-الصينية-لغة-ثانية",
                        "name": "اللغة الصينية (لغة ثانية)",
                        "resources": []
                    },
                    {
                        "id": "اللغة-الإنجليزية-لغة-ثانية",
                        "name": "اللغة الإنجليزية (لغة ثانية)",
                    "bankId": "esl3p-t1",
                        "resources": [
                            {
                                "label": "اللغة الإنجليزية-لغة أجنبية ثانية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory3/Term1/StudentBook/English_sec_lang_prep3_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        "id": "sec",
        "name": "المرحلة الثانوية",
        "years": [
            {
                "id": "sec-1",
                "name": "الصف الأول الثانوي",
                "short": "الأول",
                "subjects": [
                    {
                        "id": "اللغة-العربية",
                        "name": "اللغة العربية",
                    "bankId": "ar1s-t1",
                        "resources": [
                            {
                                "label": "اللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry1/Term1/StudentBook/arabic_1sec_t1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "اللغة العربية-القصة",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry1/Term1/StudentBook/Arabic_language_STORY_Sec1_Tr1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "اللغة العربية-القواعد الأساسية للنحو والصرف",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry1/Term1/StudentBook/naho_general_TR1_1sec.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الإنجليزية",
                        "name": "اللغة الإنجليزية",
                    "bankId": "eng1s-t1",
                        "resources": [
                            {
                                "label": "اللغة الإنجليزية-لغة أجنبية أولى",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry1/Term1/StudentBook/English_1sec_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "الرياضيات",
                        "name": "الرياضيات",
                    "bankId": "math1s-t1",
                        "resources": [
                            {
                                "label": "الرياضيات باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry1/Term1/StudentBook/Mathematics_AR_Tr1_Secondary.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الرياضيات باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry1/Term1/StudentBook/Mathematics_EN_Tr1_Secondary.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الرياضيات باللغة الفرنسية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry1/Term1/StudentBook/Mathematics_FR_Tr1_Secondary.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "العلوم-المتكاملة",
                        "name": "العلوم المتكاملة",
                    "bankId": "sci1s-t1",
                        "resources": [
                            {
                                "label": "العلوم المتكاملة باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry1/Term1/StudentBook/integratedscience_ARABIC_1_Secondary_TR1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "العلوم المتكاملة باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry1/Term1/StudentBook/integratedscience_EN_1_Secondary_TR1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "العلوم المتكاملة باللغة الفرنسية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry1/Term1/StudentBook/integratedscience_FR_1_Secondary_TR1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التاريخ",
                        "name": "التاريخ",
                    "bankId": "history1s-t1",
                        "resources": [
                            {
                                "label": "التاريخ",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry1/Term1/StudentBook/History_Sec1_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "الفلسفة-والمنطق",
                        "name": "الفلسفة والمنطق",
                    "bankId": "phil1s-t1",
                        "resources": [
                            {
                                "label": "الفلسفة والمنطق",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry1/Term1/StudentBook/Philosophy_and_Logic_Tr1_1sec.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-الدينية-الإسلامية",
                        "name": "التربية الدينية الإسلامية",
                    "bankId": "isl1s-t1",
                        "resources": [
                            {
                                "label": "التربية الدينية الإسلامية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry1/Term1/StudentBook/deen_islamy_1sec_t1_t2.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-الدينية-المسيحية",
                        "name": "التربية الدينية المسيحية",
                    "bankId": "christ1s-t1",
                        "resources": [
                            {
                                "label": "التربية الدينية المسيحية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry1/Term1/StudentBook/Christian_1sec_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "البرمجة-والذكاء-الاصطناعي",
                        "name": "البرمجة والذكاء الاصطناعي",
                    "bankId": "ict1s-t1",
                        "resources": [
                            {
                                "label": "البرمجة والذكاء الاصطناعي باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry1/Term1/StudentBook/ICT_AR__Sec1_Tr1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "البرمجة والذكاء الاصطناعي باللغة الانجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry1/Term1/StudentBook/ICT_EN__Sec1_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الفرنسية",
                        "name": "اللغة الفرنسية",
                    "bankId": "fr1s-t1",
                        "resources": [
                            {
                                "label": "اللغة الفرنسية-لغة أجنبية أولى",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry1/Term1/StudentBook/Premiere_langue_francaise_Sec1_Tr1.pdf.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "اللغة الفرنسية-لغة أجنبية أولى-كراسة التدريبات",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry1/Term1/StudentBook/Premiere_langue_francaise_WB_Sec1_Tr1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "اللغة الفرنسية-لغة أجنبية أولى-القصة",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry1/Term1/StudentBook/Premiere_langue_francaise_STORY_Sec1_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الألمانية-لغة-ثانية",
                        "name": "اللغة الألمانية (لغة ثانية)",
                    "bankId": "de1s-t1",
                        "resources": [
                            {
                                "label": "اللغة الألمانية-لغة أجنبية ثانية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry1/Term1/StudentBook/Deutschl_anguage_Sec1_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الإسبانية-لغة-ثانية",
                        "name": "اللغة الإسبانية (لغة ثانية)",
                    "bankId": "es1s-t1",
                        "resources": [
                            {
                                "label": "اللغة الإسبانية-لغة أجنبية ثانية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry1/Term1/StudentBook/Espanol_language_Sec1_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الإنجليزية-لغة-ثانية",
                        "name": "اللغة الإنجليزية (لغة ثانية)",
                    "bankId": "esl1s-t1",
                        "resources": [
                            {
                                "label": "اللغة الإنجليزية-لغة أجنبية ثانية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry1/Term1/StudentBook/English_second_language_secondary1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الإيطالية-لغة-ثانية",
                        "name": "اللغة الإيطالية (لغة ثانية)",
                    "bankId": "it1s-t1",
                        "resources": [
                            {
                                "label": "اللغة الإيطالية-لغة أجنبية ثانية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry1/Term1/StudentBook/Italiano_language_Sec1_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الفرنسية-لغة-ثانية",
                        "name": "اللغة الفرنسية (لغة ثانية)",
                    "bankId": "fsl1s-t1",
                        "resources": [
                            {
                                "label": "اللغة الفرنسية-لغة أجنبية ثانية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry1/Term1/StudentBook/Une_deuxieme_langue_francaise_Sec1_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    }
                ],
                "officialLinks": [
                    {
                        "label": "نماذج الوزارة الاسترشادية",
                        "url": "https://moe.gov.eg/ar/guide_models_1sec/",
                        "kind": "models"
                    }
                ]
            },
            {
                "id": "sec-2",
                "name": "الصف الثاني الثانوي",
                "short": "الثاني",
                "subjects": [
                    {
                        "id": "اللغة-العربية",
                        "name": "اللغة العربية",
                    "bankId": "ar2s-t1",
                        "resources": [
                            {
                                "label": "اللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/Arabic_language_Sec2_Tr1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "اللغة العربية-القصة",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/Arabic_language_Story_Sec2_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الإنجليزية",
                        "name": "اللغة الإنجليزية",
                    "bankId": "eng2s-t1",
                        "resources": [
                            {
                                "label": "اللغة الإنجليزية-لغة أجنبية أولى",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/English_language_2sec_t1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "الرياضيات-البحتة",
                        "name": "الرياضيات البحتة",
                    "bankId": "pm2s-t1",
                        "resources": [
                            {
                                "label": "الرياضيات البحتة باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/pure_Mathematics_ARABIC_Sec2_Tr1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الرياضيات البحتة باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/pure_Mathematics_ENGLISH_Sec2_Tr1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الرياضيات البحتة باللغة الفرنسية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/pure_Mathematics_FR_Sec2_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "الرياضيات-العامة",
                        "name": "الرياضيات العامة",
                    "bankId": "gm2s-t1",
                        "resources": [
                            {
                                "label": "الرياضيات العامة باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/General_Mathematics_ARABIC_Sec2_Tr1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الرياضيات العامة باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/General_Mathematics_ENGLISH_Sec2_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "تطبيقات-الرياضيات",
                        "name": "تطبيقات الرياضيات",
                    "bankId": "am2s-t1",
                        "resources": [
                            {
                                "label": "تطبيقات الرياضيات باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/Application_Mathematics_AR_Sec2_Tr1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "تطبيقات الرياضيات باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/Application_Mathematics_EN_Sec2_Tr1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "تطبيقات الرياضيات باللغة الفرنسية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/Application_des_Mathematiques_FR_Sec2_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "الفيزياء",
                        "name": "الفيزياء",
                    "bankId": "phy2s-t1",
                        "resources": [
                            {
                                "label": "الفيزياء باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/Physics_Arabic_2_Secondary_TR1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الفيزياء باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/Physics_EN_Secondary2_TR1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الفيزياء باللغة الفرنسية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/Physics_F_Secondary2_TR1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "الكيمياء",
                        "name": "الكيمياء",
                    "bankId": "chem2s-t1",
                        "resources": [
                            {
                                "label": "الكيمياء باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/Chemistry_Arabic_2_Secondary_TR1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الكيمياء باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/chemistry_English_Sec2_TR1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الكيمياء باللغة الفرنسية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/chemistry_FR_Sec2_TR1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التاريخ",
                        "name": "التاريخ",
                    "bankId": "history2s-t1",
                        "resources": [
                            {
                                "label": "التاريخ",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/History_Sec2_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "جغرافيا-التنمية",
                        "name": "جغرافيا التنمية",
                    "bankId": "geodev2s-t1",
                        "resources": [
                            {
                                "label": "جغرافيا التنمية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/Geography_Sec2_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "علم-النفس-والاجتماع",
                        "name": "علم النفس والاجتماع",
                    "bankId": "psy2s-t1",
                        "resources": [
                            {
                                "label": "علم النفس والاجتماع",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/Psychologyand_sociology_Sec2_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "المواطنة-وحقوق-الإنسان",
                        "name": "المواطنة وحقوق الإنسان",
                    "bankId": "citizenship2s-t1",
                        "resources": [
                            {
                                "label": "المواطنة وحقوق الإنسان",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/Citizenship_and_Human_Rights_Sec2_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-الدينية-الإسلامية",
                        "name": "التربية الدينية الإسلامية",
                    "bankId": "isl2s-t1",
                        "resources": [
                            {
                                "label": "التربية الدينية الإسلامية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/Islamic_religion_Sec2_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-الدينية-المسيحية",
                        "name": "التربية الدينية المسيحية",
                    "bankId": "christ2s-t1",
                        "resources": [
                            {
                                "label": "التربية الدينية المسيحية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/Christian_religion_Sec2_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "الفلسفة-والمنطق",
                        "name": "الفلسفة والمنطق",
                        "resources": [
                            {
                                "label": "الفلسفة والمنطق",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/content/sec/semester1/Grade2/pdf/Philosophy_2sec.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "تكنولوجيا-المعلومات-والاتصالات",
                        "name": "تكنولوجيا المعلومات والاتصالات",
                    "bankId": "ict2s-t1",
                        "resources": [
                            {
                                "label": "تكنولوجيا المعلومات والاتصالات باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/ICT_AR_SEC2_Tr1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "تكنولوجيا المعلومات والاتصالات باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/ICT_En_SEC2_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الفرنسية",
                        "name": "اللغة الفرنسية",
                    "bankId": "fr2s-t1",
                        "resources": [
                            {
                                "label": "اللغة الفرنسية-لغة أجنبية أولى",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/Premiere_langue_francaise_SB_Sec2_Tr1-125.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "اللغة الفرنسية-لغة أجنبية أولى-كراسة التدريبات",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/Premiere_langue_francaise_WB_Sec2_Tr1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "اللغة الفرنسية-لغة أجنبية أولى-القصة",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/Premiere_langue_francaise_STORY_Sec2_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الألمانية-لغة-ثانية",
                        "name": "اللغة الألمانية (لغة ثانية)",
                    "bankId": "de2s-t1",
                        "resources": [
                            {
                                "label": "اللغة الألمانية-لغة أجنبية ثانية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/Deutsch_language_Sec2_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الإسبانية-لغة-ثانية",
                        "name": "اللغة الإسبانية (لغة ثانية)",
                    "bankId": "es2s-t1",
                        "resources": [
                            {
                                "label": "اللغة الإسبانية-لغة أجنبية ثانية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/Espanol_language_Sec2_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الإنجليزية-لغة-ثانية",
                        "name": "اللغة الإنجليزية (لغة ثانية)",
                    "bankId": "esl2s-t1",
                        "resources": [
                            {
                                "label": "اللغة الإنجليزية-لغة أجنبية ثانية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/English_second_language_secondary2.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الإيطالية-لغة-ثانية",
                        "name": "اللغة الإيطالية (لغة ثانية)",
                    "bankId": "it2s-t1",
                        "resources": [
                            {
                                "label": "اللغة الإيطالية-لغة أجنبية ثانية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/Italiano_language_Sec2_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الفرنسية-لغة-ثانية",
                        "name": "اللغة الفرنسية (لغة ثانية)",
                    "bankId": "fsl2s-t1",
                        "resources": [
                            {
                                "label": "اللغة الفرنسية-لغة أجنبية ثانية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/Une_deuxieme_langue_francaise_Sec2_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    }
                ],
                "officialLinks": [
                    {
                        "label": "نماذج الوزارة الاسترشادية (أدبي)",
                        "url": "https://moe.gov.eg/ar/guide_models_2sec_literary/",
                        "kind": "models"
                    },
                    {
                        "label": "نماذج الوزارة الاسترشادية (علمي)",
                        "url": "https://moe.gov.eg/ar/guide_models_2sec_scientific/",
                        "kind": "models"
                    }
                ]
            },
            {
                "id": "sec-3",
                "name": "الصف الثالث الثانوي",
                "short": "الثالث",
                "subjects": [
                    {
                        "id": "اللغة-العربية",
                        "name": "اللغة العربية",
                    "bankId": "ar3s-t1",
                        "resources": [
                            {
                                "label": "اللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Arabic_language_Sec3.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "اللغة العربية-القصة",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Arabic_language_Story_Sec3.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "اللغة العربية-القواعد الأساسية للنحو والصرف",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Arabic_language_NAHO_Sec3.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "نموذج الوزارة 1",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Arabic_3Secondary_1.pdf",
                                "kind": "models"
                            },
                            {
                                "label": "نموذج الوزارة 2",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Arabic_3Secondary_2.pdf",
                                "kind": "models"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الإنجليزية",
                        "name": "اللغة الإنجليزية",
                    "bankId": "eng3s-t1",
                        "resources": [
                            {
                                "label": "اللغة الإنجليزية-لغة أجنبية أولى",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/English_language_Sec3_tr1.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "نموذج الوزارة 1",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/English_language1_3_Secondary_1.pdf",
                                "kind": "models"
                            },
                            {
                                "label": "نموذج الوزارة 2",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/English_language1_3_Secondary_2.pdf",
                                "kind": "models"
                            }
                        ]
                    },
                    {
                        "id": "الرياضيات-البحتة",
                        "name": "الرياضيات البحتة",
                    "bankId": "pms3-t1",
                        "resources": [
                            {
                                "label": "الرياضيات البحتة باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/pure_Mathematics_ARABIC_Sec3.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الرياضيات البحتة باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/pure_Mathematics_ENGLISH_Sec3.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الرياضيات البحتة باللغة الفرنسية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/pure_Mathematics_FRENCH_Sec3.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "نموذج الوزارة 1 (عربي)",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Pure_Math_AR_3_Secondary_1.pdf",
                                "kind": "models"
                            },
                            {
                                "label": "نموذج الوزارة 2 (عربي)",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Pure_Math_AR_3_Secondary_2.pdf",
                                "kind": "models"
                            }
                        ]
                    },
                    {
                        "id": "الرياضيات-التطبيقية",
                        "name": "الرياضيات التطبيقية",
                    "bankId": "am3s-t1",
                        "resources": [
                            {
                                "label": "الرياضيات التطبيقية باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/applied_Mathematics_ARABIC_Sec3.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الرياضيات التطبيقية باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/applied_Mathematics_ENGLISH_Sec3.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الرياضيات التطبيقية باللغة الفرنسية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/applied_Mathematics_FRENCH_Sec3.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "نموذج الوزارة 1 (عربي)",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Applid_Math_AR_3Secondary_2.pdf",
                                "kind": "models"
                            }
                        ]
                    },
                    {
                        "id": "الفيزياء",
                        "name": "الفيزياء",
                    "bankId": "phy3s-t1",
                        "resources": [
                            {
                                "label": "الفيزياء باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Physics_Arabic_Sec3.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الفيزياء باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Physics_English_Sec3.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الفيزياء باللغة الفرنسية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Physics_French_Sec3.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "نموذج الوزارة 1 (إنجليزي)",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Physics_EN_3_Secondary_1.pdf",
                                "kind": "models"
                            },
                            {
                                "label": "نموذج الوزارة 2 (إنجليزي)",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Physics_EN_3_Secondary_2.pdf",
                                "kind": "models"
                            },
                            {
                                "label": "نموذج الوزارة 3 (عربي)",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Physics_AR_3_Secondary_1.pdf",
                                "kind": "models"
                            },
                            {
                                "label": "نموذج الوزارة 4 (عربي)",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Physics_AR_3_Secondary_2.pdf",
                                "kind": "models"
                            }
                        ]
                    },
                    {
                        "id": "الكيمياء",
                        "name": "الكيمياء",
                    "bankId": "chem3s-t1",
                        "resources": [
                            {
                                "label": "الكيمياء باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Chemistry_Arabic_Sec3.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الكيمياء باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Chemistry_English_Sec3.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الكيمياء باللغة الفرنسية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Chemistry_FR_Sec3.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "نموذج الوزارة 1 (إنجليزي)",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Chemistry_EN_3_Secondary_1.pdf",
                                "kind": "models"
                            },
                            {
                                "label": "نموذج الوزارة 2 (إنجليزي)",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Chemistry_EN_3_Secondary_2.pdf",
                                "kind": "models"
                            },
                            {
                                "label": "نموذج الوزارة 3 (عربي)",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Chemistry_AR_3_Secondary_2.pdf",
                                "kind": "models"
                            }
                        ]
                    },
                    {
                        "id": "الأحياء",
                        "name": "الأحياء",
                    "bankId": "bio3s-t1",
                        "resources": [
                            {
                                "label": "الأحياء باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Biology_ARABIC_Sec3.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الأحياء باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Biology_English_Sec3.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الأحياء باللغة الفرنسية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Biology_FR_Sec3.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "الإحصاء",
                        "name": "الإحصاء",
                    "bankId": "st3s-t1",
                        "resources": [
                            {
                                "label": "الإحصاء باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Statistics_Arabic_Sec3.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الإحصاء باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Statistics_English_Sec3.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "الإحصاء باللغة الفرنسية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Statistics_Fr_Sec3.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "نموذج الوزارة 1 (إنجليزي)",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Statistics_EN__3_Secondary_1.pdf",
                                "kind": "models"
                            },
                            {
                                "label": "نموذج الوزارة 2 (إنجليزي)",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Statistics_EN__3_Secondary_2.pdf",
                                "kind": "models"
                            },
                            {
                                "label": "نموذج الوزارة 3 (عربي)",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Statistics_AR__3_Secondary_2.pdf",
                                "kind": "models"
                            }
                        ]
                    },
                    {
                        "id": "التاريخ",
                        "name": "التاريخ",
                    "bankId": "history3s-t1",
                        "resources": [
                            {
                                "label": "التاريخ",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/History_Sec3.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "نموذج الوزارة 1",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/History_3_Secondary_2.pdf",
                                "kind": "models"
                            }
                        ]
                    },
                    {
                        "id": "الجغرافيا-السياسية",
                        "name": "الجغرافيا السياسية",
                    "bankId": "geo3s-t1",
                        "resources": [
                            {
                                "label": "الجغرافيا السياسية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Geography_Sec3.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "علم-النفس-والاجتماع",
                        "name": "علم النفس والاجتماع",
                    "bankId": "psy3s-t1",
                        "resources": [
                            {
                                "label": "علم النفس والاجتماع",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Psychology_Sociology_Sec3.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-الوطنية",
                        "name": "التربية الوطنية",
                    "bankId": "nat3s-t1",
                        "resources": [
                            {
                                "label": "التربية الوطنية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/National_Education_Sec3_tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-الدينية-الإسلامية",
                        "name": "التربية الدينية الإسلامية",
                    "bankId": "isl3s-t1",
                        "resources": [
                            {
                                "label": "التربية الدينية الإسلامية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Islamic_religion_Sec3.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "التربية-الدينية-المسيحية",
                        "name": "التربية الدينية المسيحية",
                    "bankId": "christ3s-t1",
                        "resources": [
                            {
                                "label": "التربية الدينية المسيحية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Christian_religion_Sec3.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "تكنولوجيا-المعلومات-والاتصالات",
                        "name": "تكنولوجيا المعلومات والاتصالات",
                    "bankId": "ict3s-t1",
                        "resources": [
                            {
                                "label": "تكنولوجيا المعلومات والاتصالات باللغة العربية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/ICT_AR_Sec3.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "تكنولوجيا المعلومات والاتصالات باللغة الإنجليزية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/ICT_EN_Sec3.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الفرنسية",
                        "name": "اللغة الفرنسية",
                    "bankId": "fr3s-t1",
                        "resources": [
                            {
                                "label": "اللغة الفرنسية-لغة أجنبية أولى",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Premiere_langue_francaise_SB_Sec3.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "اللغة الفرنسية-لغة أجنبية أولى-كراسة التدريبات",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Premiere_langue_francaise_WB_Sec3.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "اللغة الفرنسية-لغة أجنبية أولى-القصة",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Premiere_langue_francaise_Story_Sec3.pdf",
                                "kind": "book"
                            },
                            {
                                "label": "نموذج الوزارة 1",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/French_1_3_Secondar_1.pdf",
                                "kind": "models"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الألمانية-لغة-ثانية",
                        "name": "اللغة الألمانية (لغة ثانية)",
                    "bankId": "de3s-t1",
                        "resources": [
                            {
                                "label": "اللغة الألمانية-لغة أجنبية ثانية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Deutsch_language_Sec3.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الإسبانية-لغة-ثانية",
                        "name": "اللغة الإسبانية (لغة ثانية)",
                    "bankId": "es3s-t1",
                        "resources": [
                            {
                                "label": "اللغة الإسبانية-لغة أجنبية ثانية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Espanol_language_Sec3.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الإنجليزية-لغة-ثانية",
                        "name": "اللغة الإنجليزية (لغة ثانية)",
                        "bankId": "eng3s2-t1",
                        "resources": [
                            {
                                "label": "اللغة الإنجليزية-لغة أجنبية ثانية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/English_Second_Language_SEC3_Tr1.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الإيطالية-لغة-ثانية",
                        "name": "اللغة الإيطالية (لغة ثانية)",
                    "bankId": "it3s-t1",
                        "resources": [
                            {
                                "label": "اللغة الإيطالية-لغة أجنبية ثانية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Italiano_language_Sec3.pdf",
                                "kind": "book"
                            }
                        ]
                    },
                    {
                        "id": "اللغة-الفرنسية-لغة-ثانية",
                        "name": "اللغة الفرنسية (لغة ثانية)",
                        "bankId": "fr3s2-t1",
                        "resources": [
                            {
                                "label": "اللغة الفرنسية-لغة أجنبية ثانية",
                                "url": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Une_deuxieme_langue_francaise_Sec3.pdf",
                                "kind": "book"
                            }
                        ]
                    }
                ]
            }
        ]
    }
];

// بنوك التوقعات بتظهر كمواد مستقلة جوه نفس الصف، معلّمة predictions، عشان تفتح
// بمسارات الموقع العادية من غير ما تتخلط بمواد المنهج في العدّادات ولا في القوائم.
const predictionSubjects = (year: Year): Subject[] => (bankMeta || [])
    .filter((row) => row.kind === 'predictions' && row.grade === year.name)
    .map((row) => ({
        id: 'توقعات-' + row.id,
        name: 'توقعات ' + row.subject,
        predictions: true,
        bankId: row.id,
        resources: [],
    }));

export const STAGES: Stage[] = BASE_STAGES.map((stage) => ({
    ...stage,
    years: stage.years.map((year) => {
        const extra = predictionSubjects(year);
        return extra.length ? { ...year, subjects: [...year.subjects, ...extra] } : year;
    }),
}));
