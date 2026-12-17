export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function formatVND(amount: number): string {
  return `${amount.toLocaleString("vi-VN")}đ`;
}
