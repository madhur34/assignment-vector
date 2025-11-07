import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { Position } from 'reactflow';

export const ConditionNode = ({ id }) => {
  const [condition, setCondition] = useState('equals');
  const [value, setValue] = useState('');

  const fields = [
    { label: 'Condition', type: 'select', value: condition, onChange: setCondition, options: ['equals', 'greater', 'less'] },
    { label: 'Value', type: 'text', value: value, onChange: setValue },
  ];

  const handles = [
    { type: 'target', position: Position.Left, id: 'input' },
    { type: 'source', position: Position.Right, id: 'true' },
    { type: 'source', position: Position.Right, id: 'false' },
  ];

  return <BaseNode id={id} title="Condition" fields={fields} handles={handles} />;
};
