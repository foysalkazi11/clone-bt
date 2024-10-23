export interface CanvasCommon {
  id: string;
  participantId: string;
}

export interface CanvasLine extends CanvasCommon {
  type: 'line';
  tool: 'pen' | 'eraser';
  points: number[];
  strokeWidth: number;
  color: string;
}

export interface CanvasCircle extends CanvasCommon {
  type: 'circle';
  color: string;
}

export type CanvasType = CanvasLine | CanvasCircle;

export type CanvasAction =
  | {
      action: 'draw' | 'update';
      data: CanvasType;
    }
  | {
      action: 'remove';
      data: CanvasCommon;
    };
