import { View, Text, Button, StyleSheet } from 'react-native';

export default function Home({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Tela Home</Text>

      <Button
        title="Ir para Perfil"
        onPress={() => navigation.navigate('Perfil')}
      />

      <Button
        title="Ir para Configurações"
        onPress={() => navigation.navigate('Configuracoes')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },

  text: {
    fontSize: 24,
    marginBottom: 20,
  },
});