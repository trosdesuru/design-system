"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  type CommandSearchItem,
  filterCommandSearchItems,
} from "./search-index";

export function useCommandSearch(items: CommandSearchItem[]) {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [query, setQueryState] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);

  const results = React.useMemo(
    () => filterCommandSearchItems(items, query),
    [items, query],
  );

  const safeActiveIndex =
    results.length === 0 ? 0 : Math.min(activeIndex, results.length - 1);

  React.useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  const setQuery = React.useCallback((nextQuery: string) => {
    setQueryState(nextQuery);
    setActiveIndex(0);
  }, []);

  const handleOpenChange = React.useCallback((nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      setQueryState("");
      setActiveIndex(0);
    }
  }, []);

  const handleSelectItem = React.useCallback(
    (item: CommandSearchItem) => {
      handleOpenChange(false);
      router.push(item.href);
    },
    [handleOpenChange, router],
  );

  const handleInputKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (results.length === 0) return;

      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((prev) => (prev + 1) % results.length);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
      } else if (event.key === "Enter") {
        event.preventDefault();
        const selected = results[safeActiveIndex];
        if (selected) handleSelectItem(selected);
      }
    },
    [handleSelectItem, results, safeActiveIndex],
  );

  return {
    open,
    query,
    setQuery,
    activeIndex: safeActiveIndex,
    setActiveIndex,
    results,
    handleOpenChange,
    handleSelectItem,
    handleInputKeyDown,
  };
}
