import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';
import '@ionic/react/css/palettes/dark.system.css';
import './theme/variables.css';

import { IonApp, IonLoading, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './pages/Login';
import Setup from './pages/Setup';
import TabsLayout from './components/TabsLayout';

setupIonicReact();

const AppContent: React.FC = () => {
  const { screen } = useAuth();

  if (screen === 'loading') {
    return <IonLoading isOpen message="Carregando..." />;
  }

  if (screen === 'firstTime') {
    return <Setup />;
  }

  if (screen === 'login') {
    return <Login />;
  }

  return <TabsLayout />;
};

const App: React.FC = () => {
  return (
    <IonApp>
      <IonReactRouter>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </IonReactRouter>
    </IonApp>
  );
};

export default App;
