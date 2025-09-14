// src/components/CourseForm.tsx
import React, { useState } from 'react';
import { useCourseStore } from '../store/courseStore';

const CourseForm: React.FC = () => {
  const [formData, setFormData] = useState({
    code: '', nameTh: '', nameEn: '', credits: 3, instructor: '', grade: 'A'
  });
  
  const addCourse = useCourseStore(state => state.addCourse);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCourse(formData);
    setFormData({ code: '', nameTh: '', nameEn: '', credits: 3, instructor: '', grade: 'A' });
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'credits' ? parseInt(value) : value }));
  };
  
  return (
    <div>
      <h2>เพิ่มรายวิชา</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <input type="text" name="code" value={formData.code} onChange={handleChange} placeholder="รหัสวิชา" required />
          <input type="text" name="nameTh" value={formData.nameTh} onChange={handleChange} placeholder="ชื่อวิชา(ไทย)" required />
          <input type="text" name="nameEn" value={formData.nameEn} onChange={handleChange} placeholder="ชื่อวิชา(อังกฤษ)" required />
        </div>
        <div>
          <input type="number" name="credits" value={formData.credits} onChange={handleChange} placeholder="หน่วยกิต" min="1" required />
          <input type="text" name="instructor" value={formData.instructor} onChange={handleChange} placeholder="ชื่ออาจารย์" required />
          <select name="grade" value={formData.grade} onChange={handleChange} required>
            <option value="A">A</option>
            <option value="B+">B+</option>
            <option value="B">B</option>
            <option value="C+">C+</option>
            <option value="C">C</option>
            <option value="D+">D+</option>
            <option value="D">D</option>
            <option value="F">F</option>
          </select>
          <button type="submit">เพิ่ม</button>
        </div>
      </form>
    </div>
  );
};

export default CourseForm;