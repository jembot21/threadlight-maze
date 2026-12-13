// Relic ownership is run-local; gifts persist when advancing to the next maze.
import { RELICS } from './config.js';

export function hasRelic(state, effect) {
  return state.owned.some(id => RELICS[id].effect === effect);
}

export function relicOffers(state) {
  // Rotate the catalogue by chapter so every passive can appear in one campaign.
  const order = RELICS.map((_, i) => (i + state.level * 3) % RELICS.length);
  return order.filter(id => !state.owned.includes(id)).slice(0, 3);
}
