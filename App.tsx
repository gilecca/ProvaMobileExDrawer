import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { NavegacaoStack } from './src/navigations/NavegacaoStack';

export default function App() {
  return (
    <NavigationContainer>
      <NavegacaoStack />
    </NavigationContainer>
  );
}