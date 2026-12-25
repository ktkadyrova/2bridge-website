import teachersData from '../data/teachers.json'

export interface Teacher {
    id: string;
    name: string;
    photo: string;
    subjects: string[];
    languages: string[];
    price: number;
    description: string;
    isPopular: boolean;
    education?: string;
    experience?: number;
    approach?: string;
}

export async function getTeachers(): Promise<Teacher[]> {
    
    return teachersData as Teacher[];
}

export async function getPopularTeachers(): Promise<Teacher[]> {
    return (teachersData as Teacher[]).filter(t => t.isPopular);
}

export async function getTeacherById(id: string): Promise<Teacher | undefined> {
    return (teachersData as Teacher[]).find(t => t.id === id);
}
