import { BaseNode } from './BaseNode';
import { Position } from 'reactflow';

export const SplitNode = ({ id }) => {
  const handles = [
    { type: 'target', position: Position.Left, id: 'input' },
    { type: 'source', position: Position.Right, id: 'part1' },
    { type: 'source', position: Position.Right, id: 'part2' },
  ];

  const fields = [
    { label: 'Info', type: 'text', value: 'Splits input into parts', onChange: null },
  ];

  return <BaseNode id={id} title="Split" fields={fields} handles={handles} />;
};
