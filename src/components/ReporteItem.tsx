import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colores } from '@/constants/colores';
import type { Reporte } from '@/db/reportes';

type Props = {
  reporte: Reporte;
  onCambiarEstado: () => void;
  onEliminar: () => void;
  onVerDetalle: () => void;
};

const iconosCategoria: Record<string, string> = {
  'Residuos sólidos': '🗑️',
  'Contaminación de ríos': '💧',
  'Áreas verdes': '🌳',
  'Ruido / Aire': '🌫️',
};

const coloresCategoria: Record<string, { fondo: string; texto: string }> = {
  'Residuos sólidos': { fondo: '#FFF3DF', texto: '#95620D' },
  'Contaminación de ríos': { fondo: '#E5F1FB', texto: '#25608B' },
  'Áreas verdes': { fondo: '#E7F3E9', texto: '#276B35' },
  'Ruido / Aire': { fondo: '#F0EAF8', texto: '#6B4A8F' },
};

export default function ReporteItem({ reporte, onCambiarEstado, onEliminar, onVerDetalle }: Props) {
  const colorCategoria = coloresCategoria[reporte.categoria] ?? { fondo: '#EEF1EF', texto: '#64746A' };
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`Ver detalle del reporte: ${reporte.titulo}`} onPress={onVerDetalle} style={({ pressed, hovered }) => [styles.tarjeta, hovered && styles.tarjetaHover, pressed && styles.tarjetaPress]}>
      <View style={styles.cabecera}>
        <View style={[styles.badgeCategoria, { backgroundColor: colorCategoria.fondo }]}>
          <Text style={styles.icono} accessibilityLabel={`Categoría: ${reporte.categoria}`}>{iconosCategoria[reporte.categoria] ?? '📍'}</Text>
          <Text style={[styles.textoCategoria, { color: colorCategoria.texto }]}>{reporte.categoria}</Text>
        </View>
        <View style={styles.meta}>
          <Text style={styles.fecha}>{new Date(reporte.creado_en).toLocaleDateString('es-EC')}</Text>
          <View style={[styles.estadoBadge, reporte.resuelto ? styles.estadoBadgeResuelto : styles.estadoBadgePendiente]}>
            <Text style={[styles.estado, reporte.resuelto && styles.estadoResuelto]}>{reporte.resuelto ? 'Resuelto' : 'Pendiente'}</Text>
          </View>
        </View>
      </View>
      <Text style={[styles.titulo, reporte.resuelto && styles.tituloResuelto]} numberOfLines={2}>{reporte.titulo}</Text>
      <Text style={styles.detalle}>⌖  {reporte.barrio}, Cuenca</Text>
      <View style={styles.pieTarjeta}>
        <Text style={styles.verDetalle}>Ver detalle <Text style={styles.flecha}>→</Text></Text>
        <View style={styles.acciones}>
        <Pressable
          accessibilityLabel={reporte.resuelto ? 'Marcar como pendiente' : 'Marcar como resuelto'}
          accessibilityRole="button"
          onPress={(event) => { event.stopPropagation(); onCambiarEstado(); }}
          style={({ pressed }) => [styles.boton, styles.botonResolver, pressed && styles.presionado]}
        >
          <Text style={styles.textoBotonResolver}>{reporte.resuelto ? '↶' : '✓'}</Text>
        </Pressable>
        <Pressable
          accessibilityLabel={`Eliminar reporte: ${reporte.titulo}`}
          accessibilityRole="button"
          onPress={(event) => { event.stopPropagation(); onEliminar(); }}
          style={({ pressed }) => [styles.boton, styles.botonEliminar, pressed && styles.presionado]}
        >
          <Text style={styles.textoBotonEliminar}>×</Text>
        </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    backgroundColor: Colores.tarjeta,
    borderColor: Colores.borde,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
    padding: 16,
    shadowColor: '#193B25',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
  },
  tarjetaHover: { borderColor: '#BFD5C3', transform: [{ translateY: -1 }] },
  tarjetaPress: { opacity: 0.92 },
  cabecera: { alignItems: 'center', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 9 },
  badgeCategoria: { alignItems: 'center', borderRadius: 20, flexDirection: 'row', gap: 6, paddingHorizontal: 10, paddingVertical: 6 },
  icono: { fontSize: 14 },
  textoCategoria: { fontSize: 11, fontWeight: '700' },
  meta: { alignItems: 'center', flexDirection: 'row', gap: 8 },
  fecha: { color: Colores.textoSuave, fontSize: 11 },
  estadoBadge: { borderRadius: 20, paddingHorizontal: 9, paddingVertical: 5 },
  estadoBadgePendiente: { backgroundColor: '#FFF3DF' },
  estadoBadgeResuelto: { backgroundColor: '#E7F3E9' },
  estado: { color: '#95620D', fontSize: 10, fontWeight: '700' },
  estadoResuelto: { color: Colores.exito },
  titulo: { color: Colores.texto, fontSize: 17, fontWeight: '700', lineHeight: 23, marginTop: 14 },
  tituloResuelto: { color: Colores.textoSuave },
  detalle: { color: Colores.textoSuave, fontSize: 13, marginTop: 5 },
  pieTarjeta: { alignItems: 'center', borderTopColor: '#EDF1EE', borderTopWidth: 1, flexDirection: 'row', justifyContent: 'space-between', marginTop: 14, paddingTop: 11 },
  verDetalle: { color: Colores.primario, fontSize: 12, fontWeight: '700' },
  flecha: { fontSize: 15 },
  acciones: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  boton: {
    alignItems: 'center',
    borderRadius: 10,
    height: 38,
    justifyContent: 'center',
    width: 38,
  },
  botonResolver: {
    backgroundColor: '#DCFCE7',
  },
  botonEliminar: {
    backgroundColor: '#FEE2E2',
  },
  textoBotonResolver: {
    color: Colores.exito,
    fontSize: 22,
    fontWeight: '700',
  },
  textoBotonEliminar: {
    color: Colores.error,
    fontSize: 26,
    lineHeight: 28,
  },
  presionado: {
    opacity: 0.65,
  },
});
