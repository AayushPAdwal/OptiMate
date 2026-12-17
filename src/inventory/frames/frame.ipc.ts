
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

export const frameIPC = {
  getAll: (): Promise<Frame[]> => {
    return window.frameAPI.getAll();
  },

  getById: (id: string): Promise<Frame | null> => {
    return window.frameAPI.getById(id);
  },

  create: (data: CreateFrameData): Promise<Frame> => {
    return window.frameAPI.create(data);
  },

  update: (data: UpdateFrameData): Promise<Frame> => {
    return window.frameAPI.update(data);
  },

  createVariant: (data: CreateFrameVariantData): Promise<FrameVariant> => {
    return window.frameAPI.createVariant(data);
  },

  updateVariant: (data: UpdateFrameVariantData): Promise<FrameVariant> => {
    return window.frameAPI.updateVariant(data);
  },

  addOpeningStock: (data: FrameStockData): Promise<FrameVariant> => {
    return window.frameAPI.addOpeningStock(data);
  },

  adjustStock: (data: FrameStockData): Promise<FrameVariant> => {
    return window.frameAPI.adjustStock(data);
  },

  getStockHistory: (
    frameVariantId: string
  ): Promise<FrameStockMovement[]> => {
    return window.frameAPI.getStockHistory(frameVariantId);
  },
};
