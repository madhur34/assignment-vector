import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
//import { SubmitButton } from './submit';
import {handleSubmit} from './submit'

function App() {
  return (
    <div>
      <PipelineToolbar />
      <PipelineUI />
      <handleSubmit />
    </div>
  );
}

export default App;
