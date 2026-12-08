"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/format";
import type { CartItem as CartItemType } from "@/types";

interface CartItemProps {
  item: CartItemType;
  onNavigate?: () => void;
}

export function CartItem({ item, onNavigate }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useStore();

  return (
    <div className="flex gap-4 border-b border-border py-5 first:pt-0">
      <Link
        href={`/product/${item.slug}`}
        onClick={onNavigate}
        className="relative h-[112px] w-[90px] shrink-0 overflow-hidden bg-card"
      >
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="90px"
          className="object-cover"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link
              href={`/product/${item.slug}`}
              onClick={onNavigate}
              className="text-[11px] uppercase text-foreground transition-colors hover:text-primary"
            >
              {item.name}
            </Link>
            <p className="mt-1 text-[10px] text-muted-foreground">
              {item.concentration} · {item.sizeLabel}
            </p>
          </div>

          <button
            type="button"
            onClick={() => removeFromCart(item.key)}
            aria-label={`Remove ${item.name} from bag`}
            className="p-1 text-muted-foreground transition-colors hover:text-foreground"
          >
            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.25} />
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="inline-flex h-[34px] items-center border border-border">
            <button
              type="button"
              onClick={() => updateQuantity(item.key, -1)}
              aria-label={`Decrease quantity of ${item.name}`}
              className="flex h-full w-8 items-center justify-center text-muted-foreground transition-colors hover:text-primary"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="min-w-[28px] text-center text-[11px] text-foreground">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => updateQuantity(item.key, 1)}
              aria-label={`Increase quantity of ${item.name}`}
              className="flex h-full w-8 items-center justify-center text-muted-foreground transition-colors hover:text-primary"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>

          <p className="text-[11px] text-foreground">
            {formatPrice(item.price * item.quantity)}
          </p>
        </div>
      </div>
    </div>
  );
}
