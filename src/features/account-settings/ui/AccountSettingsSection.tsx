import { ReactNode } from "react";

type AccountSettingsSectionProps = {
  /* The section's heading. */
  title: string;
  /* A line under the heading. */
  description?: string;
  /* The form. */
  children: ReactNode;
};

/**
 * One headed block of the "Мої дані" page.
 */
export default function AccountSettingsSection({
  title,
  description,
  children,
}: AccountSettingsSectionProps) {
  return (
    <section className="px-4 py-5 lg:px-6 lg:py-6 rounded-[12px] border border-gray bg-white">
      <h3 className="mb-1 text-[15px] lg:text-[18px] font-medium leading-[120%]">
        {title}
      </h3>
      {!!description && (
        <p className="mb-5 text-[11px] lg:text-[13px] font-light text-placeholder">
          {description}
        </p>
      )}
      <div className={description ? "" : "mt-5"}>{children}</div>
    </section>
  );
}
