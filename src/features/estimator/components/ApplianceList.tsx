import React from 'react';
import {
  IonList,
  IonItem,
  IonLabel,
  IonNote,
  IonItemSliding,
  IonItemOptions,
  IonItemOption,
  IonIcon,
} from '@ionic/react';
import { trash } from 'ionicons/icons';
import { Appliance } from '../interfaces/estimator.types';

interface Props {
  appliances: Appliance[];
  onDelete: (id: string) => void;
}

const ApplianceList: React.FC<Props> = ({ appliances, onDelete }) => {
  return (
    <IonList>
      {appliances.map((app) => (
        <IonItemSliding key={app.id}>
          <IonItem>
            <IonLabel>
              <h2>{app.name}</h2>
              <p>
                {app.watts}W por {app.hoursPerDay}h al día
              </p>
            </IonLabel>
            <IonNote slot="end" color="danger" style={{ fontWeight: 'bold' }}>
              ${app.monthlyCost}
            </IonNote>
          </IonItem>

          <IonItemOptions side="end">
            <IonItemOption color="danger" onClick={() => onDelete(app.id)}>
              <IonIcon slot="icon-only" icon={trash} />
            </IonItemOption>
          </IonItemOptions>
        </IonItemSliding>
      ))}
    </IonList>
  );
};

export default ApplianceList;
