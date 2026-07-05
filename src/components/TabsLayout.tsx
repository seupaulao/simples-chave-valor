import { IonIcon, IonLabel, IonRouterOutlet, IonTabBar, IonTabButton, IonTabs } from '@ionic/react';
import { home, list, shield } from 'ionicons/icons';
import { Route } from 'react-router-dom';
import Home from '../pages/Home';
import Listagem from '../pages/Listagem';
import Seguranca from '../pages/Seguranca';

const TabsLayout: React.FC = () => {
  return (
    <IonTabs>
      <IonRouterOutlet>
        <Route exact path="/app/home" component={Home} />
        <Route exact path="/app/listagem" component={Listagem} />
        <Route exact path="/app/seguranca" component={Seguranca} />
        <Route exact path="/app" render={() => <Home />} />
      </IonRouterOutlet>
      <IonTabBar slot="bottom">
        <IonTabButton tab="home" href="/app/home">
          <IonIcon icon={home} />
          <IonLabel>Home</IonLabel>
        </IonTabButton>
        <IonTabButton tab="listagem" href="/app/listagem">
          <IonIcon icon={list} />
          <IonLabel>Listagem</IonLabel>
        </IonTabButton>
        <IonTabButton tab="seguranca" href="/app/seguranca">
          <IonIcon icon={shield} />
          <IonLabel>Segurança</IonLabel>
        </IonTabButton>
      </IonTabBar>
    </IonTabs>
  );
};

export default TabsLayout;
