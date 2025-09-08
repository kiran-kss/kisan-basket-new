
"use client";
import React, { useTransition } from "react";
interface Props {
  initialQuantity: number;
  onQuantityChange: (quantity: number) => Promise<void>;
};

export const QuantityAdjuster: React.FC<Props> = ({ initialQuantity }) => {
  const [quantity, setQuantity] = React.useState(initialQuantity);
  const [isPending, startTransition] = useTransition();
  const handleChange = (newQuantity: number) => {
    if (newQuantity < 1) return;
    setQuantity(newQuantity);
    // startTransition(() => {
    //   // onQuantityChange(newQuantity);
    // });
  };
  return (

    <form className="flex items-center border border-border rounded-lg">
      <button
        type="button"
        onClick={() => handleChange(quantity - 1)}
        disabled={isPending || quantity <= 1}
        className="inline-flex items-center justify-center text-xl h-8 w-8 hover:bg-accent hover:text-accent-foreground transition-colors"
      >
        −
      </button>
      <span
        className="px-3 py-1 text-sm font-medium"
      >
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => handleChange(quantity + 1)}
        disabled={isPending}
        className="inline-flex items-center justify-center text-xl h-8 w-8 hover:bg-accent hover:text-accent-foreground transition-colors"
      >
        +
      </button>
    </form>
  );
};