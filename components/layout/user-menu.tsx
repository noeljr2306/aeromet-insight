import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function UserMenu() {
  return (
    <div className="flex items-center gap-3">
      <Avatar>
        <AvatarFallback>NE</AvatarFallback>
      </Avatar>

      <div className="hidden md:block">
        <p className="text-sm font-semibold">Noel</p>

        <p className="text-xs text-slate-500">Meteorologist</p>
      </div>
    </div>
  );
}
