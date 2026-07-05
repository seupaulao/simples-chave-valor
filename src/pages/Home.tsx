import { IonButton, IonContent, IonHeader, IonInput, IonItem, IonLabel, IonPage, IonTitle, IonToast, IonToolbar } from '@ionic/react';
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { savePair } from '../services/storage';

const Home: React.FC = () => {
  const location = useLocation<{ editKey?: string; editValue?: string } | undefined>();
  const editKey = location?.state?.editKey;

  const [chave, setChave] = useState(editKey ?? '');
  const [valor, setValor] = useState(location?.state?.editValue ?? '');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleSave = async () => {
    if (!chave.trim()) {
      setToastMessage('A chave não pode estar vazia');
      setShowToast(true);
      return;
    }
    if (!valor.trim()) {
      setToastMessage('O valor não pode estar vazio');
      setShowToast(true);
      return;
    }
    await savePair({ chave: chave.trim(), valor: valor.trim() });
    setToastMessage(editKey ? 'Par atualizado com sucesso!' : 'Par gravado com sucesso!');
    setShowToast(true);
    if (!editKey) {
      setChave('');
      setValor('');
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{editKey ? 'Editar Par' : 'Nova Chave-Valor'}</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="ion-padding">
        <div style={{ maxWidth: 400, margin: '0 auto', marginTop: 40 }}>
          <IonItem>
            <IonLabel position="stacked">Chave</IonLabel>
            <IonInput
              value={chave}
              onIonInput={(e) => setChave(String(e.detail.value ?? ''))}
              readonly={!!editKey}
            />
          </IonItem>
          <IonItem>
            <IonLabel position="stacked">Valor</IonLabel>
            <IonInput
              value={valor}
              onIonInput={(e) => setValor(String(e.detail.value ?? ''))}
            />
          </IonItem>
          <IonButton expand="block" onClick={handleSave} style={{ marginTop: 20 }}>
            {editKey ? 'Atualizar' : 'Gravar'}
          </IonButton>
        </div>
        <IonToast
          isOpen={showToast}
          message={toastMessage}
          duration={2000}
          onDidDismiss={() => setShowToast(false)}
        />
      </IonContent>
    </IonPage>
  );
};

export default Home;
