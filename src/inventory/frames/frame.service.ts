
import { frameIPC } from "./frame.ipc";

import {
  validateFrame,
  validateFrameVariant,
  validateFrameStock,
} from "./frame.validation";

import type {
  Frame,
  FrameVariant,
  FrameStockMovement,
  CreateFrameData,
  UpdateFrameData,
  CreateFrameVariantData,
  UpdateFrameVariantData,
  FrameStockData,
} from "./frame.types";

export const frameService = {
  async getAll(): Promise<Frame[]> {
    return frameIPC.getAll();
  },

  async getById(id: string): Promise<Frame | null> {
    if (!id.trim()) throw new Error("Frame ID is required.");
    return frameIPC.getById(id);
  },

  async create(data: CreateFrameData): Promise<Frame> {
    const error = validateFrame(data);
    if (error) throw new Error(error);

    return frameIPC.create({
      ...data,
      brand: data.brand.trim(),
      model: data.model.trim(),
    });
  },

  async update(data: UpdateFrameData): Promise<Frame> {
    const error = validateFrame(data);
    if (error) throw new Error(error);

    return frameIPC.update(data);
  },

  async createVariant(
    data: CreateFrameVariantData
  ): Promise<FrameVariant> {
    const error = validateFrameVariant(data);
    if (error) throw new Error(error);

    if (!data.frameId.trim()) {
      throw new Error("Please select a frame.");
    }

    return frameIPC.createVariant({
      ...data,
      color: data.color.trim(),
      size: data.size.trim(),
    });
  },

  async updateVariant(
    data: UpdateFrameVariantData
  ): Promise<FrameVariant> {
    const error = validateFrameVariant(data);
    if (error) throw new Error(error);

    return frameIPC.updateVariant(data);
  },

  async addOpeningStock(
    data: FrameStockData
  ): Promise<FrameVariant> {
    const error = validateFrameStock(data);
    if (error) throw new Error(error);

    return frameIPC.addOpeningStock(data);
  },

  async adjustStock(
    data: FrameStockData
  ): Promise<FrameVariant> {
    if (!data.frameVariantId.trim()) {
      throw new Error("Please select a frame variant.");
    }

    if (!Number.isInteger(data.quantity) || data.quantity === 0) {
      throw new Error("Adjustment must be a non-zero whole number.");
    }

    return frameIPC.adjustStock(data);
  },

  async getStockHistory(
    frameVariantId: string
  ): Promise<FrameStockMovement[]> {
    if (!frameVariantId.trim()) {
      throw new Error("Please select a frame variant.");
    }

    return frameIPC.getStockHistory(frameVariantId);
  },
};
