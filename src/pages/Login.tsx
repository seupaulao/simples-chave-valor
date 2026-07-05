import { IonButton, IonContent, IonHeader, IonInput, IonItem, IonLabel, IonPage, IonText, IonTitle, IonToolbar } from '@ionic/react';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const Login: React.FC = () => {
  const { login } = useAuth();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!password) {
      setError('Digite a senha');
      return;
    }
    const ok = await login(password);
    if (!ok) {
      setError('Senha incorreta');
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Login</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="ion-padding">
        <div style={{ maxWidth: 400, margin: '0 auto', marginTop: 40 }}>
          <h2>Digite sua senha</h2>
          <IonItem>
            <IonLabel position="stacked">Senha</IonLabel>
            <IonInput type="password" value={password} onIonInput={(e) => setPassword(String(e.detail.value ?? ''))} />
          </IonItem>
          {error && <IonText color="danger"><p>{error}</p></IonText>}
          <IonButton expand="block" onClick={handleLogin} style={{ marginTop: 20 }}>
            Entrar
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Login;
