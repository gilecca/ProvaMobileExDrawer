import { createDrawerNavigator } from '@react-navigation/drawer';
import { CatalogoScreen } from '../screens/CatalogoScreen';
import { DetalhesScreen } from '../screens/DetalhesScreen';

export type Produto = {
  id: string;
  nome: string;
  preco: string;
  imagem: string;
  detalhes: string;
}


export type DrawerParamList = {
  Catalogo: undefined;
  Detalhes: { produto: Produto };
};

const Drawer = createDrawerNavigator<DrawerParamList>();

export function NavegacaoDrawer() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="Catalogo" component={CatalogoScreen} />
      <Drawer.Screen
        name="Detalhes"
        component={DetalhesScreen}
      />
    </Drawer.Navigator>
  );
}