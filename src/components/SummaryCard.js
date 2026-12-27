import { StyleSheet, Text, View } from "react-native";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import { formatCurrency } from "../utils/formatters";

const COPY = {
  es: { title: "Resumen del mes", income: "Ingresos", expenses: "Gastos", savings: "Ahorro potencial" },
  en: { title: "Monthly summary", income: "Income", expenses: "Expenses", savings: "Potential savings" },
  fr: { title: "Résumé du mois", income: "Revenus", expenses: "Dépenses", savings: "Économies potentielles" },
};

const SummaryCard = ({ income, expenses, savings }) => {
  const { colors } = useTheme();
  const { language } = useLanguage();
  const copy = COPY[language] || COPY.es;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.surface || "rgba(255,255,255,0.1)" },
      ]}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>{copy.title}</Text>
      </View>

      <View style={styles.row}>
        <View style={[styles.item, styles.incomeBorder, { borderColor: colors.income || "#10B981" }]}>
          <Text style={[styles.label, { color: colors.textLight }]}>{copy.income}</Text>
          <Text style={[styles.amount, { color: colors.income || "#10B981" }]}>
            {formatCurrency(income)}
          </Text>
        </View>

        <View style={[styles.item, styles.expenseBorder, { borderColor: colors.expense || "#EF4444" }]}>
          <Text style={[styles.label, { color: colors.textLight }]}>{copy.expenses}</Text>
          <Text style={[styles.amount, { color: colors.expense || "#EF4444" }]}>
            {formatCurrency(expenses)}
          </Text>
        </View>
      </View>

      <View style={[styles.savingsContainer, { backgroundColor: colors.background || "rgba(0,0,0,0.05)" }]}>
        <Text style={[styles.savingsLabel, { color: colors.textLight }]}>{copy.savings}</Text>
        <Text style={[styles.savingsAmount, { color: savings >= 0 ? colors.income || "#10B981" : colors.expense || "#EF4444" }]}>
          {formatCurrency(savings)}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { borderRadius: 16, padding: 16, marginBottom: 16 },
  header: { marginBottom: 12 },
  title: { fontSize: 18, fontWeight: "700" },
  row: { flexDirection: "row", gap: 12, marginBottom: 12 },
  item: { flex: 1, borderWidth: 1, borderRadius: 12, padding: 12 },
  incomeBorder: {},
  expenseBorder: {},
  label: { fontSize: 12, marginBottom: 4 },
  amount: { fontSize: 16, fontWeight: "700" },
  savingsContainer: { borderRadius: 12, padding: 12, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  savingsLabel: { fontSize: 13, fontWeight: "500" },
  savingsAmount: { fontSize: 16, fontWeight: "700" },
});

export default SummaryCard;
