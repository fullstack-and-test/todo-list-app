import "./ExportImport.css";

export default function ExportImport({ onExport, onImport, importError }) {
  return (
    <div className="export-import-controls">
      <button className="button" onClick={onExport}>
        ⬇️ Експортувати
      </button>

      <label className="button">
        ⬆️ Імпортувати
        <input
          type="file"
          accept="application/json"
          onChange={onImport}
          className="import-input"
        />
      </label>

      {importError && <p className="import-error">{importError}</p>}
    </div>
  );
}
