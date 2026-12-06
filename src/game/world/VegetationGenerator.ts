import { BALANCE_CONFIG } from '../config/balanceConfig';
import { DEFAULT_V6_CONFIG } from '../config/worldGenV6Config';
import { generateLegacyChunkVegetation } from './legacy/LegacyVegetationGeneratorV5';
import { VegetationInstance, WorldData } from './types';
import { generateV6ChunkVegetation } from './v6/ForestAndPlantEngine';

export const TREE_SILHOUETTE_COUNT = 4;

/**
 * Resolve natural regeneration duration (in game minutes) directly from a stable nodeId prefix.
 */
export function getRegenMinutesForNodeId(nodeId: string): number {
  const ic = BALANCE_CONFIG.INTERACTION;
  if (
    nodeId.startsWith('tf_') ||
    nodeId.startsWith('tfb_') ||
    nodeId.startsWith('tfc_') ||
    nodeId.startsWith('v5t_')
  ) {
    return ic.FRUIT_REGEN_GAME_MIN;
  }
  if (nodeId.startsWith('bb_') || nodeId.startsWith('v5f_')) return ic.BERRY_REGEN_GAME_MIN;
  if (nodeId.startsWith('vg_') || nodeId.startsWith('v5v_')) return ic.VEG_REGEN_GAME_MIN;
  if (nodeId.startsWith('gr_') || nodeId.startsWith('v5m_')) return ic.GROUND_REGEN_GAME_MIN;
  return 0;
}

/**
 * Deterministically generate all trees, geological boulders/ores, bushes, wild flora & pickups
 * for a 32x32 chunk, seamlessly dispatching V6 worlds vs legacy V3-V5 saves.
 */
export function generateChunkVegetation(
  world: WorldData,
  chunkX: number,
  chunkY: number
): VegetationInstance[] {
  if ((world.worldGenVersion ?? 3) >= 6) {
    return generateV6ChunkVegetation(
      world,
      chunkX,
      chunkY,
      world.v6Data?.config ?? DEFAULT_V6_CONFIG
    );
  }
  return generateLegacyChunkVegetation(world, chunkX, chunkY);
}
