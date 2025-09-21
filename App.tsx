import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { NavegacaoDrawer } from './src/navigations/NavegacaoDrawer';

export default function App() {
  return (
    <NavigationContainer>
      <NavegacaoDrawer />
    </NavigationContainer>
  );
}