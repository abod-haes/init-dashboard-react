import { useTranslation } from "react-i18next";

import { AppBreadcrumbs } from "@/app/layout/app-breadcrumbs.component";
import { PageHeader } from "@/shared/ui";

export default function ProfilePage() {
  const { t } = useTranslation();

  return (
    <section className="space-y-6">
      <PageHeader
        breadcrumbs={<AppBreadcrumbs />}
        title={t("sidebar.user.profile")}
      />
    </section>
  );
}
