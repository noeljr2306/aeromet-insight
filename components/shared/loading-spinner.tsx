import { Loader2 } from "lucide-react";

interface Props {
  text?: string;
}

export default function LoadingSpinner({ text = "Loading..." }: Props) {
  return (
    <div className="flex items-center justify-center gap-2">
      <Loader2 className="h-5 w-5 animate-spin" />

      <span>{text}</span>
    </div>
  );
}
