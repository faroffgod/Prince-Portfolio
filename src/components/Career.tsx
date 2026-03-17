import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Education <span>&</span>
          <br /> Experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.E. in Computer Engineering</h4>
                <h5>Thakur College of Engineering and Technology, Kandivali (East)</h5>
              </div>
              <h3>2024 – 2028</h3>
            </div>
            <p>
              CGPA: 8.82. Relevant CourseWork: Data structure and algorithm, operating system, Database Management
              system, object oriented programming, computer networks.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Higher Secondary Certificate (Science)</h4>
                <h5>Shri T P Bhatia College of Science, Kandivali (West)</h5>
              </div>
              <h3>2023 - 2024</h3>
            </div>
            <p>
              Percentage: 81.83%.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Cashier & Packer</h4>
                <h5>D-mart</h5>
              </div>
              <h3>Jun 2025</h3>
            </div>
            <p>
              Organized and managed items, managed events, and assisted teams to ensure smooth operations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
