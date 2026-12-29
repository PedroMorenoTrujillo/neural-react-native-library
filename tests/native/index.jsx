import { registerRootComponent } from 'expo';
import { useState } from 'react';
import { Pressable, Text, View, TextInput } from 'react-native';
import {
  NeuTheme,
  NeuAccordion,
  NeuPanel,
  NeuAlert,
  NeuAvatar,
  NeuAvatarGroup,
  NeuBadge,
  NeuBreadcrumb,
  NeuButton,
  NeuButtonGroup,
  NeuCard,
  NeuCheckbox,
  NeuChip,
  NeuDetailList,
  NeuDivider,
  NeuEmptyState,
  NeuFormField,
  NeuIconButton,
  NeuMeterGroup,
  NeuNav,
  NeuPagination,
  NeuProgressBar,
  NeuRadioGroup,
  NeuRating,
  NeuSpinner,
  NeuStatsCard,
  NeuSwitch,
  NeuTimeline,
  NeuToggleButtonGroup,
  NeuToolbar,
} from '@neural-ui/react-native';
const plus =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
const items = [
  { id: 'a', label: 'Alpha' },
  { id: 'b', label: 'Beta', disabled: true },
  { id: 'c', label: 'Gamma' },
];
const steps = [
  { id: 'a', label: 'Inicio', date: 'Lunes', done: true },
  { id: 'b', label: 'Cierre', description: 'En curso', done: false },
];
const meters = [
  { id: 'a', label: 'Agua', value: 1 },
  { id: 'b', label: 'Tierra', value: 3 },
];
const actions = [
  { id: 'a', label: 'Copiar' },
  { id: 'b', label: 'Cortar', disabled: true },
  { id: 'c', label: 'Pegar' },
];
const tools = [
  { id: 'a', label: 'Nuevo', svg: plus },
  { id: 'b', label: 'Editar' },
];
const pages = [
  { id: 'a', label: 'Inicio' },
  { id: 'b', label: 'Perfil', svg: plus },
];
const path = [
  { id: 'a', label: 'Casa' },
  { id: 'b', label: 'Tienda' },
  { id: 'c', label: 'Moda' },
  { id: 'd', label: 'Ropa' },
];
const details = [
  { id: 'a', label: 'Nombre', value: 'Ada', action: 'Edit' },
  { id: 'b', label: 'País', value: 'ES' },
];
const sections = [
  { id: 'a', label: 'Primera opción', description: 'Una opción disponible' },
  { id: 'b', label: 'Segunda opción', description: 'Otra opción disponible' },
  { id: 'c', label: 'Bloqueada', description: 'No disponible', disabled: true },
];
function ParityCase() {
  const [editing, setEditing] = useState(false);
  const [changed, setChanged] = useState(false),
    [page, setPage] = useState(0),
    [result, hit] = useState('ready');
  const color = changed ? 'white' : 'black';
  return (
    <NeuTheme
      tokens={changed && page >= 7 ? { duration: 0 } : undefined}
      scheme={changed ? 'dark' : 'light'}
    >
      <View style={{ padding: 24, paddingTop: 68, gap: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', height: 48, gap: 12 }}>
          <Pressable accessibilityRole="button" onPress={() => setChanged(!changed)}>
            <Text style={{ fontSize: 16, padding: 10, color }}>{changed ? 'Reset' : 'Change'}</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              setChanged(false);
              setPage((page + 1) % 10);
              hit('ready');
            }}
          >
            <Text style={{ fontSize: 16, padding: 10, color }}>Next</Text>
          </Pressable>
          {page === 0 && (
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                setPage(7);
                setChanged(false);
              }}
            >
              <Text style={{ color, padding: 8 }}>Motion</Text>
            </Pressable>
          )}
          <Text style={{ fontSize: 14, color }}>
            {page}-{result}
          </Text>
        </View>
        {page === 0 && (
          <>
            <NeuBadge label="Nuevo" tone={changed ? 'warning' : 'neutral'} />
            <NeuDivider />
            <NeuSpinner label="Cargando" showLabel active={!changed} />
            <NeuProgressBar label="Descarga" value={changed ? 200 : 65} />
          </>
        )}
        {page === 1 && (
          <>
            <NeuCard title="Tarjeta" variant="outlined" description="Resumen">
              <Text style={{ color }}>Contenido</Text>
            </NeuCard>
            <NeuFormField
              label="Correo"
              required
              invalid={changed}
              hint="Personal"
              error="Obligatorio"
            >
              <Text style={{ color }}>Ada</Text>
            </NeuFormField>
            <NeuStatsCard label="Pedidos" value={42} change="+12" description="Semana" svg={plus} />
            <NeuEmptyState
              title="Sin datos"
              description="Lista"
              actionLabel="Crear"
              onAction={() => hit('create')}
            />
          </>
        )}
        {page === 2 && (
          <>
            <NeuAvatar label="Ada Lovelace" tone="success" size="sm" />
            <NeuAvatarGroup items={items} max={changed ? 1 : 2} />
            <NeuTimeline items={steps} />
            <NeuMeterGroup items={meters} tone="success" />
          </>
        )}
        {page === 3 && (
          <>
            <NeuButton label="Guardar" loading={changed} onPressed={() => hit('save')} />
            <NeuButton
              label="Bloqueado"
              variant="outline"
              disabled
              onPressed={() => hit('unexpected')}
            />
            <NeuIconButton label="Añadir" svg={plus} tone="success" onPressed={() => hit('add')} />
            <NeuChip
              label="Angular"
              removable
              onSelectedChange={(v) => hit('chip' + v)}
              onRemoved={() => hit('removed')}
            />
          </>
        )}
        {page === 4 && (
          <>
            <NeuCheckbox
              label="Acepto"
              invalid={changed}
              error="Requerido"
              onCheckedChange={(v) => hit('box' + v)}
            />
            <NeuSwitch label="Avisos" hint="Envío" onCheckedChange={(v) => hit('switch' + v)} />
            <NeuRadioGroup label="Plan" options={items} onValueChange={(v) => hit('radio' + v)} />
            <NeuRating label="Puntos" onValueChange={(v) => hit('rate' + v)} />
          </>
        )}
        {page === 5 && (
          <>
            <NeuButtonGroup items={actions} onActivated={(v) => hit('button' + v)} />
            <NeuToggleButtonGroup
              label="Filtros"
              options={items}
              multiple
              onValueChange={(v) => hit('toggle' + v.length)}
            />
            <NeuToolbar actions={tools} onActivated={(v) => hit('tool' + v)}>
              <Text style={{ color }}>Notas</Text>
            </NeuToolbar>
            <NeuNav items={pages} defaultValue="a" onNavigate={(v) => hit('nav' + v)} />
          </>
        )}
        {page === 6 && (
          <>
            <NeuBreadcrumb items={path} onSelected={(v) => hit('crumb' + v.id)} />
            <NeuDetailList items={details} onAction={(v) => hit('detail' + v.id)} />
            <NeuPagination total={80} onPageChange={(v) => hit('page' + v)} />
          </>
        )}

        {page === 7 && (
          <NeuAccordion
            items={sections}
            defaultExpanded={['a']}
            multiple={changed}
            onExpandedChange={(ids) => hit(ids.join('') || 'none')}
          />
        )}
        {page === 8 && (
          <>
            <NeuPanel
              title="Detalles del panel"
              header={<Text style={{ color, fontSize: 18 }}>Detalles</Text>}
              footer={<Text style={{ color }}>Pie del panel</Text>}
              onCollapsedChange={(v) => hit(v ? 'shut' : 'open')}
            >
              <Text style={{ color }}>Contenido del panel</Text>
              <TextInput
                accessibilityLabel="Editor"
                style={{ height: 44, fontSize: 16, padding: 8, color }}
                onFocus={() => setEditing(true)}
                onBlur={() => setEditing(false)}
              />
            </NeuPanel>
            <NeuPanel title="Panel fijo" collapsible={false}>
              <Text style={{ color }}>Siempre visible</Text>
            </NeuPanel>
            <Text style={{ color }}>{editing ? 'Editing' : 'Idle'}</Text>
          </>
        )}
        {page === 9 && (
          <>
            <NeuAlert
              title="Guardado"
              message="Operación completada"
              tone={changed ? 'warning' : 'success'}
              variant={changed ? 'outline' : 'soft'}
              closable
              closeLabel="Cerrar aviso"
              onVisibleChange={(v) => hit(v ? 'shown' : 'hidden')}
              onClosed={() => hit('closed')}
            >
              <Text style={{ color }}>Contenido extra</Text>
            </NeuAlert>
            <NeuAlert message="Información" />
            <NeuAlert message="Atención" tone="danger" variant="outline" />
            <NeuAlert message="Sin icono" showIcon={false} />
          </>
        )}
      </View>
    </NeuTheme>
  );
}
registerRootComponent(ParityCase);
