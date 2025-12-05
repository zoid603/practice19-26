import './ProgressHeader.css'; // Импорт стилей для прогресса

function ProgressHeader({ technologies }) {
  const total = technologies.length;
  const completed = technologies.filter(tech => tech.status === 'completed').length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <header className="progress-header">
      <h1>Трекер Изучения Технологий</h1>
      <div className="progress-stats">
        <p>Всего технологий: <strong>{total}</strong></p>
        <p>Изучено: <strong>{completed}</strong></p>
        <p>Прогресс: <strong>{percentage}%</strong></p>
      </div>
      <div className="progress-bar-container">
        <div
          className="progress-bar-fill"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </header>
  );
}

export default ProgressHeader;