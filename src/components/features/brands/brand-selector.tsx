"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Building2, Check, ChevronsUpDown } from "lucide-react";

interface Brand {
  id: string;
  name: string;
  slug: string;
  primaryColor: string;
}

interface BrandSelectorProps {
  brands: Brand[];
  currentBrand: Brand;
  onSelectBrand: (brand: Brand) => void;
}

export function BrandSelector({
  brands,
  currentBrand,
  onSelectBrand,
}: BrandSelectorProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" className="h-9 gap-2 px-2" />}>
          <div
            className="h-5 w-5 rounded"
            style={{ backgroundColor: currentBrand.primaryColor }}
          />
          <span className="font-medium">{currentBrand.name}</span>
          <ChevronsUpDown className="h-4 w-4 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        {brands.map((brand) => (
          <DropdownMenuItem
            key={brand.id}
            onClick={() => onSelectBrand(brand)}
            className="gap-2"
          >
            <div
              className="h-5 w-5 rounded"
              style={{ backgroundColor: brand.primaryColor }}
            />
            <span className="flex-1">{brand.name}</span>
            {brand.id === currentBrand.id && <Check className="h-4 w-4" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
