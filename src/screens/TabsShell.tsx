import {
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
} from '@ionic/react'
import { Redirect, Route, Switch } from 'react-router-dom'
import {
  homeOutline,
  compassOutline,
  pulseOutline,
  walletOutline,
  settingsOutline,
} from 'ionicons/icons'

import HomeScreen from './tabs/HomeScreen'
import ExploreScreen from './tabs/ExploreScreen'
import ActivityScreen from './tabs/ActivityScreen'
import PortfolioScreen from './tabs/PortfolioScreen'
import SettingsScreen from './tabs/SettingsScreen'

const TabsShell = () => {
  return (
    <IonTabs>
      <IonRouterOutlet>
        <Switch>
          <Route path="/app/home" component={HomeScreen} exact={true} />
          <Route path="/app/explore" component={ExploreScreen} exact={true} />
          <Route path="/app/activity" component={ActivityScreen} exact={true} />
          <Route
            path="/app/portfolio"
            component={PortfolioScreen}
            exact={true}
          />
          <Route path="/app/settings" component={SettingsScreen} exact={true} />
          <Route path="/app" exact={true}>
            <Redirect to="/app/home" />
          </Route>
        </Switch>
      </IonRouterOutlet>
      <IonTabBar slot="bottom">
        <IonTabButton tab="home" href="/app/home">
          <IonIcon icon={homeOutline} />
          <IonLabel>Home</IonLabel>
        </IonTabButton>
        <IonTabButton tab="explore" href="/app/explore">
          <IonIcon icon={compassOutline} />
          <IonLabel>Explore</IonLabel>
        </IonTabButton>
        <IonTabButton tab="activity" href="/app/activity">
          <IonIcon icon={pulseOutline} />
          <IonLabel>Activity</IonLabel>
        </IonTabButton>
        <IonTabButton tab="portfolio" href="/app/portfolio">
          <IonIcon icon={walletOutline} />
          <IonLabel>Portfolio</IonLabel>
        </IonTabButton>
        <IonTabButton tab="settings" href="/app/settings">
          <IonIcon icon={settingsOutline} />
          <IonLabel>Settings</IonLabel>
        </IonTabButton>
      </IonTabBar>
    </IonTabs>
  )
}

export default TabsShell
