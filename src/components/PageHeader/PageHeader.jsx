import "./PageHeader.css";

const PageHeader = ({ title }) => {
  return (
    <div className="page-header">
      <h1>{title}</h1>
      <p>Home / <span>{title}</span></p>
    </div>
  );
};

export default PageHeader;
