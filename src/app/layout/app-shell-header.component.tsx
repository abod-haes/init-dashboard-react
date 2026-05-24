import { Bell, Check, CircleHelp, Languages, Loader2, Menu, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import { APP_ROUTES } from "@/app/router/route-object.type";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { httpClient } from "@/core/api/http.services";
import { useDebounce } from "@/shared/hooks/use-debounce.hook";

type PublicSearchItem = {
  id: number | string;
  serial: string;
  guestName: string;
  hotelName: string;
  startDate: string;
  endDate: string;
  reservationId: number | string;
  url: string;
};

type PublicSearchApiResponse = {
  success?: boolean;
  message?: string;
  data?: PublicSearchItem[];
};

type AppShellHeaderProps = {
  onOpenMobileMenu: () => void;
};

export function AppShellHeader({ onOpenMobileMenu }: AppShellHeaderProps) {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const isRtl = i18n.dir() === "rtl";
  const activeLanguage = (i18n.resolvedLanguage ?? i18n.language).split("-")[0];
  const [searchValue, setSearchValue] = useState("");
  const [searchResults, setSearchResults] = useState<PublicSearchItem[]>([]);
  const [isSearchLoading, setIsSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState("");
  const debouncedSearchValue = useDebounce(searchValue, 350);
  const normalizedSearchValue = debouncedSearchValue.trim();
  const isSearchOpen = normalizedSearchValue.length > 0;

  const changeLanguage = (language: "ar" | "en") => {
    if (activeLanguage === language) return;
    void i18n.changeLanguage(language);
  };

  useEffect(() => {
    let ignore = false;

    if (!normalizedSearchValue) {
      setSearchResults([]);
      setSearchError("");
      setIsSearchLoading(false);
      return;
    }

    async function runPublicSearch() {
      setIsSearchLoading(true);
      setSearchError("");

      try {
        const { data } = await httpClient.get<PublicSearchApiResponse>("/api/v1/search", {
          params: { query: normalizedSearchValue },
        });

        if (ignore) {
          return;
        }

        setSearchResults(Array.isArray(data?.data) ? data.data : []);
      } catch (_error) {
        if (ignore) {
          return;
        }

        setSearchResults([]);
        setSearchError(t("layout.header.searchError"));
      } finally {
        if (!ignore) {
          setIsSearchLoading(false);
        }
      }
    }

    void runPublicSearch();

    return () => {
      ignore = true;
    };
  }, [normalizedSearchValue, t]);

  return (
    <header className="flex items-center gap-3 border-b border-border/80 bg-card px-4 py-2.5">
      <div className="min-w-0 flex-1">
        <div className="relative max-w-xl">
          <Input
            type="search"
            aria-label={t("layout.header.searchInput")}
            placeholder={t("layout.header.searchPlaceholder")}
            startIcon={<Search />}
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
          />

          {isSearchOpen ? (
            <div className="absolute inset-x-0 top-[calc(100%+0.4rem)] z-50 rounded-lg border border-border/90 bg-popover p-2 shadow-sm">
              {isSearchLoading ? (
                <div className="flex items-center gap-2 px-2 py-2 text-sm text-muted-foreground">
                  <Loader2 className="size-4 animate-spin" />
                  {t("layout.header.searchLoading")}
                </div>
              ) : null}

              {!isSearchLoading && searchError ? (
                <p className="px-2 py-2 text-sm text-destructive">{searchError}</p>
              ) : null}

              {!isSearchLoading && !searchError && searchResults.length === 0 ? (
                <p className="px-2 py-2 text-sm text-muted-foreground">
                  {t("layout.header.searchNoResults")}
                </p>
              ) : null}

              {!isSearchLoading && !searchError && searchResults.length > 0 ? (
                <div className="max-h-80 space-y-1 overflow-y-auto">
                  {searchResults.map((item) => (
                    <button
                      key={`${item.id}-${item.reservationId}`}
                      type="button"
                      className="w-full rounded-lg px-2 py-2 text-start transition-colors hover:bg-muted/60"
                      onClick={() => {
                        navigate(item.url || APP_ROUTES.root.path);
                        setSearchValue("");
                      }}
                    >
                      <p className="truncate text-sm font-semibold text-foreground">
                        {item.guestName || t("layout.header.searchResultFallbackTitle")}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {item.hotelName}
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        {item.startDate} - {item.endDate}
                      </p>
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>

      <div className="app-shell-header-actions flex items-center gap-1.5">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={t("layout.header.notifications")}
        >
          <Bell className="size-4" />
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={t("layout.header.helpCenter")}
                    >
          <CircleHelp className="size-4" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label={t("layout.language.menuLabel")}
              className="text-muted-foreground hover:bg-muted/60 hover:text-foreground"
            >
              <Languages className="size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align={isRtl ? "start" : "end"}
            sideOffset={8}
            className="w-40 min-w-40"
          >
            <DropdownMenuItem
              className="justify-between gap-3"
              onSelect={() => changeLanguage("ar")}
            >
              <span>{t("layout.language.arabicName")}</span>
              {activeLanguage === "ar" ? (
                <Check className="size-4 text-primary" />
              ) : null}
            </DropdownMenuItem>
            <DropdownMenuItem
              className="justify-between gap-3"
              onSelect={() => changeLanguage("en")}
            >
              <span>{t("layout.language.englishName")}</span>
              {activeLanguage === "en" ? (
                <Check className="size-4 text-primary" />
              ) : null}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={t("layout.mobile.openNavigation")}
          className="app-shell-mobile-menu ml-2 text-muted-foreground hover:bg-muted/60 hover:text-foreground md:hidden"
          onClick={onOpenMobileMenu}
        >
          <Menu className="size-4" />
        </Button>
      </div>
    </header>
  );
}
