// src/store/courseStore.ts
import { create } from 'zustand';

export interface Course {
  id: string;
  code: string;
  nameTh: string;
  nameEn: string;
  credits: number;
  instructor: string;
  grade: string;
}

interface CourseStore {
  courses: Course[];
  droppedCourses: Course[];
  addCourse: (course: Omit<Course, 'id'>) => void;
  dropCourse: (courseId: string) => void;
  calculateGPA: () => number;
}

const gradePoints: Record<string, number> = {
  'A': 4.0, 'B+': 3.5, 'B': 3.0, 'C+': 2.5, 'C': 2.0, 'D+': 1.5, 'D': 1.0, 'F': 0.0
};

export const useCourseStore = create<CourseStore>((set, get) => ({
  courses: [],
  droppedCourses: [],
  
  addCourse: (courseData) => set((state) => ({
    courses: [...state.courses, { ...courseData, id: Date.now().toString() }]
  })),
  
  dropCourse: (courseId) => set((state) => {
    const courseToDrop = state.courses.find(course => course.id === courseId);
    return courseToDrop ? {
      courses: state.courses.filter(course => course.id !== courseId),
      droppedCourses: [...state.droppedCourses, courseToDrop]
    } : state;
  }),
  
  calculateGPA: () => {
    const { courses } = get();
    if (courses.length === 0) return 0;
    
    let totalCredits = 0;
    let totalGradePoints = 0;
    
    courses.forEach(course => {
      const gradePoint = gradePoints[course.grade] || 0;
      totalGradePoints += gradePoint * course.credits;
      totalCredits += course.credits;
    });
    
    return totalCredits > 0 ? totalGradePoints / totalCredits : 0;
  }
}));