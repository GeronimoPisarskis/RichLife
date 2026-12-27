import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  Switch,
  TouchableOpacity,
  Modal,
  ScrollView,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import IslandCard from "./IslandCard";

const DAY_LABELS: Record<string, string[]> = {
  es: ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"],
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  fr: ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"],
};

const COPY: Record<string, any> = {
  es: {
    enabledAlert: "Resumen semanal activado. Recibirás un resumen cada semana.",
    disabledAlert: "Resumen semanal desactivado.",
    updatedAlert: "Horario del resumen semanal actualizado.",
    title: "Resumen semanal",
    enable: "Activar resumen",
    schedule: "Horario de envío",
    sendTest: "Enviar resumen de prueba",
    cancel: "Cancelar",
    save: "Guardar",
  },
  en: {
    enabledAlert: "Weekly summary enabled. You will receive a summary every week.",
    disabledAlert: "Weekly summary disabled.",
    updatedAlert: "Weekly summary schedule updated.",
    title: "Weekly summary",
    enable: "Enable summary",
    schedule: "Delivery schedule",
    sendTest: "Send test summary",
    cancel: "Cancel",
    save: "Save",
  },
  fr: {
    enabledAlert: "Résumé hebdomadaire activé ! Vous recevrez un résumé chaque semaine.",
    disabledAlert: "Résumé hebdomadaire désactivé.",
    updatedAlert: "Planning du résumé hebdomadaire mis à jour !",
    title: "Résumé hebdomadaire",
    enable: "Activer le résumé",
    schedule: "Planification",
    sendTest: "Envoyer un résumé de test",
    cancel: "Annuler",
    save: "Enregistrer",
  },
};

const HOURS = Array.from({ length: 24 }, (_, i) => ({ value: i, label: `${i}h` }));
const MINUTES = Array.from({ length: 60 }, (_, i) => ({ value: i, label: `${i}min` }));

interface WeeklySummarySettingsProps {
  getEnabled: () => Promise<boolean>;
  setEnabled: (enabled: boolean) => Promise<void>;
  getSchedule: () => Promise<{ day: number; hour: number; minute: number }>;
  setSchedule: (day: number, hour: number, minute: number) => Promise<void>;
  sendTestSummary: () => Promise<void>;
}

export default function WeeklySummarySettings({
  getEnabled,
  setEnabled,
  getSchedule,
  setSchedule,
  sendTestSummary,
}: WeeklySummarySettingsProps) {
  const { colors } = useTheme();
  const { language } = useLanguage();
  const langKey = DAY_LABELS[language] ? language : "es";
  const copy = COPY[langKey];
  const days = useMemo(
    () => DAY_LABELS[langKey].map((label, value) => ({ value, label })),
    [langKey],
  );

  const [enabled, setEnabledState] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [selectedDay, setSelectedDay] = useState(6);
  const [selectedHour, setSelectedHour] = useState(9);
  const [selectedMinute, setSelectedMinute] = useState(0);
  const [tempDay, setTempDay] = useState(6);
  const [tempHour, setTempHour] = useState(9);
  const [tempMinute, setTempMinute] = useState(0);

  const loadSettings = useCallback(async () => {
    const enabledStatus = await getEnabled();
    const schedule = await getSchedule();
    setEnabledState(enabledStatus);
    setSelectedDay(schedule.day);
    setSelectedHour(schedule.hour);
    setSelectedMinute(schedule.minute);
    setTempDay(schedule.day);
    setTempHour(schedule.hour);
    setTempMinute(schedule.minute);
  }, [getEnabled, getSchedule]);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  const handleToggle = async (value: boolean) => {
    setEnabledState(value);
    await setEnabled(value);
    Alert.alert("✅", value ? copy.enabledAlert : copy.disabledAlert);
  };

  const handleSaveSchedule = async () => {
    await setSchedule(tempDay, tempHour, tempMinute);
    setSelectedDay(tempDay);
    setSelectedHour(tempHour);
    setSelectedMinute(tempMinute);
    setShowPicker(false);
    Alert.alert("✅", copy.updatedAlert);
  };

  const getDayName = (day: number) => days.find((d) => d.value === day)?.label || days[6].label;

  return (
    <IslandCard>
      <View style={styles.header}>
        <Ionicons name="calendar-outline" size={22} color={colors.primary} />
        <Text style={[styles.title, { color: colors.text }]}>{copy.title}</Text>
      </View>

      <View style={styles.settingRow}>
        <View style={styles.settingLeft}>
          <Text style={[styles.settingLabel, { color: colors.text }]}>{copy.enable}</Text>
        </View>
        <Switch value={enabled} onValueChange={handleToggle} />
      </View>

      {enabled && (
        <>
          <TouchableOpacity
            style={styles.settingRow}
            onPress={() => {
              setTempDay(selectedDay);
              setTempHour(selectedHour);
              setTempMinute(selectedMinute);
              setShowPicker(true);
            }}
          >
            <Text style={[styles.settingLabel, { color: colors.text }]}>{copy.schedule}</Text>
            <Text style={{ color: colors.primary, fontWeight: "600" }}>
              {getDayName(selectedDay)} {String(selectedHour).padStart(2, "0")}:
              {String(selectedMinute).padStart(2, "0")}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.testButton, { borderColor: colors.primary }]}
            onPress={sendTestSummary}
          >
            <Text style={{ color: colors.primary, fontWeight: "600" }}>{copy.sendTest}</Text>
          </TouchableOpacity>
        </>
      )}

      <Modal visible={showPicker} transparent animationType="slide" onRequestClose={() => setShowPicker(false)}>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.background }]}>
            <Text style={[styles.modalTitle, { color: colors.text }]}>{copy.schedule}</Text>

            <View style={styles.pickerRow}>
              <ScrollView style={styles.pickerColumn}>
                {days.map((day) => (
                  <TouchableOpacity
                    key={day.value}
                    style={[styles.pickerItem, tempDay === day.value && styles.selectedItem]}
                    onPress={() => setTempDay(day.value)}
                  >
                    <Text style={{ color: tempDay === day.value ? colors.primary : colors.text }}>
                      {day.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <ScrollView style={styles.pickerColumn}>
                {HOURS.map((hour) => (
                  <TouchableOpacity
                    key={hour.value}
                    style={[styles.pickerItem, tempHour === hour.value && styles.selectedItem]}
                    onPress={() => setTempHour(hour.value)}
                  >
                    <Text style={{ color: tempHour === hour.value ? colors.primary : colors.text }}>
                      {hour.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <ScrollView style={styles.pickerColumn}>
                {MINUTES.map((minute) => (
                  <TouchableOpacity
                    key={minute.value}
                    style={[styles.pickerItem, tempMinute === minute.value && styles.selectedItem]}
                    onPress={() => setTempMinute(minute.value)}
                  >
                    <Text style={{ color: tempMinute === minute.value ? colors.primary : colors.text }}>
                      {minute.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setShowPicker(false)}
              >
                <Text style={{ color: colors.text }}>{copy.cancel}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.saveButton, { backgroundColor: colors.primary }]}
                onPress={handleSaveSchedule}
              >
                <Text style={{ color: "white" }}>{copy.save}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </IslandCard>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 16 },
  title: { fontSize: 18, fontWeight: "600" },
  settingRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 8 },
  settingLeft: { flex: 1 },
  settingLabel: { fontSize: 15, fontWeight: "500" },
  testButton: { marginTop: 12, borderWidth: 1, borderRadius: 10, paddingVertical: 10, alignItems: "center" },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "flex-end" },
  modalContent: { borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, maxHeight: "75%" },
  modalTitle: { fontSize: 18, fontWeight: "700", marginBottom: 14, textAlign: "center" },
  pickerRow: { flexDirection: "row", height: 220, gap: 8 },
  pickerColumn: { flex: 1 },
  pickerItem: { paddingVertical: 10, alignItems: "center", borderRadius: 8 },
  selectedItem: { backgroundColor: "rgba(15,118,110,0.12)" },
  modalButtons: { flexDirection: "row", gap: 12, marginTop: 16 },
  modalButton: { flex: 1, paddingVertical: 12, borderRadius: 10, alignItems: "center" },
  cancelButton: { backgroundColor: "rgba(148,163,184,0.2)" },
  saveButton: {},
});
