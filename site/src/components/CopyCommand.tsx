import { useEffect, useState } from "react";

export function CopyCommand({ command }: { command: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2500);
    return () => clearTimeout(timer);
  }, [state]);

  return (
    <div className="flex items-start gap-2 rounded-2xl bg-raised/80 p-2 pl-4">
      <code className="min-w-0 flex-1 py-2.5 font-mono text-[0.8125rem] leading-relaxed break-words">
        {command.split(" ").map((word, index) => (
          // Break between words only, never at the hyphen of a name
          <span key={index}>{index > 0 && " "}<span className="whitespace-nowrap">{word}</span></span>
        ))}
      </code>
      <button
        type="button"
        className="action action-quiet shrink-0 text-sm"
        onClick={() => navigator.clipboard.writeText(command).then(() => setState("copied"), () => setState("failed"))}
      >
        <span aria-live="polite">{state === "copied" ? "Copied" : state === "failed" ? "Not possible" : "Copy"}</span>
      </button>
    </div>
  );
}
