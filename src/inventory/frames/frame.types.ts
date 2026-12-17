
export type Frame = {
  id: string;
  brand: string;
  model: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  variants?: FrameVariant[];
};

export type FrameVariant = {
  id: string;
  frameId: string;
  color: string;
  size: string;
  purchasePrice: number;
  sellingPrice: number;
  physicalQuantity: number;
  reservedQuantity: number;
  availableQuantity: number;
  reorderLevel: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type FrameStockMovement = {
  id: string;
  frameVariantId: string;
  movementType: string;
  quantity: number;
  note: string | null;
  referenceId: string | null;
  createdAt: Date;
};

export type CreateFrameData = {
  id: string;
  brand: string;
  model: string;
};

export type UpdateFrameData = {
  id: string;
  brand?: string;
  model?: string;
  isActive?: boolean;
};

export type CreateFrameVariantData = {
  id: string;
  frameId: string;
  color: string;
  size: string;
  purchasePrice: number;
  sellingPrice: number;
  reorderLevel?: number;
};

export type UpdateFrameVariantData = {
  id: string;
  color?: string;
  size?: string;
  purchasePrice?: number;
  sellingPrice?: number;
  reorderLevel?: number;
  isActive?: boolean;
};

export type FrameStockData = {
  frameVariantId: string;
  quantity: number;
  note?: string | null;
};
