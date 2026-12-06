// أقسام مادة على صفحة المادة: كل قسم مربوط ببنك أسئلة واحد.
// القسم اللي بنكه لسه مش موجود بيتعرض كارت «قريبًا» ظاهر، مش بيتخفي.
export type SubjectSection = {
    id: string;
    title: string;
    // معرّف البنك اللي القسم بيعرضه، أو null لو القسم لسه فاضي
    bankId: string | null;
    note?: string;
};

const SECTIONS: Record<string, SubjectSection[]> = {
    'sec-3|الفيزياء': [
        { id: 'ministry-book', title: 'أسئلة كتاب الوزارة', bankId: 'phy3s-t1' },
        {
            id: 'dodt-books',
            title: 'أسئلة دودة الكتب',
            bankId: null,
            note: 'القسم ده لأسئلة الكتب الخارجية، ولسه فاضي: مستنيين نجمع أسئلة الكتب ونراجعها قبل ما ننشرها. لحد ساعتها كل الأسئلة اللي فوق من كتاب الوزارة.',
        },
    ],
};

export function subjectSections(yearId: string, subjectName: string): SubjectSection[] | null {
    return SECTIONS[`${yearId}|${subjectName}`] || null;
}
