import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

// Importar archivos de traducción
import es from './locales/es.json'
import en from './locales/en.json'
import pt from './locales/pt.json'

// Configuración de i18n
i18n
  .use(LanguageDetector) // Detecta automáticamente el idioma del navegador
  .use(initReactI18next) // Conecta con React
  .init({
    debug: false, // Cambiar a true para debugging
    
    // Idiomas disponibles
    resources: {
      es: { translation: es },
      en: { translation: en },
      pt: { translation: pt }
    },
    
    // Idioma por defecto
    fallbackLng: 'es',
    
    // Configuración del detector de idioma
    detection: {
      // Orden de prioridad para detectar idioma
      order: [
        'localStorage',     // 1. Preferencia guardada
        'navigator',        // 2. Idioma del navegador
        'htmlTag',         // 3. Tag HTML
        'path',            // 4. Ruta URL
        'subdomain'        // 5. Subdominio
      ],
      
      // Donde guardar la preferencia de idioma
      caches: ['localStorage'],
      
      // Key para localStorage
      lookupLocalStorage: 'i18nextLng',
      
      // Mapeo de códigos de idioma
      lookupFromPathIndex: 0,
      lookupFromSubdomainIndex: 0,
    },
    
    // Interpolación
    interpolation: {
      escapeValue: false // React ya maneja el escape
    },
    
    // Configuración adicional
    react: {
      useSuspense: false // Evita problemas con Suspense
    }
  })

export default i18n