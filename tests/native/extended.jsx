import { pictures, sampleFiles, localUpload } from './media-samples';
import { NeuCarousel, NeuImageViewer, NeuGallery, NeuUploader } from '@neural-ui/react-native';
import { NeuCalendar, NeuDateInput, NeuScheduler } from '@neural-ui/react-native';
import {
  NeuModal,
  NeuConfirmDialog,
  NeuBottomSheet,
  NeuSidebar,
  NeuSpeedDial,
  NeuToast,
} from '@neural-ui/react-native';
import {
  NeuMenu,
  NeuContextMenu,
  NeuPopover,
  NeuSelect,
  NeuTreeSelect,
  NeuCascadeSelect,
} from '@neural-ui/react-native';
import {
  NeuKanban,
  NeuPickList,
  NeuVirtualList,
  NeuSectionList,
  NeuDataView,
} from '@neural-ui/react-native';
import { NeuInputOtp, NeuInputTags, NeuSlider, NeuSkeleton } from '@neural-ui/react-native';
import { NeuTabPanel, NeuDashboardTile } from '@neural-ui/react-native';
import {
  NeuCommandPalette,
  NeuListbox,
  NeuAutocomplete,
  NeuFilterBar,
} from '@neural-ui/react-native';
import {
  NeuTabs,
  NeuStepper,
  NeuDashboardGrid,
  NeuTable,
  NeuTree,
  NeuNotificationCenter,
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
const tabs = [
  { id: 'one', label: 'Lunes' },
  { id: 'two', label: 'Martes' },
  { id: 'x', label: 'Miércoles', disabled: true },
  { id: 'y', label: 'Jueves' },
  { id: 'z', label: 'Viernes' },
  { id: 'last', label: 'Domingo' },
];
const steps = [
  { id: 'a', label: 'Inicio' },
  { id: 'b', label: 'Resumen' },
];
const records = [
  { id: 'a', name: 'Ana', age: 30 },
  { id: 'b', name: 'Luis', age: 8 },
];
const cols = [
  { key: 'name', label: 'Cliente', value: (r) => r.name },
  { key: 'age', label: 'Edad', align: 'end', value: (r) => r.age },
];
const notices = [
  { id: 'n', label: 'Alerta', description: 'Revisar' },
  { id: 'z', label: 'Archivo', disabled: true },
];
const nodes = [
  {
    id: 'one',
    label: 'Carpeta',
    children: [
      { id: 'a', label: 'Carta', description: 'Nota' },
      { id: 'b', label: 'Borrador', disabled: true },
    ],
  },
  { id: 'two', label: 'Factura' },
];

const lanes = [
    { id: 'a', label: 'Inicio' },
    { id: 'b', label: 'Fin', limit: 1 },
  ],
  tickets = [{ id: 't', title: 'Billete', tag: 'Equipo', description: 'Mañana', column: 'a' }],
  samples = Array.from({ length: 36 }, (_, i) => ({
    id: String(i),
    label: 'Dato ' + String(i).padStart(2, '0'),
    description: 'Detalle',
  })),
  groups = [
    { key: 'p', title: 'Ciudad', data: cities },
    { key: 's', title: 'Otras', data: samples },
  ];

const agenda = [{ id: 'a', label: 'Cita', date: '2024-02-29', description: 'Dentista' }],
  meetings = [
    {
      id: '1',
      date: '2024-03-06',
      title: 'Visita',
      detail: 'Centro',
      start: '10:00',
      end: '11:00',
    },
    { id: '2', date: '2024-03-06', title: 'Salida', start: '08:15', end: '08:45' },
  ];
const broken = [{ id: 'missing', label: 'Sin foto', uri: 'file:///neural-parity-missing.png' }];
function Extended() {
  const [surface, show] = useState('');
  const overlay = (id) => ({ open: surface === id, onOpenChange: (o) => show(o ? id : '') });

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
        {page === 14 && (
          <>
            <NeuTabs
              label="Días"
              tabs={tabs}
              defaultValue="one"
              onValueChange={(v) => hit('t' + v)}
            >
              <NeuTabPanel id="one">
                <Text style={{ color }}>Primero</Text>
              </NeuTabPanel>
              <NeuTabPanel id="two">
                <Text style={{ color }}>Segundo</Text>
              </NeuTabPanel>
              <NeuTabPanel id="last">
                <Text style={{ color }}>Final</Text>
              </NeuTabPanel>
            </NeuTabs>
            <NeuStepper
              steps={steps}
              completed={['a']}
              previousLabel="Volver"
              nextLabel="Avanzar"
              finishLabel="Terminar"
              onActiveStepChange={(v) => hit('step' + v)}
              onFinished={() => hit('done')}
            >
              <Text style={{ color }}>Contenido</Text>
            </NeuStepper>
          </>
        )}
        {page === 15 && (
          <>
            <NeuDashboardGrid editing framed={!dark} onOrderChange={(ids) => hit(ids.join(''))}>
              <NeuDashboardTile id="a" label="Ventas">
                <Text style={{ color }}>Uno</Text>
              </NeuDashboardTile>
              <NeuDashboardTile id="b" label="Compras">
                <Text style={{ color }}>Dos</Text>
              </NeuDashboardTile>
            </NeuDashboardGrid>
            <View style={{ width: dark ? 210 : '100%' }}>
              <NeuTable
                columns={cols}
                rows={records}
                onSortChange={(v) => hit(v.direction)}
                onSelected={(v) => hit('row' + v.id)}
              />
            </View>
          </>
        )}
        {page === 16 && (
          <>
            <NeuTree
              nodes={nodes}
              leafOnly
              onExpandedChange={(v) => hit('open' + v.length)}
              onSelected={(id) => hit('sel' + id)}
            />
            <NeuNotificationCenter
              items={notices}
              label="Avisos"
              markAllLabel="Leer todo"
              unreadLabel="Pendiente"
              onActivated={(id) => hit(id)}
              onReadIdsChange={(v) => hit('read' + v.length)}
            />
          </>
        )}
        {page === 17 && (
          <>
            <NeuInputOtp
              label="Código"
              length={4}
              required
              hint="Cuatro"
              invalid={dark}
              error="Reintenta"
              onCompleted={(v) => hit('otp' + v)}
            />
            <NeuInputTags
              label="Temas"
              placeholder="Otro"
              defaultValue={['React']}
              onValueChange={(v) => hit('tags' + v.length)}
            />
          </>
        )}
        {page === 18 && (
          <>
            <NeuSlider
              label="Nivel"
              defaultValue={20}
              step={10}
              onValueChange={(v) => hit('v' + v)}
            />
            <NeuSlider label="Fijo" defaultValue={50} readonly showButtons={false} />
            <NeuInput label="Solo lectura" defaultValue="Fijo" readonly disabled={dark} />
            <NeuSkeleton label="Texto" animation="none" />
            <NeuSkeleton label="Avatar" variant="circle" animation="none" />
            <NeuSkeleton
              label="Carga"
              width="70%"
              variant="rect"
              animation={result === 'v100' ? 'pulse' : 'none'}
            />
          </>
        )}
        {page === 19 && (
          <>
            <NeuKanban
              columns={lanes}
              defaultCards={tickets}
              onCardMove={(v) => hit('move' + v.to)}
            />
            <NeuPickList
              label="Prioridad"
              options={cities.slice(0, 2)}
              defaultValue={['p']}
              onValueChange={(v) => hit(v.join(''))}
            />
          </>
        )}
        {page === 20 && (
          <>
            <NeuVirtualList items={samples} height={220} onSelected={(id) => hit('v' + id)} />
            <NeuSectionList
              sections={groups}
              height={240}
              refreshEnabled
              onRefresh={() => hit('refresh')}
              onSelected={(v) => hit(v.sectionKey + v.itemId)}
            />
          </>
        )}
        {page === 21 && (
          <NeuDataView
            items={cities}
            virtualHeight={dark ? 210 : undefined}
            onSelected={(id) => hit(id)}
            onDescendingChange={(v) => hit(v ? 'desc' : 'asc')}
            onQueryChange={(v) => hit('q' + v)}
            onRefresh={() => hit('refresh')}
          />
        )}
        {page === 22 && (
          <>
            <NeuMenu label="Opciones" items={cities} onActivated={(id) => hit('x' + id)} />
            <NeuContextMenu
              label="Viaje"
              items={cities}
              onActivated={(id) => hit('y' + id)}
              onPressed={() => hit('press')}
            />
            <NeuPopover label="Info" title="Detalle">
              <Text style={{ color: dark ? 'white' : 'black' }}>Contenido</Text>
            </NeuPopover>
          </>
        )}
        {page === 23 && (
          <>
            <NeuSelect
              label="Ciudad"
              searchable
              options={cities}
              onValueChange={(id) => hit('x' + id)}
            />
            <NeuTreeSelect label="Archivo" nodes={nodes} onValueChange={(id) => hit('y' + id)} />
            <NeuCascadeSelect label="Ruta" nodes={nodes} onValueChange={(id) => hit('z' + id)} />
          </>
        )}
        {page === 24 && (
          <>
            <Pressable accessibilityRole="button" onPress={() => show('m')}>
              <Text style={{ color }}>Dialogo</Text>
            </Pressable>
            <Pressable accessibilityRole="button" onPress={() => show('c')}>
              <Text style={{ color }}>Confirmar</Text>
            </Pressable>
            <NeuModal title="Ficha" {...overlay('m')} onClosed={(v) => hit(v)}>
              <NeuInput label="Alias" defaultValue="Ana" />
            </NeuModal>
            <NeuConfirmDialog
              {...overlay('c')}
              title="Eliminar"
              message="Quitar registro"
              intent="danger"
              onConfirmed={() => hit('yes')}
              onCancelled={() => hit('no')}
            />
          </>
        )}
        {page === 25 && (
          <>
            <Pressable accessibilityRole="button" onPress={() => show('b')}>
              <Text style={{ color }}>Hoja</Text>
            </Pressable>
            <Pressable accessibilityRole="button" onPress={() => show('s')}>
              <Text style={{ color }}>Lateral</Text>
            </Pressable>
            <NeuBottomSheet
              title="Detalles"
              height={dark ? 'auto' : 'md'}
              {...overlay('b')}
              onClosed={() => hit('bye')}
            >
              <Text style={{ color }}>Contenido</Text>
            </NeuBottomSheet>
            <NeuSidebar
              {...overlay('s')}
              title="Destinos"
              items={cities}
              defaultValue="p"
              fullWidth={dark}
              onNavigate={(v) => hit(v)}
            >
              <Text style={{ color }}>Fin</Text>
            </NeuSidebar>
          </>
        )}
        {page === 26 && (
          <>
            <Pressable accessibilityRole="button" onPress={() => show('t')}>
              <Text style={{ color }}>Aviso</Text>
            </Pressable>
            <View style={{ height: 320, justifyContent: 'flex-end' }}>
              <NeuSpeedDial actions={cities} onActivated={(v) => hit(v)} />
            </View>
            <NeuToast
              message="Actualizado"
              {...overlay('t')}
              actionLabel="Undo"
              tone={dark ? 'success' : 'neutral'}
              onAction={() => hit('undo')}
            />
          </>
        )}
        {page === 27 && (
          <NeuCalendar
            defaultValue="2024-02-29"
            min="2023-02-10"
            max="2025-08-20"
            editable
            events={agenda}
            onEventEditRequested={(e) => hit('edit' + e.id)}
            onEventDeleteRequested={(e) => hit('delete' + e.id)}
            onEventCreateRequested={(d) => hit('add' + d.slice(-2))}
            onValueChange={(v) => hit('d' + v.slice(-2))}
          />
        )}
        {page === 28 && (
          <>
            <NeuDateInput
              label="Fecha"
              min="2024-02-01"
              max="2024-02-29"
              onValueChange={(v) => hit('d' + v.slice(-2))}
            />
            <NeuScheduler
              defaultDate="2024-03-06"
              events={meetings}
              onSelected={(v) => hit('s' + v.id)}
              onDateChange={(v) => hit('w' + v.slice(-2))}
            />
          </>
        )}
        {page === 29 && (
          <>
            <NeuCarousel
              items={pictures}
              autoplay
              autoplayInterval={60000}
              onIndexChange={(v) => hit('i' + v)}
            />
            <Pressable accessibilityRole="button" onPress={() => show('bad')}>
              <Text style={{ color }}>Error local</Text>
            </Pressable>
            <NeuImageViewer {...overlay('bad')} items={broken} onClosed={() => hit('closed')} />
          </>
        )}
        {page === 30 && (
          <NeuGallery
            items={pictures}
            layout={dark ? 'mosaic' : 'grid'}
            onIndexChange={(v) => hit('i' + v)}
          />
        )}
        {page === 31 && (
          <NeuUploader
            defaultFiles={sampleFiles}
            upload={localUpload}
            onCompleted={() => hit('ok')}
            onFilesChange={(v) => hit('f' + v.length)}
          />
        )}
      </View>
    </NeuTheme>
  );
}
registerRootComponent(Extended);
