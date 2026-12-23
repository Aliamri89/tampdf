import {
  getLocalizedCategories,
  getLocalizedToolsByCategory,
  type Locale,
} from "@tampdf/config";
import { HeaderMenu, type MenuGroup } from "@/components/header-menu";
import { HeaderNav } from "@/components/header-nav";
import { LanguageMenu } from "@/components/language-menu";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Container } from "@/components/ui/container";
import { getDictionary } from "@/i18n/get-dictionary";

export function Header({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const groups: MenuGroup[] = getLocalizedCategories(locale).map((category) => ({
    id: category.id,
    name: category.name,
    icon: category.icon,
    tools: getLocalizedToolsByCategory(category.id, locale).map((tool) => ({
      slug: tool.slug,
      name: tool.name,
      shortName: tool.shortName ?? tool.name,
      icon: tool.icon,
    })),
  }));

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <Container className="flex h-[4.5rem] items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <Logo locale={locale} />
          <HeaderNav locale={locale} groups={groups} blogLabel={dict.footer.blog} />
        </div>
        <div className="flex items-center gap-2">
          {/* Phones switch language from the footer, which has the same menu. */}
          <div className="max-md:hidden">
            <LanguageMenu locale={locale} compact />
          </div>
          <ThemeToggle />
          <HeaderMenu locale={locale} groups={groups} />
        </div>
      </Container>
    </header>
  );
}
