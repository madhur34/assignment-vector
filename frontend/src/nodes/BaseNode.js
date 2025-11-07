/*import { Handle, Position } from 'reactflow';

export const BaseNode = ({ id, title, fields = [], handles = [] }) => {
  return (
    <div style={{ width: 200, border: '1px solid black', borderRadius: 6, padding: 8 }}>
      <div style={{ fontWeight: 'bold', marginBottom: 8 }}>{title}</div>

      {/* Dynamic Fields }
      {fields.map((field, index) => (
        <div key={index} style={{ marginBottom: 6 }}>
          <label>
            {field.label}:&nbsp;
            {field.type === 'text' && (
              <input
                type="text"
                value={field.value}
                onChange={(e) => field.onChange(e.target.value)}
              />
            )}
            {field.type === 'select' && (
              <select value={field.value} onChange={(e) => field.onChange(e.target.value)}>
                {field.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            )}
          </label>
        </div>
      ))}

      {/* Handles }
      {handles.map((handle, i) => (
        <Handle
          key={i}
          type={handle.type}
          position={handle.position || Position.Right}
          id={`${id}-${handle.id}`}
        />
      ))}
    </div>
  );
};*/


import { Handle, Position } from "reactflow";

export const BaseNode = ({ id, title, fields = [], handles = [] }) => {
  return (
    <div className="node">
      <div className="node-title">{title}</div>

      <div className="node-fields">
        {fields.map((field, index) => (
          <div key={index} className="node-field">
            <label>{field.label}</label>
            {field.type === "text" && field.onChange ? (
              <input
                type="text"
                value={field.value}
                onChange={(e) => field.onChange(e.target.value)}
              />
            ) : field.type === 'textarea' ? (
                  <textarea
                    ref={field.ref}
                    value={field.value}
                    onChange={(e) => field.onChange(e.target.value)}
                    placeholder="Type something... use {{variables}}"
                    className="node-textarea"
                  />
                
            // : field.type === "text" ? (
            //   <span>{field.value}</span>

            ) : field.type === "select" ? (
              <select
                value={field.value}
                onChange={(e) => field.onChange(e.target.value)}
              >
                {field.options.map((opt) => (
                  <option key={opt}>{opt}</option>
                ))}
              </select>
            ) : null}
          </div>
        ))}
      </div>

      {handles.map((handle, i) => (
        <Handle
          key={i}
          type={handle.type}
          position={handle.position || Position.Right}
          id={`${id}-${handle.id}`}
          className="node-handle"
        />
      ))}
    </div>
  );
};

