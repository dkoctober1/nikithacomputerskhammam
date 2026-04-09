import { X } from 'lucide-react';
import './CourseDrawer.css';

const CourseDrawer = ({ course, onClose, onOpenMCQ }) => {
  if (!course) return null;

  return (
    <>
      <div className="drawer-overlay" onClick={onClose}></div>
      <div className={`course-drawer open`}>
        <div className="drawer-header">
          <h2>{course.title}</h2>
          <button className="drawer-close" onClick={onClose}>
            <X size={24} />
          </button>
        </div>
        
        <div className="drawer-content">
          <div className="drawer-section">
            <h3>About the Course</h3>
            {course.about ? (
              course.about.map((p, index) => <p key={index}>{p}</p>)
            ) : (
              <>
                <p>
                  This course is designed to provide you with the fundamental knowledge and practical skills required to excel in this field. You will learn the core concepts, industry best practices, and hands-on applications.
                </p>
                <p>
                  By the end of the program, you will be equipped to tackle real-world problems and pursue a successful career trajectory with confidence.
                </p>
              </>
            )}
          </div>

          <div className="drawer-section">
            <h3>Course Modules</h3>
            <ul className="drawer-modules">
              {course.modules ? (
                course.modules.map((m, index) => <li key={index}>✓ {m}</li>)
              ) : (
                <>
                  <li>✓ Introduction and Setup</li>
                  <li>✓ Core Syntax and Concepts</li>
                  <li>✓ Advanced Techniques</li>
                  <li>✓ Real-world Projects</li>
                </>
              )}
            </ul>
          </div>

          <div className="drawer-actions">
            <button 
              className="btn btn-primary mcq-action-btn"
              onClick={() => {
                onClose(); // Optional: close drawer when opening MCQ, or leave it behind. We'll close it to keep UI clean.
                onOpenMCQ();
              }}
            >
              Test Your Knowledge (MCQ)
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CourseDrawer;
