import React from 'react'
import {
  View,
  Text,
  StyleSheet
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useTranslation } from 'react-i18next'

const StatsCard = ({ todos }) => {
  const { t } = useTranslation()
  const total = todos.length
  const completed = todos.filter(todo => todo.completed).length
  const pending = total - completed

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('statisticsTitle')}</Text>
      
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <View style={[styles.statIcon, styles.totalIcon]}>
            <Ionicons name="list" size={24} color="#3b82f6" />
          </View>
          <Text style={styles.statNumber}>{total}</Text>
          <Text style={styles.statLabel}>{t('statsTotal').toUpperCase()}</Text>
        </View>
        
        <View style={styles.statItem}>
          <View style={[styles.statIcon, styles.pendingIcon]}>
            <Ionicons name="time" size={24} color="#f59e0b" />
          </View>
          <Text style={styles.statNumber}>{pending}</Text>
          <Text style={styles.statLabel}>{t('statsPending').toUpperCase()}</Text>
        </View>
        
        <View style={styles.statItem}>
          <View style={[styles.statIcon, styles.completedIcon]}>
            <Ionicons name="checkmark-circle" size={24} color="#10b981" />
          </View>
          <Text style={styles.statNumber}>{completed}</Text>
          <Text style={styles.statLabel}>{t('statsCompleted').toUpperCase()}</Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    margin: 16,
    elevation: 2,
    // Para React Native Web, usar boxShadow
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 16,
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  totalIcon: {
    backgroundColor: '#eff6ff',
  },
  pendingIcon: {
    backgroundColor: '#fffbeb',
  },
  completedIcon: {
    backgroundColor: '#ecfdf5',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
})

export default StatsCard