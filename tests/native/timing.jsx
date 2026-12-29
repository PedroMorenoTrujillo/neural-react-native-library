import { registerRootComponent } from 'expo';
import { useState, useEffect } from 'react';
import { View } from 'react-native';
import {
  NeuTheme,
  NeuAccordion,
  NeuPanel,
  NeuAlert,
  NeuButton,
  NeuSpinner,
  NeuIconButton,
  NeuSwitch,
} from '@neural-ui/react-native';
import { items, phase, play, plus } from './timeline';

function Trace() {
  const [s, set] = useState(() => phase(0));
  useEffect(() => play(set), []);
  return (
    <NeuTheme scheme="light" tokens={s.tokens}>
      <View style={{ paddingTop: 68, paddingHorizontal: 20 }}>
        <View style={{ height: 16, backgroundColor: s.marker }} />
        <View style={{ height: 72, flexDirection: 'row', alignItems: 'center', gap: 20 }}>
          <NeuSpinner active={s.busy} />
          <NeuButton label="Carga" loading={s.busy} />
          <NeuIconButton label="Nuevo" svg={plus} loading={s.busy} />
        </View>
        <NeuButton label="Acción" disabled={s.open} fullWidth />
        <NeuSwitch label="Avisos" checked={s.open} />
        <NeuAccordion items={items} expanded={s.expanded} />
        <View style={{ height: 10, backgroundColor: '#00ff00' }} />
        <NeuPanel title="Panel" collapsed={!s.open}>
          <View style={{ height: 72, backgroundColor: '#000000' }} />
        </NeuPanel>
        <View style={{ height: 10, backgroundColor: '#ff00ff' }} />
        <NeuAlert message="Aviso" visible={s.open} />
        <View style={{ height: 10, backgroundColor: '#ff0000' }} />
      </View>
    </NeuTheme>
  );
}

registerRootComponent(Trace);
