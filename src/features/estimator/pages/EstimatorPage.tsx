import React from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardContent,
  IonGrid,
  IonRow,
  IonCol,
} from '@ionic/react';
import { useAppliances } from '../hooks/useAppliances';
import ApplianceForm from '../components/ApplianceForm';
import ApplianceList from '../components/ApplianceList';

const EstimatorPage: React.FC = () => {
  const { appliances, addAppliance, deleteAppliance, totalMonthlyCost } =
    useAppliances();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Calculadora de Consumo</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonGrid>
          <IonRow>
            {/* Formulario y Total */}
            <IonCol sizeMd="6" sizeXs="12">
              <IonCard color="dark">
                <IonCardContent className="ion-text-center">
                  <p
                    style={{
                      margin: 0,
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                    }}
                  >
                    Total Estimado al Mes
                  </p>
                  <h1
                    style={{
                      fontSize: '3rem',
                      margin: '10px 0',
                      fontWeight: 'bold',
                      color: '#38d39f',
                    }}
                  >
                    ${totalMonthlyCost}
                  </h1>
                </IonCardContent>
              </IonCard>
              <ApplianceForm onAdd={addAppliance} />
            </IonCol>

            {/* Lista de Aparatos */}
            <IonCol sizeMd="6" sizeXs="12">
              <h3 className="ion-padding-start" style={{ fontWeight: '600' }}>
                Desglose de Aparatos
              </h3>
              {appliances.length === 0 ? (
                <p className="ion-padding" style={{ color: '#777' }}>
                  Añade tu primer aparato para comenzar a calcular.
                </p>
              ) : (
                <ApplianceList
                  appliances={appliances}
                  onDelete={deleteAppliance}
                />
              )}
            </IonCol>
          </IonRow>
        </IonGrid>
      </IonContent>
    </IonPage>
  );
};

export default EstimatorPage;
