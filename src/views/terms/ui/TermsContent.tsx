import { ROUTES } from "@/shared/config/routes";
import { LEGAL_ENTITY } from "@/shared/config/constants";
import { PASSWORD_LENGTH } from "@/shared/lib/form/fields";
import LegalDocument from "@/shared/ui/legal-document/LegalDocument";
import LegalSection from "@/shared/ui/legal-document/LegalSection";
import LegalText from "@/shared/ui/legal-document/LegalText";
import LegalList from "@/shared/ui/legal-document/LegalList";
import LegalListItem from "@/shared/ui/legal-document/LegalListItem";
import LegalLink from "@/shared/ui/legal-document/LegalLink";
import LegalContacts from "@/shared/ui/legal-document/LegalContacts";

/**
 * The terms of use (Угода користувача): using the site and the account.
 * Section 3 describes the sign-in rules of entities/account's Better Auth
 * config (email confirmation, how Google and Facebook join an existing
 * account, session length): keep the two in step. Buying is the public
 * contract's subject, not this page's.
 */
export default function TermsContent() {
  return (
    <LegalDocument title="Угода користувача" updatedAt="14 грудня 2026 р.">
      <LegalSection title="1. Загальні положення">
        <LegalText>
          Ця Угода користувача (далі — «Угода») визначає умови користування
          сайтом{" "}
          <LegalLink href="https://www.glimmer.com.ua">
            https://www.glimmer.com.ua
          </LegalLink>{" "}
          (далі — «Сайт») та особистим кабінетом на ньому. Сайт належить{" "}
          {LEGAL_ENTITY.shortName} (далі — «Адміністратор»).
        </LegalText>
        <LegalText>
          Користуючись Сайтом або створюючи кабінет, ви погоджуєтесь з цією
          Угодою та з{" "}
          <LegalLink href={ROUTES.privacyPolicy}>
            Політикою конфіденційності
          </LegalLink>
          . Купівля книг на Сайті регулюється{" "}
          <LegalLink href={ROUTES.publicContract}>
            Публічним договором
          </LegalLink>
          . Якщо ви не згодні з умовами, не користуйтеся Сайтом.
        </LegalText>
      </LegalSection>

      <LegalSection title="2. Терміни">
        <LegalList>
          <LegalListItem>
            <b>Користувач</b> — будь-яка особа, яка відвідує Сайт.
          </LegalListItem>
          <LegalListItem>
            <b>Кабінет</b> (профіль) — обліковий запис Користувача на Сайті, у
            якому зберігаються його дані та історія замовлень.
          </LegalListItem>
          <LegalListItem>
            <b>Сервіси входу</b> — Google та Facebook, через облікові записи
            яких можна створити Кабінет або увійти до нього.
          </LegalListItem>
        </LegalList>
      </LegalSection>

      <LegalSection title="3. Реєстрація та вхід">
        <LegalText>
          Кабінет не обов&apos;язковий: замовлення можна оформити і без нього.
          Створити Кабінет або увійти до нього можна одним із способів:
        </LegalText>
        <LegalList>
          <LegalListItem>
            <b>Через електронну пошту</b>: ім&apos;я, email і пароль (щонайменше{" "}
            {PASSWORD_LENGTH.min} символів). На email надходить лист із
            посиланням для підтвердження, дійсним 24 години. Увійти до Кабінету
            можна лише після підтвердження пошти.
          </LegalListItem>
          <LegalListItem>
            <b>Через Google або Facebook</b>: ви підтверджуєте вхід у вікні
            відповідного сервісу, і ми отримуємо ваше ім&apos;я, email та фото
            профілю (детальніше — у розділі 4{" "}
            <LegalLink href={ROUTES.privacyPolicy}>
              Політики конфіденційності
            </LegalLink>
            ). Якщо сервіс не підтверджує вашу пошту, ми надсилаємо лист для
            підтвердження, як і під час реєстрації через пошту.
          </LegalListItem>
        </LegalList>
        <LegalText>
          Одна адреса електронної пошти — один Кабінет. Якщо Кабінет з вашим
          email уже існує і пошту в ньому підтверджено, вхід через Google
          приєднується до нього. Facebook не підтверджує адреси пошти, тому в
          такому разі увійдіть тим способом, яким реєструвалися.
        </LegalText>
        <LegalText>
          Після підтвердження пошти в Кабінеті з&apos;являються також
          замовлення, раніше оформлені на цей email без Кабінету.
        </LegalText>
        <LegalText>
          Під час реєстрації ви зобов&apos;язуєтесь вказувати правдиві дані.
          Створювати Кабінет на чужу адресу пошти заборонено.
        </LegalText>
      </LegalSection>

      <LegalSection title="4. Безпека Кабінету">
        <LegalList>
          <LegalListItem>
            Ви самі відповідаєте за збереження пароля та доступу до своєї пошти
            й облікових записів Google чи Facebook, а також за дії, вчинені з
            вашого Кабінету.
          </LegalListItem>
          <LegalListItem>
            Не передавайте пароль іншим особам. Адміністратор ніколи не запитує
            ваш пароль.
          </LegalListItem>
          <LegalListItem>
            Якщо ви забули пароль, відновіть його на сторінці{" "}
            <LegalLink href={ROUTES.forgotPassword}>
              «Відновлення пароля»
            </LegalLink>{" "}
            — посилання надійде на вашу пошту. Доступ до пошти потрібен для
            відновлення; якщо ви його втратили, зверніться до нас.
          </LegalListItem>
          <LegalListItem>
            Сесія входу діє до 30 днів. На чужому пристрої виходьте з Кабінету
            після користування.
          </LegalListItem>
          <LegalListItem>
            Якщо ви підозрюєте, що хтось інший має доступ до вашого Кабінету,
            змініть пароль (або пароль облікового запису Google чи Facebook,
            через який ви входите) і повідомте нас.
          </LegalListItem>
        </LegalList>
      </LegalSection>

      <LegalSection title="5. Що містить Кабінет">
        <LegalText>У Кабінеті ви можете:</LegalText>
        <LegalList>
          <LegalListItem>
            переглядати свої замовлення, їхній статус і номер відправлення;
          </LegalListItem>
          <LegalListItem>
            зберігати та змінювати свої дані для доставки (ім&apos;я, прізвище,
            телефон, службу доставки, місто, відділення або адресу), щоб
            оформлювати замовлення швидше;
          </LegalListItem>
          <LegalListItem>
            змінювати пароль, якщо Кабінет створено через пошту. Якщо ви входите
            через Google чи Facebook, пароль можна встановити на сторінці{" "}
            <LegalLink href={ROUTES.forgotPassword}>
              «Відновлення пароля»
            </LegalLink>
            ;
          </LegalListItem>
          <LegalListItem>видалити Кабінет.</LegalListItem>
        </LegalList>
        <LegalText>
          Дані платіжних карток у Кабінеті не зберігаються: оплата проходить на
          сторінці платіжного сервісу.
        </LegalText>
      </LegalSection>

      <LegalSection title="6. Видалення Кабінету">
        <LegalText>
          Ви можете будь-коли видалити Кабінет самостійно: «Кабінет» → «Мої
          дані» → «Видалити кабінет». Що саме видаляється і як видалити дані без
          Кабінету — на сторінці{" "}
          <LegalLink href={ROUTES.dataDeletion}>«Видалення даних»</LegalLink>.
          Видалення не скасовує вже оформлених замовлень.
        </LegalText>
        <LegalText>
          Адміністратор може заблокувати або видалити Кабінет, який
          використовується з порушенням цієї Угоди, повідомивши про це на email
          Кабінету.
        </LegalText>
      </LegalSection>

      <LegalSection title="7. Правила користування Сайтом">
        <LegalText>Користуючись Сайтом, заборонено:</LegalText>
        <LegalList>
          <LegalListItem>
            вказувати неправдиві дані або дані інших осіб без їхньої згоди;
          </LegalListItem>
          <LegalListItem>
            намагатися отримати доступ до чужих Кабінетів або до
            адміністративних частин Сайту;
          </LegalListItem>
          <LegalListItem>
            втручатися в роботу Сайту, зокрема надсилати автоматизовані запити у
            великій кількості;
          </LegalListItem>
          <LegalListItem>
            публікувати у відгуках та зверненнях образливий, неправдивий,
            рекламний чи незаконний зміст.
          </LegalListItem>
        </LegalList>
      </LegalSection>

      <LegalSection title="8. Відгуки">
        <LegalText>
          Відгуки про книги публікуються після перевірки Адміністратором із
          зазначенням вашого імені. Адміністратор може не публікувати або
          видалити відгук, що порушує ці правила. Надсилаючи відгук, ви
          погоджуєтесь на його публікацію на Сайті.
        </LegalText>
      </LegalSection>

      <LegalSection title="9. Інтелектуальна власність">
        <LegalText>
          Тексти, дизайн, логотип, фотографії та інші матеріали Сайту належать
          Адміністратору або правовласникам і захищені законодавством про
          авторське право. Їх копіювання та використання без письмового дозволу
          заборонено.
        </LegalText>
      </LegalSection>

      <LegalSection title="10. Відповідальність">
        <LegalList>
          <LegalListItem>
            Сайт надається «як є». Адміністратор докладає зусиль для його
            безперебійної роботи, але не гарантує її відсутності перерв.
          </LegalListItem>
          <LegalListItem>
            Адміністратор не відповідає за роботу сторонніх сервісів (Google,
            Facebook, служб доставки, платіжних сервісів) та за наслідки втрати
            Користувачем доступу до своєї пошти чи облікових записів у цих
            сервісах.
          </LegalListItem>
          <LegalListItem>
            Відповідальність сторін щодо замовлень визначає{" "}
            <LegalLink href={ROUTES.publicContract}>
              Публічний договір
            </LegalLink>
            .
          </LegalListItem>
        </LegalList>
      </LegalSection>

      <LegalSection title="11. Зміни до Угоди">
        <LegalText>
          Адміністратор може змінювати цю Угоду. Нова редакція діє з дати,
          зазначеної вгорі сторінки. Користування Сайтом після цього означає
          згоду з новою редакцією. Ця Угода регулюється законодавством України.
        </LegalText>
      </LegalSection>

      <LegalSection title="12. Контакти">
        <LegalContacts />
      </LegalSection>
    </LegalDocument>
  );
}
