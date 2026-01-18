import { IonApp } from '@ionic/react'
import { IonReactRouter } from '@ionic/react-router'
import { Redirect, Route, Switch } from 'react-router-dom'
import { setupIonicReact } from '@ionic/react'

import SplashScreen from '../screens/SplashScreen'
import ConnectScreen from '../screens/ConnectScreen'
import TabsShell from '../screens/TabsShell'

setupIonicReact({})

const AppShell = () => {
  return (
    <IonApp>
      <IonReactRouter>
        <Switch>
          <Route path="/splash" component={SplashScreen} exact={true} />
          <Route path="/connect" component={ConnectScreen} exact={true} />
          <Route path="/app" component={TabsShell} />
          <Route path="/">
            <Redirect to="/splash" />
          </Route>
        </Switch>
      </IonReactRouter>
    </IonApp>
  )
}

export default AppShell
