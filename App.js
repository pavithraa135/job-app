import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

import Login from './screens/Login';
import Dashboard from './screens/Dashboard';
import Profile from './screens/Profile';
import AppliedJobs from './screens/AppliedJobs';
import JobDetails from './screens/JobDetails';
import CustomDrawer from './components/CustomDrawer';

const Drawer = createDrawerNavigator();

function DrawerScreens({ user, logout }) {

  const [appliedJobs, setAppliedJobs] = useState([]);

  return (
    <Drawer.Navigator
      drawerContent={(props) => (
        <CustomDrawer
          {...props}
          user={user}
          name="Pavithraa"
          logout={logout}
        />
      )}
    >

      <Drawer.Screen name="Dashboard">
        {(props) => (
          <Dashboard
            {...props}
            user={user}
            applyJob={(job) => setAppliedJobs((prev) => [...prev, job])}
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen name="JobDetails">
        {(props) => (
          <JobDetails
            {...props}
            applyJob={(job) => setAppliedJobs((prev) => [...prev, job])}
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen name="AppliedJobs">
        {(props) => <AppliedJobs {...props} jobs={appliedJobs} />}
      </Drawer.Screen>

      <Drawer.Screen name="Profile">
        {(props) => <Profile {...props} user={user} />}
      </Drawer.Screen>

      <Drawer.Screen
        name="Logout"
        component={() => null}
        listeners={{
          focus: () => logout()
        }}
      />

    </Drawer.Navigator>
  );
}

export default function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState("");

  return (
    <NavigationContainer>
      {isLoggedIn ? (
        <DrawerScreens user={user} logout={() => setIsLoggedIn(false)} />
      ) : (
        <Login
          onLogin={(username) => {
            setUser(username);
            setIsLoggedIn(true);
          }}
        />
      )}
    </NavigationContainer>
  );
}