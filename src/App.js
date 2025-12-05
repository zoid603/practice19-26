
import './App.css';
import TechnologyCard from './components/TechnologyCard';
import ProgressHeader from './components/ProgressHeader';
import { useState } from 'react';

function App() {

  const [technologies, setTechnologies] = useState([
    { id: 1, title: 'React Components', description: 'Изучение базовых компонентов', status: 'completed' },
    { id: 2, title: 'JSX Syntax', description: 'Освоение синтаксиса JSX', status: 'in-progress' },
    { id: 3, title: 'State Management', description: 'Работа с состоянием компонентов', status: 'not-started' }
  ]);


  const updateTechnologyStatus = (id) => {
    setTechnologies(prevTechs =>
      prevTechs.map(tech => {
        if (tech.id === id) {
          let newStatus = tech.status;
          if (newStatus === 'not-started') newStatus = 'in-progress';
          else if (newStatus === 'in-progress') newStatus = 'completed';
          else if (newStatus === 'completed') newStatus = 'not-started';
          return { ...tech, status: newStatus };
        }
        return tech;
      })
    );
  };

  return (
    <div className="App">
      {/* Заголовок с прогрессом */}
      <ProgressHeader technologies={technologies} />

      {/* Основной контент - список карточек */}
      <main className="app-main-content">
        {technologies.map(tech => (
          <TechnologyCard
            key={tech.id}
            id={tech.id}
            title={tech.title}
            description={tech.description}
            status={tech.status}
            onStatusChange={updateTechnologyStatus}
          />
        ))}
      </main>
    </div>
  );
}

export default App;