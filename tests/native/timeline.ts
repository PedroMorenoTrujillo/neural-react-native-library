// The colour changes in the same commit as the inputs. Read its leading edge
// in the recording rather than treating app launch or the timer as frame zero.
export const steps = [2400, 650, 650, 85, 85, 650, 650, 450, 450, 900];
export const items = [{ id: 'a', label: 'Accordion', description: 'Contenido' }];
export const plus =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>';
export function phase(index: number) {
  const open = [1, 3, 5, 7].includes(index);
  const zero = index === 7 || index === 8;
  return {
    marker: index % 2 ? '#000000' : '#0000ff',
    open,
    expanded: open ? ['a'] : [],
    busy: !zero,
    tokens: { duration: zero ? 0 : 120 },
  };
}

export function play(update: (value: ReturnType<typeof phase>) => void) {
  let index = 0;
  let timer: ReturnType<typeof setTimeout>;
  function next() {
    if (index >= steps.length - 1) return;
    timer = setTimeout(() => {
      update(phase(++index));
      next();
    }, steps[index]);
  }
  next();
  return () => clearTimeout(timer);
}
