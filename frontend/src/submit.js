// submit.js

/*export const SubmitButton = () => {

    return (
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <button type="submit">Submit</button>
        </div>
    );
}*/

// /frontend/src/submit.js

export async function handleSubmit(nodes, edges) {
  try {
    const response = await fetch('http://localhost:8000/pipelines/parse', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nodes, edges }),
    });

    if (!response.ok) throw new Error('Network response was not ok');

    const result = await response.json();
    const { num_nodes, num_edges, is_dag } = result;

    alert(
      `Pipeline Summary:\n\nNodes: ${num_nodes}\nEdges: ${num_edges}\nIs DAG: ${is_dag ? '✅ Yes' : '❌ No'}`
    );
  } catch (err) {
    console.error('Error submitting pipeline:', err);
    alert('Failed to submit pipeline. Check console for details.');
  }
}

