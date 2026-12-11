/**
 * Configuración de Firebase.
 *
 * 1. Crea un proyecto en https://console.firebase.google.com
 * 2. Agrega una app web y copia los valores del objeto `firebaseConfig`.
 * 3. Reemplaza los valores "REPLACE_..." y listo: el formulario y el contenido
 *    dinámico se activan automáticamente.
 *
 * Mientras los valores sigan siendo "REPLACE_...", la app funciona en modo
 * local: usa los datos de `portfolio.data.ts` y el formulario abre el correo.
 */
export const firebaseConfig = {
  apiKey: 'REPLACE_WITH_YOUR_API_KEY',
  authDomain: 'REPLACE_WITH_YOUR_PROJECT.firebaseapp.com',
  projectId: 'REPLACE_WITH_YOUR_PROJECT',
  storageBucket: 'REPLACE_WITH_YOUR_PROJECT.firebasestorage.app',
  messagingSenderId: 'REPLACE_WITH_YOUR_SENDER_ID',
  appId: 'REPLACE_WITH_YOUR_APP_ID',
};

export const isFirebaseConfigured = !firebaseConfig.apiKey.startsWith('REPLACE_');
