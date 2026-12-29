import {
  NeuCommandPalette,
  NeuListbox,
  NeuAutocomplete,
  NeuFilterBar,
} from '@neural-ui/react-native';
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
const cities = [
  { id: 'p', label: 'Paris' },
  { id: 'r', label: 'Roma' },
  { id: 'v', label: 'Viena', disabled: true },
];
const colors = [
  { id: 'a', label: 'Azul', description: 'Agua' },
  { id: 'b', label: 'Rojo', disabled: true },
  { id: 'c', label: 'Verde' },
  { id: 'c', label: 'Duplicado' },
];
const cmds = [
  { id: 'f', label: 'Fácil', detail: 'Entrada', keywords: ['Abrir'] },
  { id: 's', label: 'Salir', disabled: true },
];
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
        {page === 12 && (
          <>
            <NeuAutocomplete
              label="Ciudad"
              options={cities}
              onValueChange={(v) => hit('city' + v)}
              hint="Elige una ciudad"
            />
            <NeuListbox
              label="Colores"
              options={colors}
              appearance={dark ? 'plain' : 'cards'}
              multiple
              defaultValue={['a']}
              onValueChange={(ids) => hit('list' + ids.join(''))}
            />
          </>
        )}
        {page === 13 && (
          <>
            <NeuCommandPalette
              commands={cmds}
              searchLabel="Comando"
              placeholder="Filtrar"
              onQueryChange={(v) => hit('q' + v.toLowerCase())}
              onCommandAction={(c) => hit(c.id)}
            />
            <NeuFilterBar
              label="Colores"
              options={colors}
              searchLabel="Buscar"
              clearLabel="Limpiar"
              onValueChange={(ids) => hit('f' + ids.join(''))}
              onQueryChange={(v) => hit('b' + v)}
            />
          </>
        )}
      </View>
    </NeuTheme>
  );
}
registerRootComponent(Extended);
