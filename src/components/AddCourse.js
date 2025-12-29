import React, { useState } from 'react';
import { useCourses } from '../context/CourseContext';

const AddCourse = () => {
  const [courseName, setCourseName] = useState('');
  const [duration, setDuration] = useState('');
  const { addCourse } = useCourses();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (courseName && duration) {
      addCourse({ name: courseName, duration });
      setCourseName('');
      setDuration('');
    }
  };

  return (
    <div>
      <h2>Add New Course</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Course Name"
          value={courseName}
          onChange={(e) => setCourseName(e.target.value)}
        />
        <br /><br />
        <input
          type="text"
          placeholder="Duration"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
        />
        <br /><br />
        <button type="submit">Add Course</button>
      </form>
    </div>
  );
};

export default AddCourse;
