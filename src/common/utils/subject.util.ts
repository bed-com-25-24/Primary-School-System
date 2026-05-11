export const SUBJECT_MAP: Record<number, string> = {
    1: 'mathematics',
    2: 'english',
    3: 'chichewa',
    4: 'science agriculture',
    5: 'social',
};

export function getSubjectName(id: number): string {
    return SUBJECT_MAP[id] || `unknown subject ${id}`;
}
