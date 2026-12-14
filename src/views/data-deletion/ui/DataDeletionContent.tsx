import { ROUTES } from "@/shared/config/routes";
import {
  EMAIL_CLIENTS,
  TELEGRAM_NAME,
  TELEGRAM_URL,
} from "@/shared/config/constants";
import LegalDocument from "@/shared/ui/legal-document/LegalDocument";
import LegalSection from "@/shared/ui/legal-document/LegalSection";
import LegalText from "@/shared/ui/legal-document/LegalText";
import LegalList from "@/shared/ui/legal-document/LegalList";
import LegalListItem from "@/shared/ui/legal-document/LegalListItem";
import LegalLink from "@/shared/ui/legal-document/LegalLink";
import LegalContacts from "@/shared/ui/legal-document/LegalContacts";

/**
 * How to delete your data: the page Meta's app settings ask for as "User
 * data deletion instructions URL", and the privacy policy links to.
 * Section 1 describes features/account-settings' deleteAccount; keep the
 * two in step.
 */
export default function DataDeletionContent() {
  return (
    <LegalDocument title="Видалення даних" updatedAt="14 грудня 2026 р.">
      <LegalSection>
        <LegalText>
          Ви можете будь-коли видалити свій кабінет на Glimmer і дані, які ми
          про вас зберігаємо, — зокрема якщо ви входили через Google або
          Facebook. Нижче описано, як це зробити.
        </LegalText>
      </LegalSection>

      <LegalSection title="1. Якщо у вас є кабінет">
        <LegalList isOrdered>
          <LegalListItem>
            <LegalLink href={ROUTES.signIn}>Увійдіть</LegalLink> до кабінету так
            само, як зазвичай (через пошту, Google або Facebook).
          </LegalListItem>
          <LegalListItem>
            Відкрийте сторінку{" "}
            <LegalLink href={ROUTES.accountProfile}>«Мої дані»</LegalLink>.
          </LegalListItem>
          <LegalListItem>
            Натисніть «Видалити кабінет» унизу сторінки та підтвердьте
            видалення.
          </LegalListItem>
        </LegalList>
        <LegalText>Одразу й остаточно видаляються:</LegalText>
        <LegalList>
          <LegalListItem>
            кабінет, ваше ім&apos;я, email і пароль;
          </LegalListItem>
          <LegalListItem>
            зв&apos;язок з обліковим записом Google чи Facebook та дані,
            отримані від них;
          </LegalListItem>
          <LegalListItem>усі сесії входу на всіх пристроях;</LegalListItem>
          <LegalListItem>збережені дані для доставки;</LegalListItem>
          <LegalListItem>копії ваших замовлень у кабінеті.</LegalListItem>
        </LegalList>
        <LegalText>Відновити видалений кабінет неможливо.</LegalText>
      </LegalSection>

      <LegalSection title="2. Якщо кабінету немає або ви не можете увійти">
        <LegalText>
          Напишіть нам на{" "}
          <LegalLink href={`mailto:${EMAIL_CLIENTS}`}>
            {EMAIL_CLIENTS}
          </LegalLink>{" "}
          або в Telegram{" "}
          <LegalLink href={TELEGRAM_URL}>{TELEGRAM_NAME}</LegalLink> з темою
          «Видалення даних». Вкажіть email і номер телефону, які ви
          використовували на Сайті (у кабінеті або в замовленнях). Щоб ніхто не
          видалив чужі дані, ми можемо попросити підтвердити, що ця пошта чи
          телефон належать вам.
        </LegalText>
        <LegalText>
          Протягом 30 днів ми видалимо ваші дані, крім тих, які зобов&apos;язані
          зберігати за законом (розділ 3), і повідомимо вас про результат.
        </LegalText>
      </LegalSection>

      <LegalSection title="3. Що ми зберігаємо після видалення">
        <LegalText>
          Записи про вже оформлені замовлення (склад, сума, дані покупця та
          доставки) ми зобов&apos;язані зберігати для податкового та
          бухгалтерського обліку протягом строків, встановлених законодавством
          України. Вони не пов&apos;язані з кабінетом, не використовуються для
          реклами і видаляються після закінчення цих строків. Якщо ви хочете
          видалити дані замовлень раніше, напишіть нам — ми видалимо все, що
          дозволяє закон.
        </LegalText>
      </LegalSection>

      <LegalSection title="4. Відкликання доступу в Google чи Facebook">
        <LegalText>
          Видалення кабінету не змінює налаштувань вашого облікового запису
          Google чи Facebook. Щоб прибрати Glimmer зі списку застосунків, які
          мають доступ до вашого профілю:
        </LegalText>
        <LegalList>
          <LegalListItem>
            <b>Facebook</b>: «Налаштування та конфіденційність» → «Налаштування»
            → «Програми та вебсайти» → Glimmer → «Видалити» (
            <LegalLink href="https://www.facebook.com/settings?tab=applications">
              відкрити налаштування
            </LegalLink>
            ).
          </LegalListItem>
          <LegalListItem>
            <b>Google</b>: «Обліковий запис Google» → «Безпека» → «Ваші
            зв&apos;язки зі сторонніми додатками та сервісами» → Glimmer →
            «Видалити всі зв&apos;язки» (
            <LegalLink href="https://myaccount.google.com/connections">
              відкрити налаштування
            </LegalLink>
            ).
          </LegalListItem>
        </LegalList>
        <LegalText>
          Відкликання доступу саме по собі не видаляє ваш кабінет і дані на
          Glimmer — для цього скористайтеся розділом 1 або 2.
        </LegalText>
      </LegalSection>

      <LegalSection title="5. Контакти">
        <LegalText>
          Детальніше про те, які дані ми обробляємо, — у{" "}
          <LegalLink href={ROUTES.privacyPolicy}>
            Політиці конфіденційності
          </LegalLink>
          .
        </LegalText>
        <LegalContacts />
      </LegalSection>
    </LegalDocument>
  );
}
