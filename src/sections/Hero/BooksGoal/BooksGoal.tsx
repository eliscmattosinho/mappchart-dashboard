import { useEffect, useRef, useState } from "react";
import "./BooksGoal.css";

interface BooksGoalProps {
  initialValue?: number;
  min?: number;
  max?: number;
  onChange?: (value: number | null) => void;
}

const PLACEHOLDER = "Put your goal here";

function clamp(num: number, min: number, max: number): number {
  return Math.min(Math.max(num, min), max);
}

function sanitize(raw: string): string {
  let cleaned = raw.replace(/\D+/g, "");
  cleaned = cleaned.replace(/^0+/, "");
  return cleaned.slice(0, 3);
}

export default function BooksGoal({
  initialValue,
  min = 1,
  max = 365,
  onChange,
}: BooksGoalProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [value, setValue] = useState<string>(() => {
    if (typeof initialValue === "number") {
      return String(clamp(initialValue, min, max));
    }
    return "";
  });

  // Foco automático ao montar
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Focar ao pressionar Enter quando não estiver focado
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== "Enter") return;

      const input = inputRef.current;
      if (!input) return;

      // Se já estiver focado, não faz nada
      if (document.activeElement === input) return;

      // Só foca se nenhum outro input estiver ativo
      if (
        document.activeElement instanceof HTMLInputElement ||
        document.activeElement instanceof HTMLTextAreaElement ||
        document.activeElement instanceof HTMLSelectElement
      ) {
        return;
      }

      input.focus();
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const sanitized = sanitize(e.target.value);

    if (!sanitized) {
      setValue("");
      onChange?.(null);
      return;
    }

    const numeric = clamp(parseInt(sanitized, 10), min, max);
    setValue(String(numeric));
    onChange?.(numeric);
  }

  function handleBlur() {
    if (!value) {
      onChange?.(null);
      return;
    }

    const numeric = clamp(parseInt(value, 10), min, max);
    setValue(String(numeric));
  }

  return (
    <input
      ref={inputRef}
      id="goal"
      type="text"
      inputMode="numeric"
      pattern="[0-9]*"
      value={value}
      placeholder={PLACEHOLDER}
      onChange={handleChange}
      onBlur={handleBlur}
      aria-label="Books goal"
      autoComplete="off"
      spellCheck={false}
      className="goal-input text-sm"
    />
  );
}
