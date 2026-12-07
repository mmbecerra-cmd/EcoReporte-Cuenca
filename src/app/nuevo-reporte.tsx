import { useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';

import { Colores } from '@/constants/colores';
import { CATEGORIAS, crearReporte, validarReporte } from '@/db/reportes';

export default function NuevoReporteScreen() {
  const db = useSQLiteContext();
  const [titulo, setTitulo] = useState('');
  const [categoria, setCategoria] = useState<string>(CATEGORIAS[0]);
  const [barrio, setBarrio] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [guardando, setGuardando] = useState(false);

  const guardar = async () => {
    const datos = { titulo, categoria, barrio };
    const validacion = validarReporte(datos);
    if (validacion) { setError(validacion); return; }
    setGuardando(true); setError(null);
    try { await crearReporte(db, datos); router.back(); }
    catch (cause) { setError(`No se pudo guardar el reporte. ${String(cause)}`); }
    finally { setGuardando(false); }
  };

  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <View style={styles.intro}><Text style={styles.eyebrow}>CUIDEMOS CUENCA</Text><Text style={styles.title}>Nuevo reporte</Text><Text style={styles.subtitle}>Cuéntanos qué ocurre para que tu comunidad pueda actuar.</Text></View>
      <View style={styles.card}>
        <Text style={styles.label}>Título del problema</Text>
        <TextInput accessibilityLabel="Título del reporte" onChangeText={setTitulo} placeholder="Ej. Residuos junto al río" placeholderTextColor={Colores.textoSuave} style={styles.input} value={titulo} />
        <Text style={styles.label}>Categoría</Text>
        <View style={styles.categories}>{CATEGORIAS.map((opcion) => { const selected = categoria === opcion; return <Pressable accessibilityRole="button" accessibilityState={{ selected }} key={opcion} onPress={() => setCategoria(opcion)} style={[styles.chip, selected && styles.selectedChip]}><Text style={[styles.chipText, selected && styles.selectedChipText]}>{opcion}</Text></Pressable>; })}</View>
        <Text style={styles.label}>Barrio o ubicación</Text>
        <TextInput accessibilityLabel="Barrio o ubicación" onChangeText={setBarrio} placeholder="Ej. El Vecino" placeholderTextColor={Colores.textoSuave} style={styles.input} value={barrio} />
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <Pressable accessibilityRole="button" disabled={guardando} onPress={() => void guardar()} style={({ pressed, hovered }) => [styles.button, hovered && styles.buttonHover, pressed && styles.buttonPressed, guardando && styles.buttonDisabled]}>{guardando ? <ActivityIndicator size="small" color="#FFFFFF" /> : <Text style={styles.buttonText}>Publicar reporte</Text>}</Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { alignSelf: 'center', flexGrow: 1, maxWidth: 760, padding: 20, width: '100%' },
  intro: { marginBottom: 18 }, eyebrow: { color: Colores.primario, fontSize: 12, fontWeight: '800', letterSpacing: 1 }, title: { color: Colores.texto, fontSize: 28, fontWeight: '800', marginTop: 5 }, subtitle: { color: Colores.textoSuave, fontSize: 15, lineHeight: 22, marginTop: 5 },
  card: { backgroundColor: '#FFFFFF', borderColor: Colores.borde, borderRadius: 16, borderWidth: 1, gap: 14, padding: 22, shadowColor: '#193B25', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.045, shadowRadius: 10 },
  label: { color: Colores.texto, fontSize: 14, fontWeight: '700', marginTop: 3 },
  input: { backgroundColor: '#F8FAF8', borderColor: '#D9E4DC', borderRadius: 12, borderWidth: 1, color: Colores.texto, fontSize: 15, minHeight: 50, paddingHorizontal: 15 },
  categories: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 }, chip: { backgroundColor: '#FAFCFA', borderColor: Colores.borde, borderRadius: 20, borderWidth: 1, paddingHorizontal: 13, paddingVertical: 10 }, selectedChip: { backgroundColor: Colores.primario, borderColor: Colores.primario }, chipText: { color: Colores.textoSuave, fontSize: 13, fontWeight: '600' }, selectedChipText: { color: '#FFFFFF' },
  error: { color: Colores.error, fontSize: 14 }, button: { alignItems: 'center', backgroundColor: '#1B5E20', borderRadius: 12, elevation: 2, justifyContent: 'center', marginTop: 5, minHeight: 50, shadowColor: '#123D17', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.16, shadowRadius: 5 }, buttonHover: { backgroundColor: '#154A19' }, buttonPressed: { opacity: 0.82, transform: [{ scale: 0.99 }] }, buttonDisabled: { opacity: 0.65 }, buttonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
});
