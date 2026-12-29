import { registerRootComponent } from 'expo';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { NeuBadge, NeuDivider, NeuProgressBar, NeuSpinner, NeuTheme } from '@neural-ui/react-native';

function ParityCase() {
  const [changed, setChanged] = useState(false);
  return (
    <NeuTheme scheme={changed ? 'dark' : 'light'}>
      <View style={{ padding: 24, paddingTop: 100, gap: 20 }}>
        <NeuBadge label="Nuevo" tone={changed ? 'warning' : 'neutral'} />
        <NeuDivider />
        <NeuSpinner label="Cargando" showLabel active={!changed} />
        <NeuProgressBar label="Descarga" value={changed ? 200 : 65} />
        <Pressable onPress={() => setChanged(!changed)} accessibilityRole="button">
          <Text style={{ color: changed ? 'white' : 'black', fontSize: 16, padding: 16 }}>
            {changed ? 'Reset' : 'Change'}
          </Text>
        </Pressable>
      </View>
    </NeuTheme>
  );
}

registerRootComponent(ParityCase);
