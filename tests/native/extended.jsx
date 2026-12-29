import { registerRootComponent } from 'expo';
import { useState } from 'react';
import { Text, View, Pressable } from 'react-native';
import {
  NeuTheme,
  NeuInput,
  NeuTextarea,
  NeuPassword,
  NeuInputMask,
  NeuNumberInput,
  NeuInlineEditor,
} from '@neural-ui/react-native';
function Extended() {
  const [page, setPage] = useState(START_SCENE),
    [dark, setDark] = useState(false),
    [result, hit] = useState('ready');
  const color = dark ? 'white' : 'black';
  return (
    <NeuTheme scheme={dark ? 'dark' : 'light'}>
      <View style={{ padding: 24, paddingTop: 68, gap: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', height: 48, gap: 12 }}>
          <Pressable accessibilityRole="button" onPress={() => setDark(!dark)}>
            <Text style={{ color, fontSize: 16, padding: 10 }}>{dark ? 'Reset' : 'Change'}</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              setDark(false);
              setPage(page + 1);
              hit('ready');
            }}
          >
            <Text style={{ color, fontSize: 16, padding: 10 }}>Next</Text>
          </Pressable>
          <Text style={{ color, fontSize: 14 }}>
            {page}-{result}
          </Text>
        </View>
        {page === 10 && (
          <>
            <NeuInput
              label="Alias"
              required
              defaultValue="Ada"
              maxLength={6}
              hint="Máximo seis"
              invalid={dark}
              error="Revisa el alias"
              onValueChange={(v) => hit('a' + v)}
              onTouch={() => hit('blur')}
            />
            <NeuTextarea
              label="Notas"
              placeholder="Escribe"
              defaultValue="Mensaje"
              onValueChange={(v) => hit('n' + v.length)}
            />
            <NeuPassword
              label="Clave"
              defaultValue="abc"
              showLabel="Mostrar"
              hideLabel="Ocultar"
              onRevealedChange={(v) => hit(v ? 'shown' : 'hidden')}
            />
            <NeuInput label="Solo lectura" defaultValue="Fijo" readonly disabled={dark} />
          </>
        )}
        {page === 11 && (
          <>
            <NeuInputMask
              label="Código"
              mask="##-##"
              keyboardType="numeric"
              hint="Cuatro cifras"
              onValueChange={(v) => hit('m' + v)}
            />
            <NeuNumberInput
              label="Total"
              defaultValue={2}
              max={5}
              step={2}
              onValueChange={(v) => hit('v' + v)}
            />
            <NeuInlineEditor
              label="Nombre"
              defaultValue="Eva"
              required
              saveLabel="Aplicar"
              cancelLabel="Anular"
              onEditingChange={(v) => hit(v ? 'edit' : 'idle')}
              onSaved={(v) => hit('s' + v)}
              onCancelled={() => hit('cancel')}
            />
          </>
        )}
      </View>
    </NeuTheme>
  );
}
registerRootComponent(Extended);
