export default function StatusBadge({ status }) {
  const styles = {
    "Not Started": "text-red-500",
    "In progress": "text-yellow-500",
    Done: "text-green-500",
  };

  return (
    <span className={`text-sm font-medium ${styles[status]}`}>
      {status}
    </span>
  );
}