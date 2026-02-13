import "./SectionHeader.css";

const SectionHeader = ({ small, title }) => {
  return (
    <div className="section-header">
      <span>{small}</span>
      <h2>{title}</h2>
    </div>
  );
};

export default SectionHeader;
