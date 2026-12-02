let quizesSets = [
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
    title: "Начисление амортизации основного средства",
    theme: "Основные средства",
    type: "multiplechoices",
    text: `Какой проводкой отражается начисление амортизации по объекту основных средств, используемому в основном производстве?`,
    choices: ["20/02", "02/01", "01/02", "08/02"],
    answers: ["20/02"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Начисление амортизации основного средства</h5>
    <p><strong>Актив +Х</strong> (выросли затраты основного производства) и <strong>Пассив +Х</strong> (выросла накопленная амортизация).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>20</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>02</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 20 "Основное производство" — Кредит 02 "Амортизация основных средств".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Принятие НМА к учету",
    theme: "Нематериальные активы",
    type: "multiplechoices",
    text: `Какой проводкой отражается принятие к учету приобретённого объекта нематериальных активов?`,
    choices: ["04/08", "08/04", "04/60", "05/04"],
    answers: ["04/08"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Принятие объекта НМА к учёту</h5>
    <p><strong>Актив +Х</strong> (выросла стоимость НМА) и <strong>Актив –Х</strong> (списаны вложения в НМА со счёта 08).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>04</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>08</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 04 "Нематериальные активы" — Кредит 08 "Вложения во внеоборотные активы".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Начисление амортизации НМА",
    theme: "Нематериальные активы",
    type: "multiplechoices",
    text: `Какой проводкой отражается начисление амортизации по объекту нематериальных активов?`,
    choices: ["20/05", "05/04", "04/05", "08/05"],
    answers: ["20/05"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Начисление амортизации НМА</h5>
    <p><strong>Актив +Х</strong> (выросли затраты производства) и <strong>Пассив +Х</strong> (выросла накопленная амортизация НМА).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>20</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>05</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 20 "Основное производство" — Кредит 05 "Амортизация нематериальных активов".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Приобретение оборудования к установке",
    theme: "Внеоборотные активы",
    type: "multiplechoices",
    text: `Какой проводкой отражается приобретение оборудования, требующего монтажа, у поставщика?`,
    choices: ["07/60", "08/60", "01/60", "10/60"],
    answers: ["07/60"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Приобретение оборудования к установке</h5>
    <p><strong>Актив +Х</strong> (выросло оборудование к установке) и <strong>Пассив +Х</strong> (выросла кредиторская задолженность перед поставщиком).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>07</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>60</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 07 "Оборудование к установке" — Кредит 60 "Расчёты с поставщиками и подрядчиками".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Передача оборудования в монтаж",
    theme: "Внеоборотные активы",
    type: "multiplechoices",
    text: `Какой проводкой отражается передача оборудования к установке в монтаж?`,
    choices: ["08/07", "07/08", "01/07", "07/60"],
    answers: ["08/07"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Передача оборудования в монтаж</h5>
    <p><strong>Актив +Х</strong> (выросли капитальные вложения) и <strong>Актив –Х</strong> (уменьшилось оборудование к установке).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>08</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>07</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 08 "Вложения во внеоборотные активы" — Кредит 07 "Оборудование к установке".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Поступление материалов по учётным ценам",
    theme: "Производственные запасы",
    type: "multiplechoices",
    text: `Какой проводкой отражается оприходование материалов по учётным ценам при использовании счетов 15 и 16?`,
    choices: ["10/15", "15/10", "10/60", "16/15"],
    answers: ["10/15"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Оприходование материалов по учётным ценам</h5>
    <p><strong>Актив +Х</strong> (выросли материалы на складе по учётной цене) и <strong>Актив –Х</strong> (закрывается счёт заготовления).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>10</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>15</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 10 "Материалы" — Кредит 15 "Заготовление и приобретение материальных ценностей".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Отклонение фактической себестоимости от учётной",
    theme: "Производственные запасы",
    type: "multiplechoices",
    text: `Какой проводкой отражается превышение фактической себестоимости материалов над их учётной ценой?`,
    choices: ["16/15", "15/16", "10/16", "16/10"],
    answers: ["16/15"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Отклонение фактической себестоимости от учётной</h5>
    <p><strong>Актив +Х</strong> (выросло отклонение — перерасход) и <strong>Актив –Х</strong> (закрывается счёт заготовления).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>16</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>15</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 16 "Отклонение в стоимости материальных ценностей" — Кредит 15 "Заготовление и приобретение материальных ценностей".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Создание резерва под обесценение запасов",
    theme: "Производственные запасы",
    type: "multiplechoices",
    text: `Какой проводкой отражается создание резерва под снижение стоимости материальных ценностей?`,
    choices: ["91/14", "14/91", "10/14", "14/10"],
    answers: ["91/14"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Создание резерва под обесценение запасов</h5>
    <p><strong>Расход +Х</strong> (выросли прочие расходы) и <strong>Пассив +Х</strong> (создан резерв).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>91</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>14</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 91 "Прочие доходы и расходы" — Кредит 14 "Резервы под снижение стоимости материальных ценностей".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Списание материалов во вспомогательное производство",
    theme: "Затраты на производство",
    type: "multiplechoices",
    text: `Какой проводкой отражается отпуск материалов во вспомогательное производство?`,
    choices: ["23/10", "10/23", "20/10", "23/60"],
    answers: ["23/10"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Списание материалов во вспомогательное производство</h5>
    <p><strong>Актив +Х</strong> (выросли затраты вспомогательного производства) и <strong>Актив –Х</strong> (уменьшились материалы на складе).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>23</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>10</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 23 "Вспомогательные производства" — Кредит 10 "Материалы".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Поступление товаров от поставщика",
    theme: "Товары",
    type: "multiplechoices",
    text: `Какой проводкой отражается оприходование товаров, приобретённых у поставщика для перепродажи?`,
    choices: ["41/60", "60/41", "41/10", "90/41"],
    answers: ["41/60"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Оприходование товаров от поставщика</h5>
    <p><strong>Актив +Х</strong> (выросли товары) и <strong>Пассив +Х</strong> (выросла кредиторская задолженность перед поставщиком).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>41</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>60</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 41 "Товары" — Кредит 60 "Расчёты с поставщиками и подрядчиками".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Выпуск готовой продукции из основного производства",
    theme: "Готовая продукция",
    type: "multiplechoices",
    text: `Какой проводкой отражается оприходование готовой продукции на склад из основного производства?`,
    choices: ["43/20", "20/43", "43/23", "90/43"],
    answers: ["43/20"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Выпуск готовой продукции из основного производства</h5>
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
    title: "Выпуск готовой продукции из вспомогательного производства",
    theme: "Готовая продукция",
    type: "multiplechoices",
    text: `Какой проводкой отражается оприходование готовой продукции, изготовленной вспомогательным производством?`,
    choices: ["43/23", "23/43", "43/20", "43/10"],
    answers: ["43/23"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Выпуск готовой продукции из вспомогательного производства</h5>
    <p><strong>Актив +Х</strong> (выросла готовая продукция) и <strong>Актив –Х</strong> (списаны затраты вспомогательного производства).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>43</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>23</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 43 "Готовая продукция" — Кредит 23 "Вспомогательные производства".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Недостача материалов по итогам инвентаризации",
    theme: "Недостачи и потери",
    type: "multiplechoices",
    text: `Какой проводкой отражается недостача материалов, выявленная при инвентаризации?`,
    choices: ["94/10", "10/94", "94/60", "91/94"],
    answers: ["94/10"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Недостача материалов по итогам инвентаризации</h5>
    <p><strong>Актив +Х</strong> (выросла сумма недостачи) и <strong>Актив –Х</strong> (уменьшились материалы на складе).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>94</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>10</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 94 "Недостачи и потери от порчи ценностей" — Кредит 10 "Материалы".</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Недостача основного средства",
    theme: "Недостачи и потери",
    type: "multiplechoices",
    text: `Какой проводкой отражается остаточная стоимость недостающего основного средства?`,
    choices: ["94/01", "01/94", "94/02", "02/01"],
    answers: ["94/01"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Недостача основного средства</h5>
    <p><strong>Актив +Х</strong> (выросла сумма недостачи) и <strong>Актив –Х</strong> (списывается остаточная стоимость ОС).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>94</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>01</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 94 "Недостачи и потери от порчи ценностей" — Кредит 01 "Основные средства" (по остаточной стоимости).</p>
  </div>
</div>`
  },
  {
    header: "Типовая задача",
    title: "Списание недостачи при отсутствии виновных",
    theme: "Недостачи и потери",
    type: "multiplechoices",
    text: `Какой проводкой списывается недостача материалов при отсутствии виновных лиц?`,
    choices: ["91/94", "94/91", "20/94", "73/94"],
    answers: ["91/94"],
    hint: `<div class='container-fluid p-0'>
  <div class='alert alert-secondary mb-2'>
    <h5><i class='bi bi-journal-bookmark me-1'></i>Списание недостачи при отсутствии виновных</h5>
    <p><strong>Расход +Х</strong> (выросли прочие расходы) и <strong>Актив –Х</strong> (списывается сумма недостачи).</p>
    <div class='row g-0 text-center small border rounded overflow-hidden mb-2'>
      <div class='col-6 border-right'>
        <div class='bg-light fw-bold py-1'>91</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-left'>X руб.</div>
      </div>
      <div class='col-6'>
        <div class='bg-light fw-bold py-1'>94</div>
        <div class='d-flex justify-content-between px-2 py-1'><span><i class='bi bi-arrow-down-left-circle'></i> Д</span><span>К <i class='bi bi-arrow-up-right-circle'></i></span></div>
        <div class='px-2 pb-1 text-right'>X руб.</div>
      </div>
    </div>
    <p class='mb-0'><i class='bi bi-check2-circle text-success me-1'></i>Двойная запись: Дебет 91 "Прочие доходы и расходы" — Кредит 94 "Недостачи и потери от порчи ценностей".</p>
  </div>
</div>`
  }
];

window.quizesSets = quizesSets;
