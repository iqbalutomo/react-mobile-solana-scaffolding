import {
  IonContent,
  IonHeader,
  IonButton,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/react'
import { useHistory } from 'react-router-dom'

const SettingsScreen = () => {
  const history = useHistory()

  const handleLogout = () => {
    history.replace('/splash')
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Settings</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <div className="mt-10 flex justify-center">
          <div className="w-full max-w-xs">
            <IonButton
              expand="block"
              color="medium"
              fill="outline"
              onClick={handleLogout}
            >
              Log out
            </IonButton>
          </div>
        </div>
      </IonContent>
    </IonPage>
  )
}

export default SettingsScreen
