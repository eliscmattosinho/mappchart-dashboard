export const trim = (text: string): string => text?.trim() || "";

export const toBoolean = (val: string): boolean =>
  val?.trim().toUpperCase() === "TRUE";

export const toNumber = (val: string): number => {
  if (!val) return 0;
  const parsed = Number(val.replace(",", "."));
  return isNaN(parsed) ? 0 : parsed;
};
