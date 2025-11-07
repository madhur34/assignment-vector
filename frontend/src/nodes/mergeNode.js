import { BaseNode } from './BaseNode';
import { Position } from 'reactflow';

export const MergeNode = ({ id }) => {
  const handles = [
    { type: 'target', position: Position.Left, id: 'input1' },
    { type: 'target', position: Position.Left, id: 'input2' },
    { type: 'source', position: Position.Right, id: 'merged' },
  ];

  const fields = [
    { label: 'Info', type: 'text', value: 'Merges multiple inputs', onChange: null },
  ];

  return <BaseNode id={id} title="Merge" fields={fields} handles={handles} />;
};
