import "./TeamFeedback.css";

const TeamFeedback = ({ onClose }) => {
  return (
    <div>
      <button className="modal-close" onClick={onClose}>
        ✕
      </button>

      <div className="feedback-card">
        <h3>Team Feedback</h3>
        <p className="subtitle">
          Help us improve by sharing your experience with our team
        </p>

        <form className="feedback-form">
          <div className="form-row">
            <div className="form-group">
              <label>Your Name</label>
              <input type="text" />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input type="email" />
            </div>

            <div className="form-group">
              <label>Contact</label>
              <input type="tel" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group full-width">
              <label>Your Feedback</label>
              <textarea placeholder="Write your feedback about the team..." />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group full-width">
              <label>Rating</label>
              <select>
                <option>Excellent</option>
                <option>Very Good</option>
                <option>Good</option>
                <option>Average</option>
                <option>Poor</option>
              </select>
            </div>
          </div>

          <button className="submit-feedback">Submit Feedback</button>
        </form>
      </div>
    </div>
  );
};

export default TeamFeedback;
