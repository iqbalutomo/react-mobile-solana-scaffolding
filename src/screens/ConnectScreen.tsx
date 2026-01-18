import { IonButton, IonContent, IonPage } from '@ionic/react';

const ConnectScreen = () => {
  return (
    <IonPage>
      <IonContent
        scrollY={false}
        className="ion-padding bg-slate-950 text-white"
      >
        <div className="flex h-full flex-col items-center justify-center px-6">
          <div className="w-full max-w-sm">
            <div className="text-center">
              <h1 className="text-2xl font-semibold tracking-tight">
                Connect your wallet
              </h1>
              <p className="mt-2 text-sm text-slate-400">
                For now this button only navigates into the app shell.
              </p>
            </div>
            <div className="mt-10 flex justify-center">
              <div className="w-full max-w-xs">
                <IonButton
                  expand="block"
                  color="dark"
                  size="large"
                  className="w-full"
                  routerLink="/app/home"
                >
                  Connect wallet
                </IonButton>
              </div>
            </div>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default ConnectScreen;
