import React from 'react'
import { View, Text, Pressable, StyleSheet, Platform } from 'react-native'
import { useTranslation } from 'react-i18next'
import { saveLanguage } from '../i18n'

const LanguageSelector = () => {
  const { t, i18n } = useTranslation()
  
  const languages = [
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'pt', name: 'Português', flag: '🇧🇷' }
  ]
  
  const changeLanguage = (langCode) => {
    saveLanguage(langCode)
  }
  
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('language')}</Text>
      <View style={styles.languageButtons}>
        {languages.map((lang) => (
          <Pressable
            key={lang.code}
            style={[
              styles.languageButton,
              i18n.language === lang.code && styles.activeLanguage
            ]}
            onPress={() => changeLanguage(lang.code)}
          >
            <Text style={styles.flag}>{lang.flag}</Text>
            <Text style={[
              styles.languageName,
              i18n.language === lang.code && styles.activeLanguageName
            ]}>
              {lang.name}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 16,
    marginVertical: 10,
    borderRadius: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
      web: {
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
      },
    }),
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
    textAlign: 'center'
  },
  languageButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    gap: 8
  },
  languageButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    backgroundColor: '#f9f9f9'
  },
  activeLanguage: {
    borderColor: '#007AFF',
    backgroundColor: '#007AFF'
  },
  flag: {
    fontSize: 24,
    marginBottom: 4
  },
  languageName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666'
  },
  activeLanguageName: {
    color: '#fff',
    fontWeight: '600'
  }
})

export default LanguageSelector