import './TechnologyCard.css';

function TechnologyCard({ id, title, description, status, onStatusChange }) {
  const statusText = status === 'completed' ? 'Изучено' :
                     status === 'in-progress' ? 'В процессе' :
                     'Не начато';
  
  const statusClass = `status ${status}`;

  const cardClass = `tech-card status-${status}`;

  const handleClick = () => {
    onStatusChange(id); 
  };

  return (
    <div className={cardClass} onClick={handleClick}>
      <h3 className="tech-title">{title}</h3>
      <p className="tech-description">{description}</p>
      <div className="tech-status-container">
        <span className={statusClass}>{statusText}</span>
      </div>
    </div>
  );
}

export default TechnologyCard;