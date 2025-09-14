// src/components/CourseList.tsx
import React from 'react';
import { useCourseStore } from '../store/courseStore';
import DropButton from './DropButton';

const CourseList: React.FC = () => {
  const courses = useCourseStore(state => state.courses);
  const gpa = useCourseStore(state => state.calculateGPA());
  
  return (
    <div>
      <h2>รายวิชาที่ลงทะเบียน</h2>
      <p>GPA: {gpa.toFixed(2)}</p>
      
      {courses.length === 0 ? (
        <p>ไม่มีรายวิชาที่ลงทะเบียน</p>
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
              <th>การดำเนินการ</th>
            </tr>
          </thead>
          <tbody>
            {courses.map(course => (
              <tr key={course.id}>
                <td>{course.code}</td>
                <td>{course.nameTh}</td>
                <td>{course.nameEn}</td>
                <td>{course.credits}</td>
                <td>{course.instructor}</td>
                <td>{course.grade}</td>
                <td><DropButton courseId={course.id} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default CourseList;