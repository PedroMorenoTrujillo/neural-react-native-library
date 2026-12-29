import { SvgXml } from 'react-native-svg';

export function Icon({ svg, size, color }: { svg: string; size: number; color: string }) {
  return <SvgXml xml={svg} width={size} height={size} color={color} accessible={false} />;
}
