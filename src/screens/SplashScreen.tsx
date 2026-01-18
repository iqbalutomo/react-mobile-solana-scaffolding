import { useEffect, useState } from 'react';
import { IonContent, IonPage } from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import splashAnimation from '../assets/lotties/splash.lottie';

const SplashScreen = () => {
  const history = useHistory();
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const enterDuration = 1500;
    const exitDuration = 350;

    const exitTimeoutId = window.setTimeout(() => {
      setIsExiting(true);

      const navigateTimeoutId = window.setTimeout(() => {
        history.replace('/connect');
      }, exitDuration);

      return () => {
        window.clearTimeout(navigateTimeoutId);
      };
    }, enterDuration);

    return () => {
      window.clearTimeout(exitTimeoutId);
    };
  }, [history]);

  return (
    <IonPage>
      <IonContent className="bg-slate-950 text-white">
        <div
          className={`splash-logo flex h-full w-full max-w-md items-center justify-center px-6${
            isExiting ? ' splash-exit' : ''
          }`}
        >
          <DotLottieReact
            src={splashAnimation}
            loop
            autoplay
            style={{ width: '100%', height: '100%' }}
          />
        </div>
      </IonContent>
    </IonPage>
  );
};

export default SplashScreen;
