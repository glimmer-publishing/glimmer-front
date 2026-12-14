import { ROUTES } from "@/shared/config/routes";
import { LEGAL_ENTITY } from "@/shared/config/constants";
import LegalDocument from "@/shared/ui/legal-document/LegalDocument";
import LegalSection from "@/shared/ui/legal-document/LegalSection";
import LegalText from "@/shared/ui/legal-document/LegalText";
import LegalList from "@/shared/ui/legal-document/LegalList";
import LegalListItem from "@/shared/ui/legal-document/LegalListItem";
import LegalLink from "@/shared/ui/legal-document/LegalLink";
import LegalContacts from "@/shared/ui/legal-document/LegalContacts";

/**
 * The privacy policy text. Google's OAuth review reads section 4 (data from
 * Google and Facebook sign-in); keep it in step with the providers and
 * scopes in entities/account's Better Auth config, and section 5 in step
 * with the analytics tags in shared/ui/analytics.
 */
export default function PrivacyPolicyContent() {
  return (
    <LegalDocument
      title="Політика конфіденційності"
      updatedAt="14 грудня 2026 р."
    >
      <LegalSection>
        <LegalText>
          Ця Політика конфіденційності визначає, які персональні дані збирає
          інтернет-магазин Glimmer на сайті{" "}
          <LegalLink href="https://www.glimmer.com.ua">
            https://www.glimmer.com.ua
          </LegalLink>{" "}
          (далі — «Сайт»), для чого вони використовуються, кому передаються, як
          довго зберігаються і як їх видалити. Обробка персональних даних
          здійснюється відповідно до Закону України «Про захист персональних
          даних».
        </LegalText>
        <LegalText>
          Власник Сайту та володілець персональних даних —{" "}
          {LEGAL_ENTITY.shortName} (далі — «Ми»):
        </LegalText>
        <LegalContacts />
      </LegalSection>

      <LegalSection title="1. Які дані ми збираємо">
        <LegalText>
          Ми збираємо лише ті дані, які ви надаєте самі, і технічні дані,
          потрібні для роботи Сайту:
        </LegalText>
        <LegalList>
          <LegalListItem>
            <b>Під час оформлення замовлення</b> (з кабінетом або без нього):
            ім&apos;я та прізвище покупця й отримувача, номер телефону, email,
            служба доставки, місто, відділення або адреса, спосіб оплати,
            промокод, коментар до замовлення, склад і сума замовлення.
          </LegalListItem>
          <LegalListItem>
            <b>Під час реєстрації кабінету</b> через пошту: ім&apos;я, email і
            пароль. Пароль зберігається лише у вигляді незворотного хешу — ми не
            бачимо і не можемо відновити його.
          </LegalListItem>
          <LegalListItem>
            <b>Під час входу через Google або Facebook</b>: дані, описані в
            розділі 4.
          </LegalListItem>
          <LegalListItem>
            <b>У кабінеті</b>: збережені дані для доставки (ім&apos;я, прізвище,
            телефон, служба доставки, місто, відділення або адреса) та історія
            ваших замовлень.
          </LegalListItem>
          <LegalListItem>
            <b>Під час входу в кабінет</b>: IP-адреса та тип браузера сесії —
            для захисту облікового запису.
          </LegalListItem>
          <LegalListItem>
            <b>У формах зворотного зв&apos;язку та відгуків</b>: ім&apos;я,
            email і текст повідомлення або відгуку.
          </LegalListItem>
          <LegalListItem>
            <b>У вашому браузері</b> (локальне сховище): кошик, обране,
            переглянуті книги, мітки рекламної кампанії, з якої ви прийшли
            (UTM), дані останнього замовлення (ім&apos;я, телефон, email і
            адреса доставки — для сторінки підтвердження), ознака входу в
            кабінет і службові позначки аналітики. Вміст кошика також
            надсилається на наш сервер для розрахунку ціни та в аналітику
            (розділ 5).
          </LegalListItem>
          <LegalListItem>
            <b>Файли cookie та аналітика</b>: див. розділ 5.
          </LegalListItem>
        </LegalList>
        <LegalText>
          Платіжні дані (номер картки тощо) вводяться на сторінці платіжного
          сервісу і нам не передаються та нами не зберігаються.
        </LegalText>
      </LegalSection>

      <LegalSection title="2. Для чого ми використовуємо дані">
        <LegalList>
          <LegalListItem>
            Оформлення, оплата, доставка замовлення та зв&apos;язок щодо його
            статусу.
          </LegalListItem>
          <LegalListItem>
            Створення кабінету, вхід до нього, показ історії замовлень і швидше
            оформлення наступних замовлень.
          </LegalListItem>
          <LegalListItem>
            Надсилання службових листів: підтвердження пошти, відновлення
            пароля, підтвердження замовлення.
          </LegalListItem>
          <LegalListItem>
            Відповіді на звернення та публікація відгуків про книги (з вашим
            ім&apos;ям, без email).
          </LegalListItem>
          <LegalListItem>
            Аналіз відвідуваності, покращення Сайту та вимірювання ефективності
            реклами.
          </LegalListItem>
          <LegalListItem>
            Виконання вимог законодавства, зокрема податкового та
            бухгалтерського обліку.
          </LegalListItem>
        </LegalList>
      </LegalSection>

      <LegalSection title="3. Кому ми передаємо дані">
        <LegalText>
          Ми не продаємо персональні дані. Ми передаємо їх лише в обсязі,
          потрібному для зазначених цілей, таким отримувачам:
        </LegalText>
        <LegalList>
          <LegalListItem>
            Службам доставки «Нова Пошта» та «Укрпошта» — для доставки посилок.
          </LegalListItem>
          <LegalListItem>
            Платіжному сервісу monobank (MonoPay) та банкам — для проведення
            оплати.
          </LegalListItem>
          <LegalListItem>
            CRM-системі KeyCRM — для обробки та обліку замовлень.
          </LegalListItem>
          <LegalListItem>
            Нашим працівникам через робочий чат у Telegram — сповіщення про нові
            замовлення, звернення та відгуки.
          </LegalListItem>
          <LegalListItem>
            Сервісу Resend — для надсилання службових листів.
          </LegalListItem>
          <LegalListItem>
            Хостингу та базі даних (Vercel, Neon, сервери в ЄС) — для роботи
            Сайту та зберігання кабінетів і замовлень.
          </LegalListItem>
          <LegalListItem>
            Google та Meta — для входу через ці сервіси (розділ 4), аналітики та
            реклами (розділ 5).
          </LegalListItem>
          <LegalListItem>
            Державним органам — лише у випадках, передбачених законом.
          </LegalListItem>
        </LegalList>
      </LegalSection>

      <LegalSection title="4. Вхід через Google або Facebook">
        <LegalText>
          Ви можете створити кабінет або увійти до нього за допомогою облікового
          запису Google чи Facebook. У такому разі ми отримуємо від відповідного
          сервісу лише базові дані профілю, на передачу яких ви погоджуєтесь у
          вікні Google або Facebook, і технічні токени входу:
        </LegalText>
        <LegalList>
          <LegalListItem>ваше ім&apos;я;</LegalListItem>
          <LegalListItem>адресу електронної пошти;</LegalListItem>
          <LegalListItem>посилання на фото профілю;</LegalListItem>
          <LegalListItem>
            ідентифікатор вашого облікового запису в цьому сервісі;
          </LegalListItem>
          <LegalListItem>
            технічні токени входу, які видає сервіс. Вони зберігаються в нашій
            базі даних, не використовуються для доступу до ваших даних у Google
            чи Facebook і видаляються разом із кабінетом.
          </LegalListItem>
        </LegalList>
        <LegalText>
          Ці дані використовуються лише для того, щоб створити ваш кабінет,
          впізнавати вас під час входу та підставляти ім&apos;я і email в
          замовлення. Ми не отримуємо ваш пароль від Google чи Facebook, не
          отримуємо доступу до ваших контактів, листів, публікацій чи інших
          даних, нічого не публікуємо від вашого імені, не продаємо ці дані та
          не використовуємо їх для реклами.
        </LegalText>
        <LegalText>
          Використання та передача інформації, отриманої від API Google,
          відповідає{" "}
          <LegalLink href="https://developers.google.com/terms/api-services-user-data-policy">
            Політиці щодо даних користувачів сервісів Google API
          </LegalLink>
          , зокрема вимогам обмеженого використання (Limited Use).
        </LegalText>
        <LegalText>
          Ви можете будь-коли відкликати доступ Glimmer у налаштуваннях{" "}
          <LegalLink href="https://myaccount.google.com/connections">
            облікового запису Google
          </LegalLink>{" "}
          або{" "}
          <LegalLink href="https://www.facebook.com/settings?tab=applications">
            Facebook
          </LegalLink>
          . Відкликання доступу не видаляє ваш кабінет — як його видалити,
          описано на сторінці{" "}
          <LegalLink href={ROUTES.dataDeletion}>«Видалення даних»</LegalLink>.
        </LegalText>
      </LegalSection>

      <LegalSection title="5. Файли cookie, аналітика та реклама">
        <LegalText>Сайт використовує:</LegalText>
        <LegalList>
          <LegalListItem>
            <b>Необхідні cookie</b> — для входу в кабінет і захисту сесії. Без
            них кабінет не працює.
          </LegalListItem>
          <LegalListItem>
            <b>Google Analytics 4 та Google Tag Manager</b> — статистика
            відвідувань: які сторінки переглядають, з якого пристрою та джерела
            приходять.
          </LegalListItem>
          <LegalListItem>
            <b>Google Ads</b> — вимірювання ефективності реклами та показ
            реклами відвідувачам Сайту. Після оформлення замовлення Google Ads
            отримує його номер, склад і суму, а також ваші email і номер
            телефону — у захешованому (незворотно зашифрованому) вигляді, для
            зіставлення замовлення з переглянутою рекламою (розширені
            конверсії).
          </LegalListItem>
          <LegalListItem>
            <b>Meta Pixel</b> (Facebook, Instagram) — вимірювання ефективності
            реклами. Meta отримує лише факт подій: перегляд сторінки, додавання
            до кошика, початок оформлення та покупка — без складу, суми чи ваших
            контактних даних.
          </LegalListItem>
          <LegalListItem>
            Google і Meta також отримують ідентифікатори cookie вашого браузера.
          </LegalListItem>
        </LegalList>
        <LegalText>
          Google та Meta обробляють ці дані відповідно до власних політик
          конфіденційності. Ви можете заблокувати або видалити cookie у
          налаштуваннях браузера, а також керувати рекламою в налаштуваннях{" "}
          <LegalLink href="https://myadcenter.google.com">Google</LegalLink> і{" "}
          <LegalLink href="https://www.facebook.com/adpreferences">
            Meta
          </LegalLink>
          . Блокування необхідних cookie унеможливить вхід до кабінету.
        </LegalText>
      </LegalSection>

      <LegalSection title="6. Строк зберігання">
        <LegalList>
          <LegalListItem>
            Дані кабінету та збережені дані для доставки — доки існує кабінет.
          </LegalListItem>
          <LegalListItem>
            Сесії входу — до 30 днів або до виходу з кабінету.
          </LegalListItem>
          <LegalListItem>
            Дані замовлень — протягом строків, встановлених законодавством
            України (зокрема податковим і бухгалтерським), але не довше, ніж це
            потрібно для цілей обробки.
          </LegalListItem>
          <LegalListItem>
            Звернення та відгуки — доки вони потрібні для відповіді або
            опубліковані на Сайті.
          </LegalListItem>
        </LegalList>
      </LegalSection>

      <LegalSection title="7. Видалення даних">
        <LegalText>
          Якщо у вас є кабінет, ви можете видалити його самостійно на сторінці{" "}
          <LegalLink href={ROUTES.accountProfile}>«Мої дані»</LegalLink> →
          «Видалити кабінет». Разом із кабінетом одразу видаляються ваші сесії,
          зв&apos;язок з Google чи Facebook, збережені дані для доставки та
          копії ваших замовлень у кабінеті.
        </LegalText>
        <LegalText>
          Записи про вже оформлені замовлення в нашій системі обліку замовлень
          (KeyCRM) зберігаються протягом строків, встановлених законом. Якщо ви
          хочете видалити й ці дані в межах, які дозволяє закон, або у вас немає
          кабінету — напишіть нам. Детальна інструкція — на сторінці{" "}
          <LegalLink href={ROUTES.dataDeletion}>«Видалення даних»</LegalLink>.
        </LegalText>
      </LegalSection>

      <LegalSection title="8. Захист даних">
        <LegalText>
          Сайт працює через захищене з&apos;єднання HTTPS. Паролі зберігаються у
          вигляді хешу, доступ до даних мають лише працівники, яким він потрібен
          для виконання замовлень, та сервіси, перелічені в розділі 3.
        </LegalText>
      </LegalSection>

      <LegalSection title="9. Ваші права">
        <LegalText>
          Відповідно до статті 8 Закону України «Про захист персональних даних»
          ви маєте право:
        </LegalText>
        <LegalList>
          <LegalListItem>
            знати, які ваші дані ми обробляємо, з якою метою і кому їх
            передаємо;
          </LegalListItem>
          <LegalListItem>
            вимагати виправлення, оновлення або видалення своїх даних;
          </LegalListItem>
          <LegalListItem>
            відкликати згоду на обробку даних (зокрема доступ, наданий через
            Google чи Facebook);
          </LegalListItem>
          <LegalListItem>
            подати скаргу Уповноваженому Верховної Ради України з прав людини
            або до суду.
          </LegalListItem>
        </LegalList>
      </LegalSection>

      <LegalSection title="10. Діти">
        <LegalText>
          Сайт не призначений для збору даних дітей віком до 14 років. Якщо ви
          вважаєте, що дитина передала нам свої дані, напишіть нам — ми їх
          видалимо.
        </LegalText>
      </LegalSection>

      <LegalSection title="11. Зміни до політики">
        <LegalText>
          Ми можемо оновлювати цю Політику. Нова редакція діє з дати, зазначеної
          вгорі сторінки. Користування Сайтом після цього означає згоду з новою
          редакцією. Умови користування Сайтом та кабінетом викладено в{" "}
          <LegalLink href={ROUTES.terms}>Угоді користувача</LegalLink>, умови
          купівлі — у{" "}
          <LegalLink href={ROUTES.publicContract}>
            Публічному договорі
          </LegalLink>
          .
        </LegalText>
      </LegalSection>

      <LegalSection title="12. Контакти">
        <LegalText>
          З будь-яких питань щодо ваших персональних даних звертайтеся до нас за
          контактами, наведеними вгорі сторінки.
        </LegalText>
      </LegalSection>
    </LegalDocument>
  );
}
