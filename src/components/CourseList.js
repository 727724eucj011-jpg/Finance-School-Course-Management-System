import { useCourses } from '../context/CourseContext';

const CourseList = () => {
  const { courses } = useCourses();

  return (
    <div>
      <h2>Course List</h2>
      {courses.length === 0 ? (
        <p>No courses added yet.</p>
      ) : (
        <ul>
          {courses.map((course, index) => (
            <li key={index}>
              {course.name} - {course.duration}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CourseList;
