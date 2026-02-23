import { useEffect, useRef } from "react";

import "./GoalInput.css";

interface GoalInputProps {
  initialText?: string;
  min?: number;
  max?: number;
}

// @TODO: callback para o usuário com requisitos de preenchimento
export default function GoalInput({
  initialText = "Put your goal here",
  min = 1,
  max = 365,
}: GoalInputProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const isPristineRef = useRef(true);

  useEffect(() => {
    const input = inputRef.current;
    if (!input) return;

    const restorePlaceholder = () => {
      input.value = initialText;
      isPristineRef.current = true;
      input.style.color = "rgba(255,255,255,0.6)";
      moveCaretToEnd();
    };

    // Caret no final
    const moveCaretToEnd = () => {
      const len = input.value.length;
      input.setSelectionRange(len, len);
    };

    restorePlaceholder();
    input.focus();

    // Placeholder some ao clicar (pointer)
    const handlePointerDown = (e: PointerEvent) => {
      if (isPristineRef.current) {
        e.preventDefault();
        input.value = "";
        isPristineRef.current = false;
        input.style.color = "white";
        moveCaretToEnd();
      }
      // se não for pristine, deixa o comportamento normal do caret
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const isPristine = isPristineRef.current;

      const forbiddenKeys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"];
      const allowedControlKeys = ["Backspace", "Delete", "Tab", "Enter"];

      const isDigit = /^[0-9]$/.test(e.key);

      // Bloqueia setas/Home/End apenas enquanto placeholder
      if (isPristine && forbiddenKeys.includes(e.key)) {
        e.preventDefault();
        moveCaretToEnd();
        return;
      }

      // PRIMEIRA tecla: limpa placeholder
      if (isPristine) {
        if (isDigit || allowedControlKeys.includes(e.key)) {
          input.value = "";
          isPristineRef.current = false;
          input.style.color = "white";
        } else {
          e.preventDefault();
          return;
        }
      }

      // Durante digitação, permite apenas dígitos, teclas de controle e movimento do caret
      if (
        !isDigit &&
        !allowedControlKeys.includes(e.key) &&
        !forbiddenKeys.includes(e.key)
      ) {
        e.preventDefault();
      }
    };

    // remove não-dígitos, máximo 3 dígitos, sem zero à esquerda, valida range
    const handleInput = () => {
      if (isPristineRef.current) return;

      let value = input.value.replace(/\D+/g, "");

      if (value.length > 3) value = value.slice(0, 3);

      value = value.replace(/^0+/, "");

      let num = parseInt(value || "0", 10);
      if (num > max) num = max;
      if (num < min && value !== "") num = min;

      input.value = num === 0 && value === "" ? "" : String(num);

      // Restaurar placeholder se apagar tudo
      if (input.value === "") {
        restorePlaceholder();
      }
    };

    // Ao perder o foco, restaura se não digitou nada
    const handleBlur = () => {
      if (input.value === "" || isPristineRef.current) {
        restorePlaceholder();
      }
    };

    input.addEventListener("pointerdown", handlePointerDown);
    input.addEventListener("keydown", handleKeyDown);
    input.addEventListener("input", handleInput);
    input.addEventListener("blur", handleBlur);

    return () => {
      input.removeEventListener("pointerdown", handlePointerDown);
      input.removeEventListener("keydown", handleKeyDown);
      input.removeEventListener("input", handleInput);
      input.removeEventListener("blur", handleBlur);
    };
  }, [initialText, min, max]);

  return (
    <input
      ref={inputRef}
      id="goal"
      type="text"
      inputMode="numeric"
      pattern="[0-9]*"
      aria-label="Goal input"
      autoComplete="off"
      spellCheck={false}
      className="goal-input text-center text-sm"
    />
  );
}
