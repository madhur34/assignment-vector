import { BaseNode } from './BaseNode';
import { Position } from 'reactflow';

export const ImageNode = ({ id }) => {
  const handles = [
    { type: 'source', position: Position.Right, id: 'image' },
  ];

  const fields = [
    { label: 'Info', type: 'text', value: 'Outputs an image', onChange: null },
  ];

  return <BaseNode id={id} title="Image" fields={fields} handles={handles} />;
};
