import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import SplashScreen from './src/komponen/SplashScreen';
import Home from './src/komponen/Home';
import Tentang from './src/komponen/Tentang';
import Diagnosa from './src/komponen/Diagnosa';
import Macam from './src/tampilan/Data';
import Infos from './src/komponen/Info';
import Menu from './src/komponen/Menu';
import Bb from './bb';
import AkunBaru from './src/komponen/AkunBaru';
const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="SplashScreen"
        screenOptions={{headerShown: false}}>
        <Stack.Screen name="SplashScreen" component={SplashScreen} />
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Diagnosa" component={Diagnosa} />
        <Stack.Screen name="About" component={Macam} />
        <Stack.Screen name="Tentang" component={Tentang} />
        <Stack.Screen name="Infos" component={Infos} />
        <Stack.Screen name="Menu" component={Menu} />
        <Stack.Screen name="bb" component={Bb} />
        <Stack.Screen name='AkunBaru' component={AkunBaru}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
