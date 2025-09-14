// src/components/CourseDrop.tsx
import React from 'react';
import { useCourseStore } from '../store/courseStore';

const CourseDrop: React.FC = () => {
  const droppedCourses = useCourseStore(state => state.droppedCourses);
  
  return (
    <div>
      <h2>รายวิชาที่ถอนแล้ว</h2>
      
      {droppedCourses.length === 0 ? (
        <p>ไม่มีรายวิชาที่ถอน</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>รหัสวิชา</th>
              <th>ชื่อวิชา(ไทย)</th>
              <th>ชื่อวิชา(อังกฤษ)</th>
              <th>หน่วยกิต</th>
              <th>อาจารย์</th>
              <th>เกรด</th>
            </tr>
          </thead>
          <tbody>
            {droppedCourses.map(course => (
              <tr key={course.id}>
                <td>{course.code}</td>
                <td>{course.nameTh}</td>
                <td>{course.nameEn}</td>
                <td>{course.credits}</td>
                <td>{course.instructor}</td>
                <td>{course.grade}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default CourseDrop;