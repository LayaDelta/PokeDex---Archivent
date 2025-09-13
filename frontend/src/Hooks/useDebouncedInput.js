import debounce from "lodash.debounce";
import { useMemo, useState } from "react";

/**
 * Hook para manejar un input con debounce
 * @param {function} callback - función que se llama con el valor del input tras el debounce
 * @param {number} delay - tiempo de debounce en ms (default 300ms)
 */
export default function useDebouncedInput(callback, delay = 300) {
  const [value, setValue] = useState("");

  // Creamos la función debounced solo una vez
  const debouncedCallback = useMemo(
    () => debounce((val) => callback(val), delay),
    [callback, delay]
  );

  const onChange = (e) => {
    const val = e.target.value;
    setValue(val);
    debouncedCallback(val);
  };

  const triggerNow = () => {
    debouncedCallback.cancel(); // cancelar debounce pendiente
    callback(value); // ejecutar inmediatamente
  };

  return {
    value,
    onChange,
    triggerNow,
    setValue, // opcional: para resetear desde el componente
  };
}
