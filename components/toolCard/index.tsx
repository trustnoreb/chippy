import { Text, View, StyleSheet } from 'react-native';

function ToolCard() {
  return (
    <View style={styles.container}>
      <Text>Ciao</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#6ECFFF',
    boxShadow: 'box-shadow: rgba(0, 0, 0, 0.1) 0px 4px 12px',
    borderRadius: 5,
  },
});

export default ToolCard;
