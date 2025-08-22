import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import ToolCard from '@/components/toolCard';

const toolCards = [
  'Earnings Percentage',
  'Percentage of expenses',
  'Percentage of incomes',
];
export default function TabOneScreen() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>C</Text>
        <ToolCard />
      </View>

      {/* Balance */}
      <View style={styles.balanceContainer}>
        <Text style={styles.balanceLabel}>💰 Your balance</Text>
        <View style={styles.balanceBox}>
          <Text style={styles.balance}>€ 1.000.000.000</Text>
        </View>
      </View>

      {/* Expenses / Income */}
      <View style={styles.row}>
        <View style={styles.box}>
          <Text style={styles.boxTitle}>↓ Expenses</Text>
        </View>
        <View style={styles.box}>
          <Text style={styles.boxTitle}>↑ Income</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#1E62B7',
    padding: 20,
    borderBottomRightRadius: 15,
    borderBottomLeftRadius: 15,
    alignItems: 'center',
  },
  logo: {
    fontSize: 40,
    fontWeight: 'bold',
    color: 'orange',
    alignSelf: 'flex-start',
  },
  cardsContainer: {
    flexDirection: 'row',
    marginTop: 20,
  },
  card: {
    width: 60,
    height: 60,
    backgroundColor: '#6EC1E4',
    marginHorizontal: 5,
    borderRadius: 10,
  },
  balanceContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  balanceLabel: {
    fontSize: 14,
    color: '#444',
  },
  balanceBox: {
    backgroundColor: '#E0F3FF',
    padding: 10,
    borderRadius: 8,
    marginTop: 5,
  },
  balance: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 30,
  },
  box: {
    backgroundColor: '#E5E5E5',
    width: 120,
    height: 100,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  boxTitle: {
    fontSize: 16,
    fontWeight: '500',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#1E62B7',
    paddingVertical: 15,
    position: 'absolute',
    bottom: 0,
    width: '100%',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
});
