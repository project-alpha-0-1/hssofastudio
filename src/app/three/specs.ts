/** Plain descriptions of the 3D pieces. No Three.js here, so the catalogue stays light to load. */
export interface SofaSpec {
  kind: 'sofa';
  width: number;
  seats: number;
  arm: 'track' | 'roll' | 'wood';
  tufted?: boolean;
  chaise?: boolean;
  accent: string;
}

export interface ChairSpec {
  kind: 'chair';
  style: 'dining' | 'barrel' | 'lounge' | 'rocker';
  wood: string;
}

export interface TableSpec {
  kind: 'table';
  shape: 'rect' | 'round';
  width: number;
  depth: number;
  base: 'legs' | 'trestle' | 'pedestal' | 'metal';
  top: 'wood' | 'marble';
  chairs: number;
  seat: string;
}

export type LayerKind = 'foam' | 'spring' | 'coir' | 'latex';

export interface MattressSpec {
  kind: 'mattress';
  layers: { kind: LayerKind; height: number; color: string }[];
}

export interface CurtainSpec {
  kind: 'curtain';
  style: 'pleat' | 'sheer' | 'tieback' | 'roman';
}

export interface PillowSpec {
  kind: 'pillow';
  shape: 'square' | 'bed' | 'bolster' | 'round';
  accent: string;
}

export type ModelSpec = SofaSpec | ChairSpec | TableSpec | MattressSpec | CurtainSpec | PillowSpec;
