# RichLife – cambios para aplicar a mano en archivos grandes

Los archivos de esta carpeta (`app/`, `src/`) **reemplazan** a los de tu repo, con la misma ruta.
Los cambios de abajo son pequeños y van sobre archivos que no quise reescribir enteros.

---
## 1. `src/context/CurrencyContext.tsx` (moneda con formato del idioma)

Arriba: `import { useLanguage } from "./LanguageContext";`
Dentro de `CurrencyProvider`, antes de `formatCurrency`: `const { locale } = useLanguage();`

```tsx
const formatCurrency = (amount: number) => {
  try {
    return new Intl.NumberFormat(locale, { style: "currency", currency }).format(amount);
  } catch {
    return `${amount.toFixed(2)} ${currency}`;
  }
};
```

---
## 2. Deslizar entre secciones (5 pantallas de `app/(tabs)/`)

En cada una: `import SwipeTabs from "../../src/components/SwipeTabs";`
y envolver el `return` principal:

```tsx
return (
  <SwipeTabs>
    <BackgroundImage ...>   {/* lo que ya tenías */}
      ...
    </BackgroundImage>
  </SwipeTabs>
);
```
- `index.tsx`, `goalView.tsx`, `wisdomView.tsx`, `systemView.tsx`: envolver el `<BackgroundImage>` final.
- `transView.tsx`: envolver el `<View style={[styles.container...]}>` raíz.

---
## 3. `app/(tabs)/index.tsx` (Inicio)

```tsx
// ❌ {formatCurrency(credit.monthlyPayment)}/mois
{formatCurrency(credit.monthlyPayment)}{t.goals.perMonth}
```
Ruta rota (el `.tsx` y la ruta relativa no funcionan):
```tsx
// ❌ router.push("./goalView.tsx?tab=dreams")
router.push({ pathname: "/goalView", params: { tab: "dreams" } });
router.push({ pathname: "/goalView", params: { tab: "goals" } });
```

## 4. `app/(tabs)/goalView.tsx` (Objetivos)

```tsx
const { formatCurrency, currency, getCurrencyInfo } = useCurrency();
const symbol = getCurrencyInfo(currency).symbol;
```
- Los 4 placeholders `(€)` → `` `${t.goals.targetAmount} (${symbol})` `` y `` `${t.goals.alreadySaved} (${symbol})` ``, y el de ahorro mensual.
- Botones rápidos: `{amount}€` → `{formatCurrency(amount)}`.
- `formatProjection`: `parts.join(" et ")` → `parts.join(` ${t.goals.and} `)`.
- Que el parámetro `tab` también funcione si la pantalla ya estaba abierta:
```tsx
const tabParam = params.tab as string | undefined;
useEffect(() => { if (tabParam) setActiveTab(tabParam); }, [tabParam]);
```
(añadir `useEffect` al import de react).

## 5. `app/(tabs)/transView.tsx` (Transacciones)

```tsx
const { t, locale } = useLanguage();
...
date.toLocaleDateString(locale, { month: "long", year: "numeric" })   // en formatMonthYear y getSections
```
(reemplazar los dos `"fr-FR"`).

## 6. `app/(tabs)/systemView.tsx` (Sistema)

```tsx
Alert.alert("✅", t.system.notificationsOn);
Alert.alert("🔕", t.system.notificationsOff);
```
Además, mover `const { areNotificationsEnabled, ... } = useDailyReminder();` **arriba**, antes del `useEffect` que lo usa, y borrar los imports/comentarios sin usar (`translations`).
Modales (`Modal`): agregar `statusBarTranslucent navigationBarTranslucent` y usar
`const insets = useSafeAreaInsets();` → en `modalListContent` y el contenedor: `paddingBottom: insets.bottom + 16`.
Lo mismo en el modal de créditos de `index.tsx` (`modalContent`).

## 7. `src/components/WeeklySummarySettings.tsx`

Borrar la constante `DAYS`; dentro del componente:
```tsx
const { t } = useLanguage();           // ya está importado, solo des-comentar
const DAYS = t.weekly.days.map((label, value) => ({ value, label }));
const HOURS = Array.from({ length: 24 }, (_, i) => ({ value: i, label: String(i).padStart(2, "0") }));
const MINUTES = Array.from({ length: 60 }, (_, i) => ({ value: i, label: String(i).padStart(2, "0") }));
```
(mover `HOURS`/`MINUTES` dentro del componente o dejarlos arriba, ya no dependen del idioma). Textos:

| Antes | Ahora |
|---|---|
| `Résumé hebdomadaire` | `{t.weekly.title}` |
| `Activer le résumé` | `{t.weekly.enable}` |
| `Reçois un récapitulatif…` | `{t.weekly.enableDesc}` |
| `{getDayLabel(selectedDay)} à {selectedHour}h{mm}` | `` `${getDayLabel(selectedDay)} ${t.weekly.at} ${hh}:${mm}` `` |
| `Envoyer un résumé de test` | `{t.weekly.sendTest}` |
| `Choisir le jour et l&apos;heure` | `{t.weekly.pickerTitle}` |
| `Jour` / `Heure` / `Minute` | `{t.weekly.day}` / `{t.weekly.hour}` / `{t.weekly.minute}` |
| `Annuler` / `Enregistrer` | `{t.common.cancel}` / `{t.common.save}` |
| 4 `Alert.alert` | `t.weekly.enabledAlert`, `disabledAlert`, `updatedAlert`, `testSent` |
| `getDayLabel` fallback `"Samedi"` | `t.weekly.days[6]` |

## 8. `src/hooks/useDailyReminder.ts` (notificaciones en tu idioma + bug de cancelación)

```ts
import { useLanguage } from "../context/LanguageContext";
import { interpolate } from "../constants/translations.extra";
...
const { t, language } = useLanguage();
const DAILY_ID = "daily-reminder";
const WEEKLY_ID = "weekly-summary";
```
- `sendReminder`: usar `t.notifications.addTitle` / `interpolate(t.notifications.addBody, { budget: formatCurrency(budgetData.dailyBudget) })` y `trackTitle` / `interpolate(t.notifications.trackBody, { budget: ..., days: budgetData.remainingDays })`.
- `scheduleDailyReminder`: título/cuerpo con `t.notifications.reminderTitle/reminderBody`.
- `scheduleWeeklySummary`: `weeklyTitle/weeklyBody`. `sendWeeklySummaryNow`: `weeklyNowTitle` + `interpolate(t.notifications.weeklyNowBody, { income, expenses, savings })` (ya formateados con `formatCurrency`).
- Canal Android: `name: t.notifications.channelName`.

**Bug importante:** hoy `scheduleDailyReminder` y `cancelWeeklySummary` llaman a `cancelAllScheduledNotificationsAsync()`, así que activar el recordatorio diario **borra el resumen semanal** (y al revés). Solución, usando identificadores:
```ts
// scheduleDailyReminder
await Notifications.cancelScheduledNotificationAsync(DAILY_ID).catch(() => {});
await Notifications.scheduleNotificationAsync({ identifier: DAILY_ID, content: {...}, trigger });

// scheduleWeeklySummary
await Notifications.cancelScheduledNotificationAsync(WEEKLY_ID).catch(() => {});
await Notifications.scheduleNotificationAsync({ identifier: WEEKLY_ID, content: {...}, trigger });

// setNotificationsEnabled(false)  → cancelScheduledNotificationAsync(DAILY_ID)
// cancelWeeklySummary()           → cancelScheduledNotificationAsync(WEEKLY_ID)   (y borrar el re-armado del diario)
```
Reprogramar al cambiar de idioma (las notificaciones ya programadas guardan el texto viejo):
```ts
useEffect(() => {
  (async () => {
    if (await areNotificationsEnabled()) await scheduleDailyReminder();
    if (await getWeeklySummaryEnabled()) await scheduleWeeklySummary();
  })();
}, [language]);
```

## 9. `app/(tabs)/wisdomView.tsx` (Sabiduría) – filtros que se rompen al cambiar idioma

La categoría/etiqueta elegida se guarda con el texto traducido; al cambiar de idioma ya no coincide y la lista queda vacía.
```tsx
const { t, language } = useLanguage();
useEffect(() => { setSelectedCategory("all"); setSelectedTag(null); }, [language]);
```

## 10. `src/constants/translations.ts`

- FR `system.title: "Time is limited"` → `"Le temps est limité"` (EN queda igual).
- FR `wisdom.investmentAdvice1` → `"Vends toujours ta pire action en premier"`.
- FR `wisdom.mindsetAdvice1` → `"Que tu croies pouvoir ou non, tu as raison"`.
- Borrar los ~600 renglones comentados del principio (están duplicados). Haz lo mismo con los bloques comentados de `index.tsx`, `goalView.tsx`, `transView.tsx`, `wisdomView.tsx`, `_layout.tsx`, `BackgroundImage.tsx`, etc.: con Git no se pierde nada.

## 11. `src/constants/categories.js`
No hace falta tocarlo: los nombres ahora salen de `t.txCategories[id]` (el `name` queda de respaldo).
