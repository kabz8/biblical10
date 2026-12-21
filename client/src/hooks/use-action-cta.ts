import { useSyncExternalStore } from "react";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";

// Shared across every page so a joined session stays joined while navigating.
let joinedItems: ReadonlySet<string> = new Set();
const listeners = new Set<() => void>();

function setJoined(key: string, joined: boolean) {
  const next = new Set(joinedItems);
  if (joined) next.add(key);
  else next.delete(key);
  joinedItems = next;
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const getSnapshot = () => joinedItems;

export function useActionCTA() {
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const joined = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const isJoined = (title: string) => joined.has(title);

  const requireAuth = (callback: () => void, message = "Please log in to continue.") => {
    if (!isAuthenticated) {
      toast({
        title: "Guest mode",
        description: message,
      });
      // For now, still allow the action in guest mode
      callback();
      return;
    }
    callback();
  };

  const joinSession = (sessionTitle: string) => {
    if (joined.has(sessionTitle)) {
      setJoined(sessionTitle, false);
      toast({ title: "Left session", description: `You've left "${sessionTitle}".` });
      return;
    }
    requireAuth(
      () => {
        setJoined(sessionTitle, true);
        toast({
          title: isAuthenticated ? "Joining Session!" : "Joining as guest",
          description: `You've joined "${sessionTitle}"${isAuthenticated ? "." : " as a guest."}`,
        });
      },
      "You're joining this worship/game session as a guest."
    );
  };

  const registerTournament = (tournamentTitle: string) => {
    if (joined.has(tournamentTitle)) {
      setJoined(tournamentTitle, false);
      toast({ title: "Registration cancelled", description: `You're no longer registered for "${tournamentTitle}".` });
      return;
    }
    requireAuth(
      () => {
        setJoined(tournamentTitle, true);
        toast({
          title: isAuthenticated ? "Registered!" : "Registered as guest",
          description: `You're registered for "${tournamentTitle}".`,
        });
      },
      "You're registering for this tournament as a guest."
    );
  };

  const startActivity = (activityTitle: string) => {
    requireAuth(
      () => {
        toast({
          title: "Activity Started!",
          description: `"${activityTitle}" has begun. Enjoy!`,
        });
      },
      "You're starting this activity in guest mode."
    );
  };

  const explore = (label: string) => {
    toast({
      title: "Exploring " + label,
      description: `Browsing available ${label.toLowerCase()} sessions and resources.`,
    });
  };

  const goTo = (path: string) => {
    navigate(path);
  };

  const joinCommunity = () => {
    if (!isAuthenticated) {
      navigate("/auth");
    } else {
      navigate("/dashboard");
    }
  };

  return { joinSession, registerTournament, startActivity, explore, goTo, requireAuth, joinCommunity, isJoined };
}
