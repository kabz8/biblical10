import { Check } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useActionCTA } from "@/hooks/use-action-cta";

interface JoinButtonProps extends Omit<ButtonProps, "onClick"> {
  itemKey: string;
  kind?: "session" | "register";
  joinedLabel?: string;
}

export function JoinButton({
  itemKey,
  kind = "session",
  joinedLabel,
  className,
  variant,
  children,
  ...props
}: JoinButtonProps) {
  const { joinSession, registerTournament, isJoined } = useActionCTA();
  const joined = isJoined(itemKey);
  const label = joinedLabel ?? (kind === "register" ? "Registered" : "Joined");

  return (
    <Button
      {...props}
      aria-pressed={joined}
      variant={joined ? "outline" : variant}
      className={cn(
        className,
        joined && "border-green-600 bg-green-600/10 text-green-700 dark:text-green-400 hover:bg-green-600/15"
      )}
      onClick={() => (kind === "register" ? registerTournament(itemKey) : joinSession(itemKey))}
    >
      {joined ? (
        <>
          <Check className="w-4 h-4" aria-hidden="true" />
          {label}
        </>
      ) : (
        children
      )}
    </Button>
  );
}
