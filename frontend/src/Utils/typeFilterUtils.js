/**
 * Maneja la selección de tipos de Pokémon
 * @param {string[]} selectedTypes - lista actual de tipos seleccionados
 * @param {string} value - tipo marcado/desmarcado
 * @param {boolean} checked - true si se marcó, false si se desmarcó
 * @param {number} max - máximo permitido
 * @returns {string[]} - nueva lista de tipos seleccionados
 */
export function handleTypeSelection(selectedTypes, value, checked, max = 2) {
  if (checked) {
    if (selectedTypes.length >= max && !selectedTypes.includes(value)) {
      return selectedTypes; // no agrega más
    }
    return [...new Set([...selectedTypes, value])];
  } else {
    return selectedTypes.filter((t) => t !== value);
  }
}
