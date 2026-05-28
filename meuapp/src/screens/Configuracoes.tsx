import { View, Text, Button, StyleSheet } from 'react-native';

export default function Configuracoes({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Tela Configurações</Text>

      <Button
        title="Voltar para Home"
        onPress={() => navigation.navigate('Home')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  text: {
    fontSize: 24,
    marginBottom: 20,
  },
});