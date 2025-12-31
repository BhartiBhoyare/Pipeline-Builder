import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import { useStore } from "./store";

function App() {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);
  return (
    <>
      <div style={{display: 'flex', letterSpacing: "4px", marginBottom: "4px", marginTop: "8px", justifyContent: 'center', fontWeight: 800, fontSize: '2.2rem', color: 'black' }}>PIPELINE BUILDER</div>
      <div style={{display: 'flex', letterSpacing: "1px", justifyContent: 'center', fontWeight: 400, fontSize: '1rem', color: 'black' }}>Build and validate pipelines visually</div>
      <PipelineToolbar />
      <PipelineUI />
      <SubmitButton nodes={nodes} edges={edges} />
    </>
  );
}

export default App;
