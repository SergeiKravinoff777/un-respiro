import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type Screen = 'inicio' | 'respirar' | 'pausa' | 'animo';

const colors = {
  background: '#F6F5F0',
  ink: '#24352F',
  muted: '#718078',
  green: '#3F705A',
  paleGreen: '#E4EDE5',
  white: '#FFFFFF',
  peach: '#F4E7DA',
  line: '#E5E7E1',
};

const moods = [
  { label: 'Muy bien', face: '😊' },
  { label: 'Bien', face: '🙂' },
  { label: 'Así así', face: '😐' },
  { label: 'Con estrés', face: '😟' },
  { label: 'Bajo de ánimo', face: '😔' },
];

const breathingSteps = [
  { label: 'Inhala suavemente', seconds: 4 },
  { label: 'Sostén el aire', seconds: 4 },
  { label: 'Exhala despacio', seconds: 6 },
  { label: 'Descansa', seconds: 2 },
];

export default function App() {
  const [screen, setScreen] = useState<Screen>('inicio');
  const [mood, setMood] = useState<string | null>(null);
  const [isBreathing, setIsBreathing] = useState(false);
  const [seconds, setSeconds] = useState(4);
  const [remainingDuration, setRemainingDuration] = useState(120);
  const [breathingStep, setBreathingStep] = useState(0);
  const [completedBreaths, setCompletedBreaths] = useState(0);

  useEffect(() => {
    if (!isBreathing) return;

    const timer = setInterval(() => {
      if (remainingDuration <= 1) {
        setRemainingDuration(0);
        setIsBreathing(false);
        return;
      }
      setRemainingDuration(remainingDuration - 1);
      setSeconds((remaining) => {
        if (remaining > 1) return remaining - 1;
        setBreathingStep((step) => {
          const next = (step + 1) % breathingSteps.length;
          if (next === 0) setCompletedBreaths((count) => count + 1);
          return next;
        });
        return breathingSteps[(breathingStep + 1) % breathingSteps.length].seconds;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [breathingStep, isBreathing, remainingDuration]);

  const openBreathing = () => {
    setBreathingStep(0);
    setSeconds(breathingSteps[0].seconds);
    setRemainingDuration(120);
    setCompletedBreaths(0);
    setIsBreathing(false);
    setScreen('respirar');
  };

  const toggleBreathing = () => {
    if (isBreathing) {
      setIsBreathing(false);
      return;
    }
    if (remainingDuration === 0) {
      setBreathingStep(0);
      setSeconds(breathingSteps[0].seconds);
      setRemainingDuration(120);
      setCompletedBreaths(0);
    }
    setIsBreathing(true);
  };

  const renderHeader = (eyebrow: string, title: string) => (
    <View style={styles.header}>
      <Text style={styles.eyebrow}>{eyebrow}</Text>
      <Text style={styles.title}>{title}</Text>
    </View>
  );

  const renderHome = () => (
    <>
      <View style={styles.topline}>
        <Text style={styles.brand}>un respiro</Text>
        <View style={styles.todayPill}>
          <Text style={styles.todayText}>PARA TI</Text>
        </View>
      </View>
      <View style={styles.welcome}>
        <Text style={styles.eyebrow}>UN MOMENTO PARA TI</Text>
        <Text style={styles.heroTitle}>No tienes que{'\n'}resolverlo todo ahora.</Text>
        <Text style={styles.bodyText}>
          Regálate unos minutos. A veces, una pausa pequeña cambia el ritmo del día.
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={openBreathing}
          style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
        >
          <Text style={styles.primaryButtonText}>Tomar un respiro  →</Text>
        </Pressable>
      </View>

      <View style={styles.sectionHeading}>
        <Text style={styles.sectionTitle}>Elige tu momento</Text>
        <Text style={styles.sectionHint}>A tu ritmo, sin presión</Text>
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={openBreathing}
        style={({ pressed }) => [styles.activityCard, pressed && styles.pressed]}
      >
        <View style={styles.activityIcon}><Text style={styles.iconEmoji}>◌</Text></View>
        <View style={styles.activityCopy}>
          <Text style={styles.cardTitle}>Respiración consciente</Text>
          <Text style={styles.cardDescription}>Sigue un ritmo tranquilo · 2 min</Text>
        </View>
        <Text style={styles.chevron}>›</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        onPress={() => setScreen('pausa')}
        style={({ pressed }) => [styles.activityCard, pressed && styles.pressed]}
      >
        <View style={[styles.activityIcon, styles.peachIcon]}><Text style={styles.iconEmoji}>☼</Text></View>
        <View style={styles.activityCopy}>
          <Text style={styles.cardTitle}>Pausa para moverte</Text>
          <Text style={styles.cardDescription}>Un estiramiento suave · 3 min</Text>
        </View>
        <Text style={styles.chevron}>›</Text>
      </Pressable>

      <View style={styles.moodCard}>
        <Text style={styles.moodTitle}>¿Cómo te sientes en este momento?</Text>
        <Text style={styles.cardDescription}>No hay respuestas correctas.</Text>
        <View style={styles.moodRow}>
          {moods.map((item) => (
            <Pressable
              key={item.label}
              accessibilityRole="button"
              accessibilityLabel={item.label}
              accessibilityState={{ selected: mood === item.label }}
              onPress={() => setMood(item.label)}
              style={[styles.moodOption, mood === item.label && styles.moodSelected]}
            >
              <Text style={styles.moodFace}>{item.face}</Text>
            </Pressable>
          ))}
        </View>
        <View style={styles.moodLabels}>
          <Text style={styles.moodLabel}>Mejor</Text>
          <Text style={styles.moodLabel}>Cuesta un poco</Text>
        </View>
        {mood && <Text style={styles.moodThanks}>Gracias por hacer una pausa contigo.</Text>}
        <Text style={styles.privacyNote}>Tu respuesta no sale de esta pantalla ni se comparte.</Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerMark}>un respiro</Text>
        <Text style={styles.footerText}>Un espacio amable, sin juicios y a tu ritmo.</Text>
      </View>
    </>
  );

  const renderBreathing = () => (
    <>
      {renderHeader('RESPIRA A TU RITMO', 'Un momento de calma')}
      <Text style={styles.bodyText}>
        Busca una postura cómoda. Si algo no se siente bien, vuelve a tu respiración natural.
      </Text>
      <View style={styles.breathingPanel}>
        <View style={[styles.breathingCircle, isBreathing && styles.breathingCircleActive]}>
          <Text style={styles.breathingNumber}>{isBreathing ? seconds : '2'}</Text>
          <Text style={styles.breathingUnit}>{isBreathing ? 'segundos' : 'minutos'}</Text>
        </View>
        <Text style={styles.breathingInstruction}>
          {isBreathing ? breathingSteps[breathingStep].label : 'Sigue el ritmo cuando estés listo'}
        </Text>
        <Text style={styles.breathingSubtext}>
          {isBreathing
            ? `Ciclo ${completedBreaths + 1} · ${Math.floor(remainingDuration / 60)}:${String(remainingDuration % 60).padStart(2, '0')} restantes`
            : 'Inhala 4 · sostén 4 · exhala 6'}
        </Text>
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={toggleBreathing}
        style={styles.primaryButton}
      >
        <Text style={styles.primaryButtonText}>{isBreathing ? 'Pausar ejercicio' : 'Empezar ejercicio'}</Text>
      </Pressable>
      <Pressable accessibilityRole="button" onPress={() => { setIsBreathing(false); setScreen('inicio'); }} style={styles.backButton}>
        <Text style={styles.backButtonText}>Volver al inicio</Text>
      </Pressable>
      <Text style={styles.disclaimer}>
        Este ejercicio es una pausa de bienestar y no sustituye la orientación de un profesional de salud.
      </Text>
    </>
  );

  const renderBreak = () => (
    <>
      {renderHeader('PAUSA ACTIVA · 3 MIN', 'Muévete con suavidad')}
      <Text style={styles.bodyText}>Haz cada movimiento despacio, solo hasta donde te resulte cómodo.</Text>
      <View style={styles.stepsCard}>
        {[
          ['01', 'Suelta los hombros', 'Súbelos suavemente hacia las orejas y déjalos caer. Repite 3 veces.'],
          ['02', 'Estira los brazos', 'Entrelaza las manos y estira los brazos al frente durante 15 segundos.'],
          ['03', 'Mira a lo lejos', 'Descansa la vista mirando algo distante durante 20 segundos.'],
        ].map(([number, title, description]) => (
          <View key={number} style={styles.stepRow}>
            <Text style={styles.stepNumber}>{number}</Text>
            <View style={styles.stepCopy}>
              <Text style={styles.cardTitle}>{title}</Text>
              <Text style={styles.cardDescription}>{description}</Text>
            </View>
          </View>
        ))}
      </View>
      <Text style={styles.disclaimer}>Detente si sientes molestia. Cada cuerpo es diferente.</Text>
      <Pressable accessibilityRole="button" onPress={() => setScreen('inicio')} style={styles.backButton}>
        <Text style={styles.backButtonText}>Volver al inicio</Text>
      </Pressable>
    </>
  );

  const renderMood = () => (
    <>
      {renderHeader('SIN JUICIOS', 'Haz espacio para lo que sientes')}
      <Text style={styles.bodyText}>Elige la opción que más se acerca a cómo estás ahora. No tienes que explicarlo.</Text>
      <View style={styles.moodList}>
        {moods.map((item) => (
          <Pressable
            key={item.label}
            accessibilityRole="button"
            accessibilityState={{ selected: mood === item.label }}
            onPress={() => setMood(item.label)}
            style={[styles.moodListItem, mood === item.label && styles.moodSelected]}
          >
            <Text style={styles.moodFace}>{item.face}</Text>
            <Text style={styles.cardTitle}>{item.label}</Text>
            <Text style={styles.chevron}>{mood === item.label ? '✓' : '›'}</Text>
          </Pressable>
        ))}
      </View>
      {mood && (
        <View style={styles.encouragement}>
          <Text style={styles.cardTitle}>Gracias por reconocer cómo estás.</Text>
          <Text style={styles.cardDescription}>Puedes volver a este momento con amabilidad, sea cual sea tu ánimo.</Text>
        </View>
      )}
      <Text style={styles.privacyNote}>Tu respuesta solo se conserva mientras la app está abierta. No se envía ni se guarda.</Text>
      <Pressable accessibilityRole="button" onPress={() => setScreen('inicio')} style={styles.backButton}>
        <Text style={styles.backButtonText}>Volver al inicio</Text>
      </Pressable>
    </>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {screen === 'inicio' && renderHome()}
        {screen === 'respirar' && renderBreathing()}
        {screen === 'pausa' && renderBreak()}
        {screen === 'animo' && renderMood()}
        {screen !== 'inicio' && (
          <Pressable accessibilityRole="button" onPress={() => { setIsBreathing(false); setScreen('animo'); }} style={styles.moodLink}>
            <Text style={styles.moodLinkText}>Registrar cómo me siento</Text>
          </Pressable>
        )}
      </ScrollView>
      <View style={styles.tabBar}>
        <Pressable accessibilityRole="button" onPress={() => { setIsBreathing(false); setScreen('inicio'); }} style={styles.tabItem}>
          <Text style={[styles.tabIcon, screen === 'inicio' && styles.tabActive]}>⌂</Text>
          <Text style={[styles.tabText, screen === 'inicio' && styles.tabActive]}>Inicio</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={openBreathing} style={styles.tabItem}>
          <Text style={[styles.tabIcon, screen === 'respirar' && styles.tabActive]}>◌</Text>
          <Text style={[styles.tabText, screen === 'respirar' && styles.tabActive]}>Respira</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={() => setScreen('animo')} style={styles.tabItem}>
          <Text style={[styles.tabIcon, screen === 'animo' && styles.tabActive]}>♡</Text>
          <Text style={[styles.tabText, screen === 'animo' && styles.tabActive]}>Mi ánimo</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  container: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 28 },
  topline: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 },
  brand: { color: colors.ink, fontSize: 20, fontWeight: '700', letterSpacing: -0.5 },
  todayPill: { backgroundColor: colors.paleGreen, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 20 },
  todayText: { color: colors.green, fontSize: 10, fontWeight: '700', letterSpacing: 1.2 },
  welcome: { backgroundColor: colors.paleGreen, borderRadius: 24, padding: 24, marginBottom: 30 },
  eyebrow: { color: colors.green, fontSize: 11, letterSpacing: 1.8, fontWeight: '700', marginBottom: 12 },
  heroTitle: { color: colors.ink, fontSize: 32, lineHeight: 38, fontWeight: '600', letterSpacing: -0.8, marginBottom: 12 },
  title: { color: colors.ink, fontSize: 29, lineHeight: 35, fontWeight: '600', letterSpacing: -0.7 },
  bodyText: { color: colors.muted, fontSize: 15, lineHeight: 23, marginBottom: 20 },
  primaryButton: { backgroundColor: colors.green, paddingVertical: 16, paddingHorizontal: 20, borderRadius: 15, alignItems: 'center', marginTop: 20 },
  primaryButtonText: { color: colors.white, fontSize: 15, fontWeight: '700' },
  pressed: { opacity: 0.78 },
  sectionHeading: { marginBottom: 14 },
  sectionTitle: { color: colors.ink, fontSize: 19, fontWeight: '600', marginBottom: 4 },
  sectionHint: { color: colors.muted, fontSize: 13 },
  activityCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, padding: 15, borderRadius: 18, marginBottom: 10 },
  activityIcon: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.paleGreen, marginRight: 13 },
  peachIcon: { backgroundColor: colors.peach },
  iconEmoji: { color: colors.green, fontSize: 25 },
  activityCopy: { flex: 1 },
  cardTitle: { color: colors.ink, fontSize: 15, fontWeight: '600', marginBottom: 4 },
  cardDescription: { color: colors.muted, fontSize: 12, lineHeight: 18 },
  chevron: { color: colors.muted, fontSize: 23, paddingLeft: 8 },
  moodCard: { backgroundColor: colors.white, padding: 18, borderRadius: 20, marginTop: 18 },
  moodTitle: { color: colors.ink, fontSize: 16, fontWeight: '600', marginBottom: 5 },
  moodRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 18 },
  moodOption: { width: 45, height: 45, backgroundColor: colors.background, borderRadius: 15, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'transparent' },
  moodSelected: { backgroundColor: colors.paleGreen, borderColor: colors.green },
  moodFace: { fontSize: 22 },
  moodLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  moodLabel: { color: colors.muted, fontSize: 10 },
  moodThanks: { color: colors.green, fontSize: 13, fontWeight: '600', marginTop: 16 },
  privacyNote: { color: colors.muted, fontSize: 11, lineHeight: 17, marginTop: 14 },
  footer: { alignItems: 'center', paddingTop: 28, paddingBottom: 8 },
  footerMark: { color: colors.green, fontSize: 14, fontWeight: '700', marginBottom: 5 },
  footerText: { color: colors.muted, fontSize: 11 },
  header: { marginTop: 24, marginBottom: 20 },
  breathingPanel: { alignItems: 'center', backgroundColor: colors.white, paddingVertical: 36, paddingHorizontal: 20, borderRadius: 24, marginVertical: 8 },
  breathingCircle: { width: 190, height: 190, borderRadius: 95, backgroundColor: colors.paleGreen, borderWidth: 2, borderColor: '#C4D8C8', alignItems: 'center', justifyContent: 'center' },
  breathingCircleActive: { backgroundColor: '#D5E6D8', borderColor: colors.green },
  breathingNumber: { color: colors.green, fontSize: 54, fontWeight: '500' },
  breathingUnit: { color: colors.muted, fontSize: 13 },
  breathingInstruction: { color: colors.ink, fontSize: 19, fontWeight: '600', marginTop: 25, textAlign: 'center' },
  breathingSubtext: { color: colors.muted, fontSize: 12, marginTop: 8, textAlign: 'center' },
  backButton: { alignItems: 'center', paddingVertical: 16, marginTop: 8 },
  backButtonText: { color: colors.green, fontSize: 14, fontWeight: '600' },
  disclaimer: { color: colors.muted, fontSize: 11, lineHeight: 17, textAlign: 'center', marginTop: 20 },
  stepsCard: { backgroundColor: colors.white, borderRadius: 20, paddingHorizontal: 18, marginTop: 5 },
  stepRow: { flexDirection: 'row', paddingVertical: 18, borderBottomWidth: 1, borderBottomColor: colors.line },
  stepNumber: { color: colors.green, fontSize: 12, fontWeight: '700', marginRight: 14, marginTop: 2 },
  stepCopy: { flex: 1 },
  moodList: { marginTop: 5 },
  moodListItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, padding: 15, borderRadius: 16, marginBottom: 9, borderWidth: 1, borderColor: 'transparent' },
  encouragement: { backgroundColor: colors.paleGreen, padding: 18, borderRadius: 17, marginTop: 12 },
  moodLink: { alignItems: 'center', paddingVertical: 8 },
  moodLinkText: { color: colors.green, fontSize: 13, fontWeight: '600' },
  tabBar: { flexDirection: 'row', backgroundColor: colors.white, borderTopWidth: 1, borderTopColor: colors.line, paddingTop: 9, paddingBottom: 14 },
  tabItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tabIcon: { color: colors.muted, fontSize: 21, height: 25 },
  tabText: { color: colors.muted, fontSize: 10, marginTop: 2 },
  tabActive: { color: colors.green, fontWeight: '700' },
});
