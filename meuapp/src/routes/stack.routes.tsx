import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from '../screens/Home';
import Perfil from '../screens/Perfil';
import Configuracoes from '../screens/Configuracoes';

const Stack = createNativeStackNavigator();

export default function Routes() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Perfil" component={Perfil} />
        <Stack.Screen
          name="Configuracoes"
          component={Configuracoes}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}