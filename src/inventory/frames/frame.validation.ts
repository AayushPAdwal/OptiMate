
import type {
  CreateFrameData,
  CreateFrameVariantData,
  FrameStockData,
  UpdateFrameData,
  UpdateFrameVariantData,
} from "./frame.types";

export function validateFrame(data: CreateFrameData | UpdateFrameData): string | null {
  if ("brand" in data && data.brand !== undefined && !data.brand.trim()) {
    return "Brand name is required.";
  }

  if ("model" in data && data.model !== undefined && !data.model.trim()) {
    return "Model name is required.";
  }

  return null;
}

export function validateFrameVariant(
  data: CreateFrameVariantData | UpdateFrameVariantData
): string | null {
  if ("color" in data && data.color !== undefined && !data.color.trim()) {
    return "Frame colour is required.";
  }

  if ("size" in data && data.size !== undefined && !data.size.trim()) {
    return "Frame size is required.";
  }

  if (
    "purchasePrice" in data &&
    data.purchasePrice !== undefined &&
    (!Number.isFinite(data.purchasePrice) || data.purchasePrice < 0)
  ) {
    return "Purchase price must be a valid non-negative amount.";
  }

  if (
    "sellingPrice" in data &&
    data.sellingPrice !== undefined &&
    (!Number.isFinite(data.sellingPrice) || data.sellingPrice < 0)
  ) {
    return "Selling price must be a valid non-negative amount.";
  }

  if (
    "reorderLevel" in data &&
    data.reorderLevel !== undefined &&
    (!Number.isInteger(data.reorderLevel) || data.reorderLevel < 0)
  ) {
    return "Reorder level must be a non-negative whole number.";
  }

  return null;
}

export function validateFrameStock(data: FrameStockData): string | null {
  if (!data.frameVariantId.trim()) {
    return "Please select a frame variant.";
  }

  if (!Number.isInteger(data.quantity) || data.quantity <= 0) {
    return "Stock quantity must be a positive whole number.";
  }

  return null;
}
