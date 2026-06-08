export default function StatusBadge({ status }) {
  const classes = ["badge"];
  if (status === "New") classes.push("badge-new");
  if (status === "Contacted") classes.push("badge-contacted");
  if (status === "Qualified") classes.push("badge-qualified");
  if (status === "Proposal") classes.push("badge-proposal");
  if (status === "Won") classes.push("badge-won");
  if (status === "Lost") classes.push("badge-lost");

  return <span className={classes.join(" ")}>{status}</span>;
}
