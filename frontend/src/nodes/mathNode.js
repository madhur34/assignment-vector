import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { Position } from 'reactflow';

export const MathNode = ({ id }) => {
  const [operation, setOperation] = useState('Add');

  const fields = [
    { label: 'Operation', type: 'select', value: operation, onChange: setOperation, options: ['Add', 'Subtract', 'Multiply', 'Divide'] },
  ];

  const handles = [
    { type: 'target', position: Position.Left, id: 'a' },
    { type: 'target', position: Position.Left, id: 'b' },
    { type: 'source', position: Position.Right, id: 'result' },
  ];

  return <BaseNode id={id} title="Math" fields={fields} handles={handles} />;
};
