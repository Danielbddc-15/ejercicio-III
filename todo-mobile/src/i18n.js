import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import AsyncStorage from '@react-native-async-storage/async-storage'

// Importar archivos de traducción
import es from './locales/es.json'
import en from './locales/en.json'
import pt from './locales/pt.json'

// Configuración de i18n para React Native
i18n
  .use(initReactI18next)
  .init({
    debug: true, // Activar para debugging
    
    // Idiomas disponibles
    resources: {
      es: { translation: es },
      en: { translation: en },
      pt: { translation: pt }
    },
    
    // Idioma por defecto
    fallbackLng: 'es',
    lng: 'es', // Idioma inicial
    
    // Interpolación
    interpolation: {
      escapeValue: false // React Native ya maneja el escape
    },
    
    // Configuración adicional
    react: {
      useSuspense: false // Evita problemas con Suspense en React Native
    }
  })

// Función helper para cargar idioma guardado
export const loadSavedLanguage = async () => {
  try {
    const savedLanguage = await AsyncStorage.getItem('i18nextLng')
    if (savedLanguage && ['es', 'en', 'pt'].includes(savedLanguage)) {
      await i18n.changeLanguage(savedLanguage)
    }
  } catch (error) {
    console.log('Error loading saved language:', error)
  }
}

// Función helper para guardar idioma
export const saveLanguage = async (language) => {
  try {
    await AsyncStorage.setItem('i18nextLng', language)
    await i18n.changeLanguage(language)
    console.log('Language changed to:', language)
  } catch (error) {
    console.log('Error saving language:', error)
  }
}

export default i18n