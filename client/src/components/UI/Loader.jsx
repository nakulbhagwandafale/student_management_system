import './Loader.css';

function Loader({ text = 'Loading...' }) {
  return (
    <div className="loader-container animate-fade-in">
      <div className="loader-spinner" />
      <p className="loader-text">{text}</p>
    </div>
  );
}

export default Loader;
