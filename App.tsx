
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { Move1_Self } from './components/Move1_Self';
import { Move2_Reasoning } from './components/Move2_Reasoning';
import { Move3_Team } from './components/Move3_Team';
import { Move4_Scaling } from './components/Move4_Scaling';
import { Move5_PowerPlays } from './components/Move5_PowerPlays';
import { MoveType } from './types';

const App: React.FC = () => {
  const [activeMove, setActiveMove] = useState<MoveType | 'Dashboard'>('Dashboard');

  const renderContent = () => {
    switch (activeMove) {
      case MoveType.KNOW_YOURSELF: return <Move1_Self />;
      case MoveType.REASONING: return <Move2_Reasoning />;
      case MoveType.TEAM_BUILDING: return <Move3_Team />;
      case MoveType.SCALING: return <Move4_Scaling />;
      case MoveType.POWER_PLAYS: return <Move5_PowerPlays />;
      default: return <Dashboard onSelectMove={setActiveMove} />;
    }
  };

  return (
    <Layout activeMove={activeMove} onNavigate={setActiveMove}>
      {renderContent()}
    </Layout>
  );
};

export default App;
