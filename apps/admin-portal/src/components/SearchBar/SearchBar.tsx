import { Download, MoreHorizontal, Search, SlidersHorizontal, ArrowUpDown, } from "lucide-react";
import type { FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { SearchBarProps } from "@/types/types";


export const SearchBar = ({ "aria-label": ariaLabel = "Buscar", className, onFilter, onSearch, placeholder = "Buscar...", ...props }: SearchBarProps) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch?.();
  };

  return (
    <form
      className="flex w-full items-center gap-2"
      onSubmit={handleSubmit}
      role="search"
    >
      <Input
        aria-label={ariaLabel}
        className={`h-9 min-w-0 flex-1 rounded-sm border border-[#CBD5E1] bg-white px-3 text-sm text-[#0F172A] shadow-sm placeholder:text-[#94A3B8] focus-visible:border-[#CBD5E1] focus-visible:outline-none focus-visible:ring-0 ${className ?? ""}`}
        placeholder={placeholder}
        type="search"
        {...props}
      />
      <Button
        aria-label="Buscar"
        className="h-9 shrink-0 gap-2 rounded-sm bg-[#087BFF] px-4 text-white shadow-sm hover:bg-[#0668D8] focus-visible:border-transparent focus-visible:outline-none focus-visible:ring-0"
        type="submit"
      >
        <Search aria-hidden="true" className="size-4" />
        <span className="hidden @[120px]:inline">Buscar</span>
      </Button>
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <div className="min-w-0 flex-1 @container">
          <Button
            aria-label="Filtrar"
            className="h-9 w-full min-w-0 gap-0 rounded-sm border-[#CBD5E1] bg-white px-2 text-[#0F172A] shadow-sm hover:bg-[#F1F5F9] focus-visible:border-transparent focus-visible:outline-none focus-visible:ring-0 @[120px]:gap-2 @[120px]:px-3"
            onClick={onFilter}
            type="button"
            variant="outline"
          >
            <SlidersHorizontal aria-hidden="true" className="size-4" />
            <span className="hidden @[120px]:inline">Filtrar</span>
          </Button>
        </div>
        <div className="min-w-0 flex-1 @container">
          <Button
            aria-label="Ordenar"
            className="h-9 w-full min-w-0 gap-0 rounded-sm border-[#CBD5E1] bg-white px-2 text-[#0F172A] shadow-sm hover:bg-[#F1F5F9] focus-visible:border-transparent focus-visible:outline-none focus-visible:ring-0 @[120px]:gap-2 @[120px]:px-3"
            type="button"
            variant="outline"
          >
            <ArrowUpDown aria-hidden="true" className="size-4" />
            <span className="hidden @[120px]:inline">Ordenar</span>
          </Button>
        </div>
        <div className="min-w-0 flex-1 @container">
          <Button
            aria-label="Exportar"
            className="h-9 w-full min-w-0 gap-0 rounded-sm border-[#CBD5E1] bg-white px-2 text-[#0F172A] shadow-sm hover:bg-[#F1F5F9] focus-visible:border-transparent focus-visible:outline-none focus-visible:ring-0 @[120px]:gap-2 @[120px]:px-3"
            type="button"
            variant="outline"
          >
            <Download aria-hidden="true" className="size-4" />
            <span className="hidden @[120px]:inline">Exportar</span>
          </Button>
        </div>
        <div className="min-w-0 flex-1 @container">
          <Button
            aria-label="Más opciones"
            className="h-9 w-full min-w-0 gap-0 rounded-sm border-[#CBD5E1] bg-white px-2 text-[#0F172A] shadow-sm hover:bg-[#F1F5F9] focus-visible:border-transparent focus-visible:outline-none focus-visible:ring-0 @[120px]:gap-2 @[120px]:px-3"
            type="button"
            variant="outline"
          >
            <MoreHorizontal aria-hidden="true" className="size-4" />
            <span className="hidden @[120px]:inline">Más opciones</span>
          </Button>
        </div>
      </div>
    </form>
  );
};
