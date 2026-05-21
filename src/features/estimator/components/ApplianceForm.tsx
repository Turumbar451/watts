import React, { useState } from 'react';
import { IonItem, IonInput, IonButton, IonIcon, IonList } from '@ionic/react';
import { flashOutline } from 'ionicons/icons';

interface Props {
  onAdd: (name: string, watts: number, hours: number, tariff: number) => void;
}

const ApplianceForm: React.FC<Props> = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [watts, setWatts] = useState<number | ''>('');
  const [hours, setHours] = useState<number | ''>('');
  const [tariff, setTariff] = useState<number>(1.5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || watts === '' || hours === '' || !tariff) return;

    onAdd(name, Number(watts), Number(hours), tariff);

    setName('');
    setWatts('');
    setHours('');
  };

  return (
    <form onSubmit={handleSubmit} className="ion-padding">
      <IonList lines="inset">
        <IonItem>
          <IonInput
            label="Aparato"
            labelPlacement="floating"
            placeholder="Ej. Parrilla de Inducción"
            value={name}
            onIonInput={(e) => setName(e.detail.value!)}
            required
          />
        </IonItem>
        <IonItem>
          <IonInput
            label="Potencia (Watts)"
            labelPlacement="floating"
            type="number"
            value={watts}
            onIonInput={(e) => setWatts(parseFloat(e.detail.value!))}
            required
          />
        </IonItem>
        <IonItem>
          <IonInput
            label="Horas al día"
            labelPlacement="floating"
            type="number"
            step="0.5"
            value={hours}
            onIonInput={(e) => setHours(parseFloat(e.detail.value!))}
            required
          />
        </IonItem>
        <IonItem>
          <IonInput
            label="Tarifa ($ por kWh)"
            labelPlacement="floating"
            type="number"
            step="0.01"
            value={tariff}
            onIonInput={(e) => setTariff(parseFloat(e.detail.value!))}
            required
          />
        </IonItem>
      </IonList>
      <IonButton expand="block" type="submit" className="ion-margin-top">
        <IonIcon slot="start" icon={flashOutline} />
        Calcular
      </IonButton>
    </form>
  );
};

export default ApplianceForm;
