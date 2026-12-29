import { SvgXml } from 'react-native-svg';

export function Icon({
  svg,
  size,
  color,
  opacity,
}: {
  svg: string;
  size: number;
  color: string;
  opacity?: number;
}) {
  return (
    <SvgXml
      opacity={opacity}
      xml={svg}
      width={size}
      height={size}
      color={color}
      accessible={false}
    />
  );
}
