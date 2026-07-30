import { Badge } from "@/components/ui/badge";

interface Props {
  status: "normal" | "warning" | "danger";
}

export default function StatusBadge({ status }: Props) {
  const variants = {
    normal: "bg-green-500",
    warning: "bg-yellow-500",
    danger: "bg-red-500",
  };

  return <Badge className={variants[status]}>{status.toUpperCase()}</Badge>;
}
