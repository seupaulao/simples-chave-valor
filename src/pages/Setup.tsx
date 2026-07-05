import { IonButton, IonContent, IonHeader, IonInput, IonPage, IonTitle, IonToolbar, IonItem, IonLabel, IonText } from '@ionic/react';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const Setup: React.FC = () => {
  const { setFirstPassword } = useAuth();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!password || password.length < 4) {
      setError('A senha deve ter pelo menos 4 caracteres');
      return;
    }
    if (password !== confirm) {
      setError('As senhas não conferem');
      return;
    }
    setError('');
    await setFirstPassword(password);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Configurar Senha</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="ion-padding">
        <div style={{ maxWidth: 400, margin: '0 auto', marginTop: 40 }}>
          <h2>Crie uma senha de acesso</h2>
          <IonItem>
            <IonLabel position="stacked">Senha</IonLabel>
            <IonInput type="password" value={password} onIonInput={(e) => setPassword(String(e.detail.value ?? ''))} />
          </IonItem>
          <IonItem>
            <IonLabel position="stacked">Confirmar Senha</IonLabel>
            <IonInput type="password" value={confirm} onIonInput={(e) => setConfirm(String(e.detail.value ?? ''))} />
          </IonItem>
          {error && <IonText color="danger"><p>{error}</p></IonText>}
          <IonButton expand="block" onClick={handleSubmit} style={{ marginTop: 20 }}>
            Salvar
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Setup;
