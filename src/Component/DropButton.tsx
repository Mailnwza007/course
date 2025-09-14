// src/components/DropButton.tsx
import React from 'react';
import { useCourseStore } from '../store/courseStore';

interface DropButtonProps {
  courseId: string;
}

const DropButton: React.FC<DropButtonProps> = ({ courseId }) => {
  const dropCourse = useCourseStore(state => state.dropCourse);
  
  const handleDrop = () => {
    dropCourse(courseId);
  };
  
  return (
    <button onClick={handleDrop}>ถอน</button>
  );
};

export default DropButton;