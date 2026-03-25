type Props = {
  hasSelection: boolean;
  onClear: () => void;
};

export default function AppHeader({ hasSelection, onClear }: Props) {
  return (
    <header className="app-header">
      <div>
        <h1 className="app-title">Intertextual Threads</h1>
        <p className="app-subtitle">Select two works to reveal their hidden connections</p>
      </div>
      {hasSelection && (
        <button className="btn-ghost" onClick={onClear}>Clear</button>
      )}
    </header>
  );
}
