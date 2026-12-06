export default function StatusMessage({ kind, message, actionLabel, onAction }) {
  return (
    <div className={`status ${kind}`} role={kind === "error" ? "alert" : "status"}>
      <p>{message}</p>
      {actionLabel && <button onClick={onAction}>{actionLabel}</button>}
    </div>
  );
}