export function bdt(amount: number): string {
  return `৳ ${amount.toLocaleString("en-BD", { maximumFractionDigits: 2 })}`;
}

export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
