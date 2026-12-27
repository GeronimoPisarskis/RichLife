# RichLife — Guía final para Google Play Store

1. **Variables de entorno (.env / EAS Secrets)**
   - Configurá `EXPO_PUBLIC_SUPABASE_URL` y `EXPO_PUBLIC_SUPABASE_ANON_KEY`.
2. **Base de datos en Supabase**
   - Ejecutá `supabase_schema.sql` en el SQL Editor (crea `profiles`, `transactions`, `dreams`, `goals`, `credits`, RLS y `delete_user_account()`).
   - Activá Google OAuth en *Authentication → Providers → Google*.
3. **Cuenta, cierre de sesión y eliminación**
   - En la pestaña **Sistema** (`systemView.tsx`) tenés Iniciar sesión / Crear cuenta, Cerrar sesión y Eliminar cuenta permanentemente.
4. **Build de producción para Play Store (AAB)**
   - `npx eas-cli build --platform android --profile production`
5. **Monetización futura**
   - Integrá Google AdMob (`react-native-google-mobile-ads`) con consentimiento GDPR/UMP o un plan Pro con RevenueCat / Google Play Billing.
