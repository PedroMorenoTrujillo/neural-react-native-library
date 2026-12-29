import { useLayoutEffect, useRef, useState } from 'react';
import { View, Text } from 'react-native';
import { NeuButton } from './button';
import { NeuProgressBar } from './progress-bar';
import { useModel } from './control';
import { clamp } from './numbers';
import { useMobile, row } from './styles';
import {
  expoPicker,
  type NeuFile,
  type NeuFilePicker,
  type NeuUpload,
  type NeuUploadItem,
} from './file-picker';
export type { NeuFile, NeuFilePicker, NeuUpload, NeuUploadItem } from './file-picker';
export interface NeuUploaderProps {
  label?: string;
  files?: readonly NeuUploadItem[];
  defaultFiles?: readonly NeuUploadItem[];
  onFilesChange?: (items: readonly NeuUploadItem[]) => void;
  disabled?: boolean;
  types?: readonly string[];
  multiple?: boolean;
  maxFiles?: number;
  maxBytes?: number;
  chooseLabel?: string;
  uploadLabel?: string;
  removeLabel?: string;
  stateLabels?: Readonly<Record<NeuUploadItem['state'], string>>;
  upload?: NeuUpload;
  picker?: NeuFilePicker;
  onSelected?: (files: readonly NeuFile[]) => void;
  onCompleted?: (file: NeuFile) => void;
  onRejected?: (message: string) => void;
}
export function NeuUploader(props: NeuUploaderProps) {
  const {
    label = 'Files',
    files: controlled,
    defaultFiles = [],
    onFilesChange,
    disabled = false,
    types = ['*/*'],
    multiple = true,
    maxFiles = 10,
    maxBytes = 10 * 1024 * 1024,
    chooseLabel = 'Choose files',
    uploadLabel = 'Upload',
    removeLabel = 'Remove',
    stateLabels = {
      selected: 'File selected',
      uploading: 'Uploading',
      complete: 'Upload complete',
      error: 'Upload failed',
    },
    upload,
    picker = expoPicker,
  } = props;
  const s = useMobile(),
    [files, set] = useModel(controlled, defaultFiles, onFilesChange),
    [picking, setPicking] = useState(false),
    [error, report] = useState('');
  const counter = useRef(0),
    choosing = useRef(false),
    alive = useRef(false),
    active = useRef(new Map<string, { uri: string; controller: AbortController }>());
  const latest = useRef({ files, set, props, maxFiles, maxBytes });
  useLayoutEffect(() => {
    alive.current = true;
    const tasks = active.current;
    return () => {
      alive.current = false;
      for (const entry of tasks.values()) entry.controller.abort();
      tasks.clear();
    };
  }, []);
  useLayoutEffect(() => {
    latest.current = { files, set, props, maxFiles, maxBytes };
    for (const [id, entry] of active.current) {
      if (!files.some((item) => item.id === id && item.file.uri === entry.uri)) {
        entry.controller.abort();
        active.current.delete(id);
      }
    }
  });
  function commit(next: readonly NeuUploadItem[]) {
    if (!alive.current) return;
    latest.current.files = next;
    latest.current.set(next);
  }
  function fail(message: string) {
    report(message);
    latest.current.props.onRejected?.(message);
  }
  async function pick() {
    if (disabled || choosing.current) return;
    choosing.current = true;
    setPicking(true);
    report('');
    try {
      const picked = await picker.pick({ type: types, multiple });
      const now = latest.current;
      if (!alive.current || now.props.disabled || !picked) return;
      const accepted: NeuFile[] = [],
        uris = new Set(now.files.map((x) => x.file.uri)),
        ids = new Set(now.files.map((x) => x.id));
      let room = Math.max(0, now.maxFiles - now.files.length);
      for (const file of picked) {
        if (
          !room ||
          !file.uri ||
          !file.name ||
          (file.size !== undefined && file.size > now.maxBytes)
        ) {
          fail('File rejected: ' + file.name);
          continue;
        }
        if (uris.has(file.uri)) continue;
        accepted.push(file);
        uris.add(file.uri);
        room--;
      }
      commit([
        ...now.files,
        ...accepted.map((file) => {
          let id;
          do {
            id = 'file-' + ++counter.current;
          } while (ids.has(id));
          return { file, id, state: 'selected' as const, progress: 0 };
        }),
      ]);
      if (accepted.length) now.props.onSelected?.(accepted);
    } catch (e) {
      if (alive.current) fail(e instanceof Error ? e.message : 'Could not choose files');
    } finally {
      choosing.current = false;
      if (alive.current) setPicking(false);
    }
  }
  async function start(item: NeuUploadItem) {
    const { file, id } = item,
      tasks = active.current;
    const exists = () =>
      latest.current.files.some((entry) => entry.id === id && entry.file.uri === file.uri);
    if (disabled || !upload || tasks.has(id) || !exists()) return;
    const controller = new AbortController();
    tasks.set(id, { uri: file.uri, controller });
    const current = () =>
      alive.current &&
      !controller.signal.aborted &&
      tasks.get(id)?.controller === controller &&
      exists();
    function patch(change: Partial<NeuUploadItem>) {
      if (current())
        commit(latest.current.files.map((x) => (x.id === id ? { ...x, ...change } : x)));
    }
    patch({ state: 'uploading', progress: 0, error: undefined });
    try {
      await upload(
        file,
        (progress) => patch({ progress: clamp(progress, 0, 100) }),
        controller.signal,
      );
      if (!current()) return;
      patch({ state: 'complete', progress: 100 });
      latest.current.props.onCompleted?.(file);
    } catch (e) {
      patch({ state: 'error', error: e instanceof Error ? e.message : 'Upload failed' });
    } finally {
      if (tasks.get(id)?.controller === controller) tasks.delete(id);
    }
  }
  function remove(id: string) {
    if (disabled) return;
    active.current.get(id)?.controller.abort();
    active.current.delete(id);
    commit(latest.current.files.filter((x) => x.id !== id));
  }
  const alert = (message: string) => (
    <Text accessibilityRole="alert" style={{ fontSize: 14, color: s.dangerInk }}>
      {message}
    </Text>
  );
  return (
    <View style={{ gap: 12 }}>
      <Text style={s.title}>{label}</Text>
      <NeuButton
        label={chooseLabel}
        disabled={disabled || picking}
        loading={picking}
        onPressed={pick}
      />
      {!!error && alert(error)}
      {files.map((item) => (
        <View key={item.id} style={{ ...s.surface, ...s.outline }}>
          <Text style={s.label}>{item.file.name}</Text>
          <Text style={s.muted}>{stateLabels[item.state]}</Text>
          {(item.state === 'uploading' || item.state === 'complete') && (
            <NeuProgressBar label={item.file.name} value={item.progress} />
          )}
          {!!item.error && alert(item.error)}
          <View style={{ ...row, flexWrap: 'wrap', gap: 10 }}>
            {upload && (item.state === 'selected' || item.state === 'error') && (
              <NeuButton
                label={uploadLabel}
                accessibilityLabel={uploadLabel + ' ' + item.file.name}
                disabled={disabled}
                onPressed={() => start(item)}
              />
            )}
            <NeuButton
              label={removeLabel}
              accessibilityLabel={removeLabel + ' ' + item.file.name}
              variant="text"
              disabled={disabled}
              onPressed={() => remove(item.id)}
            />
          </View>
        </View>
      ))}
    </View>
  );
}
