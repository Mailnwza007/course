// src/App.tsx
import React from 'react';
import CourseForm from "./Component/CourseForm";
import CourseList from "./Component/CourseList";
import CourseDrop from "./Component/CourseDrop";

const App: React.FC = () => {
  return (
    <div>
      <h1>ระบบการถอนรายวิชา</h1>
      <CourseForm />
      <CourseList />
      <CourseDrop />
    </div>
  );
};

export default App;