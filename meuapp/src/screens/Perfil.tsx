import { View, Text, Button, StyleSheet } from 'react-native';

export default function Perfil({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Tela Perfil</Text>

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