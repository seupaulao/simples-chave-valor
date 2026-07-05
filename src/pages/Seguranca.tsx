import { IonButton, IonContent, IonHeader, IonInput, IonItem, IonLabel, IonPage, IonText, IonTitle, IonToast, IonToolbar } from '@ionic/react';
import { useState } from 'react';
import { setPassword, verifyPassword } from '../services/auth';

const Seguranca: React.FC = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [showToast, setShowToast] = useState(false);

  const handleChange = async () => {
    if (!currentPassword) {
      setError('Digite a senha atual');
      return;
    }
    const ok = await verifyPassword(currentPassword);
    if (!ok) {
      setError('Senha atual incorreta');
      return;
    }
    if (!newPassword || newPassword.length < 4) {
      setError('A nova senha deve ter pelo menos 4 caracteres');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('As senhas não conferem');
      return;
    }
    setError('');
    await setPassword(newPassword);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setShowToast(true);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Segurança</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="ion-padding">
        <div style={{ maxWidth: 400, margin: '0 auto', marginTop: 40 }}>
          <h2>Alterar Senha</h2>
          <IonItem>
            <IonLabel position="stacked">Senha Atual</IonLabel>
            <IonInput type="password" value={currentPassword} onIonInput={(e) => setCurrentPassword(String(e.detail.value ?? ''))} />
          </IonItem>
          <IonItem>
            <IonLabel position="stacked">Nova Senha</IonLabel>
            <IonInput type="password" value={newPassword} onIonInput={(e) => setNewPassword(String(e.detail.value ?? ''))} />
          </IonItem>
          <IonItem>
            <IonLabel position="stacked">Confirmar Nova Senha</IonLabel>
            <IonInput type="password" value={confirmPassword} onIonInput={(e) => setConfirmPassword(String(e.detail.value ?? ''))} />
          </IonItem>
          {error && <IonText color="danger"><p>{error}</p></IonText>}
          <IonButton expand="block" onClick={handleChange} style={{ marginTop: 20 }}>
            Alterar Senha
          </IonButton>
        </div>
        <IonToast isOpen={showToast} message="Senha alterada com sucesso!" duration={2000} onDidDismiss={() => setShowToast(false)} />
      </IonContent>
    </IonPage>
  );
};

export default Seguranca;
