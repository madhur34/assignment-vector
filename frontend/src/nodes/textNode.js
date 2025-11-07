// textNode.js

/*import { useState } from 'react';
import { Handle, Position } from 'reactflow';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  return (
    <div style={{width: 200, height: 80, border: '1px solid black'}}>
      <div>
        <span>Text</span>
      </div>
      <div>
        <label>
          Text:
          <input 
            type="text" 
            value={currText} 
            onChange={handleTextChange} 
          />
        </label>
      </div>
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
      />
    </div>
  );
}*/

/*import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { Position } from 'reactflow';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');

  const fields = [
    { label: 'Text', type: 'text', value: currText, onChange: setCurrText },
  ];

  const handles = [
    { type: 'source', position: Position.Right, id: 'output' },
  ];

  return <BaseNode id={id} title="Text" fields={fields} handles={handles} />;
};*/


import { useState, useEffect, useRef } from 'react';
import { BaseNode } from './BaseNode';
import { Position } from 'reactflow';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const textAreaRef = useRef(null);

  // Auto-resize the text area height
  useEffect(() => {
    const el = textAreaRef.current;
    if (el) {
      el.style.height = 'auto';
      el.style.height = el.scrollHeight + 'px';
    }
  }, [currText]);

  // Extract variables like {{input}}, {{name}}
  useEffect(() => {
    const matches = [...currText.matchAll(/\{\{\s*(\w+)\s*\}\}/g)];
    const vars = [...new Set(matches.map((m) => m[1]))];
    setVariables(vars);
  }, [currText]);

  // Create a textarea field (BaseNode expects type, value, onChange)
  const fields = [
    {
      label: 'Text',
      type: 'textarea',
      value: currText,
      onChange: setCurrText,
      ref: textAreaRef,
    },
  ];

  // Dynamic variable handles + output handle
  const handles = [
    ...variables.map((v, idx) => ({
      type: 'target',
      position: Position.Left,
      id: v,
      style: { top: 30 + idx * 25 },
    })),
    { type: 'source', position: Position.Right, id: 'output' },
  ];

  return <BaseNode id={id} title="Text Node" fields={fields} handles={handles} />;
};



