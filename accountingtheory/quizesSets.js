 // ---- mathwithrandomnumber ----
let quizesSets =  [
  {
    header: "Типовая задача",
    title: "Принятие основного средства к учету",
    theme: "Основные средства",
    type: "multiplechoices",
    text: `Какой проводкой отражается ввод в эксплуатацию объекта основных средств после завершения капитальных вложений?`,
    choices: ["01/08", "08/01", "01/60", "08/60"],
    answers: ["01/08"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Ввод объекта основных средств в эксплуатацию</h5>
    <p><strong>Актив +Х</strong> (выросла стоимость основных средств) и <strong>Актив –Х</strong> (списаны капитальные вложения со счёта 08).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>01</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>08</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 01 "Основные средства" — Кредит 08 "Вложения во внеоборотные активы".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Поступление материалов от поставщика",
    theme: "Производственные запасы",
    type: "multiplechoices",
    text: `Какой проводкой отражается оприходование материалов, приобретенных у поставщика (без использования счета 15)?`,
    choices: ["10/60", "60/10", "10/51", "20/10"],
    answers: ["10/60"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Оприходование материалов от поставщика</h5>
    <p><strong>Актив +Х</strong> (выросли материалы на складе) и <strong>Пассив +Х</strong> (выросла кредиторская задолженность перед поставщиком).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>10</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>60</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 10 "Материалы" — Кредит 60 "Расчёты с поставщиками и подрядчиками".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Списание материалов в основное производство",
    theme: "Затраты на производство",
    type: "multiplechoices",
    text: `Какой проводкой отражается передача сырья и материалов со склада в основное производство?`,
    choices: ["20/10", "10/20", "43/10", "20/60"],
    answers: ["20/10"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Передача материалов в основное производство</h5>
    <p><strong>Актив +Х</strong> (выросли затраты незавершённого производства) и <strong>Актив –Х</strong> (уменьшились материалы на складе).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>20</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>10</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 20 "Основное производство" — Кредит 10 "Материалы".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Выпуск готовой продукции из производства",
    theme: "Готовая продукция",
    type: "multiplechoices",
    text: `Какой проводкой отражается оприходование готовой продукции на склад из основного производства?`,
    choices: ["43/20", "20/43", "43/10", "90/43"],
    answers: ["43/20"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Оприходование готовой продукции на склад</h5>
    <p><strong>Актив +Х</strong> (выросла готовая продукция на складе) и <strong>Актив –Х</strong> (списаны затраты основного производства).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>43</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>20</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 43 "Готовая продукция" — Кредит 20 "Основное производство".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Поступление наличных с расчетного счета",
    theme: "Денежные средства",
    type: "multiplechoices",
    text: `Какой проводкой отражается получение наличных денег в кассу с расчетного счета?`,
    choices: ["50/51", "51/50", "50/62", "71/50"],
    answers: ["50/51"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Получение наличных в кассу с расчётного счёта</h5>
    <p><strong>Актив +Х</strong> (выросли наличные в кассе) и <strong>Актив –Х</strong> (уменьшились деньги на расчётном счёте).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>50</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>51</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 50 "Касса" — Кредит 51 "Расчётные счета".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Оплата поставщику с расчетного счета",
    theme: "Расчеты с поставщиками",
    type: "multiplechoices",
    text: `Какой проводкой отражается перечисление денег поставщику с расчетного счета за полученные материалы?`,
    choices: ["60/51", "51/60", "60/50", "10/60"],
    answers: ["60/51"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Оплата поставщику с расчётного счёта</h5>
    <p><strong>Пассив –Х</strong> (уменьшилась кредиторская задолженность перед поставщиком) и <strong>Актив –Х</strong> (уменьшились деньги на расчётном счёте).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>60</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>51</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 60 "Расчёты с поставщиками и подрядчиками" — Кредит 51 "Расчётные счета".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Начисление заработной платы производственным рабочим",
    theme: "Оплата труда",
    type: "multiplechoices",
    text: `Какой проводкой отражается начисление заработной платы работникам основного производства?`,
    choices: ["20/70", "70/20", "20/69", "70/50"],
    answers: ["20/70"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Начисление заработной платы производственным рабочим</h5>
    <p><strong>Актив +Х</strong> (выросли затраты основного производства) и <strong>Пассив +Х</strong> (выросла задолженность перед работниками по оплате труда).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>20</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>70</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 20 "Основное производство" — Кредит 70 "Расчёты с персоналом по оплате труда".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Начисление страховых взносов",
    theme: "Страховые взносы",
    type: "multiplechoices",
    text: `Какой проводкой отражается начисление страховых взносов с заработной платы работников основного производства?`,
    choices: ["20/69", "69/20", "70/69", "20/68"],
    answers: ["20/69"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Начисление страховых взносов</h5>
    <p><strong>Актив +Х</strong> (выросли затраты основного производства) и <strong>Пассив +Х</strong> (выросла задолженность перед фондами).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>20</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>69</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 20 "Основное производство" — Кредит 69 "Расчёты по социальному страхованию и обеспечению".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Удержание НДФЛ из заработной платы",
    theme: "Налоги и сборы",
    type: "multiplechoices",
    text: `Какой проводкой отражается удержание НДФЛ из начисленной заработной платы работников?`,
    choices: ["70/68", "68/70", "20/68", "70/69"],
    answers: ["70/68"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Удержание НДФЛ из заработной платы</h5>
    <p><strong>Пассив –Х</strong> (уменьшилась задолженность перед работниками) и <strong>Пассив +Х</strong> (выросла задолженность перед бюджетом по НДФЛ).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>70</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>68</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 70 "Расчёты с персоналом по оплате труда" — Кредит 68 "Расчёты по налогам и сборам".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Выплата заработной платы из кассы",
    theme: "Оплата труда",
    type: "multiplechoices",
    text: `Какой проводкой отражается выплата заработной платы наличными из кассы?`,
    choices: ["70/50", "50/70", "70/51", "71/50"],
    answers: ["70/50"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Выплата заработной платы из кассы</h5>
    <p><strong>Пассив –Х</strong> (уменьшилась задолженность перед работниками) и <strong>Актив –Х</strong> (уменьшились наличные в кассе).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>70</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>50</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 70 "Расчёты с персоналом по оплате труда" — Кредит 50 "Касса".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Получение краткосрочного кредита",
    theme: "Кредиты и займы",
    type: "multiplechoices",
    text: `Какой проводкой отражается зачисление на расчетный счет краткосрочного кредита банка?`,
    choices: ["51/66", "66/51", "51/67", "50/66"],
    answers: ["51/66"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Получение краткосрочного кредита</h5>
    <p><strong>Актив +Х</strong> (выросли деньги на расчётном счёте) и <strong>Пассив +Х</strong> (выросла задолженность перед банком по краткосрочному кредиту).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>51</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>66</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 51 "Расчётные счета" — Кредит 66 "Расчёты по краткосрочным кредитам и займам".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Формирование уставного капитала",
    theme: "Капитал",
    type: "multiplechoices",
    text: `Какой проводкой отражается задолженность учредителей по вкладам в уставный капитал при регистрации организации?`,
    choices: ["75/80", "80/75", "75/51", "08/80"],
    answers: ["75/80"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Формирование уставного капитала</h5>
    <p><strong>Актив +Х</strong> (выросла дебиторская задолженность учредителей по вкладам) и <strong>Пассив +Х</strong> (сформирован уставный капитал).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>75</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>80</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 75 "Расчёты с учредителями" — Кредит 80 "Уставный капитал".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Выплата дивидендов из кассы",
    theme: "Расчеты с учредителями",
    type: "multiplechoices",
    text: `Какой проводкой отражается выплата наличными дивидендов учредителям, не являющимся работниками организации?`,
    choices: ["75/50", "50/75", "70/50", "84/75"],
    answers: ["75/50"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Выплата дивидендов из кассы</h5>
    <p><strong>Пассив –Х</strong> (уменьшилась задолженность перед учредителями по дивидендам) и <strong>Актив –Х</strong> (уменьшились наличные в кассе).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>75</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>50</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 75 "Расчёты с учредителями" — Кредит 50 "Касса".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Списание себестоимости проданной продукции",
    theme: "Продажи",
    type: "multiplechoices",
    text: `Какой проводкой списывается себестоимость готовой продукции, отгруженной покупателям (выручка признана)?`,
    choices: ["90/43", "43/90", "91/43", "20/43"],
    answers: ["90/43"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Списание себестоимости проданной продукции</h5>
    <p><strong>Расход +Х</strong> (выросли расходы по обычным видам деятельности) и <strong>Актив –Х</strong> (уменьшилась готовая продукция на складе).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>90</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>43</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 90 "Продажи" — Кредит 43 "Готовая продукция".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Поступление оплаты от покупателя",
    theme: "Расчеты с покупателями",
    type: "multiplechoices",
    text: `Какой проводкой отражается поступление денег на расчетный счет от покупателя за отгруженную продукцию?`,
    choices: ["51/62", "62/51", "51/90", "62/90"],
    answers: ["51/62"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Поступление оплаты от покупателя</h5>
    <p><strong>Актив +Х</strong> (выросли деньги на расчётном счёте) и <strong>Актив –Х</strong> (погашена дебиторская задолженность покупателя).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>51</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>62</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 51 "Расчётные счета" — Кредит 62 "Расчёты с покупателями и заказчиками".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Финансовый результат от продаж",
    theme: "Финансовые результаты",
    type: "multiplechoices",
    text: `Какой проводкой списывается прибыль от обычных видов деятельности в конце отчетного месяца?`,
    choices: ["90/99", "99/90", "91/99", "84/99"],
    answers: ["90/99"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Списание прибыли от продаж</h5>
    <p><strong>Пассив –Х</strong> (закрывается кредитовое сальдо счёта 90) и <strong>Пассив +Х</strong> (выросла прибыль отчётного периода).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>90</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>99</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 90 "Продажи" — Кредит 99 "Прибыли и убытки".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Списание прочих расходов",
    theme: "Прочие доходы и расходы",
    type: "multiplechoices",
    text: `Какой проводкой отражается начисление банковской комиссии за расчетно-кассовое обслуживание?`,
    choices: ["91/51", "51/91", "20/51", "76/51"],
    answers: ["91/51"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Начисление банковской комиссии</h5>
    <p><strong>Расход +Х</strong> (выросли прочие расходы) и <strong>Актив –Х</strong> (уменьшились деньги на расчётном счёте).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>91</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>51</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 91 "Прочие доходы и расходы" — Кредит 51 "Расчётные счета".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Реформация баланса: списание чистой прибыли",
    theme: "Финансовые результаты",
    type: "multiplechoices",
    text: `Какой проводкой в конце года списывается чистая прибыль отчетного года на нераспределенную прибыль?`,
    choices: ["99/84", "84/99", "99/80", "90/84"],
    answers: ["99/84"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Реформация баланса: списание чистой прибыли</h5>
    <p><strong>Пассив –Х</strong> (закрывается кредитовое сальдо счёта 99) и <strong>Пассив +Х</strong> (выросла нераспределённая прибыль).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>99</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>84</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 99 "Прибыли и убытки" — Кредит 84 "Нераспределённая прибыль (непокрытый убыток)".</p>
  </div>
</div>`
  }
];

window.quizesSets = quizesSets;