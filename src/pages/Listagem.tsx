import { IonAlert, IonButton, IonContent, IonHeader, IonIcon, IonItem, IonLabel, IonList, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import { create, trash } from 'ionicons/icons';
import { useCallback, useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import { deletePair, getAllPairs, type KeyValuePair } from '../services/storage';

const Listagem: React.FC = () => {
  const [pairs, setPairs] = useState<KeyValuePair[]>([]);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const history = useHistory();

  const loadPairs = useCallback(async () => {
    const data = await getAllPairs();
    setPairs(data);
  }, []);

  useEffect(() => {
    loadPairs();
  }, [loadPairs]);

  const handleEdit = (pair: KeyValuePair) => {
    history.push('/app/home', { editKey: pair.chave, editValue: pair.valor });
  };

  const handleDeleteConfirm = async () => {
    if (deleteTarget) {
      await deletePair(deleteTarget);
      setDeleteTarget(null);
      await loadPairs();
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Listagem</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <div style={{ padding: 16 }}>
          {pairs.length === 0 ? (
            <p style={{ marginTop: 20, color: '#666', textAlign: 'center' }}>
              Nenhum par chave-valor registrado.
            </p>
          ) : (
            <IonList>
              {pairs.map((pair) => (
                <IonItem key={pair.chave}>
                  <IonLabel>
                    <h3>{pair.chave}</h3>
                    <p>{pair.valor}</p>
                  </IonLabel>
                  <IonButton slot="end" fill="clear" color="primary" onClick={() => handleEdit(pair)}>
                    <IonIcon icon={create} />
                  </IonButton>
                  <IonButton slot="end" fill="clear" color="danger" onClick={() => setDeleteTarget(pair.chave)}>
                    <IonIcon icon={trash} />
                  </IonButton>
                </IonItem>
              ))}
            </IonList>
          )}

          <IonAlert
            isOpen={!!deleteTarget}
            header="Confirmação"
            message={`Deseja realmente apagar a chave "${deleteTarget}"?`}
            buttons={[
              { text: 'Não', role: 'cancel', handler: () => setDeleteTarget(null) },
              { text: 'Sim', handler: handleDeleteConfirm },
            ]}
            onDidDismiss={() => setDeleteTarget(null)}
          />
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Listagem;
