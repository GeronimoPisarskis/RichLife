// src/constants/translations.extra.ts
// Textos que antes estaban escritos "a mano" en las pantallas.
// Se fusionan con translations.ts en LanguageContext → no hay que tocar ese archivo enorme.
import type { Language } from "./translations";

const fr = {
  common: {
    description: "Description",
    date: "Date",
    type: "Type",
    invalidAmount: "Montant invalide",
  },
  txCategories: {
    food: "Alimentation",
    transport: "Transport",
    shopping: "Shopping",
    entertainment: "Loisirs",
    bills: "Factures",
    health: "Santé",
    education: "Éducation",
    salary: "Salaire",
    other: "Autre",
  },
  transactions: {
    typeIncome: "Revenu",
    typeExpense: "Dépense",
    details: "Détails",
    notFound: "Transaction non trouvée",
    descriptionPlaceholder: "Ex : Courses, Salaire...",
  },
  goals: { and: "et" },
  system: {
    notificationsOn: "Notifications activées ! Vous recevrez un rappel chaque jour à 19h.",
    notificationsOff: "Notifications désactivées.",
  },
  weekly: {
    title: "Résumé hebdomadaire",
    enable: "Activer le résumé",
    enableDesc: "Reçois un récapitulatif de tes finances chaque semaine",
    pickerTitle: "Choisir le jour et l'heure",
    day: "Jour",
    hour: "Heure",
    minute: "Minute",
    at: "à",
    sendTest: "Envoyer un résumé de test",
    enabledAlert: "Résumé hebdomadaire activé ! Vous recevrez un résumé chaque semaine.",
    disabledAlert: "Résumé hebdomadaire désactivé.",
    updatedAlert: "Planning du résumé hebdomadaire mis à jour !",
    testSent: "Un résumé de test a été envoyé !",
    days: ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"],
  },
  notifications: {
    channelName: "Rappel quotidien",
    addTitle: "📝 Ajoutez vos transactions",
    addBody: "Vous n'avez rien saisi aujourd'hui. Votre budget quotidien est de {budget}. Prenez 2 minutes pour suivre vos dépenses !",
    trackTitle: "💰 Suivi de votre budget",
    trackBody: "Budget mensuel restant : {budget} ({days} jours). Vous êtes sur la bonne voie !",
    reminderTitle: "💡 Votre rappel financier",
    reminderBody: "Ouvrez l'application pour voir votre budget et vos objectifs.",
    weeklyTitle: "📊 Résumé hebdomadaire",
    weeklyBody: "Votre rapport financier de la semaine est prêt ! Ouvrez l'application pour le consulter.",
    weeklyNowTitle: "📊 Résumé de la semaine",
    weeklyNowBody: "Revenus : {income} | Dépenses : {expenses} | Économies : {savings}",
  },
  auth: {
    signInTitle: "Connectez-vous",
    signUpTitle: "Créez un compte",
    email: "Email",
    password: "Mot de passe",
    signInButton: "Se connecter",
    signUpButton: "S'inscrire",
    haveAccount: "Déjà un compte ? Se connecter",
    noAccount: "Pas encore de compte ? S'inscrire",
    fillFields: "Veuillez remplir tous les champs",
    confirmEmail: "Vérifiez votre boîte mail pour confirmer votre adresse, puis connectez-vous.",
  },
};

export type ExtraTranslation = typeof fr;

const en: ExtraTranslation = {
  common: { description: "Description", date: "Date", type: "Type", invalidAmount: "Invalid amount" },
  txCategories: {
    food: "Food", transport: "Transport", shopping: "Shopping", entertainment: "Leisure",
    bills: "Bills", health: "Health", education: "Education", salary: "Salary", other: "Other",
  },
  transactions: {
    typeIncome: "Income", typeExpense: "Expense", details: "Details",
    notFound: "Transaction not found", descriptionPlaceholder: "E.g. Groceries, Salary...",
  },
  goals: { and: "and" },
  system: {
    notificationsOn: "Notifications enabled! You'll get a reminder every day at 7 PM.",
    notificationsOff: "Notifications disabled.",
  },
  weekly: {
    title: "Weekly summary",
    enable: "Enable summary",
    enableDesc: "Get a recap of your finances every week",
    pickerTitle: "Choose day and time",
    day: "Day", hour: "Hour", minute: "Minute", at: "at",
    sendTest: "Send a test summary",
    enabledAlert: "Weekly summary enabled! You'll receive a summary every week.",
    disabledAlert: "Weekly summary disabled.",
    updatedAlert: "Weekly summary schedule updated!",
    testSent: "A test summary has been sent!",
    days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  },
  notifications: {
    channelName: "Daily reminder",
    addTitle: "📝 Add your transactions",
    addBody: "You haven't logged anything today. Your daily budget is {budget}. Take 2 minutes to track your spending!",
    trackTitle: "💰 Budget check-in",
    trackBody: "Remaining monthly budget: {budget} ({days} days). You're on the right track!",
    reminderTitle: "💡 Your financial reminder",
    reminderBody: "Open the app to see your budget and your goals.",
    weeklyTitle: "📊 Weekly summary",
    weeklyBody: "Your weekly financial report is ready! Open the app to see it.",
    weeklyNowTitle: "📊 This week's summary",
    weeklyNowBody: "Income: {income} | Expenses: {expenses} | Savings: {savings}",
  },
  auth: {
    signInTitle: "Sign in",
    signUpTitle: "Create an account",
    email: "Email",
    password: "Password",
    signInButton: "Sign in",
    signUpButton: "Sign up",
    haveAccount: "Already have an account? Sign in",
    noAccount: "No account yet? Sign up",
    fillFields: "Please fill in all fields",
    confirmEmail: "Check your inbox to confirm your email, then sign in.",
  },
};

const es: ExtraTranslation = {
  common: { description: "Descripción", date: "Fecha", type: "Tipo", invalidAmount: "Monto inválido" },
  txCategories: {
    food: "Alimentación", transport: "Transporte", shopping: "Compras", entertainment: "Ocio",
    bills: "Facturas", health: "Salud", education: "Educación", salary: "Salario", other: "Otro",
  },
  transactions: {
    typeIncome: "Ingreso", typeExpense: "Gasto", details: "Detalles",
    notFound: "Transacción no encontrada", descriptionPlaceholder: "Ej.: Supermercado, Sueldo...",
  },
  goals: { and: "y" },
  system: {
    notificationsOn: "¡Notificaciones activadas! Recibirás un recordatorio todos los días a las 19:00.",
    notificationsOff: "Notificaciones desactivadas.",
  },
  weekly: {
    title: "Resumen semanal",
    enable: "Activar el resumen",
    enableDesc: "Recibe un resumen de tus finanzas cada semana",
    pickerTitle: "Elegir día y hora",
    day: "Día", hour: "Hora", minute: "Minuto", at: "a las",
    sendTest: "Enviar un resumen de prueba",
    enabledAlert: "¡Resumen semanal activado! Recibirás un resumen cada semana.",
    disabledAlert: "Resumen semanal desactivado.",
    updatedAlert: "¡Horario del resumen semanal actualizado!",
    testSent: "¡Se envió un resumen de prueba!",
    days: ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"],
  },
  notifications: {
    channelName: "Recordatorio diario",
    addTitle: "📝 Añade tus transacciones",
    addBody: "Hoy no registraste nada. Tu presupuesto diario es de {budget}. ¡Dedica 2 minutos a seguir tus gastos!",
    trackTitle: "💰 Seguimiento de tu presupuesto",
    trackBody: "Presupuesto mensual restante: {budget} ({days} días). ¡Vas por buen camino!",
    reminderTitle: "💡 Tu recordatorio financiero",
    reminderBody: "Abre la aplicación para ver tu presupuesto y tus objetivos.",
    weeklyTitle: "📊 Resumen semanal",
    weeklyBody: "¡El informe financiero de tu semana está listo! Abre la aplicación para consultarlo.",
    weeklyNowTitle: "📊 Resumen de la semana",
    weeklyNowBody: "Ingresos: {income} | Gastos: {expenses} | Ahorros: {savings}",
  },
  auth: {
    signInTitle: "Inicia sesión",
    signUpTitle: "Crea una cuenta",
    email: "Correo electrónico",
    password: "Contraseña",
    signInButton: "Iniciar sesión",
    signUpButton: "Registrarse",
    haveAccount: "¿Ya tienes cuenta? Inicia sesión",
    noAccount: "¿No tienes cuenta? Regístrate",
    fillFields: "Completa todos los campos",
    confirmEmail: "Revisa tu correo para confirmar tu cuenta y luego inicia sesión.",
  },
};

const de: ExtraTranslation = {
  common: { description: "Beschreibung", date: "Datum", type: "Typ", invalidAmount: "Ungültiger Betrag" },
  txCategories: {
    food: "Lebensmittel", transport: "Transport", shopping: "Einkaufen", entertainment: "Freizeit",
    bills: "Rechnungen", health: "Gesundheit", education: "Bildung", salary: "Gehalt", other: "Sonstiges",
  },
  transactions: {
    typeIncome: "Einnahme", typeExpense: "Ausgabe", details: "Details",
    notFound: "Transaktion nicht gefunden", descriptionPlaceholder: "z. B. Einkauf, Gehalt...",
  },
  goals: { and: "und" },
  system: {
    notificationsOn: "Benachrichtigungen aktiviert! Du erhältst jeden Tag um 19 Uhr eine Erinnerung.",
    notificationsOff: "Benachrichtigungen deaktiviert.",
  },
  weekly: {
    title: "Wochenübersicht",
    enable: "Übersicht aktivieren",
    enableDesc: "Erhalte jede Woche eine Zusammenfassung deiner Finanzen",
    pickerTitle: "Tag und Uhrzeit wählen",
    day: "Tag", hour: "Stunde", minute: "Minute", at: "um",
    sendTest: "Test-Zusammenfassung senden",
    enabledAlert: "Wochenübersicht aktiviert! Du erhältst jede Woche eine Zusammenfassung.",
    disabledAlert: "Wochenübersicht deaktiviert.",
    updatedAlert: "Zeitplan der Wochenübersicht aktualisiert!",
    testSent: "Eine Test-Zusammenfassung wurde gesendet!",
    days: ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"],
  },
  notifications: {
    channelName: "Tägliche Erinnerung",
    addTitle: "📝 Trage deine Transaktionen ein",
    addBody: "Du hast heute nichts erfasst. Dein Tagesbudget beträgt {budget}. Nimm dir 2 Minuten, um deine Ausgaben zu verfolgen!",
    trackTitle: "💰 Budgetübersicht",
    trackBody: "Verbleibendes Monatsbudget: {budget} ({days} Tage). Du bist auf dem richtigen Weg!",
    reminderTitle: "💡 Deine Finanz-Erinnerung",
    reminderBody: "Öffne die App, um dein Budget und deine Ziele zu sehen.",
    weeklyTitle: "📊 Wochenübersicht",
    weeklyBody: "Dein Finanzbericht der Woche ist bereit! Öffne die App, um ihn anzusehen.",
    weeklyNowTitle: "📊 Übersicht der Woche",
    weeklyNowBody: "Einnahmen: {income} | Ausgaben: {expenses} | Ersparnisse: {savings}",
  },
  auth: {
    signInTitle: "Anmelden",
    signUpTitle: "Konto erstellen",
    email: "E-Mail",
    password: "Passwort",
    signInButton: "Anmelden",
    signUpButton: "Registrieren",
    haveAccount: "Schon ein Konto? Anmelden",
    noAccount: "Noch kein Konto? Registrieren",
    fillFields: "Bitte fülle alle Felder aus",
    confirmEmail: "Prüfe dein Postfach, um deine E-Mail zu bestätigen, und melde dich dann an.",
  },
};

const ru: ExtraTranslation = {
  common: { description: "Описание", date: "Дата", type: "Тип", invalidAmount: "Неверная сумма" },
  txCategories: {
    food: "Питание", transport: "Транспорт", shopping: "Покупки", entertainment: "Развлечения",
    bills: "Счета", health: "Здоровье", education: "Образование", salary: "Зарплата", other: "Другое",
  },
  transactions: {
    typeIncome: "Доход", typeExpense: "Расход", details: "Подробности",
    notFound: "Транзакция не найдена", descriptionPlaceholder: "Напр.: Продукты, Зарплата...",
  },
  goals: { and: "и" },
  system: {
    notificationsOn: "Уведомления включены! Вы будете получать напоминание каждый день в 19:00.",
    notificationsOff: "Уведомления отключены.",
  },
  weekly: {
    title: "Недельный отчёт",
    enable: "Включить отчёт",
    enableDesc: "Получайте сводку по финансам каждую неделю",
    pickerTitle: "Выберите день и время",
    day: "День", hour: "Час", minute: "Минута", at: "в",
    sendTest: "Отправить тестовый отчёт",
    enabledAlert: "Недельный отчёт включён! Вы будете получать сводку каждую неделю.",
    disabledAlert: "Недельный отчёт отключён.",
    updatedAlert: "Расписание недельного отчёта обновлено!",
    testSent: "Тестовый отчёт отправлен!",
    days: ["Воскресенье", "Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота"],
  },
  notifications: {
    channelName: "Ежедневное напоминание",
    addTitle: "📝 Добавьте свои транзакции",
    addBody: "Сегодня вы ничего не внесли. Ваш дневной бюджет — {budget}. Уделите 2 минуты учёту расходов!",
    trackTitle: "💰 Контроль бюджета",
    trackBody: "Остаток месячного бюджета: {budget} ({days} дн.). Вы на верном пути!",
    reminderTitle: "💡 Ваше финансовое напоминание",
    reminderBody: "Откройте приложение, чтобы увидеть бюджет и цели.",
    weeklyTitle: "📊 Недельный отчёт",
    weeklyBody: "Ваш финансовый отчёт за неделю готов! Откройте приложение, чтобы посмотреть.",
    weeklyNowTitle: "📊 Итоги недели",
    weeklyNowBody: "Доходы: {income} | Расходы: {expenses} | Сбережения: {savings}",
  },
  auth: {
    signInTitle: "Вход",
    signUpTitle: "Создать аккаунт",
    email: "Эл. почта",
    password: "Пароль",
    signInButton: "Войти",
    signUpButton: "Зарегистрироваться",
    haveAccount: "Уже есть аккаунт? Войти",
    noAccount: "Нет аккаунта? Зарегистрироваться",
    fillFields: "Заполните все поля",
    confirmEmail: "Проверьте почту, чтобы подтвердить адрес, затем войдите.",
  },
};

export const extraTranslations: Record<Language, ExtraTranslation> = { fr, en, es, de, ru };

/** Reemplaza {clave} en un texto: interpolate("Hola {name}", { name: "Gero" }) */
export const interpolate = (text: string, vars: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_m, key: string) => String(vars[key] ?? ""));

type Dict = Record<string, any>;

/** Fusión profunda: lo de `extra` se suma/pisa lo de `base` sin perder claves. */
export function mergeDeep<A extends Dict, B extends Dict>(base: A, extra: B): A & B {
  const out: Dict = { ...base };
  for (const key of Object.keys(extra)) {
    const value = extra[key];
    const current = out[key];
    const bothObjects =
      value && typeof value === "object" && !Array.isArray(value) &&
      current && typeof current === "object" && !Array.isArray(current);
    out[key] = bothObjects ? mergeDeep(current, value) : value;
  }
  return out as A & B;
}
