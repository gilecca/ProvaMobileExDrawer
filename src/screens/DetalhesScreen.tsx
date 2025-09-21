import React from 'react';
import { View, Text, Image, StyleSheet, Button } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StackParamList } from '../navigations/NavegacaoStack';

// 3. Redefina as Props
type Props = NativeStackScreenProps<StackParamList, 'Detalhes'>;

export function DetalhesScreen({ route, navigation }: Props) {

  const { produto } = route.params;

  return (
    <View style={styles.container}>
      <Image source={{ uri: produto.imagem }} style={styles.imagem} />
      <Text style={styles.nome}>{produto.nome}</Text>
      <Text style={styles.preco}>{produto.preco}</Text>
      <Text style={styles.detalhes}>{produto.detalhes}</Text>
      <Button title="Voltar para o Catálogo" onPress={() => navigation.navigate('Catalogo')} />
    </View>
  );
}
// Estilos continuam os mesmos...
const styles = StyleSheet.create({
    container: { flex: 1, alignItems: 'center', padding: 20 },
    imagem: { width: 200, height: 200, borderRadius: 8, marginBottom: 20 },
    nome: { fontSize: 24, fontWeight: 'bold', textAlign: 'center' },
    preco: { fontSize: 20, color: 'green', marginVertical: 10 },
    detalhes: { fontSize: 16, textAlign: 'center', color: '#666', marginBottom: 20 },
});