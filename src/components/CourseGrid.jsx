import { useState } from 'react';
import { 
  Code, Braces, Coffee, Terminal, Layers, 
  Database, Server, Network, Image as ImageIcon, 
  PenTool, Video, Calculator, Keyboard, Box, BarChart,
  BookOpen
} from 'lucide-react';
import { courses, courseCategories } from '../data/courses';
import MCQModal from './MCQModal';
import CourseDrawer from './CourseDrawer';
import './CourseGrid.css';

// Helper to render icon based on string name
const getIcon = (iconName) => {
  const iconProps = { size: 32, className: "course-icon", color: "var(--primary)" };
  switch (iconName) {
    case 'code': return <Code {...iconProps} />;
    case 'braces': return <Braces {...iconProps} />;
    case 'coffee': return <Coffee {...iconProps} />;
    case 'terminal': return <Terminal {...iconProps} />;
    case 'layers': return <Layers {...iconProps} />;
    case 'database': return <Database {...iconProps} />;
    case 'server': return <Server {...iconProps} />;
    case 'network': return <Network {...iconProps} />;
    case 'image': return <ImageIcon {...iconProps} />;
    case 'pen-tool': return <PenTool {...iconProps} />;
    case 'video': return <Video {...iconProps} />;
    case 'calculator': return <Calculator {...iconProps} />;
    case 'keyboard': return <Keyboard {...iconProps} />;
    case 'box': return <Box {...iconProps} />;
    case 'bar-chart': return <BarChart {...iconProps} />;
    default: return <BookOpen {...iconProps} />;
  }
};

const CourseGrid = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedCourseForDrawer, setSelectedCourseForDrawer] = useState(null);
  const [selectedCourseForMCQ, setSelectedCourseForMCQ] = useState(null);

  const filteredCourses = activeCategory === "All" 
    ? courses 
    : courses.filter(course => course.category === activeCategory);

  return (
    <section id="courses" className="section bg-gray">
      <div className="container">
        <h2 className="section-title">Explore Our Courses</h2>
        
        <div className="filter-container">
          {courseCategories.map((cat) => (
            <button 
              key={cat}
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="course-grid">
          {filteredCourses.map((course) => (
            <div key={course.id} className="course-card">
              <div className="course-icon-wrapper">
                {getIcon(course.icon)}
              </div>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <button 
                className="btn btn-outline test-btn"
                onClick={() => setSelectedCourseForDrawer(course)}
              >
                Explore
              </button>
            </div>
          ))}
        </div>
      </div>

      <CourseDrawer 
        course={selectedCourseForDrawer} 
        onClose={() => setSelectedCourseForDrawer(null)}
        onOpenMCQ={() => setSelectedCourseForMCQ(selectedCourseForDrawer)}
      />

      {selectedCourseForMCQ && (
        <MCQModal 
          course={selectedCourseForMCQ} 
          onClose={() => setSelectedCourseForMCQ(null)} 
        />
      )}
    </section>
  );
};

export default CourseGrid;
