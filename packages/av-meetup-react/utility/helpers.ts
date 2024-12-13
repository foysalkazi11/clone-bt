export const generateLineId = () => `${Date.now()}-${Math.random()}`;

export const encoder = new TextEncoder();
export const decoder = new TextDecoder();
