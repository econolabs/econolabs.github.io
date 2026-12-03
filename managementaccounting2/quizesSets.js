let quizesSets = [


{
    id: "book_purchases_vat_task",
    type: "mathwithrandomnumber",
    header: "Типовая задача",
    title: "НДС в книге покупок",
    theme: "Основные корпоративные налоги",
    text: "Купили товар за {={var1-10}*50} млн. руб. (в том числе НДС -22%), продали 90% товара за  {={var1-10}*(1+{var1-10}/10)*50} млн. руб. (в том числе НДС -22%). Оплачено поставщикам 50% задолженности, покупатели заплатили 80% долга. Найти налог НДС в книге покупок.",
    answer: "{var1-10}*50*22/122"
},

{
    id: "book_sales_vat_task",
    type: "mathwithrandomnumber",
    header: "Типовая задача",
    title: "НДС в книге продаж",
    theme: "Основные корпоративные налоги",
    text: "Купили товар за {={var1-10}*50} млн. руб. (в том числе НДС -22%), продали 90% товара за  {={var1-10}*(1+{var1-10}/10)*50} млн. руб. (в том числе НДС -22%). Оплачено поставщикам 50% задолженности, покупатели заплатили 80% долга. Найти налог НДС в книге продаж.",
    answer: "{var1-10}*(1+{var1-10}/10)*50*22/122"
},

{
    id: "vat_reporting_period_task",
    type: "mathwithrandomnumber",
    header: "Типовая задача",
    title: "НДС за отчетный период",
    theme: "Основные корпоративные налоги",
    text: "Купили товар за {={var1-10}*50} млн. руб. (в том числе НДС -22%), продали 90% товара за  {={var1-10}*(1+{var1-10}/10)*50} млн. руб. (в том числе НДС -22%). Оплачено поставщикам 50% задолженности, покупатели заплатили 80% долга. Найти налог НДС за отчетный период.",
    answer: "({var1-10}*(1+{var1-10}/10)-{var1-10})*50*22/122"
},

{
    id: "vat_april_payment_task",
    type: "mathwithrandomnumber",
    header: "Типовая задача",
    title: "НДС к платежу в апреле",
    theme: "Основные корпоративные налоги",
    text: "Купили в январе товар за {={var1-10}*50} млн. руб. (в том числе НДС -22%), продали 90% товара в феврале за  {={var1-10}*(1+{var1-10}/10)*50} млн. руб. (в том числе НДС -22%). Оплачено поставщикам 50% задолженности, покупатели заплатили 80% долга. НДС к платежу в апреле?",
    answer: "({var1-10}*(1+{var1-10}/10)-{var1-10})*50*22/(122*3)"
},

{
    id: "organization_income_task",
    type: "mathwithrandomnumber",
    header: "Типовая задача",
    title: "Доходы организации",
    theme: "Основные корпоративные налоги",
    text: "Купили товар за {={var1-10}*50/2} млн. руб. (в том числе НДС -22%), продали 90% товара за  {={var1-10}*50} млн. руб. (в том числе НДС -22%). Оплачено поставщикам 50% задолженности, покупатели заплатили 80% долга. Найти доходы организации",
    answer: "{var1-10}*50*100/122"
},

{
    id: "organization_expenses_task",
    type: "mathwithrandomnumber",
    header: "Типовая задача",
    title: "Расходы организации",
    theme: "Основные корпоративные налоги",
    text: "Купили товар за {={var1-10}*50/2} млн. руб. (в том числе НДС -22%), продали {=(60+{var1-10}*4)}% товара за  {={var1-10}*50} млн. руб. (в том числе НДС -22%). Оплачено поставщикам 50% задолженности, покупатели заплатили 80% долга. Найти расходы организации",
    answer: "{var1-10}*50*(60+{var1-10}*4)/(2*122)"
},


{
    id: "profit_period_task",
    type: "mathwithrandomnumber",
    header: "Типовая задача",
    title: "Прибыль за период",
    theme: "Основные корпоративные налоги",
    text: "Купили товар за {={var1-10}*25} млн. руб. (в том числе НДС -22%), продали {=85+{var1-10}}% товара за {={var1-10}*50} млн. руб. (в том числе НДС -22%). Оплачено поставщикам 50% задолженности, покупатели заплатили 80% долга. Найти прибыль за период",
    answer: "({var1-10}*50-{var1-10}*0.25*(85+{var1-10}))*100/122"
},

{
    id: "income_tax_period_task",
    type: "mathwithrandomnumber",
    header: "Типовая задача",
    title: "Налог на прибыль за период",
    theme: "Основные корпоративные налоги",
    text: "Купили товар за {={var1-10}*25} млн. руб. (в том числе НДС -22%), продали {=85+{var1-10}}% товара за {={var1-10}*50} млн. руб. (в том числе НДС -22%). Оплачено поставщикам 50% задолженности, покупатели заплатили 80% долга. Найти налог на прибыль за период",
    answer: "({var1-10}*50-{var1-10}*0.25*(85+{var1-10}))*25/122"
},


{
    id: "costcalculations1",
    type: "mathwithrandomnumber",
    header: "Типовая задача",
    title: "Расчет цены продукта",
    theme: "Калькулирование",
    text: `Прямые затраты по мороженому Солнышко {={var1-10}*9} млн. руб., по мороженому Марс {={var1-10}*11} млн. руб. Косвенные затраты предприятия {={var1-10}*3} млн. руб. Выпущено 1 млн. шт. мороженого Солнышко и 2 млн. шт. мороженого Марс.
Рассчитайте цену мороженого Солнышко для прибыли в {=2*{var1-10}} млн. руб., если косвенные распределяются пропорционально прямым затратам.`,
    answer: "({var1-10}*9+(9*{var1-10}*3/20)+{var1-10}*2)/1",
    hint: `1. Распределите косвенные затраты по продуктам пропорционально прямым затратам.<br>

Всего прямых затрат {={var1-10}*9+{var1-10}*11} млн. руб., из них  {={var1-10}*9*100/({var1-10}*20)}% приходится на Солнышко и {={var1-10}*11*100/({var1-10}*20)}% приходится на Марс.<br>

Поэтому из {={var1-10}*3} млн. руб. косвенных затрат {=9*{var1-10}*3/20} млн. руб. приходится на Солнышко и {=(11*{var1-10}*3)/20} млн. руб. - на Марс.<br>

2. Сложите прямые и косвенные затраты по продукту.<br>

3. Прибавьте требуемую прибыль.<br>

3. Разделите сумму - выручку - на объем выпуска`
},

{
    id: "costcalculations2",
    type: "mathwithrandomnumber",
    header: "Типовая задача",
    title: "Расчет цены продукта",
    theme: "Калькулирование",
    text: `Прямые затраты по мороженому Солнышко {={var1-10}*9} млн. руб., по мороженому Марс {={var1-10}*11} млн. руб. Косвенные затраты предприятия {={var1-10}*3} млн. руб. Выпущено 1 млн. шт. мороженого Солнышко и 2 млн. шт. мороженого Марс.
Рассчитайте цену мороженого Марс для прибыли в {=2*{var1-10}} млн. руб., если косвенные распределяются пропорционально прямым затратам.`,
    answer: "({var1-10}*11+(11*{var1-10}*3/20)+{var1-10}*2)/2",
    hint: `1. Распределите косвенные затраты по продуктам пропорционально прямым затратам.<br>

Всего прямых затрат {={var1-10}*9+{var1-10}*11} млн. руб., из них  {={var1-10}*9*100/({var1-10}*20)}% приходится на Солнышко и {={var1-10}*11*100/({var1-10}*20)}% приходится на Марс.<br>

Поэтому из {={var1-10}*3} млн. руб. косвенных затрат {=9*{var1-10}*3/20} млн. руб. приходится на Солнышко и {=(11*{var1-10}*3)/20} млн. руб. - на Марс.<br>

2. Сложите прямые и косвенные затраты по продукту.<br>

3. Прибавьте требуемую прибыль.<br>

3. Разделите сумму - выручку - на объем выпуска`
},

{
    id: "main_production_materials_task",
    type: "multiplechoices",
    header: "Типовая задача",
    title: "Отпуск материалов в основное производство",
    theme: "Затраты на производство (счёт 20)",
    text: `Какой проводкой отражается отпуск материалов со склада в основное производство?`,
    choices: ["20/10", "10/20", "20/60", "43/20"],
    answers: ["20/10"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Отпуск материалов в основное производство</h5>
    <p><strong>Актив +Х</strong> (выросли затраты незавершённого производства на счёте 20) и <strong>Актив –Х</strong> (уменьшились материалы на складе, счёт 10).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right border-end'>
        <div class='bg-light fw-bold py-1'>20</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left text-start'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>10</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right text-end'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 20 "Основное производство" — Кредит 10 "Материалы".</p>
  </div>
</div>`
},

{
    id: "main_production_wages_task",
    type: "multiplechoices",
    header: "Типовая задача",
    title: "Начисление зарплаты рабочим основного производства",
    theme: "Затраты на производство (счёт 20)",
    text: `Какой проводкой отражается начисление заработной платы производственным рабочим основного производства?`,
    choices: ["20/70", "70/20", "20/69", "26/70"],
    answers: ["20/70"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Начисление зарплаты рабочим основного производства</h5>
    <p><strong>Актив +Х</strong> (выросли затраты основного производства, счёт 20) и <strong>Пассив +Х</strong> (выросла задолженность перед работниками, счёт 70).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right border-end'>
        <div class='bg-light fw-bold py-1'>20</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left text-start'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>70</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right text-end'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 20 "Основное производство" — Кредит 70 "Расчёты с персоналом по оплате труда".</p>
  </div>
</div>`
},

{
    id: "main_production_insurance_task",
    type: "multiplechoices",
    header: "Типовая задача",
    title: "Страховые взносы с зарплаты рабочих основного производства",
    theme: "Затраты на производство (счёт 20)",
    text: `Какой проводкой отражается начисление страховых взносов с заработной платы рабочих основного производства?`,
    choices: ["20/69", "69/20", "20/68", "26/69"],
    answers: ["20/69"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Страховые взносы с зарплаты рабочих основного производства</h5>
    <p><strong>Актив +Х</strong> (выросли затраты основного производства, счёт 20) и <strong>Пассив +Х</strong> (выросла задолженность перед фондами, счёт 69).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right border-end'>
        <div class='bg-light fw-bold py-1'>20</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left text-start'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>69</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right text-end'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 20 "Основное производство" — Кредит 69 "Расчёты по социальному страхованию и обеспечению".</p>
  </div>
</div>`
},

{
    id: "general_production_costs_task",
    type: "multiplechoices",
    header: "Типовая задача",
    title: "Общепроизводственные расходы",
    theme: "Затраты на производство (счёт 25)",
    text: `Какой проводкой отражается начисление заработной платы цехового персонала (общепроизводственные расходы)?`,
    choices: ["25/70", "70/25", "26/70", "20/70"],
    answers: ["25/70"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Общепроизводственные расходы: зарплата цехового персонала</h5>
    <p><strong>Актив +Х</strong> (выросли общепроизводственные расходы, счёт 25) и <strong>Пассив +Х</strong> (выросла задолженность перед работниками, счёт 70).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right border-end'>
        <div class='bg-light fw-bold py-1'>25</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left text-start'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>70</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right text-end'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 25 "Общепроизводственные расходы" — Кредит 70 "Расчёты с персоналом по оплате труда".</p>
  </div>
</div>`
},

{
    id: "general_business_costs_task",
    type: "multiplechoices",
    header: "Типовая задача",
    title: "Общехозяйственные расходы",
    theme: "Затраты на производство (счёт 26)",
    text: `Какой проводкой отражается начисление заработной платы административно-управленческого персонала (общехозяйственные расходы)?`,
    choices: ["26/70", "70/26", "25/70", "20/70"],
    answers: ["26/70"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Общехозяйственные расходы: зарплата АУП</h5>
    <p><strong>Актив +Х</strong> (выросли общехозяйственные расходы, счёт 26) и <strong>Пассив +Х</strong> (выросла задолженность перед работниками, счёт 70).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right border-end'>
        <div class='bg-light fw-bold py-1'>26</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left text-start'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>70</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right text-end'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 26 "Общехозяйственные расходы" — Кредит 70 "Расчёты с персоналом по оплате труда".</p>
  </div>
</div>`
},

{
    id: "auxiliary_production_task",
    type: "multiplechoices",
    header: "Типовая задача",
    title: "Вспомогательное производство",
    theme: "Затраты на производство (счёт 23)",
    text: `Какой проводкой отражается отпуск материалов во вспомогательное производство?`,
    choices: ["23/10", "10/23", "20/10", "25/10"],
    answers: ["23/10"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Отпуск материалов во вспомогательное производство</h5>
    <p><strong>Актив +Х</strong> (выросли затраты вспомогательного производства, счёт 23) и <strong>Актив –Х</strong> (уменьшились материалы на складе, счёт 10).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right border-end'>
        <div class='bg-light fw-bold py-1'>23</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left text-start'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>10</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right text-end'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 23 "Вспомогательные производства" — Кредит 10 "Материалы".</p>
  </div>
</div>`
},

{
    id: "semi_finished_products_task",
    type: "multiplechoices",
    header: "Типовая задача",
    title: "Полуфабрикаты собственного производства",
    theme: "Затраты на производство (счёт 21)",
    text: `Какой проводкой отражается оприходование полуфабрикатов собственного производства на склад?`,
    choices: ["21/20", "20/21", "43/20", "10/20"],
    answers: ["21/20"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Оприходование полуфабрикатов собственного производства</h5>
    <p><strong>Актив +Х</strong> (выросли полуфабрикаты на складе, счёт 21) и <strong>Актив –Х</strong> (списаны затраты основного производства, счёт 20).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right border-end'>
        <div class='bg-light fw-bold py-1'>21</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left text-start'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>20</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right text-end'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 21 "Полуфабрикаты собственного производства" — Кредит 20 "Основное производство".</p>
  </div>
</div>`
},

{
    id: "production_defects_task",
    type: "multiplechoices",
    header: "Типовая задача",
    title: "Потери от брака",
    theme: "Затраты на производство (счёт 28)",
    text: `Какой проводкой отражается стоимость выявленного брака в основном производстве?`,
    choices: ["28/20", "20/28", "28/10", "91/28"],
    answers: ["28/20"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Потери от брака в основном производстве</h5>
    <p><strong>Актив +Х</strong> (выросли потери от брака, счёт 28) и <strong>Актив –Х</strong> (списана часть затрат основного производства, счёт 20).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right border-end'>
        <div class='bg-light fw-bold py-1'>28</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left text-start'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>20</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right text-end'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 28 "Брак в производстве" — Кредит 20 "Основное производство".</p>
  </div>
</div>`
},

{
    id: "service_production_task",
    type: "multiplechoices",
    header: "Типовая задача",
    title: "Обслуживающие производства",
    theme: "Затраты на производство (счёт 29)",
    text: `Какой проводкой отражается начисление заработной платы работникам обслуживающих производств?`,
    choices: ["29/70", "70/29", "26/70", "20/70"],
    answers: ["29/70"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Обслуживающие производства: начисление зарплаты</h5>
    <p><strong>Актив +Х</strong> (выросли затраты обслуживающих производств, счёт 29) и <strong>Пассив +Х</strong> (выросла задолженность перед работниками, счёт 70).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right border-end'>
        <div class='bg-light fw-bold py-1'>29</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left text-start'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>70</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right text-end'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 29 "Обслуживающие производства и хозяйства" — Кредит 70 "Расчёты с персоналом по оплате труда".</p>
  </div>
</div>`
},

{
    id: "close_general_production_task",
    type: "multiplechoices",
    header: "Типовая задача",
    title: "Списание общепроизводственных расходов",
    theme: "Затраты на производство (счёт 25)",
    text: `Какой проводкой списываются общепроизводственные расходы на основное производство в конце месяца?`,
    choices: ["20/25", "25/20", "26/25", "90/25"],
    answers: ["20/25"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Списание общепроизводственных расходов на основное производство</h5>
    <p><strong>Актив +Х</strong> (выросли затраты основного производства, счёт 20) и <strong>Актив –Х</strong> (закрыт счёт 25, списаны общепроизводственные расходы).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right border-end'>
        <div class='bg-light fw-bold py-1'>20</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left text-start'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>25</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right text-end'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 20 "Основное производство" — Кредит 25 "Общепроизводственные расходы".</p>
  </div>
</div>`
},

{
    id: "close_general_business_task",
    type: "multiplechoices",
    header: "Типовая задача",
    title: "Списание общехозяйственных расходов",
    theme: "Затраты на производство (счёт 26)",
    text: `Какой проводкой списываются общехозяйственные расходы на себестоимость продаж (при методе директ-костинг)?`,
    choices: ["90/26", "26/90", "20/26", "91/26"],
    answers: ["90/26"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Списание общехозяйственных расходов на продажи</h5>
    <p><strong>Расход +Х</strong> (выросли расходы по обычным видам деятельности, счёт 90) и <strong>Актив –Х</strong> (закрыт счёт 26, списаны общехозяйственные расходы).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right border-end'>
        <div class='bg-light fw-bold py-1'>90</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left text-start'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>26</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right text-end'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 90 "Продажи" — Кредит 26 "Общехозяйственные расходы".</p>
  </div>
</div>`
},

{
    id: "close_main_production_task",
    type: "multiplechoices",
    header: "Типовая задача",
    title: "Списание затрат основного производства",
    theme: "Затраты на производство (счёт 20)",
    text: `Какой проводкой списываются затраты основного производства на выпущенную готовую продукцию?`,
    choices: ["43/20", "20/43", "90/20", "21/20"],
    answers: ["43/20"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Списание затрат основного производства на готовую продукцию</h5>
    <p><strong>Актив +Х</strong> (выросла готовая продукция на складе, счёт 43) и <strong>Актив –Х</strong> (списаны затраты основного производства, счёт 20).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right border-end'>
        <div class='bg-light fw-bold py-1'>43</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left text-start'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>20</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right text-end'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 43 "Готовая продукция" — Кредит 20 "Основное производство".</p>
  </div>
</div>`
},

{
    id: "defects_compensation_task",
    type: "multiplechoices",
    header: "Типовая задача",
    title: "Возмещение потерь от брака",
    theme: "Затраты на производство (счёт 28)",
    text: `Какой проводкой отражается удержание с работника за допущенный брак?`,
    choices: ["73/28", "28/73", "70/28", "28/70"],
    answers: ["73/28"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Возмещение потерь от брака работником</h5>
    <p><strong>Актив +Х</strong> (выросла дебиторская задолженность работника, счёт 73) и <strong>Актив –Х</strong> (уменьшились потери от брака, счёт 28).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right border-end'>
        <div class='bg-light fw-bold py-1'>73</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left text-start'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>28</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right text-end'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 73 "Расчёты с персоналом по прочим операциям" — Кредит 28 "Брак в производстве".</p>
  </div>
</div>`
},

]

window.quizesSets = quizesSets;
