import { IonButton, IonCard, IonContent, IonHeader, IonImg, IonInput, IonItem, IonLabel, IonPage, IonText, IonTitle, IonToolbar } from '@ionic/react';
import ExploreContainer from '../components/ExploreContainer';
import './Home.css';

const Home: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Blank</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <div className="bg-green-100 text-green-900 border border-green-300 p-4 rounded-lg font-bold">
          Tarea completada con éxito
        </div>

        <IonButton className="part-native:rounded-full text-white text-xs part-native:px-5 part-native:py-2 part-native:hover:bg-blue-900 part-native:active:scale-95" style={{textTransform: 'none'}}>
          Confirmar Pago
        </IonButton>

        <IonCard className="flex flex-row shadow border border-gray-200 m-0 mt-1 mb-1 pt-2 pb-3">
          <IonItem lines='none' className='part-native:p-0 part-native:pl-4 border-none'>
            <div className='flex w-12 h-12 bg-gray-400 text-white rounded-full items-center justify-center font-bold'>
              <IonText>ER</IonText>
            </div>
          </IonItem>
          <IonItem lines='none' className='flex part-native:flex-col items-start part-native:p-0 border-none'>
            <IonTitle className='p-0 m-0 font-semibold text-base !leading-none'>Erick Ramos</IonTitle>
            <IonText className='p-0 text-xs font-light text-gray-500'>Estudiante</IonText>
          </IonItem>
        </IonCard>

        <IonText className='bg-yellow-100 text-xs px-2 py-1 rounded-full text-amber-900'>PENDIENTE</IonText>

        <IonInput type='search' className='mt-2 bg-gray-100 text-sm !pl-5 rounded-lg' placeholder='Buscar...'></IonInput>

        <div className='flex flex-row items-end pt-2'>
          <IonText className='text-sm text-gray-400'>$</IonText>
          <IonText className='text-4xl font-bold'>99</IonText>
          <IonText className='text-sm text-gray-400'>/mes</IonText>
        </div>

        <IonTitle className='text-2xl font-bold text-center'>Mi aplicación</IonTitle>

        <IonCard className='justify-center items-center ml-20 mr-20 rounded-lg'>
          <IonItem className='flex part-native:flex-col items-start'>
            <IonText className='text-blue-600 font-semibold text-lg pb-1 pt-4 pl-2'>Hola</IonText>
            <IonText className='text-gray-500 font-light text-sm pb-2 pl-2'>Esta es una tarjeta simple</IonText>
            <IonButton className='text-normal font-bold part-native:bg-green-500 w-[90%] mx-auto pb-4 part-native:py-3' style={{textTransform: 'none'}}>Empezar</IonButton>
          </IonItem>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Home;
