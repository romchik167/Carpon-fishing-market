import { useEffect, useRef, useState } from "react";
import type { ProductSearchProps } from "../types";
import { Button } from "../../../components/ui/Button";
import { useTranslation } from "react-i18next";
export function ProductSearch({ onSearch }: ProductSearchProps) {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onSearch(searchTerm);
    }, 500);
    return () => {
      clearTimeout(timeoutId);
    };
  }, [onSearch, searchTerm]);
  const clearSearchTerm = () => {
    setSearchTerm("");
    inputRef.current?.focus();
  };
  return (
    <div className="input-group">
      <input
        type="text"
        className="form-control"
        ref={inputRef}
        value={searchTerm}
        placeholder={t("catalog.searchPlaceholder")}
        onChange={(e) => {
          setSearchTerm(e.target.value);
        }}
      />
      {searchTerm.length >= 3 && (
        <Button variant="danger" size="sm" onClick={clearSearchTerm}>
          {t("catalog.clear")}
        </Button>
      )}
    </div>
  );
}
