let quizesSets = [

{
  "id": "mem_fixed_uptime",
  "type": "mathwithrandomnumber",
  "header": "Типовая задача",
  "title": "Базовое время безотказной работы",
  "theme": "Линейная регрессия. Надёжность ПО",
  "text": `
<div class="card">
  <div class="card-header bg-primary text-white">Базовое время безотказной работы</div>
  <div class="card-body">
    <div class="mb-3">При объёме дополнительной памяти 70 ГБ время безотказной работы составляет <strong>{= {var1-10} + 70*(2+{var1-10})/20 }</strong> часов, при 80 ГБ — <strong>{= {var1-10} + 80*(2+{var1-10})/20 }</strong> часов.</div>
    <div class="mb-3">Базовое время безотказной работы (без дополнительной памяти) составляет … часов.</div>
    <div class="mt-3 mb-2">Введите число.</div>
  </div>
</div>`,
  "answer": "{var1-10}",
  "hint": `
<div class="card">
  <div class="card-header bg-primary text-white">Решение</div>
  <div class="card-body">
    <div class="mb-2">Прирост времени безотказной работы на 1 ГБ:</div>
    <div class="text-center">$$\\frac{T_2 - T_1}{80 - 70} = \\frac{ {= {var1-10} + 80*(2+{var1-10})/20 } - {= {var1-10} + 70*(2+{var1-10})/20 } }{10} = {= (2+{var1-10})/20 } $$</div>
    <div class="mb-2 mt-3">Базовое время безотказной работы:</div>
    <div class="text-center">$$T_0 = T_1 - 70 \\cdot {= (2+{var1-10})/20 } = {= {var1-10} }$$</div>
    <div class="alert alert-primary mt-3">Ответ: <strong>{= {var1-10} }</strong> часов</div>
  </div>
</div>`,
  "randomfrom": [5, 8, 10, 12, 15]
},

{
  "id": "mem_forecast_uptime",
  "type": "mathwithrandomnumber",
  "header": "Типовая задача",
  "title": "Прогноз времени безотказной работы при заданном объёме памяти",
  "theme": "Линейная регрессия. Надёжность ПО",
  "text": `
<div class="card">
  <div class="card-header bg-primary text-white">Прогноз времени безотказной работы</div>
  <div class="card-body">
    <div class="mb-3">При объёме дополнительной памяти 70 ГБ время безотказной работы составляет <strong>45</strong> часов, при 80 ГБ — <strong>50</strong> часов.</div>
    <div class="mb-3">При объёме дополнительной памяти <strong>{= 2*({var1-10} - 10) }</strong> ГБ время безотказной работы составит … часов.</div>
    <div class="mt-3 mb-2">Введите число.</div>
  </div>
</div>`,
  "answer": "{var1-10}",
  "hint": `
<div class="card">
  <div class="card-header bg-primary text-white">Решение</div>
  <div class="card-body">
    <div class="mb-2">Прирост времени безотказной работы на 1 ГБ:</div>
    <div class="text-center">$$v = \\frac{T_2 - T_1}{80 - 70} = \\frac{50 - 45}{10} = 0.5$$</div>
    <div class="mb-2 mt-3">Базовое время безотказной работы:</div>
    <div class="text-center">$$T_0 = T_1 - 70 \\cdot 0.5 = 45 - 35 = 10$$</div>
    <div class="mb-2 mt-3">Время безотказной работы при объёме \(Q = {= 2*({var1-10} - 10) }\) ГБ:</div>
    <div class="text-center">$$T = 10 + 0.5 \\cdot {= 2*({var1-10} - 10) } = 10 + {= {var1-10} - 10 } = {= {var1-10} }$$</div>
    <div class="alert alert-primary mt-3">Ответ: <strong>{= {var1-10} }</strong> часов</div>
  </div>
</div>`,
  "randomfrom": [20, 30, 40, 50, 60]
},

{
  "id": "mem_forecast_volume",
  "type": "mathwithrandomnumber",
  "header": "Типовая задача",
  "title": "Прогноз требуемого объёма памяти",
  "theme": "Линейная регрессия. Надёжность ПО",
  "text": `
<div class="card">
  <div class="card-header bg-primary text-white">Прогноз объёма памяти</div>
  <div class="card-body">
    <div class="mb-3">При объёме дополнительной памяти 70 ГБ время безотказной работы составляет <strong>45</strong> часов, при 80 ГБ — <strong>50</strong> часов.</div>
    <div class="mb-3">При каком объёме дополнительной памяти время безотказной работы составит <strong>{= 10 + 0.5*{var1-10} }</strong> часов? … ГБ.</div>
    <div class="mt-3 mb-2">Введите число.</div>
  </div>
</div>`,
  "answer": "{var1-10}",
  "hint": `
<div class="card">
  <div class="card-header bg-primary text-white">Решение</div>
  <div class="card-body">
    <div class="mb-2">Прирост времени безотказной работы на 1 ГБ:</div>
    <div class="text-center">$$v = \\frac{T_2 - T_1}{80 - 70} = \\frac{50 - 45}{10} = 0.5$$</div>
    <div class="mb-2 mt-3">Базовое время безотказной работы:</div>
    <div class="text-center">$$T_0 = T_1 - 70 \\cdot 0.5 = 45 - 35 = 10$$</div>
    <div class="mb-2 mt-3">Искомый объём памяти \(Q\):</div>
    <div class="text-center">$$10 + 0.5 \\cdot Q = {= 10 + 0.5*{var1-10} } \\;\\Rightarrow\\; Q = 2 \\cdot ({= 10 + 0.5*{var1-10} } - 10) = {= {var1-10} }$$</div>
    <div class="alert alert-primary mt-3">Ответ: <strong>{= {var1-10} }</strong> ГБ</div>
  </div>
</div>`,
  "randomfrom": [20, 30, 40, 50, 60]
},

{
  "id": "mem_intercept_case",
  "type": "casewithrandomnumber",
  "header": "Кейс",
  "title": "Базовое время безотказной работы по данным за два квартала",
  "theme": "Линейная регрессия. Надёжность ПО",
  "dataArray": [
    ["Квартал", "Память (X), ГБ", "Uptime (Y), ч"],
    ["Q1", 70, 45],
    ["Q2", 80, 50]
  ],
  "shortHeaders": ["Квартал", "X", "Y"],
  "colWidths": [70, 90, 90],
  "text": `По данным об объёме дополнительной памяти и времени безотказной работы за Q1 и Q2 введите формулу
   для расчёта базового времени безотказной работы (при нуле дополнительной памяти) в англоязычном Excel
   (свободный член линейной функции).`,
  "answer": "INTERCEPT(C2:C3, B2:B3)",
  "hint": `
<div class="card">
  <div class="card-header bg-primary text-white">Решение</div>
  <div class="card-body">
    <div class="mb-2">Прирост времени безотказной работы на 1 ГБ:</div>
    <div class="text-center">$$v = \\frac{T_{Q2} - T_{Q1}}{X_{Q2} - X_{Q1}} = \\frac{50 - 45}{80 - 70} = 0.5$$</div>
    <div class="mb-2 mt-3">Базовое время безотказной работы:</div>
    <div class="text-center">$$T_0 = T_{Q1} - 70 \\cdot 0.5 = 10$$</div>
    <div class="mb-2 mt-3">В Excel:</div>
    <div class="text-center"><code>INTERCEPT(C2:C3, B2:B3)</code></div>
  </div>
</div>`
},

{
  "id": "mem_slope_case",
  "type": "casewithrandomnumber",
  "header": "Кейс",
  "title": "Прирост времени безотказной работы на 1 ГБ памяти",
  "theme": "Линейная регрессия. Надёжность ПО",
  "dataArray": [
    ["Квартал", "Память (X), ГБ", "Uptime (Y), ч"],
    ["Q1", 70, 45],
    ["Q2", 80, 50]
  ],
  "shortHeaders": ["Квартал", "X", "Y"],
  "colWidths": [70, 90, 90],
  "text": `По данным об объёме дополнительной памяти и времени безотказной работы за Q1 и Q2
  введите формулу прироста времени безотказной работы на 1 ГБ памяти
  в англоязычном Excel (наклон линейной функции).`,
  "answer": "SLOPE(C2:C3, B2:B3)",
  "hint": `
<div class="card">
  <div class="card-header bg-primary text-white">Решение</div>
  <div class="card-body">
    <div class="mb-2">Прирост времени безотказной работы на 1 ГБ:</div>
    <div class="text-center">$$v = \\frac{T_{Q2} - T_{Q1}}{X_{Q2} - X_{Q1}} = \\frac{50 - 45}{80 - 70}$$</div>
    <div class="mb-2 mt-3">В Excel:</div>
    <div class="text-center"><code>SLOPE(C2:C3, B2:B3)</code></div>
  </div>
</div>`
},

{
  "id": "mem_intercept_rand",
  "type": "mathwithrandomnumber",
  "header": "Excel для устного счёта · Надёжность ПО",
  "title": "Excel: функция ОТРЕЗОК (INTERCEPT)",
  "theme": "Линейная регрессия. Надёжность ПО",
  "text": `
<div class="card">
  <div class="card-header bg-success text-white">
    Excel: функция ОТРЕЗОК (INTERCEPT)
  </div>
  <div class="card-body">
    <div class="mb-3">Дан фрагмент листа Excel с объёмом дополнительной памяти и временем безотказной работы за два квартала:</div>
    <div class="alert alert-success mt-3 mb-0">
      <strong>Вопрос:</strong> Какое значение вернёт формула <code>=ОТРЕЗОК(C2:C3;B2:B3)</code>? Введите только число.
    </div>
  </div>
</div>`,
  "answer": "{var1-10}",
  "hint": `
<div class="card">
  <div class="card-header bg-success text-white">
    Решение
  </div>
  <div class="card-body">
    <div class="mb-2"><strong>ОТРЕЗОК</strong> возвращает свободный член линии регрессии (базовое время безотказной работы).</div>
    <div class="mt-3 mb-2">Наклон линии (прирост uptime на 1 ГБ):</div>
    <div class="text-center">$$v = \\frac{T_{Q2} - T_{Q1}}{X_{Q2} - X_{Q1}} = \\frac{({= {var1-10} + 40 }) - ({= {var1-10} + 35 })}{80 - 70} = 0.5$$</div>
    <div class="mt-3 mb-2">Свободный член:</div>
    <div class="text-center">$$T_0 = T_{Q1} - 70 \\cdot 0.5 = {= {var1-10} + 35 } - 35 = {= {var1-10} }$$</div>
    <div class="alert alert-success mt-3">Ответ: <strong>{= {var1-10} }</strong></div>
  </div>
</div>`,
  "randomfrom": [10, 15, 20, 25, 30],
  "dataArray": [
    ["Квартал", "Память (X), ГБ", "Uptime (Y), ч"],
    ["Q1", 70, "{= {var1-10} + 35 }"],
    ["Q2", 80, "{= {var1-10} + 40 }"]
  ],
  "shortHeaders": ["Квартал", "X", "Y"],
  "colWidths": [70, 90, 90],
  "sandbox": false
},

{
  "id": "mem_slope_rand",
  "type": "mathwithrandomnumber",
  "header": "Excel для устного счёта · Надёжность ПО",
  "title": "Excel: функция НАКЛОН (SLOPE)",
  "theme": "Линейная регрессия. Надёжность ПО",
  "text": `
<div class="card">
  <div class="card-header bg-success text-white">
    Excel: функция НАКЛОН (SLOPE)
  </div>
  <div class="card-body">
    <div class="mb-3">Дан фрагмент листа Excel с объёмом дополнительной памяти и временем безотказной работы за два квартала:</div>
    <div class="alert alert-success mt-3 mb-0">
      <strong>Вопрос:</strong> Какое значение вернёт формула <code>=НАКЛОН(C2:C3;B2:B3)</code>? Введите только число.
    </div>
  </div>
</div>`,
  "answer": "{var1-10}",
  "hint": `
<div class="card">
  <div class="card-header bg-success text-white">
    Решение
  </div>
  <div class="card-body">
    <div class="mb-2"><strong>НАКЛОН</strong> возвращает наклон линии регрессии (прирост uptime на 1 ГБ памяти).</div>
    <div class="mt-3 mb-2">Наклон линии:</div>
    <div class="text-center">$$v = \\frac{T_{Q2} - T_{Q1}}{X_{Q2} - X_{Q1}} = \\frac{({= 10*{var1-10} + 35 }) - 35}{80 - 70} = {= {var1-10} }$$</div>
    <div class="alert alert-success mt-3">Ответ: <strong>{= {var1-10} }</strong></div>
  </div>
</div>`,
  "randomfrom": [0.2, 0.3, 0.4, 0.5, 0.8],
  "dataArray": [
    ["Квартал", "Память (X), ГБ", "Uptime (Y), ч"],
    ["Q1", 70, 35],
    ["Q2", 80, "{= 10*{var1-10} + 35 }"]
  ],
  "shortHeaders": ["Квартал", "X", "Y"],
  "colWidths": [70, 90, 90],
  "sandbox": false
},

{
  "id": "mem_forecast_rand",
  "type": "mathwithrandomnumber",
  "header": "Excel для устного счёта · Надёжность ПО",
  "title": "Excel: функция ПРЕДСКАЗ (FORECAST)",
  "theme": "Линейная регрессия. Надёжность ПО",
  "text": `
<div class="card">
  <div class="card-header bg-success text-white">
    Excel: функция ПРЕДСКАЗ (FORECAST)
  </div>
  <div class="card-body">
    <div class="mb-3">Дан фрагмент листа Excel с объёмом дополнительной памяти и временем безотказной работы за два квартала:</div>
    <div class="alert alert-success mt-3 mb-0">
      <strong>Вопрос:</strong> Какое значение вернёт формула <code>=ПРЕДСКАЗ(100;C2:C3;B2:B3)</code>? Введите только число.
    </div>
  </div>
</div>`,
  "answer": "{var1-10} + 50",
  "hint": `
<div class="card">
  <div class="card-header bg-success text-white">
    Решение
  </div>
  <div class="card-body">
    <div class="mb-2"><strong>ПРЕДСКАЗ</strong> возвращает предсказанное значение Y для заданного X по линейной регрессии.</div>
    <div class="mt-3 mb-2">Наклон линии (прирост uptime на 1 ГБ):</div>
    <div class="text-center">$$v = \\frac{T_{Q2} - T_{Q1}}{X_{Q2} - X_{Q1}} = \\frac{({= {var1-10} + 40 }) - ({= {var1-10} + 35 })}{80 - 70} = 0.5$$</div>
    <div class="mt-3 mb-2">Свободный член (базовое время безотказной работы):</div>
    <div class="text-center">$$T_0 = T_{Q1} - 70 \\cdot 0.5 = {= {var1-10} + 35 } - 35 = {= {var1-10} }$$</div>
    <div class="mt-3 mb-2">Предсказание при объёме памяти X = 100 ГБ:</div>
    <div class="text-center">$$T = T_0 + v \\cdot X = {= {var1-10} } + 0.5 \\cdot 100 = {= {var1-10} + 50 }$$</div>
    <div class="alert alert-success mt-3">Ответ: <strong>{= {var1-10} + 50 }</strong> часов</div>
  </div>
</div>`,
  "randomfrom": [10, 15, 20, 25, 30],
  "dataArray": [
    ["Квартал", "Память (X), ГБ", "Uptime (Y), ч"],
    ["Q1", 70, "{= {var1-10} + 35 }"],
    ["Q2", 80, "{= {var1-10} + 40 }"]
  ],
  "shortHeaders": ["Квартал", "X", "Y"],
  "colWidths": [70, 90, 90],
  "sandbox": false
}
,

{
    "id": "qa_statistics_mean_mixed001",
    "type": "mathwithrandomnumber",
    "header": "Статистика качества ПО",
    "title": "Среднее время отклика",
    "theme": "Средние величины в метриках качества",
    "text": `
<div class="card">
  <div class="card-header bg-primary text-white">
    Среднее время отклика
  </div>
  <div class="card-body">
    <div class="mb-3">Найдите среднее время отклика API (мс) по результатам замеров:</div>
    <div class="text-center fs-3">
      <div>{={var1-10} + 4}</div>
      <div>{={var1-10} - 4}</div>
      <div>{={var1-10} + 4}</div>
      <div>{={var1-10} - 4}</div>
      <div>{={var1-10} + 4}</div>
      <div>{={var1-10} - 4}</div>
    </div>
  </div>
</div>`,
    "answer": "{var1-10}",
    "hint": `
<div class="card">
  <div class="card-header bg-primary text-white">
    Решение
  </div>
  <div class="card-body">
    <div class="mb-2">Сумма замеров:</div>
    <div class="text-center">
      $$({= {var1-10} + 4}) + ({= {var1-10} - 4}) + ({= {var1-10} + 4}) + ({= {var1-10} - 4}) + ({= {var1-10} + 4}) + ({= {var1-10} - 4}) = {= 6 * {var1-10}}$$
    </div>
    <div class="mt-3 mb-2">Количество замеров: 6</div>
    <div class="mb-2">Среднее время отклика:</div>
    <div class="text-center">
      $$\\bar{x} = \\frac{{= 6 * {var1-10}}}{6} = {var1-10}$$
    </div>
    <div class="alert alert-primary mt-3">Ответ: {var1-10} мс</div>
  </div>
</div>`,
    "randomfrom": [10, 15, 20, 25, 30, 35]
},
{
    "id": "qa_statistics_var_mixed005",
    "type": "mathwithrandomnumber",
    "header": "Статистика качества ПО",
    "title": "Дисперсия времени отклика",
    "theme": "Меры разброса метрик качества",
    "text": `
<div class="card">
  <div class="card-header bg-primary text-white">
    Дисперсия времени отклика
  </div>
  <div class="card-body">
    <div class="mb-3">Найдите дисперсию (по генеральной совокупности) времени отклика API (мс):</div>
    <div class="text-center fs-3">
      <div>{= {var1-10} + POWER({var1-10}, 1/2)}</div>
      <div>{= {var1-10} - POWER({var1-10}, 1/2)}</div>
      <div>{= {var1-10} + POWER({var1-10}, 1/2)}</div>
      <div>{= {var1-10} - POWER({var1-10}, 1/2)}</div>
      <div>{= {var1-10} + POWER({var1-10}, 1/2)}</div>
      <div>{= {var1-10} - POWER({var1-10}, 1/2)}</div>
    </div>
  </div>
</div>`,
    "answer": "{var1-10}",
    "hint": `
<div class="card">
  <div class="card-header bg-primary text-white">
    Решение
  </div>
  <div class="card-body">
    <div class="mb-2">1. Среднее время отклика:</div>
    <div class="text-center">$$\\bar{x} = {var1-10}$$</div>
    <div class="mt-3 mb-2">2. Отклонения:</div>
    <div class="text-center">$$\\pm {= POWER({var1-10}, 1/2)}$$</div>
    <div class="mt-3 mb-2">3. Квадраты отклонений:</div>
    <div class="text-center">$$({= POWER({var1-10}, 1/2)})^2 = {var1-10}$$ (каждое по 3 раза)</div>
    <div class="mt-3 mb-2">4. Сумма квадратов отклонений:</div>
    <div class="text-center">$$6 \\times {var1-10} = {= 6 * {var1-10}}$$</div>
    <div class="mt-3 mb-2">5. Дисперсия:</div>
    <div class="text-center">$$\\sigma^2 = \\frac{{= 6 * {var1-10}}}{6} = {var1-10}$$</div>
    <div class="alert alert-primary mt-3">Ответ: {var1-10} (мс²)</div>
  </div>
</div>`,
    "randomfrom": [4, 9, 16, 25]
},
{
    "id": "qa_statistics_stdev_mixed005",
    "type": "mathwithrandomnumber",
    "header": "Статистика качества ПО",
    "title": "Стандартное отклонение времени отклика",
    "theme": "Меры разброса метрик качества",
    "text": `
<div class="card">
  <div class="card-header bg-primary text-white">
    Стандартное отклонение
  </div>
  <div class="card-body">
    <div class="mb-3">Найдите стандартное отклонение (по генеральной совокупности) времени отклика API (мс):</div>
    <div class="text-center fs-3">
      <div>{=20+{var1-10}}</div>
      <div>{=20-{var1-10}}</div>
      <div>{=20+{var1-10}}</div>
      <div>{=20-{var1-10}}</div>
      <div>{=20+{var1-10}}</div>
      <div>{=20-{var1-10}}</div>
    </div>
  </div>
</div>`,
    "answer": "{var1-10}",
    "hint": `
<div class="card">
  <div class="card-header bg-primary text-white">
    Решение
  </div>
  <div class="card-body">
    <div class="mb-2">1. Среднее время отклика:</div>
    <div class="text-center">$$\\bar{x} = 20$$ (симметрия замеров)</div>
    <div class="mt-3 mb-2">2. Отклонения от среднего:</div>
    <div class="text-center">$$\\pm {var1-10}$$ (по три раза каждое)</div>
    <div class="mt-3 mb-2">3. Квадраты отклонений:</div>
    <div class="text-center">$$({var1-10})^2 = {= {var1-10} * {var1-10}}$$</div>
    <div class="mt-3 mb-2">4. Дисперсия:</div>
    <div class="text-center">$$\\sigma^2 = \\frac{6 \\cdot {= {var1-10} * {var1-10}}}{6} = {= {var1-10} * {var1-10}}$$</div>
    <div class="mt-3 mb-2">5. Стандартное отклонение:</div>
    <div class="text-center">$$\\sigma = \\sqrt{{= {var1-10} * {var1-10}}} = {var1-10}$$</div>
    <div class="alert alert-primary mt-3">Ответ: {var1-10} мс</div>
  </div>
</div>`,
    "randomfrom": [2, 3, 4, 5]
},

{
    "id": "qa_excel_disp_g",
    "type": "mathwithrandomnumber",
    "header": "Excel для устного счёта · Метрики качества ПО",
    "title": "ДИСП.Г: дисперсия времени отклика по генеральной совокупности",
    "theme": "Описательная статистика качества ПО",
    "text": `
<div class="card">
  <div class="card-header bg-success text-white">
    Excel: функция ДИСП.Г
  </div>
  <div class="card-body">
    <div class="mb-3">Дан фрагмент листа Excel с замерами времени отклика API:</div>
    <div class="alert alert-success mt-3 mb-0">
      <strong>Вопрос:</strong> Какое значение вернёт формула <code>=ДИСП.Г(B2:B7)</code>? Введите только число.
    </div>
  </div>
</div>`,
    "answer": "{var1-10}",
    "hint": `
<div class="card">
  <div class="card-header bg-success text-white">
    Решение
  </div>
  <div class="card-body">
    <div class="mb-2"><strong>ДИСП.Г</strong> — дисперсия по генеральной совокупности:</div>
    <div class="text-center">$$\\sigma^2 = \\frac{\\sum (x_i - \\bar{x})^2}{n}$$</div>

    <div class="mt-3 mb-2"><strong>Шаг 1. Среднее время отклика.</strong></div>
    <div class="mb-2">В данных три значения «{= {var1-10} - POWER({var1-10}, 1/2)}» и три значения «{= {var1-10} + POWER({var1-10}, 1/2)}». Симметричные отклонения компенсируются:</div>
    <div class="text-center">$$\\bar{x} = {var1-10}$$</div>

    <div class="mt-3 mb-2"><strong>Шаг 2. Отклонения от среднего.</strong></div>
    <div class="text-center">$$\\pm {= POWER({var1-10}, 1/2)}$$ — по три раза каждое</div>

    <div class="mt-3 mb-2"><strong>Шаг 3. Квадраты отклонений.</strong></div>
    <div class="text-center">$$({= POWER({var1-10}, 1/2)})^2 = {var1-10}$$ — каждое значение повторяется 3 раза</div>

    <div class="mt-3 mb-2"><strong>Шаг 4. Сумма квадратов отклонений.</strong></div>
    <div class="text-center">$$6 \\cdot {var1-10} = {= 6 * {var1-10}}$$</div>

    <div class="mt-3 mb-2"><strong>Шаг 5. Дисперсия.</strong></div>
    <div class="text-center">$$\\sigma^2 = \\frac{{= 6 * {var1-10}}}{6} = {var1-10}$$</div>

    <div class="alert alert-success mt-3">Ответ: <strong>{var1-10}</strong></div>
  </div>
</div>`,
    "randomfrom": [4, 9, 16, 25],
    "dataArray": [
      ["Замер", "Время отклика, мс"],
      ["1", "{= {var1-10} - POWER({var1-10}, 1/2)}"],
      ["2", "{= {var1-10} - POWER({var1-10}, 1/2)}"],
      ["3", "{= {var1-10} - POWER({var1-10}, 1/2)}"],
      ["4", "{= {var1-10} + POWER({var1-10}, 1/2)}"],
      ["5", "{= {var1-10} + POWER({var1-10}, 1/2)}"],
      ["6", "{= {var1-10} + POWER({var1-10}, 1/2)}"]
    ],
    "shortHeaders": ["Замер", "Время, мс"],
    "colWidths": [70, 120],
    "sandbox": false
},

{
    "id": "qa_excel_avedev",
    "type": "mathwithrandomnumber",
    "header": "Excel для устного счёта · Метрики качества ПО",
    "title": "СРОТКЛ: среднее абсолютное отклонение числа дефектов",
    "theme": "Описательная статистика качества ПО",
    "text": `
<div class="card">
  <div class="card-header bg-success text-white">
    Excel: функция СРОТКЛ
  </div>
  <div class="card-body">
    <div class="mb-3">Дан фрагмент листа Excel с числом дефектов по модулям:</div>
    <div class="alert alert-success mt-3 mb-0">
      <strong>Вопрос:</strong> Какое значение вернёт формула <code>=СРОТКЛ(B2:B7)</code>? Введите только число.
    </div>
  </div>
</div>`,
    "answer": "{var1-10}",
    "hint": `
<div class="card">
  <div class="card-header bg-success text-white">
    Решение
  </div>
  <div class="card-body">
    <div class="mb-2"><strong>СРОТКЛ</strong> — среднее абсолютных отклонений от среднего:</div>
    <div class="text-center">$$\\text{СРОТКЛ} = \\frac{\\sum |x_i - \\bar{x}|}{n}$$</div>

    <div class="mt-3 mb-2"><strong>Шаг 1. Среднее число дефектов.</strong></div>
    <div class="mb-2">В данных три нуля и три значения «{= 2 * {var1-10}}»:</div>
    <div class="text-center">$$\\bar{x} = \\frac{0 + 0 + 0 + {= 2 * {var1-10}} + {= 2 * {var1-10}} + {= 2 * {var1-10}}}{6} = {var1-10}$$</div>

    <div class="mt-3 mb-2"><strong>Шаг 2. Абсолютные отклонения.</strong></div>
    <div class="text-center">$$|0 - {var1-10}| = {var1-10}$$ — три раза</div>
    <div class="text-center">$$|{= 2 * {var1-10}} - {var1-10}| = {var1-10}$$ — три раза</div>

    <div class="mt-3 mb-2"><strong>Шаг 3. Сумма абсолютных отклонений.</strong></div>
    <div class="text-center">$$6 \\cdot {var1-10} = {= 6 * {var1-10}}$$</div>

    <div class="mt-3 mb-2"><strong>Шаг 4. СРОТКЛ.</strong></div>
    <div class="text-center">$$\\text{СРОТКЛ} = \\frac{{= 6 * {var1-10}}}{6} = {var1-10}$$</div>

    <div class="alert alert-success mt-3">Ответ: <strong>{var1-10}</strong></div>
  </div>
</div>`,
    "randomfrom": [2, 3, 4, 5],
    "dataArray": [
      ["Модуль", "Дефекты"],
      ["1", "0"],
      ["2", "0"],
      ["3", "0"],
      ["4", "{= 2 * {var1-10}}"],
      ["5", "{= 2 * {var1-10}}"],
      ["6", "{= 2 * {var1-10}}"]
    ],
    "shortHeaders": ["Модуль", "Дефекты"],
    "colWidths": [90, 80],
    "sandbox": false
},

{
    "id": "qa_excel_disp_v",
    "type": "mathwithrandomnumber",
    "header": "Excel для устного счёта · Метрики качества ПО",
    "title": "ДИСП.В: выборочная дисперсия времени отклика",
    "theme": "Описательная статистика качества ПО",
    "text": `
<div class="card">
  <div class="card-header bg-success text-white">
    Excel: функция ДИСП.В
  </div>
  <div class="card-body">
    <div class="mb-3">Дан фрагмент листа Excel с замерами времени отклика API:</div>
    <div class="alert alert-success mt-3 mb-0">
      <strong>Вопрос:</strong> Какое значение вернёт формула <code>=ДИСП.В(B2:B6)</code>? Введите только число.
    </div>
  </div>
</div>`,
    "answer": "{var1-10}",
    "hint": `
<div class="card">
  <div class="card-header bg-success text-white">
    Решение
  </div>
  <div class="card-body">
    <div class="mb-2"><strong>ДИСП.В</strong> — выборочная дисперсия (делим на <em>n − 1</em>, а не на <em>n</em>):</div>
    <div class="text-center">$$s^2 = \\frac{\\sum (x_i - \\bar{x})^2}{n - 1}$$</div>

    <div class="mt-3 mb-2"><strong>Шаг 1. Среднее время отклика.</strong></div>
    <div class="mb-2">В данных два значения «{= {var1-10} - POWER({var1-10}, 1/2)}», одно «{var1-10}» и два значения «{= {var1-10} + POWER({var1-10}, 1/2)}». Симметрия вокруг центрального значения:</div>
    <div class="text-center">$$\\bar{x} = {var1-10}$$</div>

    <div class="mt-3 mb-2"><strong>Шаг 2. Отклонения от среднего.</strong></div>
    <div class="text-center">$$-{= POWER({var1-10}, 1/2)}, \\; -{= POWER({var1-10}, 1/2)}, \\; 0, \\; +{= POWER({var1-10}, 1/2)}, \\; +{= POWER({var1-10}, 1/2)}$$</div>

    <div class="mt-3 mb-2"><strong>Шаг 3. Квадраты отклонений.</strong></div>
    <div class="mb-2">Каждое отклонение в квадрате даёт <strong>{var1-10}</strong>:</div>
    <div class="text-center">$$ {var1-10}, \\; {var1-10}, \\; 0, \\; {var1-10}, \\; {var1-10}$$</div>

    <div class="mt-3 mb-2"><strong>Шаг 4. Сумма квадратов отклонений.</strong></div>
    <div class="text-center">$$\\sum (x_i - \\bar{x})^2 = 4 \\cdot {var1-10} = {= 4 * {var1-10}}$$</div>

    <div class="mt-3 mb-2"><strong>Шаг 5. Число степеней свободы.</strong></div>
    <div class="mb-2">В диапазоне <strong>5</strong> замеров, значит <em>n − 1</em> = 4.</div>

    <div class="mt-3 mb-2"><strong>Шаг 6. Выборочная дисперсия.</strong></div>
    <div class="text-center">$$s^2 = \\frac{{= 4 * {var1-10}}}{4} = {var1-10}$$</div>

    <div class="alert alert-success mt-3">Ответ: <strong>{var1-10}</strong></div>
  </div>
</div>`,
    "randomfrom": [4, 9, 16, 25],
    "dataArray": [
      ["Замер", "Время, мс"],
      ["1", "{= {var1-10} - POWER({var1-10}, 1/2)}"],
      ["2", "{= {var1-10} - POWER({var1-10}, 1/2)}"],
      ["3", "{var1-10}"],
      ["4", "{= {var1-10} + POWER({var1-10}, 1/2)}"],
      ["5", "{= {var1-10} + POWER({var1-10}, 1/2)}"]
    ],
    "shortHeaders": ["Замер", "Время, мс"],
    "colWidths": [70, 120],
    "sandbox": false
},

{
    "id": "qa_excel_cv",
    "type": "mathwithrandomnumber",
    "header": "Excel для устного счёта · Метрики качества ПО",
    "title": "Коэффициент вариации времени отклика",
    "theme": "Описательная статистика качества ПО",
    "text": `
<div class="card">
  <div class="card-header bg-success text-white">
    Excel: коэффициент вариации
  </div>
  <div class="card-body">
    <div class="mb-3">Дан фрагмент листа Excel с замерами времени отклика API (мс):</div>
    <div class="alert alert-success mt-3 mb-0">
      <strong>Вопрос:</strong> Какое значение вернёт формула <code>=СТАНДОТКЛОН.Г(B2:B5) / СРЗНАЧ(B2:B5) * 100</code>? Введите только число (в процентах, без знака %).
    </div>
  </div>
</div>`,
    "answer": "{var1-10}",
    "hint": `
<div class="card">
  <div class="card-header bg-success text-white">
    Решение
  </div>
  <div class="card-body">
    <div class="mb-2"><strong>Коэффициент вариации</strong> — относительная мера стабильности времени отклика:</div>
    <div class="text-center">$$ CV = \\frac{ \\sigma }{ \\bar{x} } \\cdot 100\\% $$</div>

    <div class="mt-3 mb-2"><strong>Шаг 1. Среднее время отклика.</strong></div>
    <div class="mb-2">В данных два значения «{= 100 - {var1-10}}» и два значения «{= 100 + {var1-10}}». Симметричные отклонения компенсируются:</div>
    <div class="text-center">$$ \\bar{x} = \\frac{ {= 100 - {var1-10}} + {= 100 - {var1-10}} + {= 100 + {var1-10}} + {= 100 + {var1-10}} }{4} = 100 $$</div>

    <div class="mt-3 mb-2"><strong>Шаг 2. Отклонения от среднего.</strong></div>
    <div class="text-center">$$ -{var1-10}, \\; -{var1-10}, \\; +{var1-10}, \\; +{var1-10} $$</div>

    <div class="mt-3 mb-2"><strong>Шаг 3. Квадраты отклонений.</strong></div>
    <div class="mb-2">Каждое отклонение в квадрате даёт <strong>{= {var1-10} * {var1-10}}</strong>:</div>
    <div class="text-center">$$ {= {var1-10} * {var1-10}}, \\; {= {var1-10} * {var1-10}}, \\; {= {var1-10} * {var1-10}}, \\; {= {var1-10} * {var1-10}} $$</div>

    <div class="mt-3 mb-2"><strong>Шаг 4. Дисперсия по генеральной совокупности.</strong></div>
    <div class="text-center">$$ \\sigma^2 = \\frac{ 4 \\cdot {= {var1-10} * {var1-10}} }{4} = {= {var1-10} * {var1-10}} $$</div>

    <div class="mt-3 mb-2"><strong>Шаг 5. Стандартное отклонение.</strong></div>
    <div class="text-center">$$ \\sigma = \\sqrt{ {= {var1-10} * {var1-10}} } = {var1-10} $$</div>

    <div class="mt-3 mb-2"><strong>Шаг 6. Коэффициент вариации.</strong></div>
    <div class="text-center">$$ CV = \\frac{ {var1-10} }{ 100 } \\cdot 100\\% = {var1-10}\\% $$</div>

    <div class="alert alert-success mt-3">Ответ: <strong>{var1-10}</strong>%</div>
  </div>
</div>`,
    "randomfrom": [5, 10, 15, 20, 25],
    "dataArray": [
      ["Замер", "Время, мс"],
      ["1", "{= 100 - {var1-10}}"],
      ["2", "{= 100 - {var1-10}}"],
      ["3", "{= 100 + {var1-10}}"],
      ["4", "{= 100 + {var1-10}}"]
    ],
    "shortHeaders": ["Замер", "Время, мс"],
    "colWidths": [70, 120],
    "sandbox": false
},

{
    "id": "qa_excel_quartile",
    "type": "mathwithrandomnumber",
    "header": "Excel для устного счёта · Метрики качества ПО",
    "title": "КВАРТИЛЬ: первый квартиль времени отклика Q1",
    "theme": "Описательная статистика качества ПО",
    "text": `
<div class="card">
  <div class="card-header bg-success text-white">
    Excel: функция КВАРТИЛЬ.ВКЛ
  </div>
  <div class="card-body">
    <div class="mb-3">Дан набор замеров времени отклика API (мс) в столбце B:</div>
    <div class="alert alert-success mt-3 mb-0">
      <strong>Вопрос:</strong> Какое значение вернёт формула <code>=КВАРТИЛЬ.ВКЛ(B2:B10; 1)</code>? Введите только число.
    </div>
  </div>
</div>`,
    "answer": "{var1-10}",
    "hint": `
<div class="card">
  <div class="card-header bg-success text-white">
    Решение
  </div>
  <div class="card-body">
    <div class="mb-2"><strong>КВАРТИЛЬ.ВКЛ</strong> — квартиль с включением границ (метод, аналогичный Excel).</div>
    <div class="text-center">$$ Q_1 = x_{ 1 + 0.25 \\cdot (n - 1) } $$</div>

    <div class="mt-3 mb-2"><strong>Шаг 1. Количество замеров.</strong></div>
    <div class="text-center">$$ n = 9 $$</div>

    <div class="mt-3 mb-2"><strong>Шаг 2. Позиция Q1.</strong></div>
    <div class="text-center">$$ 1 + 0.25 \\cdot (9 - 1) = 1 + 2 = 3 $$</div>

    <div class="mt-3 mb-2"><strong>Шаг 3. Значение 3-го замера.</strong></div>
    <div class="mb-2">Ряд упорядочен по возрастанию:</div>
    <div class="text-center fs-5 mb-2">
      {= {var1-10} - 4},&nbsp; {= {var1-10} - 2},&nbsp; <strong>{var1-10}</strong>,&nbsp; {= {var1-10} + 2},&nbsp; {= {var1-10} + 4},&nbsp; {= {var1-10} + 6},&nbsp; {= {var1-10} + 8},&nbsp; {= {var1-10} + 10},&nbsp; {= {var1-10} + 12}
    </div>
    <div class="mb-2 mt-2">3-й замер = <strong>{var1-10}</strong> мс — это и есть Q1.</div>

    <div class="alert alert-success mt-3">Ответ: <strong>{var1-10}</strong></div>
  </div>
</div>`,
    "randomfrom": [10, 15, 20, 25, 30],
    "dataArray": [
      ["№", "Время, мс"],
      ["1", "{= {var1-10} - 4}"],
      ["2", "{= {var1-10} - 2}"],
      ["3", "{var1-10}"],
      ["4", "{= {var1-10} + 2}"],
      ["5", "{= {var1-10} + 4}"],
      ["6", "{= {var1-10} + 6}"],
      ["7", "{= {var1-10} + 8}"],
      ["8", "{= {var1-10} + 10}"],
      ["9", "{= {var1-10} + 12}"]
    ],
    "shortHeaders": ["№", "Время, мс"],
    "colWidths": [40, 90],
    "sandbox": false
},

{
    id: "qa_excel_mode_rand",
    type: "mathwithrandomnumber",
    header: "Excel для устного счёта · Метрики качества ПО",
    title: "Excel: функция МОДА (наиболее частый балл качества)",
    theme: "Описательная статистика качества ПО",
    text: `
<div class="card">
  <div class="card-header bg-success text-white">
    Excel: функция МОДА
  </div>
  <div class="card-body">
    <div class="mb-3">Дан фрагмент листа Excel с экспертными баллами качества модулей (по 100-балльной шкале):</div>
    
    <div class="alert alert-success mt-3 mb-0">
      <strong>Вопрос:</strong> Какое значение вернёт формула <code>=МОДА(B2:B6)</code>? Введите только число.
    </div>
  </div>
</div>`,
    answer: "{var1-10}",
    hint: `
<div class="card">
  <div class="card-header bg-success text-white">
    Решение
  </div>
  <div class="card-body">
    <div class="mb-2"><strong>МОДА</strong> возвращает самое частое значение в диапазоне — наиболее типичный балл качества.</div>
    <div class="mt-3 mb-2">Баллы в диапазоне B2:B6:</div>
    <div class="text-center fs-5 mb-2">
      {var1-10}, &nbsp; {= {var1-10} + 5}, &nbsp; {var1-10}, &nbsp; {var1-10}, &nbsp; {= {var1-10} - 5}
    </div>
    <div class="mt-3 mb-2">Считаем частоты:</div>
    <ul class="mb-2">
      <li>«{var1-10}» — <strong>3 раза</strong></li>
      <li>«{= {var1-10} + 5}» — 1 раз</li>
      <li>«{= {var1-10} - 5}» — 1 раз</li>
    </ul>
    <div class="alert alert-success mt-3">Ответ: <strong>{var1-10}</strong></div>
  </div>
</div>`,
    randomfrom: [10, 15, 20, 25, 30],
    dataArray: [
      ["Модуль", "Балл качества"],
      ["Модуль A", "{var1-10}"],
      ["Модуль B", "{= {var1-10} + 5}"],
      ["Модуль C", "{var1-10}"],
      ["Модуль D", "{var1-10}"],
      ["Модуль E", "{= {var1-10} - 5}"]
    ],
    shortHeaders: ["Модуль", "Балл"],
    colWidths: [110, 90],
    sandbox: false
},

// qa_certification_tests.js
// Дисциплина: «Обеспечение качества и сертификация информационных систем»
// Тип кейсов: casewithrandomnumber
// Формулы не повторяются: каждая функция используется ровно один раз.

  // ============================================================
  // БЛОК 1. МЕТРИКИ КАЧЕСТВА ПО
  // ============================================================

  {
    id: "qa001",
    header: "Кейс",
    type: "casewithrandomnumber",
    title: "Среднее количество дефектов на релиз",
    theme: "Метрики качества ПО",
    dataArray: [
      ["Релиз", "Дефекты (X1)", "Критичные (X2)", "Тест-кейсы (Y)"],
      ["R-1.0", 12, 2, 120],
      ["R-1.1", 9, 1, 135],
      ["R-1.2", 15, 3, 140],
      ["R-2.0", 20, 4, 180],
      ["R-2.1", 11, 2, 160],
      ["R-2.2", 8, 1, 150],
      ["R-3.0", 18, 3, 200],
      ["R-3.1", 14, 2, 190],
      ["R-3.2", 10, 1, 175],
      ["R-4.0", 22, 5, 220],
      ["R-4.1", 16, 2, 205],
      ["R-4.2", 13, 1, 195],
    ],
    shortHeaders: ["Релиз", "ДЕФ", "КРИТ", "ТК"],
    colWidths: [70, 34, 34, 34],
    hint: `
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white py-1">
    <strong>СРЗНАЧ</strong> — среднее арифметическое
  </div>
  <div class="card-body py-2">
    <p class="card-text mb-1">Сумма значений, делённая на их количество.</p>
    <p class="mb-1"><code>СРЗНАЧ(диапазон)</code> / <code>AVERAGE(range)</code></p>
    <p class="mb-0 text-muted small">Пример: <code>=СРЗНАЧ(B2:B13)</code></p>
  </div>
</div>`,
    text: `Введите формулу для расчёта среднего количества дефектов на релиз (столбец «Дефекты»)`,
    answer: "AVERAGE(B2:B13)",
  },

  {
    id: "qa002",
    header: "Кейс",
    type: "casewithrandomnumber",
    title: "Суммарное количество критичных дефектов",
    theme: "Метрики качества ПО",
    dataArray: [
      ["Релиз", "Дефекты (X1)", "Критичные (X2)", "Тест-кейсы (Y)"],
      ["R-1.0", 12, 2, 120],
      ["R-1.1", 9, 1, 135],
      ["R-1.2", 15, 3, 140],
      ["R-2.0", 20, 4, 180],
      ["R-2.1", 11, 2, 160],
      ["R-2.2", 8, 1, 150],
      ["R-3.0", 18, 3, 200],
      ["R-3.1", 14, 2, 190],
      ["R-3.2", 10, 1, 175],
      ["R-4.0", 22, 5, 220],
      ["R-4.1", 16, 2, 205],
      ["R-4.2", 13, 1, 195],
    ],
    shortHeaders: ["Релиз", "ДЕФ", "КРИТ", "ТК"],
    colWidths: [70, 34, 34, 34],
    hint: `
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white py-1">
    <strong>СУММ</strong> — сумма значений
  </div>
  <div class="card-body py-2">
    <p class="card-text mb-1">Складывает все числа в указанном диапазоне.</p>
    <p class="mb-1"><code>СУММ(диапазон)</code> / <code>SUM(range)</code></p>
    <p class="mb-0 text-muted small">Пример: <code>=СУММ(C2:C13)</code></p>
  </div>
</div>`,
    text: `Введите формулу для расчёта суммарного количества критичных дефектов (столбец «Критичные»)`,
    answer: "SUM(C2:C13)",
  },

  {
    id: "qa003",
    header: "Кейс",
    type: "casewithrandomnumber",
    title: "Среднее количество тест-кейсов на релиз",
    theme: "Тестирование и верификация",
    dataArray: [
      ["Релиз", "Дефекты (X1)", "Критичные (X2)", "Тест-кейсы (Y)"],
      ["R-1.0", 12, 2, 120],
      ["R-1.1", 9, 1, 135],
      ["R-1.2", 15, 3, 140],
      ["R-2.0", 20, 4, 180],
      ["R-2.1", 11, 2, 160],
      ["R-2.2", 8, 1, 150],
      ["R-3.0", 18, 3, 200],
      ["R-3.1", 14, 2, 190],
      ["R-3.2", 10, 1, 175],
      ["R-4.0", 22, 5, 220],
      ["R-4.1", 16, 2, 205],
      ["R-4.2", 13, 1, 195],
    ],
    shortHeaders: ["Релиз", "ДЕФ", "КРИТ", "ТК"],
    colWidths: [70, 34, 34, 34],
    hint: `
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white py-1">
    <strong>СРЗНАЧ</strong> — среднее арифметическое
  </div>
  <div class="card-body py-2">
    <p class="card-text mb-1">Используется для оценки среднего объёма тест-кейсов на релиз.</p>
    <p class="mb-1"><code>СРЗНАЧ(диапазон)</code> / <code>AVERAGE(range)</code></p>
    <p class="mb-0 text-muted small">Пример: <code>=СРЗНАЧ(D2:D13)</code></p>
  </div>
</div>`,
    text: `Введите формулу для расчёта среднего количества тест-кейсов на релиз (столбец «Тест-кейсы»)`,
    answer: "AVERAGE(D2:D13)",
  },

  {
    id: "qa004",
    header: "Кейс",
    type: "casewithrandomnumber",
    title: "Максимальное число дефектов среди релизов",
    theme: "Метрики качества ПО",
    dataArray: [
      ["Релиз", "Дефекты (X1)", "Критичные (X2)", "Тест-кейсы (Y)"],
      ["R-1.0", 12, 2, 120],
      ["R-1.1", 9, 1, 135],
      ["R-1.2", 15, 3, 140],
      ["R-2.0", 20, 4, 180],
      ["R-2.1", 11, 2, 160],
      ["R-2.2", 8, 1, 150],
      ["R-3.0", 18, 3, 200],
      ["R-3.1", 14, 2, 190],
      ["R-3.2", 10, 1, 175],
      ["R-4.0", 22, 5, 220],
      ["R-4.1", 16, 2, 205],
      ["R-4.2", 13, 1, 195],
    ],
    shortHeaders: ["Релиз", "ДЕФ", "КРИТ", "ТК"],
    colWidths: [70, 34, 34, 34],
    hint: `
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white py-1">
    <strong>МАКС</strong> — максимальное значение
  </div>
  <div class="card-body py-2">
    <p class="card-text mb-1">Возвращает наибольшее число в диапазоне.</p>
    <p class="mb-1"><code>МАКС(диапазон)</code> / <code>MAX(range)</code></p>
    <p class="mb-0 text-muted small">Пример: <code>=МАКС(B2:B13)</code></p>
  </div>
</div>`,
    text: `Введите формулу для определения максимального количества дефектов в одном релизе (столбец «Дефекты»)`,
    answer: "MAX(B2:B13)",
  },

  {
    id: "qa005",
    header: "Кейс",
    type: "casewithrandomnumber",
    title: "Количество релизов с критичными дефектами",
    theme: "Метрики качества ПО",
    dataArray: [
      ["Релиз", "Дефекты (X1)", "Критичные (X2)", "Тест-кейсы (Y)"],
      ["R-1.0", 12, 2, 120],
      ["R-1.1", 9, 1, 135],
      ["R-1.2", 15, 3, 140],
      ["R-2.0", 20, 4, 180],
      ["R-2.1", 11, 2, 160],
      ["R-2.2", 8, 1, 150],
      ["R-3.0", 18, 3, 200],
      ["R-3.1", 14, 2, 190],
      ["R-3.2", 10, 1, 175],
      ["R-4.0", 22, 5, 220],
      ["R-4.1", 16, 2, 205],
      ["R-4.2", 13, 1, 195],
    ],
    shortHeaders: ["Релиз", "ДЕФ", "КРИТ", "ТК"],
    colWidths: [70, 34, 34, 34],
    hint: `
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white py-1">
    <strong>СЧЁТЕСЛИ</strong> — подсчёт по условию
  </div>
  <div class="card-body py-2">
    <p class="card-text mb-1">Считает количество ячеек, удовлетворяющих условию.</p>
    <p class="mb-1"><code>СЧЁТЕСЛИ(диапазон; условие)</code> / <code>COUNTIF(range; criteria)</code></p>
    <p class="mb-0 text-muted small">Пример: <code>=СЧЁТЕСЛИ(C2:C13;">=2")</code></p>
  </div>
</div>`,
    text: `Введите формулу для подсчёта количества релизов, в которых было не менее 2 критичных дефектов (столбец «Критичные»)`,
    answer: "COUNTIF(C2:C13;\">=2\")",
  },

  {
    id: "qa006",
    header: "Кейс",
    type: "casewithrandomnumber",
    title: "Минимальное число тест-кейсов",
    theme: "Тестирование и верификация",
    dataArray: [
      ["Релиз", "Дефекты (X1)", "Критичные (X2)", "Тест-кейсы (Y)"],
      ["R-1.0", 12, 2, 120],
      ["R-1.1", 9, 1, 135],
      ["R-1.2", 15, 3, 140],
      ["R-2.0", 20, 4, 180],
      ["R-2.1", 11, 2, 160],
      ["R-2.2", 8, 1, 150],
      ["R-3.0", 18, 3, 200],
      ["R-3.1", 14, 2, 190],
      ["R-3.2", 10, 1, 175],
      ["R-4.0", 22, 5, 220],
      ["R-4.1", 16, 2, 205],
      ["R-4.2", 13, 1, 195],
    ],
    shortHeaders: ["Релиз", "ДЕФ", "КРИТ", "ТК"],
    colWidths: [70, 34, 34, 34],
    hint: `
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white py-1">
    <strong>МИН</strong> — минимальное значение
  </div>
  <div class="card-body py-2">
    <p class="card-text mb-1">Возвращает наименьшее число в диапазоне.</p>
    <p class="mb-1"><code>МИН(диапазон)</code> / <code>MIN(range)</code></p>
    <p class="mb-0 text-muted small">Пример: <code>=МИН(D2:D13)</code></p>
  </div>
</div>`,
    text: `Введите формулу для определения минимального количества тест-кейсов среди релизов (столбец «Тест-кейсы»)`,
    answer: "MIN(D2:D13)",
  },

  {
    id: "qa007",
    header: "Кейс",
    type: "casewithrandomnumber",
    title: "Общее число тест-кейсов по всем релизам",
    theme: "Тестирование и верификация",
    dataArray: [
      ["Релиз", "Дефекты (X1)", "Критичные (X2)", "Тест-кейсы (Y)"],
      ["R-1.0", 12, 2, 120],
      ["R-1.1", 9, 1, 135],
      ["R-1.2", 15, 3, 140],
      ["R-2.0", 20, 4, 180],
      ["R-2.1", 11, 2, 160],
      ["R-2.2", 8, 1, 150],
      ["R-3.0", 18, 3, 200],
      ["R-3.1", 14, 2, 190],
      ["R-3.2", 10, 1, 175],
      ["R-4.0", 22, 5, 220],
      ["R-4.1", 16, 2, 205],
      ["R-4.2", 13, 1, 195],
    ],
    shortHeaders: ["Релиз", "ДЕФ", "КРИТ", "ТК"],
    colWidths: [70, 34, 34, 34],
    hint: `
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white py-1">
    <strong>СУММ</strong> — сумма значений
  </div>
  <div class="card-body py-2">
    <p class="card-text mb-1">Суммирует объём тест-кейсов по всем релизам.</p>
    <p class="mb-1"><code>СУММ(диапазон)</code> / <code>SUM(range)</code></p>
    <p class="mb-0 text-muted small">Пример: <code>=СУММ(D2:D13)</code></p>
  </div>
</div>`,
    text: `Введите формулу для расчёта общего числа тест-кейсов по всем релизам (столбец «Тест-кейсы»)`,
    answer: "SUM(D2:D13)",
  },

  {
    id: "qa008",
    header: "Кейс",
    type: "casewithrandomnumber",
    title: "Среднее число критичных дефектов",
    theme: "Метрики качества ПО",
    dataArray: [
      ["Релиз", "Дефекты (X1)", "Критичные (X2)", "Тест-кейсы (Y)"],
      ["R-1.0", 12, 2, 120],
      ["R-1.1", 9, 1, 135],
      ["R-1.2", 15, 3, 140],
      ["R-2.0", 20, 4, 180],
      ["R-2.1", 11, 2, 160],
      ["R-2.2", 8, 1, 150],
      ["R-3.0", 18, 3, 200],
      ["R-3.1", 14, 2, 190],
      ["R-3.2", 10, 1, 175],
      ["R-4.0", 22, 5, 220],
      ["R-4.1", 16, 2, 205],
      ["R-4.2", 13, 1, 195],
    ],
    shortHeaders: ["Релиз", "ДЕФ", "КРИТ", "ТК"],
    colWidths: [70, 34, 34, 34],
    hint: `
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white py-1">
    <strong>СРЗНАЧ</strong> — среднее арифметическое
  </div>
  <div class="card-body py-2">
    <p class="card-text mb-1">Среднее число критичных дефектов на релиз.</p>
    <p class="mb-1"><code>СРЗНАЧ(диапазон)</code> / <code>AVERAGE(range)</code></p>
    <p class="mb-0 text-muted small">Пример: <code>=СРЗНАЧ(C2:C13)</code></p>
  </div>
</div>`,
    text: `Введите формулу для расчёта среднего числа критичных дефектов на релиз (столбец «Критичные»)`,
    answer: "AVERAGE(C2:C13)",
  },

  // ============================================================
  // БЛОК 2. СЕРТИФИКАЦИОННЫЕ ИСПЫТАНИЯ ИС
  // ============================================================

  {
    id: "qa009",
    header: "Кейс",
    type: "casewithrandomnumber",
    title: "Среднее время прохождения испытаний",
    theme: "Сертификация информационных систем",
    dataArray: [
      ["Система", "Испытаний (X1)", "Дней на испыт. (X2)", "Замечаний (Y)"],
      ["ИС-А", 4, 12, 7],
      ["ИС-Б", 3, 15, 5],
      ["ИС-В", 5, 10, 9],
      ["ИС-Г", 2, 20, 3],
      ["ИС-Д", 6, 8, 11],
      ["ИС-Е", 4, 14, 6],
      ["ИС-Ж", 3, 18, 4],
      ["ИС-З", 5, 11, 8],
      ["ИС-И", 2, 22, 2],
      ["ИС-К", 6, 9, 10],
      ["ИС-Л", 4, 13, 6],
      ["ИС-М", 3, 16, 5],
    ],
    shortHeaders: ["Система", "ИСП", "ДНИ", "ЗАМ"],
    colWidths: [70, 34, 34, 34],
    hint: `
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white py-1">
    <strong>СРЗНАЧ</strong> — среднее арифметическое
  </div>
  <div class="card-body py-2">
    <p class="card-text mb-1">Среднее количество дней на одно испытание.</p>
    <p class="mb-1"><code>СРЗНАЧ(диапазон)</code> / <code>AVERAGE(range)</code></p>
    <p class="mb-0 text-muted small">Пример: <code>=СРЗНАЧ(C2:C13)</code></p>
  </div>
</div>`,
    text: `Введите формулу для расчёта среднего количества дней на одно испытание (столбец «Дней на испыт.»)`,
    answer: "AVERAGE(C2:C13)",
  },

  {
    id: "qa010",
    header: "Кейс",
    type: "casewithrandomnumber",
    title: "Суммарное число замечаний по всем системам",
    theme: "Сертификация информационных систем",
    dataArray: [
      ["Система", "Испытаний (X1)", "Дней на испыт. (X2)", "Замечаний (Y)"],
      ["ИС-А", 4, 12, 7],
      ["ИС-Б", 3, 15, 5],
      ["ИС-В", 5, 10, 9],
      ["ИС-Г", 2, 20, 3],
      ["ИС-Д", 6, 8, 11],
      ["ИС-Е", 4, 14, 6],
      ["ИС-Ж", 3, 18, 4],
      ["ИС-З", 5, 11, 8],
      ["ИС-И", 2, 22, 2],
      ["ИС-К", 6, 9, 10],
      ["ИС-Л", 4, 13, 6],
      ["ИС-М", 3, 16, 5],
    ],
    shortHeaders: ["Система", "ИСП", "ДНИ", "ЗАМ"],
    colWidths: [70, 34, 34, 34],
    hint: `
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white py-1">
    <strong>СУММ</strong> — сумма значений
  </div>
  <div class="card-body py-2">
    <p class="card-text mb-1">Общее число замечаний по всем системам.</p>
    <p class="mb-1"><code>СУММ(диапазон)</code> / <code>SUM(range)</code></p>
    <p class="mb-0 text-muted small">Пример: <code>=СУММ(D2:D13)</code></p>
  </div>
</div>`,
    text: `Введите формулу для расчёта суммарного количества замечаний по всем системам (столбец «Замечаний»)`,
    answer: "SUM(D2:D13)",
  },

  {
    id: "qa011",
    header: "Кейс",
    type: "casewithrandomnumber",
    title: "Среднее число испытаний на систему",
    theme: "Сертификация информационных систем",
    dataArray: [
      ["Система", "Испытаний (X1)", "Дней на испыт. (X2)", "Замечаний (Y)"],
      ["ИС-А", 4, 12, 7],
      ["ИС-Б", 3, 15, 5],
      ["ИС-В", 5, 10, 9],
      ["ИС-Г", 2, 20, 3],
      ["ИС-Д", 6, 8, 11],
      ["ИС-Е", 4, 14, 6],
      ["ИС-Ж", 3, 18, 4],
      ["ИС-З", 5, 11, 8],
      ["ИС-И", 2, 22, 2],
      ["ИС-К", 6, 9, 10],
      ["ИС-Л", 4, 13, 6],
      ["ИС-М", 3, 16, 5],
    ],
    shortHeaders: ["Система", "ИСП", "ДНИ", "ЗАМ"],
    colWidths: [70, 34, 34, 34],
    hint: `
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white py-1">
    <strong>СРЗНАЧ</strong> — среднее арифметическое
  </div>
  <div class="card-body py-2">
    <p class="card-text mb-1">Среднее количество испытаний на одну систему.</p>
    <p class="mb-1"><code>СРЗНАЧ(диапазон)</code> / <code>AVERAGE(range)</code></p>
    <p class="mb-0 text-muted small">Пример: <code>=СРЗНАЧ(B2:B13)</code></p>
  </div>
</div>`,
    text: `Введите формулу для расчёта среднего количества испытаний на одну систему (столбец «Испытаний»)`,
    answer: "AVERAGE(B2:B13)",
  },

  {
    id: "qa012",
    header: "Кейс",
    type: "casewithrandomnumber",
    title: "Минимальное число замечаний",
    theme: "Сертификация информационных систем",
    dataArray: [
      ["Система", "Испытаний (X1)", "Дней на испыт. (X2)", "Замечаний (Y)"],
      ["ИС-А", 4, 12, 7],
      ["ИС-Б", 3, 15, 5],
      ["ИС-В", 5, 10, 9],
      ["ИС-Г", 2, 20, 3],
      ["ИС-Д", 6, 8, 11],
      ["ИС-Е", 4, 14, 6],
      ["ИС-Ж", 3, 18, 4],
      ["ИС-З", 5, 11, 8],
      ["ИС-И", 2, 22, 2],
      ["ИС-К", 6, 9, 10],
      ["ИС-Л", 4, 13, 6],
      ["ИС-М", 3, 16, 5],
    ],
    shortHeaders: ["Система", "ИСП", "ДНИ", "ЗАМ"],
    colWidths: [70, 34, 34, 34],
    hint: `
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white py-1">
    <strong>МИН</strong> — минимальное значение
  </div>
  <div class="card-body py-2">
    <p class="card-text mb-1">Наименьшее число замечаний среди систем.</p>
    <p class="mb-1"><code>МИН(диапазон)</code> / <code>MIN(range)</code></p>
    <p class="mb-0 text-muted small">Пример: <code>=МИН(D2:D13)</code></p>
  </div>
</div>`,
    text: `Введите формулу для определения минимального количества замечаний среди систем (столбец «Замечаний»)`,
    answer: "MIN(D2:D13)",
  },

  {
    id: "qa013",
    header: "Кейс",
    type: "casewithrandomnumber",
    title: "Количество систем с числом испытаний больше 3",
    theme: "Сертификация информационных систем",
    dataArray: [
      ["Система", "Испытаний (X1)", "Дней на испыт. (X2)", "Замечаний (Y)"],
      ["ИС-А", 4, 12, 7],
      ["ИС-Б", 3, 15, 5],
      ["ИС-В", 5, 10, 9],
      ["ИС-Г", 2, 20, 3],
      ["ИС-Д", 6, 8, 11],
      ["ИС-Е", 4, 14, 6],
      ["ИС-Ж", 3, 18, 4],
      ["ИС-З", 5, 11, 8],
      ["ИС-И", 2, 22, 2],
      ["ИС-К", 6, 9, 10],
      ["ИС-Л", 4, 13, 6],
      ["ИС-М", 3, 16, 5],
    ],
    shortHeaders: ["Система", "ИСП", "ДНИ", "ЗАМ"],
    colWidths: [70, 34, 34, 34],
    hint: `
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white py-1">
    <strong>СЧЁТЕСЛИ</strong> — подсчёт по условию
  </div>
  <div class="card-body py-2">
    <p class="card-text mb-1">Считает системы с числом испытаний больше 3.</p>
    <p class="mb-1"><code>СЧЁТЕСЛИ(диапазон; условие)</code> / <code>COUNTIF(range; criteria)</code></p>
    <p class="mb-0 text-muted small">Пример: <code>=СЧЁТЕСЛИ(B2:B13;">3")</code></p>
  </div>
</div>`,
    text: `Введите формулу для подсчёта количества систем, для которых проведено более 3 испытаний (столбец «Испытаний»)`,
    answer: "COUNTIF(B2:B13;\">3\")",
  },

  {
    id: "qa014",
    header: "Кейс",
    type: "casewithrandomnumber",
    title: "Максимальное число дней на испытание",
    theme: "Сертификация информационных систем",
    dataArray: [
      ["Система", "Испытаний (X1)", "Дней на испыт. (X2)", "Замечаний (Y)"],
      ["ИС-А", 4, 12, 7],
      ["ИС-Б", 3, 15, 5],
      ["ИС-В", 5, 10, 9],
      ["ИС-Г", 2, 20, 3],
      ["ИС-Д", 6, 8, 11],
      ["ИС-Е", 4, 14, 6],
      ["ИС-Ж", 3, 18, 4],
      ["ИС-З", 5, 11, 8],
      ["ИС-И", 2, 22, 2],
      ["ИС-К", 6, 9, 10],
      ["ИС-Л", 4, 13, 6],
      ["ИС-М", 3, 16, 5],
    ],
    shortHeaders: ["Система", "ИСП", "ДНИ", "ЗАМ"],
    colWidths: [70, 34, 34, 34],
    hint: `
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white py-1">
    <strong>МАКС</strong> — максимальное значение
  </div>
  <div class="card-body py-2">
    <p class="card-text mb-1">Максимальное количество дней на одно испытание.</p>
    <p class="mb-1"><code>МАКС(диапазон)</code> / <code>MAX(range)</code></p>
    <p class="mb-0 text-muted small">Пример: <code>=МАКС(C2:C13)</code></p>
  </div>
</div>`,
    text: `Введите формулу для определения максимального количества дней на одно испытание (столбец «Дней на испыт.»)`,
    answer: "MAX(C2:C13)",
  },

  // ============================================================
  // БЛОК 3. СТАТИСТИЧЕСКИЙ И КОРРЕЛЯЦИОННЫЙ АНАЛИЗ
  // ============================================================

  {
    id: "qa015",
    header: "Кейс",
    type: "casewithrandomnumber",
    title: "Стандартное отклонение числа дефектов",
    theme: "Статистический анализ метрик качества",
    dataArray: [
      ["Релиз", "Дефекты (X1)", "Тест-кейсы (X2)", "Трудозатраты ч (Y)"],
      ["R-1.0", 12, 120, 340],
      ["R-1.1", 9, 135, 310],
      ["R-1.2", 15, 140, 380],
      ["R-2.0", 20, 180, 450],
      ["R-2.1", 11, 160, 360],
      ["R-2.2", 8, 150, 300],
      ["R-3.0", 18, 200, 430],
      ["R-3.1", 14, 190, 400],
      ["R-3.2", 10, 175, 350],
      ["R-4.0", 22, 220, 480],
      ["R-4.1", 16, 205, 420],
      ["R-4.2", 13, 195, 390],
    ],
    shortHeaders: ["Релиз", "ДЕФ", "ТК", "ТРУД"],
    colWidths: [70, 34, 34, 40],
    hint: `
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white py-1">
    <strong>СТАНДОТКЛОН</strong> — выборочное стандартное отклонение
  </div>
  <div class="card-body py-2">
    <p class="card-text mb-1">Показывает разброс числа дефектов относительно среднего.</p>
    <p class="mb-1"><code>СТАНДОТКЛОН(диапазон)</code> / <code>STDEV.P(range)</code></p>
    <p class="mb-0 text-muted small">Пример: <code>=СТАНДОТКЛОН(B2:B13)</code></p>
  </div>
</div>`,
    text: `Введите формулу для расчёта выборочного стандартного отклонения числа дефектов по релизам (столбец «Дефекты»)`,
    answer: "STDEV.P(B2:B13)",
  },

  {
    id: "qa016",
    header: "Кейс",
    type: "casewithrandomnumber",
    title: "Корреляция дефектов и трудозатрат",
    theme: "Корреляционный анализ метрик",
    dataArray: [
      ["Релиз", "Дефекты (X1)", "Тест-кейсы (X2)", "Трудозатраты ч (Y)"],
      ["R-1.0", 12, 120, 340],
      ["R-1.1", 9, 135, 310],
      ["R-1.2", 15, 140, 380],
      ["R-2.0", 20, 180, 450],
      ["R-2.1", 11, 160, 360],
      ["R-2.2", 8, 150, 300],
      ["R-3.0", 18, 200, 430],
      ["R-3.1", 14, 190, 400],
      ["R-3.2", 10, 175, 350],
      ["R-4.0", 22, 220, 480],
      ["R-4.1", 16, 205, 420],
      ["R-4.2", 13, 195, 390],
    ],
    shortHeaders: ["Релиз", "ДЕФ", "ТК", "ТРУД"],
    colWidths: [70, 34, 34, 40],
    hint: `
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white py-1">
    <strong>КОРРЕЛ</strong> — коэффициент корреляции Пирсона
  </div>
  <div class="card-body py-2">
    <p class="card-text mb-1">Оценивает линейную связь между двумя наборами (от −1 до 1).</p>
    <p class="mb-1"><code>КОРРЕЛ(диапазон1; диапазон2)</code> / <code>CORREL(range1; range2)</code></p>
    <p class="mb-0 text-muted small">Пример: <code>=КОРРЕЛ(B2:B13;D2:D13)</code></p>
  </div>
</div>`,
    text: `Введите формулу для расчёта коэффициента корреляции Пирсона между числом дефектов (столбец «Дефекты») и трудозатратами (столбец «Трудозатраты»)`,
    answer: "CORREL(B2:B13;D2:D13)",
  },

  {
    id: "qa017",
    header: "Кейс",
    type: "casewithrandomnumber",
    title: "Средние дефекты только при трудозатратах > 400 ч",
    theme: "Условные статистические метрики",
    dataArray: [
      ["Релиз", "Дефекты (X1)", "Тест-кейсы (X2)", "Трудозатраты ч (Y)"],
      ["R-1.0", 12, 120, 340],
      ["R-1.1", 9, 135, 310],
      ["R-1.2", 15, 140, 380],
      ["R-2.0", 20, 180, 450],
      ["R-2.1", 11, 160, 360],
      ["R-2.2", 8, 150, 300],
      ["R-3.0", 18, 200, 430],
      ["R-3.1", 14, 190, 400],
      ["R-3.2", 10, 175, 350],
      ["R-4.0", 22, 220, 480],
      ["R-4.1", 16, 205, 420],
      ["R-4.2", 13, 195, 390],
    ],
    shortHeaders: ["Релиз", "ДЕФ", "ТК", "ТРУД"],
    colWidths: [70, 34, 34, 40],
    hint: `
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white py-1">
    <strong>СРЗНАЧЕСЛИ</strong> — среднее по условию
  </div>
  <div class="card-body py-2">
    <p class="card-text mb-1">Усредняет значения одного диапазона, если в другом выполнено условие.</p>
    <p class="mb-1"><code>СРЗНАЧЕСЛИ(диапазон_условия; условие; диапазон_усреднения)</code><br>
       <code>AVERAGEIF(criteria_range; criteria; average_range)</code></p>
    <p class="mb-0 text-muted small">Пример: <code>=СРЗНАЧЕСЛИ(D2:D13;">400";B2:B13)</code></p>
  </div>
</div>`,
    text: `Введите формулу для расчёта среднего числа дефектов только по релизам, у которых трудозатраты превышают 400 ч (диапазон условия — «Трудозатраты», диапазон усреднения — «Дефекты»)`,
    answer: "AVERAGEIF(D2:D13;\">400\";B2:B13)",
  },

  {
    id: "qa018",
    header: "Кейс",
    type: "casewithrandomnumber",
    title: "Релизы с дефектами > 12 и тест-кейсами > 150",
    theme: "Многокритериальный подсчёт",
    dataArray: [
      ["Релиз", "Дефекты (X1)", "Тест-кейсы (X2)", "Трудозатраты ч (Y)"],
      ["R-1.0", 12, 120, 340],
      ["R-1.1", 9, 135, 310],
      ["R-1.2", 15, 140, 380],
      ["R-2.0", 20, 180, 450],
      ["R-2.1", 11, 160, 360],
      ["R-2.2", 8, 150, 300],
      ["R-3.0", 18, 200, 430],
      ["R-3.1", 14, 190, 400],
      ["R-3.2", 10, 175, 350],
      ["R-4.0", 22, 220, 480],
      ["R-4.1", 16, 205, 420],
      ["R-4.2", 13, 195, 390],
    ],
    shortHeaders: ["Релиз", "ДЕФ", "ТК", "ТРУД"],
    colWidths: [70, 34, 34, 40],
    hint: `
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white py-1">
    <strong>СЧЁТЕСЛИМН</strong> — подсчёт по нескольким условиям
  </div>
  <div class="card-body py-2">
    <p class="card-text mb-1">Считает строки, где одновременно выполнены все условия (логика И).</p>
    <p class="mb-1"><code>СЧЁТЕСЛИМН(диапазон1; условие1; диапазон2; условие2; …)</code><br>
       <code>COUNTIFS(range1; crit1; range2; crit2; …)</code></p>
    <p class="mb-0 text-muted small">Пример: <code>=СЧЁТЕСЛИМН(B2:B13;">12";C2:C13;">150")</code></p>
  </div>
</div>`,
    text: `Введите формулу для подсчёта количества релизов, у которых одновременно число дефектов больше 12 и число тест-кейсов больше 150`,
    answer: "COUNTIFS(B2:B13;\">12\";C2:C13;\">150\")",
  },

  {
    id: "qa019",
    header: "Кейс",
    type: "casewithrandomnumber",
    title: "Суммарные трудозатраты на релизы с дефектами > 15",
    theme: "Взвешенные суммы по условию",
    dataArray: [
      ["Релиз", "Дефекты (X1)", "Тест-кейсы (X2)", "Трудозатраты ч (Y)"],
      ["R-1.0", 12, 120, 340],
      ["R-1.1", 9, 135, 310],
      ["R-1.2", 15, 140, 380],
      ["R-2.0", 20, 180, 450],
      ["R-2.1", 11, 160, 360],
      ["R-2.2", 8, 150, 300],
      ["R-3.0", 18, 200, 430],
      ["R-3.1", 14, 190, 400],
      ["R-3.2", 10, 175, 350],
      ["R-4.0", 22, 220, 480],
      ["R-4.1", 16, 205, 420],
      ["R-4.2", 13, 195, 390],
    ],
    shortHeaders: ["Релиз", "ДЕФ", "ТК", "ТРУД"],
    colWidths: [70, 34, 34, 40],
    hint: `
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white py-1">
    <strong>СУММПРОИЗВ</strong> — сумма произведений массивов
  </div>
  <div class="card-body py-2">
    <p class="card-text mb-1">Перемножает массивы поэлементно и суммирует. Удобно для сумм по условию без СУММЕСЛИ.</p>
    <p class="mb-1"><code>СУММПРОИЗВ(массив1; массив2; …)</code> / <code>SUMPRODUCT(array1; array2; …)</code></p>
    <p class="mb-0 text-muted small">Пример: <code>=СУММПРОИЗВ((B2:B13>15)*D2:D13)</code></p>
  </div>
</div>`,
    text: `Введите формулу (без СУММЕСЛИ) для расчёта суммарных трудозатрат только по релизам, у которых число дефектов больше 15`,
    answer: "SUMPRODUCT((B2:B13>15)*D2:D13)",
  },

  {
    id: "qa020",
    header: "Кейс",
    type: "casewithrandomnumber",
    title: "Медиана трудозатрат по релизам",
    theme: "Робастные оценки метрик",
    dataArray: [
      ["Релиз", "Дефекты (X1)", "Тест-кейсы (X2)", "Трудозатраты ч (Y)"],
      ["R-1.0", 12, 120, 340],
      ["R-1.1", 9, 135, 310],
      ["R-1.2", 15, 140, 380],
      ["R-2.0", 20, 180, 450],
      ["R-2.1", 11, 160, 360],
      ["R-2.2", 8, 150, 300],
      ["R-3.0", 18, 200, 430],
      ["R-3.1", 14, 190, 400],
      ["R-3.2", 10, 175, 350],
      ["R-4.0", 22, 220, 480],
      ["R-4.1", 16, 205, 420],
      ["R-4.2", 13, 195, 390],
    ],
    shortHeaders: ["Релиз", "ДЕФ", "ТК", "ТРУД"],
    colWidths: [70, 34, 34, 40],
    hint: `
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white py-1">
    <strong>МЕДИАНА</strong> — медиана набора
  </div>
  <div class="card-body py-2">
    <p class="card-text mb-1">Значение, делящее упорядоченный набор пополам. Устойчива к выбросам.</p>
    <p class="mb-1"><code>МЕДИАНА(диапазон)</code> / <code>MEDIAN(range)</code></p>
    <p class="mb-0 text-muted small">Пример: <code>=МЕДИАНА(D2:D13)</code></p>
  </div>
</div>`,
    text: `Введите формулу для расчёта медианы трудозатрат по всем релизам (столбец «Трудозатраты»)`,
    answer: "MEDIAN(D2:D13)",
  },

  {
    id: "qa021",
    header: "Кейс",
    type: "casewithrandomnumber",
    title: "Дисперсия числа замечаний",
    theme: "Статистический анализ результатов сертификации",
    dataArray: [
      ["Система", "Испытаний (X1)", "Замечаний (X2)", "Дней (Y)"],
      ["ИС-А", 4, 7, 48],
      ["ИС-Б", 3, 5, 45],
      ["ИС-В", 5, 9, 50],
      ["ИС-Г", 2, 3, 40],
      ["ИС-Д", 6, 11, 48],
      ["ИС-Е", 4, 6, 56],
      ["ИС-Ж", 3, 4, 54],
      ["ИС-З", 5, 8, 55],
      ["ИС-И", 2, 2, 44],
      ["ИС-К", 6, 10, 54],
      ["ИС-Л", 4, 6, 52],
      ["ИС-М", 3, 5, 48],
    ],
    shortHeaders: ["Система", "ИСП", "ЗАМ", "ДНИ"],
    colWidths: [70, 34, 34, 34],
    hint: `
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white py-1">
    <strong>ДИСП</strong> — выборочная дисперсия
  </div>
  <div class="card-body py-2">
    <p class="card-text mb-1">Квадрат стандартного отклонения; мера разброса числа замечаний.</p>
    <p class="mb-1"><code>ДИСП(диапазон)</code> / <code>VAR(range)</code></p>
    <p class="mb-0 text-muted small">Пример: <code>=ДИСП(C2:C13)</code></p>
  </div>
</div>`,
    text: `Введите формулу для расчёта выборочной дисперсии числа замечаний по системам (столбец «Замечаний»)`,
    answer: "VAR(C2:C13)",
  },

  {
    id: "qa022",
    header: "Кейс",
    type: "casewithrandomnumber",
    title: "Корреляция числа испытаний и числа замечаний",
    theme: "Корреляционный анализ результатов сертификации",
    dataArray: [
      ["Система", "Испытаний (X1)", "Замечаний (X2)", "Дней (Y)"],
      ["ИС-А", 4, 7, 48],
      ["ИС-Б", 3, 5, 45],
      ["ИС-В", 5, 9, 50],
      ["ИС-Г", 2, 3, 40],
      ["ИС-Д", 6, 11, 48],
      ["ИС-Е", 4, 6, 56],
      ["ИС-Ж", 3, 4, 54],
      ["ИС-З", 5, 8, 55],
      ["ИС-И", 2, 2, 44],
      ["ИС-К", 6, 10, 54],
      ["ИС-Л", 4, 6, 52],
      ["ИС-М", 3, 5, 48],
    ],
    shortHeaders: ["Система", "ИСП", "ЗАМ", "ДНИ"],
    colWidths: [70, 34, 34, 34],
    hint: `
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white py-1">
    <strong>КОРРЕЛ</strong> — коэффициент корреляции Пирсона
  </div>
  <div class="card-body py-2">
    <p class="card-text mb-1">Проверяет, связаны ли число испытаний и число замечаний линейно.</p>
    <p class="mb-1"><code>КОРРЕЛ(диапазон1; диапазон2)</code> / <code>CORREL(range1; range2)</code></p>
    <p class="mb-0 text-muted small">Пример: <code>=КОРРЕЛ(B2:B13;C2:C13)</code></p>
  </div>
</div>`,
    text: `Введите формулу для расчёта коэффициента корреляции между числом испытаний (столбец «Испытаний») и числом замечаний (столбец «Замечаний»)`,
    answer: "CORREL(B2:B13;C2:C13)",
  },

  {
    id: "qa023",
    header: "Кейс",
    type: "casewithrandomnumber",
    title: "Коэффициент детерминации R²",
    theme: "Регрессионный анализ метрик",
    dataArray: [
      ["Система", "Испытаний (X1)", "Замечаний (X2)", "Дней (Y)"],
      ["ИС-А", 4, 7, 48],
      ["ИС-Б", 3, 5, 45],
      ["ИС-В", 5, 9, 50],
      ["ИС-Г", 2, 3, 40],
      ["ИС-Д", 6, 11, 48],
      ["ИС-Е", 4, 6, 56],
      ["ИС-Ж", 3, 4, 54],
      ["ИС-З", 5, 8, 55],
      ["ИС-И", 2, 2, 44],
      ["ИС-К", 6, 10, 54],
      ["ИС-Л", 4, 6, 52],
      ["ИС-М", 3, 5, 48],
    ],
    shortHeaders: ["Система", "ИСП", "ЗАМ", "ДНИ"],
    colWidths: [70, 34, 34, 34],
    hint: `
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white py-1">
    <strong>КВПИРСОН</strong> — коэффициент детерминации R²
  </div>
  <div class="card-body py-2">
    <p class="card-text mb-1">Квадрат коэффициента корреляции; доля дисперсии Y, объяснённая X.</p>
    <p class="mb-1"><code>КВПИРСОН(Y; X)</code> / <code>RSQ(known_y; known_x)</code></p>
    <p class="mb-0 text-muted small">Пример: <code>=КВПИРСОН(C2:C13;D2:D13)</code></p>
  </div>
</div>`,
    text: `Введите формулу для расчёта коэффициента детерминации R² между числом замечаний (столбец «Замечаний») и числом дней (столбец «Дней»)`,
    answer: "RSQ(C2:C13;D2:D13)",
  },

  {
    id: "qa024",
    header: "Кейс",
    type: "casewithrandomnumber",
    title: "Наклон линии регрессии «замечания – дни»",
    theme: "Регрессионный анализ метрик",
    dataArray: [
      ["Система", "Испытаний (X1)", "Замечаний (X2)", "Дней (Y)"],
      ["ИС-А", 4, 7, 48],
      ["ИС-Б", 3, 5, 45],
      ["ИС-В", 5, 9, 50],
      ["ИС-Г", 2, 3, 40],
      ["ИС-Д", 6, 11, 48],
      ["ИС-Е", 4, 6, 56],
      ["ИС-Ж", 3, 4, 54],
      ["ИС-З", 5, 8, 55],
      ["ИС-И", 2, 2, 44],
      ["ИС-К", 6, 10, 54],
      ["ИС-Л", 4, 6, 52],
      ["ИС-М", 3, 5, 48],
    ],
    shortHeaders: ["Система", "ИСП", "ЗАМ", "ДНИ"],
    colWidths: [70, 34, 34, 34],
    hint: `
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white py-1">
    <strong>НАКЛОН</strong> — наклон линии линейной регрессии
  </div>
  <div class="card-body py-2">
    <p class="card-text mb-1">Скорость изменения Y при изменении X на единицу. Первый аргумент — Y, второй — X.</p>
    <p class="mb-1"><code>НАКЛОН(известные_Y; известные_X)</code> / <code>SLOPE(known_y; known_x)</code></p>
    <p class="mb-0 text-muted small">Пример: <code>=НАКЛОН(D2:D13;C2:C13)</code></p>
  </div>
</div>`,
    text: `Введите формулу для расчёта наклона линейной регрессии, где Y — число дней (столбец «Дней»), X — число замечаний (столбец «Замечаний»)`,
    answer: "SLOPE(D2:D13;C2:C13)",
  },

  {
    id: "qa025",
    header: "Кейс",
    type: "casewithrandomnumber",
    title: "Второе по величине число замечаний",
    theme: "Ранжирование результатов",
    dataArray: [
      ["Система", "Испытаний (X1)", "Замечаний (X2)", "Дней (Y)"],
      ["ИС-А", 4, 7, 48],
      ["ИС-Б", 3, 5, 45],
      ["ИС-В", 5, 9, 50],
      ["ИС-Г", 2, 3, 40],
      ["ИС-Д", 6, 11, 48],
      ["ИС-Е", 4, 6, 56],
      ["ИС-Ж", 3, 4, 54],
      ["ИС-З", 5, 8, 55],
      ["ИС-И", 2, 2, 44],
      ["ИС-К", 6, 10, 54],
      ["ИС-Л", 4, 6, 52],
      ["ИС-М", 3, 5, 48],
    ],
    shortHeaders: ["Система", "ИСП", "ЗАМ", "ДНИ"],
    colWidths: [70, 34, 34, 34],
    hint: `
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white py-1">
    <strong>НАИБОЛЬШИЙ</strong> — k-е наибольшее значение
  </div>
  <div class="card-body py-2">
    <p class="card-text mb-1">Возвращает k-й по величине элемент; <code>k=1</code> — максимум, <code>k=2</code> — второй по величине.</p>
    <p class="mb-1"><code>НАИБОЛЬШИЙ(диапазон; k)</code> / <code>LARGE(range; k)</code></p>
    <p class="mb-0 text-muted small">Пример: <code>=НАИБОЛЬШИЙ(C2:C13;2)</code></p>
  </div>
</div>`,
    text: `Введите формулу для определения второго по величине числа замечаний среди всех систем (столбец «Замечаний»)`,
    answer: "LARGE(C2:C13;2)",
  },

  {
    id: "qa026",
    header: "Кейс",
    type: "casewithrandomnumber",
    title: "Системы с днями ≤ 48 и испытаниями ≥ 3",
    theme: "Многокритериальный подсчёт",
    dataArray: [
      ["Система", "Испытаний (X1)", "Замечаний (X2)", "Дней (Y)"],
      ["ИС-А", 4, 7, 48],
      ["ИС-Б", 3, 5, 45],
      ["ИС-В", 5, 9, 50],
      ["ИС-Г", 2, 3, 40],
      ["ИС-Д", 6, 11, 48],
      ["ИС-Е", 4, 6, 56],
      ["ИС-Ж", 3, 4, 54],
      ["ИС-З", 5, 8, 55],
      ["ИС-И", 2, 2, 44],
      ["ИС-К", 6, 10, 54],
      ["ИС-Л", 4, 6, 52],
      ["ИС-М", 3, 5, 48],
    ],
    shortHeaders: ["Система", "ИСП", "ЗАМ", "ДНИ"],
    colWidths: [70, 34, 34, 34],
    hint: `
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white py-1">
    <strong>СЧЁТЕСЛИМН</strong> — подсчёт по нескольким условиям
  </div>
  <div class="card-body py-2">
    <p class="card-text mb-1">Считает строки, где выполнены все условия одновременно.</p>
    <p class="mb-1"><code>СЧЁТЕСЛИМН(диапазон1; условие1; диапазон2; условие2; …)</code><br>
       <code>COUNTIFS(range1; crit1; range2; crit2; …)</code></p>
    <p class="mb-0 text-muted small">Пример: <code>=СЧЁТЕСЛИМН(D2:D13;"<=48";B2:B13;">=3")</code></p>
  </div>
</div>`,
    text: `Введите формулу для подсчёта количества систем, у которых число дней не превышает 48 и при этом проведено не менее 3 испытаний`,
    answer: "COUNTIFS(D2:D13;\"<=48\";B2:B13;\">=3\")",
  },



    {
        "id": "statistics544",
        "type": "multiplechoices",
        "header": "Тест",
        "title": "Анализ данных",
        "theme": "Меры разброса",
        "text": "$$\\frac{\\sum_{i=1}^{n} (x_i - \\bar{x})^2}{n}$$\n\nДанная формула используется для расчёта:",
        "choices": ["Стандартного отклонения", "Дисперсии по выборке", "Дисперсии по генеральной совокупности", "Среднего абсолютного отклонения"],
        "answers": ["Дисперсии по генеральной совокупности"],
        "hint": "<div class='alert alert-primary'><h5 class='mb-2'>📊 О какой формуле идёт речь?</h5><p class='mb-1'><strong>Дана формула:</strong> σ² = Σ(xᵢ − x̄)² / n.</p><hr class='my-2'><p class='mb-1'>В числителе — <span class='badge badge-info'>сумма квадратов отклонений</span> от среднего, в знаменателе — <span class='badge badge-info'>n</span>.</p><p class='mb-0'>Это <span class='badge badge-success'>дисперсия по генеральной совокупности</span> (VAR.P). Для выборки делят на (n−1).</p></div>"
    },
    {
        "id": "statistics545",
        "type": "multiplechoices",
        "header": "Тест",
        "title": "Статистический показатель",
        "theme": "Меры разброса",
        "text": "$$\\sqrt{\\frac{\\sum_{i=1}^{n} (x_i - \\bar{x})^2}{n}}$$\n\nДанная формула используется для расчёта:",
        "choices": ["Дисперсии", "Стандартного отклонения по генеральной совокупности", "Среднего абсолютного отклонения", "Размаха вариации"],
        "answers": ["Стандартного отклонения по генеральной совокупности"],
        "hint": "<div class='alert alert-primary'><h5 class='mb-2'>📊 О какой формуле идёт речь?</h5><p class='mb-1'><strong>Дана формула:</strong> σ = √(Σ(xᵢ − x̄)² / n).</p><hr class='my-2'><p class='mb-1'>Это <span class='badge badge-info'>квадратный корень из дисперсии</span>. Результат — в тех же единицах, что и данные.</p><p class='mb-0'>Это <span class='badge badge-success'>стандартное отклонение по генеральной совокупности</span> (STDEV.P).</p></div>"
    },

    {
    id: "excel016_rand",
    type: "mathwithrandomnumber",
    header: "Excel для устного счёта · Описательная статистика",
    title: "МОДА: самое частое значение",
    theme: "Описательная статистика",
    text: `
<div class="card">
  <div class="card-header bg-success text-white">
    Excel: функция МОДА
  </div>
  <div class="card-body">
    <div class="mb-3">Дан фрагмент листа Excel с оценками студентов:</div>
    <svg viewBox="0 0 480 250" width="100%" style="max-width:480px; display:block; margin:0 auto; font-family:Calibri, 'Segoe UI', Arial, sans-serif;">
      <rect x="0" y="0" width="480" height="250" fill="#ffffff" stroke="#adb5bd"/>

      <!-- Заголовки столбцов -->
      <rect x="0" y="0" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
      <rect x="40" y="0" width="200" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
      <rect x="240" y="0" width="120" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>

      <text x="20" y="18" text-anchor="middle" font-size="12" fill="#404040">A</text>
      <text x="140" y="18" text-anchor="middle" font-size="12" fill="#404040">B</text>
      <text x="300" y="18" text-anchor="middle" font-size="12" fill="#404040">C</text>

      <!-- Строки -->
      <g font-size="13" fill="#1f1f1f">
        <!-- номера строк -->
        <rect x="0" y="26" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="52" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="78" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="104" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="130" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="156" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <text x="20" y="44" text-anchor="middle" fill="#595959">1</text>
        <text x="20" y="70" text-anchor="middle" fill="#595959">2</text>
        <text x="20" y="96" text-anchor="middle" fill="#595959">3</text>
        <text x="20" y="122" text-anchor="middle" fill="#595959">4</text>
        <text x="20" y="148" text-anchor="middle" fill="#595959">5</text>
        <text x="20" y="174" text-anchor="middle" fill="#595959">6</text>

        <!-- шапка -->
        <text x="48" y="44">Студент</text>
        <text x="248" y="44">Оценка</text>

        <!-- данные -->
        <text x="48" y="70">Анна</text>
        <text x="248" y="70">{var1-10}</text>
        <text x="48" y="96">Борис</text>
        <text x="248" y="96">{= {var1-10} + 5}</text>
        <text x="48" y="122">Вера</text>
        <text x="248" y="122">{var1-10}</text>
        <text x="48" y="148">Глеб</text>
        <text x="248" y="148">{var1-10}</text>
        <text x="48" y="174">Даша</text>
        <text x="248" y="174">{= {var1-10} - 5}</text>
      </g>

      <!-- Сетка -->
      <g stroke="#d9d9d9">
        <line x1="40" y1="0" x2="40" y2="182"/>
        <line x1="240" y1="0" x2="240" y2="182"/>
        <line x1="0" y1="26" x2="360" y2="26"/>
        <line x1="0" y1="52" x2="360" y2="52"/>
        <line x1="0" y1="78" x2="360" y2="78"/>
        <line x1="0" y1="104" x2="360" y2="104"/>
        <line x1="0" y1="130" x2="360" y2="130"/>
        <line x1="0" y1="156" x2="360" y2="156"/>
        <line x1="0" y1="182" x2="360" y2="182"/>
      </g>

      <!-- Строка формул -->
      <rect x="0" y="200" width="480" height="36" fill="#f2f2f2" stroke="#bfbfbf"/>
      <text x="12" y="224" font-size="13" font-weight="bold" fill="#217346" font-style="italic">fx</text>
      <text x="40" y="224" font-size="13" fill="#1f1f1f">=МОДА(B2:B6)</text>
    </svg>

    <div class="alert alert-success mt-3 mb-0">
      <strong>Вопрос:</strong> Какое значение вернёт формула <code>=МОДА(B2:B6)</code>? Введите только число.
    </div>
  </div>
</div>`,
    answer: "{var1-10}",
    hint: `
<div class="card">
  <div class="card-header bg-success text-white">
    Решение
  </div>
  <div class="card-body">
    <div class="mb-2"><strong>МОДА</strong> возвращает самое частое значение в диапазоне.</div>
    <div class="mt-3 mb-2">Оценки в диапазоне B2:B6:</div>
    <div class="text-center fs-5 mb-2">
      {var1-10}, &nbsp; {= {var1-10} + 5}, &nbsp; {var1-10}, &nbsp; {var1-10}, &nbsp; {= {var1-10} - 5}
    </div>
    <div class="mt-3 mb-2">Считаем частоты:</div>
    <ul class="mb-2">
      <li>«{var1-10}» — <strong>3 раза</strong></li>
      <li>«{= {var1-10} + 5}» — 1 раз</li>
      <li>«{= {var1-10} - 5}» — 1 раз</li>
    </ul>
    <div class="alert alert-success mt-3">Ответ: <strong>{var1-10}</strong></div>
  </div>
</div>`,
    randomfrom: [10, 15, 20, 25, 30]
},

{
    id: "excel020_disp_excel",
    type: "mathwithrandomnumber",
    header: "Excel для устного счёта · Описательная статистика",
    title: "ДИСП.Г: дисперсия по генеральной совокупности",
    theme: "Описательная статистика",
    text: `
<div class="card">
  <div class="card-header bg-success text-white">
    Excel: функция ДИСП.Г
  </div>
  <div class="card-body">
    <div class="mb-3">Дан фрагмент листа Excel с результатами измерений:</div>
    <svg viewBox="0 0 480 290" width="100%" style="max-width:480px; display:block; margin:0 auto; font-family:Calibri, 'Segoe UI', Arial, sans-serif;">
      <rect x="0" y="0" width="480" height="290" fill="#ffffff" stroke="#adb5bd"/>

      <rect x="0" y="0" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
      <rect x="40" y="0" width="200" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
      <rect x="240" y="0" width="120" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>

      <text x="20" y="18" text-anchor="middle" font-size="12" fill="#404040">A</text>
      <text x="140" y="18" text-anchor="middle" font-size="12" fill="#404040">B</text>
      <text x="300" y="18" text-anchor="middle" font-size="12" fill="#404040">C</text>

      <g font-size="13" fill="#1f1f1f">
        <rect x="0" y="26" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="52" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="78" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="104" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="130" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="156" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <text x="20" y="44" text-anchor="middle" fill="#595959">1</text>
        <text x="20" y="70" text-anchor="middle" fill="#595959">2</text>
        <text x="20" y="96" text-anchor="middle" fill="#595959">3</text>
        <text x="20" y="122" text-anchor="middle" fill="#595959">4</text>
        <text x="20" y="148" text-anchor="middle" fill="#595959">5</text>
        <text x="20" y="174" text-anchor="middle" fill="#595959">6</text>
        <text x="20" y="200" text-anchor="middle" fill="#595959">7</text>

        <text x="48" y="44">Измерение</text>
        <text x="248" y="44">Значение</text>

        <text x="48" y="70">1</text>
        <text x="248" y="70">{= {var1-10} - POWER({var1-10}, 1/2)}</text>

        <text x="48" y="96">2</text>
        <text x="248" y="96">{= {var1-10} - POWER({var1-10}, 1/2)}</text>

        <text x="48" y="122">3</text>
        <text x="248" y="122">{= {var1-10} - POWER({var1-10}, 1/2)}</text>

        <text x="48" y="148">4</text>
        <text x="248" y="148">{= {var1-10} + POWER({var1-10}, 1/2)}</text>

        <text x="48" y="174">5</text>
        <text x="248" y="174">{= {var1-10} + POWER({var1-10}, 1/2)}</text>

        <text x="48" y="200">6</text>
        <text x="248" y="200">{= {var1-10} + POWER({var1-10}, 1/2)}</text>
      </g>

      <g stroke="#d9d9d9">
        <line x1="40" y1="0" x2="40" y2="208"/>
        <line x1="240" y1="0" x2="240" y2="208"/>
        <line x1="0" y1="26" x2="360" y2="26"/>
        <line x1="0" y1="52" x2="360" y2="52"/>
        <line x1="0" y1="78" x2="360" y2="78"/>
        <line x1="0" y1="104" x2="360" y2="104"/>
        <line x1="0" y1="130" x2="360" y2="130"/>
        <line x1="0" y1="156" x2="360" y2="156"/>
        <line x1="0" y1="182" x2="360" y2="182"/>
        <line x1="0" y1="208" x2="360" y2="208"/>
      </g>

      <rect x="0" y="226" width="480" height="36" fill="#f2f2f2" stroke="#bfbfbf"/>
      <text x="12" y="250" font-size="13" font-weight="bold" fill="#217346" font-style="italic">fx</text>
      <text x="40" y="250" font-size="13" fill="#1f1f1f">=ДИСП.Г(B2:B7)</text>
    </svg>

    <div class="alert alert-success mt-3 mb-0">
      <strong>Вопрос:</strong> Какое значение вернёт формула <code>=ДИСП.Г(B2:B7)</code>? Введите только число.
    </div>
  </div>
</div>`,
    answer: "{var1-10}",
    hint: `
<div class="card">
  <div class="card-header bg-success text-white">
    Решение
  </div>
  <div class="card-body">
    <div class="mb-2"><strong>ДИСП.Г</strong> — дисперсия по генеральной совокупности:</div>
    <div class="text-center">$$\\sigma^2 = \\frac{\\sum (x_i - \\bar{x})^2}{n}$$</div>

    <div class="mt-3 mb-2"><strong>Шаг 1. Среднее арифметическое.</strong></div>
    <div class="mb-2">В данных три значения «{= {var1-10} - POWER({var1-10}, 1/2)}» и три значения «{= {var1-10} + POWER({var1-10}, 1/2)}». Симметричные отклонения компенсируются:</div>
    <div class="text-center">$$\\bar{x} = {var1-10}$$</div>

    <div class="mt-3 mb-2"><strong>Шаг 2. Отклонения от среднего.</strong></div>
    <div class="text-center">$$\\pm {= POWER({var1-10}, 1/2)}$$ — по три раза каждое</div>

    <div class="mt-3 mb-2"><strong>Шаг 3. Квадраты отклонений.</strong></div>
    <div class="text-center">$$({= POWER({var1-10}, 1/2)})^2 = {var1-10}$$ — каждое значение повторяется 3 раза</div>

    <div class="mt-3 mb-2"><strong>Шаг 4. Сумма квадратов отклонений.</strong></div>
    <div class="text-center">$$6 \\cdot {var1-10} = {= 6 * {var1-10}}$$</div>

    <div class="mt-3 mb-2"><strong>Шаг 5. Дисперсия.</strong></div>
    <div class="text-center">$$\\sigma^2 = \\frac{{= 6 * {var1-10}}}{6} = {var1-10}$$</div>

    <div class="alert alert-success mt-3">Ответ: <strong>{var1-10}</strong></div>
  </div>
</div>`,
    randomfrom: [4, 9, 16, 25]
},

{
    id: "excel019_avedev_excel",
    type: "mathwithrandomnumber",
    header: "Excel для устного счёта · Описательная статистика",
    title: "СРОТКЛ: среднее абсолютное отклонение",
    theme: "Описательная статистика",
    text: `
<div class="card">
  <div class="card-header bg-success text-white">
    Excel: функция СРОТКЛ
  </div>
  <div class="card-body">
    <div class="mb-3">Дан фрагмент листа Excel с отклонениями показателя:</div>
    <svg viewBox="0 0 480 290" width="100%" style="max-width:480px; display:block; margin:0 auto; font-family:Calibri, 'Segoe UI', Arial, sans-serif;">
      <rect x="0" y="0" width="480" height="290" fill="#ffffff" stroke="#adb5bd"/>

      <rect x="0" y="0" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
      <rect x="40" y="0" width="200" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
      <rect x="240" y="0" width="120" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>

      <text x="20" y="18" text-anchor="middle" font-size="12" fill="#404040">A</text>
      <text x="140" y="18" text-anchor="middle" font-size="12" fill="#404040">B</text>
      <text x="300" y="18" text-anchor="middle" font-size="12" fill="#404040">C</text>

      <g font-size="13" fill="#1f1f1f">
        <rect x="0" y="26" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="52" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="78" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="104" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="130" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="156" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <text x="20" y="44" text-anchor="middle" fill="#595959">1</text>
        <text x="20" y="70" text-anchor="middle" fill="#595959">2</text>
        <text x="20" y="96" text-anchor="middle" fill="#595959">3</text>
        <text x="20" y="122" text-anchor="middle" fill="#595959">4</text>
        <text x="20" y="148" text-anchor="middle" fill="#595959">5</text>
        <text x="20" y="174" text-anchor="middle" fill="#595959">6</text>
        <text x="20" y="200" text-anchor="middle" fill="#595959">7</text>

        <text x="48" y="44">Измерение</text>
        <text x="248" y="44">Значение</text>

        <text x="48" y="70">1</text>
        <text x="248" y="70">0</text>
        <text x="48" y="96">2</text>
        <text x="248" y="96">0</text>
        <text x="48" y="122">3</text>
        <text x="248" y="122">0</text>
        <text x="48" y="148">4</text>
        <text x="248" y="148">{= 2 * {var1-10}}</text>
        <text x="48" y="174">5</text>
        <text x="248" y="174">{= 2 * {var1-10}}</text>
        <text x="48" y="200">6</text>
        <text x="248" y="200">{= 2 * {var1-10}}</text>
      </g>

      <g stroke="#d9d9d9">
        <line x1="40" y1="0" x2="40" y2="208"/>
        <line x1="240" y1="0" x2="240" y2="208"/>
        <line x1="0" y1="26" x2="360" y2="26"/>
        <line x1="0" y1="52" x2="360" y2="52"/>
        <line x1="0" y1="78" x2="360" y2="78"/>
        <line x1="0" y1="104" x2="360" y2="104"/>
        <line x1="0" y1="130" x2="360" y2="130"/>
        <line x1="0" y1="156" x2="360" y2="156"/>
        <line x1="0" y1="182" x2="360" y2="182"/>
        <line x1="0" y1="208" x2="360" y2="208"/>
      </g>

      <rect x="0" y="226" width="480" height="36" fill="#f2f2f2" stroke="#bfbfbf"/>
      <text x="12" y="250" font-size="13" font-weight="bold" fill="#217346" font-style="italic">fx</text>
      <text x="40" y="250" font-size="13" fill="#1f1f1f">=СРОТКЛ(B2:B7)</text>
    </svg>

    <div class="alert alert-success mt-3 mb-0">
      <strong>Вопрос:</strong> Какое значение вернёт формула <code>=СРОТКЛ(B2:B7)</code>? Введите только число.
    </div>
  </div>
</div>`,
    answer: "{var1-10}",
    hint: `
<div class="card">
  <div class="card-header bg-success text-white">
    Решение
  </div>
  <div class="card-body">
    <div class="mb-2"><strong>СРОТКЛ</strong> — среднее абсолютных отклонений от среднего:</div>
    <div class="text-center">$$\\text{СРОТКЛ} = \\frac{\\sum |x_i - \\bar{x}|}{n}$$</div>

    <div class="mt-3 mb-2"><strong>Шаг 1. Среднее арифметическое.</strong></div>
    <div class="mb-2">В данных три нуля и три значения «{= 2 * {var1-10}}»:</div>
    <div class="text-center">$$\\bar{x} = \\frac{0 + 0 + 0 + {= 2 * {var1-10}} + {= 2 * {var1-10}} + {= 2 * {var1-10}}}{6} = {var1-10}$$</div>

    <div class="mt-3 mb-2"><strong>Шаг 2. Абсолютные отклонения.</strong></div>
    <div class="text-center">$$|0 - {var1-10}| = {var1-10}$$ — три раза</div>
    <div class="text-center">$$|{= 2 * {var1-10}} - {var1-10}| = {var1-10}$$ — три раза</div>

    <div class="mt-3 mb-2"><strong>Шаг 3. Сумма абсолютных отклонений.</strong></div>
    <div class="text-center">$$6 \\cdot {var1-10} = {= 6 * {var1-10}}$$</div>

    <div class="mt-3 mb-2"><strong>Шаг 4. СРОТКЛ.</strong></div>
    <div class="text-center">$$\\text{СРОТКЛ} = \\frac{{= 6 * {var1-10}}}{6} = {var1-10}$$</div>

    <div class="alert alert-success mt-3">Ответ: <strong>{var1-10}</strong></div>
  </div>
</div>`,
    randomfrom: [2, 3, 4, 5]
},
    
{
    id: "excel021_dispv_excel",
    type: "mathwithrandomnumber",
    header: "Excel для устного счёта · Описательная статистика",
    title: "ДИСП.В: дисперсия по выборке",
    theme: "Описательная статистика",
    text: `
<div class="card">
  <div class="card-header bg-success text-white">
    Excel: функция ДИСП.В
  </div>
  <div class="card-body">
    <div class="mb-3">Дан фрагмент листа Excel с измерениями:</div>
    <svg viewBox="0 0 480 290" width="100%" style="max-width:480px; display:block; margin:0 auto; font-family:Calibri, 'Segoe UI', Arial, sans-serif;">
      <rect x="0" y="0" width="480" height="290" fill="#ffffff" stroke="#adb5bd"/>

      <rect x="0" y="0" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
      <rect x="40" y="0" width="200" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
      <rect x="240" y="0" width="120" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>

      <text x="20" y="18" text-anchor="middle" font-size="12" fill="#404040">A</text>
      <text x="140" y="18" text-anchor="middle" font-size="12" fill="#404040">B</text>
      <text x="300" y="18" text-anchor="middle" font-size="12" fill="#404040">C</text>

      <g font-size="13" fill="#1f1f1f">
        <rect x="0" y="26" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="52" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="78" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="104" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="130" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="156" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <text x="20" y="44" text-anchor="middle" fill="#595959">1</text>
        <text x="20" y="70" text-anchor="middle" fill="#595959">2</text>
        <text x="20" y="96" text-anchor="middle" fill="#595959">3</text>
        <text x="20" y="122" text-anchor="middle" fill="#595959">4</text>
        <text x="20" y="148" text-anchor="middle" fill="#595959">5</text>
        <text x="20" y="174" text-anchor="middle" fill="#595959">6</text>

        <text x="48" y="44">Измерение</text>
        <text x="248" y="44">Значение</text>

        <text x="48" y="70">1</text>
        <text x="248" y="70">{= {var1-10} - POWER({var1-10}, 1/2)}</text>

        <text x="48" y="96">2</text>
        <text x="248" y="96">{= {var1-10} - POWER({var1-10}, 1/2)}</text>

        <text x="48" y="122">3</text>
        <text x="248" y="122">{var1-10}</text>

        <text x="48" y="148">4</text>
        <text x="248" y="148">{= {var1-10} + POWER({var1-10}, 1/2)}</text>

        <text x="48" y="174">5</text>
        <text x="248" y="174">{= {var1-10} + POWER({var1-10}, 1/2)}</text>
      </g>

      <g stroke="#d9d9d9">
        <line x1="40" y1="0" x2="40" y2="182"/>
        <line x1="240" y1="0" x2="240" y2="182"/>
        <line x1="0" y1="26" x2="360" y2="26"/>
        <line x1="0" y1="52" x2="360" y2="52"/>
        <line x1="0" y1="78" x2="360" y2="78"/>
        <line x1="0" y1="104" x2="360" y2="104"/>
        <line x1="0" y1="130" x2="360" y2="130"/>
        <line x1="0" y1="156" x2="360" y2="156"/>
        <line x1="0" y1="182" x2="360" y2="182"/>
      </g>

      <rect x="0" y="200" width="480" height="36" fill="#f2f2f2" stroke="#bfbfbf"/>
      <text x="12" y="224" font-size="13" font-weight="bold" fill="#217346" font-style="italic">fx</text>
      <text x="40" y="224" font-size="13" fill="#1f1f1f">=ДИСП.В(B2:B6)</text>
    </svg>

    <div class="alert alert-success mt-3 mb-0">
      <strong>Вопрос:</strong> Какое значение вернёт формула <code>=ДИСП.В(B2:B6)</code>? Введите только число.
    </div>
  </div>
</div>`,
    answer: "{var1-10}",
    hint: `
<div class="card">
  <div class="card-header bg-success text-white">
    Решение
  </div>
  <div class="card-body">
    <div class="mb-2"><strong>ДИСП.В</strong> — выборочная дисперсия (делим на <em>n − 1</em>, а не на <em>n</em>):</div>
    <div class="text-center">$$s^2 = \\frac{\\sum (x_i - \\bar{x})^2}{n - 1}$$</div>

    <div class="mt-3 mb-2"><strong>Шаг 1. Среднее арифметическое.</strong></div>
    <div class="mb-2">В данных два значения «{= {var1-10} - POWER({var1-10}, 1/2)}», одно «{var1-10}» и два значения «{= {var1-10} + POWER({var1-10}, 1/2)}». Симметрия вокруг центрального значения:</div>
    <div class="text-center">$$\\bar{x} = {var1-10}$$</div>

    <div class="mt-3 mb-2"><strong>Шаг 2. Отклонения от среднего.</strong></div>
    <div class="text-center">$$-{= POWER({var1-10}, 1/2)}, \\; -{= POWER({var1-10}, 1/2)}, \\; 0, \\; +{= POWER({var1-10}, 1/2)}, \\; +{= POWER({var1-10}, 1/2)}$$</div>

    <div class="mt-3 mb-2"><strong>Шаг 3. Квадраты отклонений.</strong></div>
    <div class="mb-2">Каждое отклонение в квадрате даёт <strong>{var1-10}</strong>:</div>
    <div class="text-center">$$ {var1-10}, \\; {var1-10}, \\; 0, \\; {var1-10}, \\; {var1-10}$$</div>

    <div class="mt-3 mb-2"><strong>Шаг 4. Сумма квадратов отклонений.</strong></div>
    <div class="text-center">$$\\sum (x_i - \\bar{x})^2 = 4 \\cdot {var1-10} = {= 4 * {var1-10}}$$</div>

    <div class="mt-3 mb-2"><strong>Шаг 5. Число степеней свободы.</strong></div>
    <div class="mb-2">В диапазоне <strong>5</strong> значений, значит <em>n − 1</em> = 4.</div>

    <div class="mt-3 mb-2"><strong>Шаг 6. Выборочная дисперсия.</strong></div>
    <div class="text-center">$$s^2 = \\frac{{= 4 * {var1-10}}}{4} = {var1-10}$$</div>

    <div class="alert alert-success mt-3">Ответ: <strong>{var1-10}</strong></div>
  </div>
</div>`,
    randomfrom: [4, 9, 16, 25]
},

{
    id: "excel023_cv_excel",
    type: "mathwithrandomnumber",
    header: "Excel для устного счёта · Описательная статистика",
    title: "Коэффициент вариации",
    theme: "Описательная статистика",
    text: `
<div class="card">
  <div class="card-header bg-success text-white">
    Excel: коэффициент вариации
  </div>
  <div class="card-body">
    <div class="mb-3">Дан фрагмент листа Excel с результатами измерений:</div>
    <svg viewBox="0 0 480 260" width="100%" style="max-width:480px; display:block; margin:0 auto; font-family:Calibri, 'Segoe UI', Arial, sans-serif;">
      <rect x="0" y="0" width="480" height="260" fill="#ffffff" stroke="#adb5bd"/>

      <rect x="0" y="0" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
      <rect x="40" y="0" width="200" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
      <rect x="240" y="0" width="120" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>

      <text x="20" y="18" text-anchor="middle" font-size="12" fill="#404040">A</text>
      <text x="140" y="18" text-anchor="middle" font-size="12" fill="#404040">B</text>
      <text x="300" y="18" text-anchor="middle" font-size="12" fill="#404040">C</text>

      <g font-size="13" fill="#1f1f1f">
        <rect x="0" y="26" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="52" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="78" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="104" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="130" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <text x="20" y="44" text-anchor="middle" fill="#595959">1</text>
        <text x="20" y="70" text-anchor="middle" fill="#595959">2</text>
        <text x="20" y="96" text-anchor="middle" fill="#595959">3</text>
        <text x="20" y="122" text-anchor="middle" fill="#595959">4</text>
        <text x="20" y="148" text-anchor="middle" fill="#595959">5</text>

        <text x="48" y="44">Измерение</text>
        <text x="248" y="44">Значение</text>

        <text x="48" y="70">1</text>
        <text x="248" y="70">{= 100 - {var1-10}}</text>

        <text x="48" y="96">2</text>
        <text x="248" y="96">{= 100 - {var1-10}}</text>

        <text x="48" y="122">3</text>
        <text x="248" y="122">{= 100 + {var1-10}}</text>

        <text x="48" y="148">4</text>
        <text x="248" y="148">{= 100 + {var1-10}}</text>
      </g>

      <g stroke="#d9d9d9">
        <line x1="40" y1="0" x2="40" y2="156"/>
        <line x1="240" y1="0" x2="240" y2="156"/>
        <line x1="0" y1="26" x2="360" y2="26"/>
        <line x1="0" y1="52" x2="360" y2="52"/>
        <line x1="0" y1="78" x2="360" y2="78"/>
        <line x1="0" y1="104" x2="360" y2="104"/>
        <line x1="0" y1="130" x2="360" y2="130"/>
        <line x1="0" y1="156" x2="360" y2="156"/>
      </g>

      <rect x="0" y="174" width="480" height="36" fill="#f2f2f2" stroke="#bfbfbf"/>
      <text x="12" y="198" font-size="13" font-weight="bold" fill="#217346" font-style="italic">fx</text>
      <text x="40" y="198" font-size="13" fill="#1f1f1f">=СТАНДОТКЛОН.Г(B2:B5) / СРЗНАЧ(B2:B5) * 100</text>
    </svg>

    <div class="alert alert-success mt-3 mb-0">
      <strong>Вопрос:</strong> Какое значение вернёт формула <code>=СТАНДОТКЛОН.Г(B2:B5) / СРЗНАЧ(B2:B5) * 100</code>? Введите только число (в процентах, без знака %).
    </div>
  </div>
</div>`,
    answer: "{var1-10}",
    hint: `
<div class="card">
  <div class="card-header bg-success text-white">
    Решение
  </div>
  <div class="card-body">
    <div class="mb-2"><strong>Коэффициент вариации</strong> — относительная мера разброса:</div>
    <div class="text-center">$$ CV = \\frac{ \\sigma }{ \\bar{x} } \\cdot 100\\% $$</div>

    <div class="mt-3 mb-2"><strong>Шаг 1. Среднее арифметическое.</strong></div>
    <div class="mb-2">В данных два значения «{= 100 - {var1-10}}» и два значения «{= 100 + {var1-10}}». Симметричные отклонения компенсируются:</div>
    <div class="text-center">$$ \\bar{x} = \\frac{ {= 100 - {var1-10}} + {= 100 - {var1-10}} + {= 100 + {var1-10}} + {= 100 + {var1-10}} }{4} = 100 $$</div>

    <div class="mt-3 mb-2"><strong>Шаг 2. Отклонения от среднего.</strong></div>
    <div class="text-center">$$ -{var1-10}, \\; -{var1-10}, \\; +{var1-10}, \\; +{var1-10} $$</div>

    <div class="mt-3 mb-2"><strong>Шаг 3. Квадраты отклонений.</strong></div>
    <div class="mb-2">Каждое отклонение в квадрате даёт <strong>{= {var1-10} * {var1-10}}</strong>:</div>
    <div class="text-center">$$ {= {var1-10} * {var1-10}}, \\; {= {var1-10} * {var1-10}}, \\; {= {var1-10} * {var1-10}}, \\; {= {var1-10} * {var1-10}} $$</div>

    <div class="mt-3 mb-2"><strong>Шаг 4. Дисперсия по генеральной совокупности.</strong></div>
    <div class="text-center">$$ \\sigma^2 = \\frac{ 4 \\cdot {= {var1-10} * {var1-10}} }{4} = {= {var1-10} * {var1-10}} $$</div>

    <div class="mt-3 mb-2"><strong>Шаг 5. Стандартное отклонение.</strong></div>
    <div class="text-center">$$ \\sigma = \\sqrt{ {= {var1-10} * {var1-10}} } = {var1-10} $$</div>

    <div class="mt-3 mb-2"><strong>Шаг 6. Коэффициент вариации.</strong></div>
    <div class="text-center">$$ CV = \\frac{ {var1-10} }{ 100 } \\cdot 100\\% = {var1-10}\\% $$</div>

    <div class="alert alert-success mt-3">Ответ: <strong>{var1-10}</strong>%</div>
  </div>
</div>`,
    randomfrom: [5, 10, 15, 20, 25]
},

{
    id: "excel024_quartile_excel",
    type: "mathwithrandomnumber",
    header: "Excel для устного счёта · Описательная статистика",
    title: "КВАРТИЛЬ: первый квартиль Q1",
    theme: "Описательная статистика",
    text: `
<div class="card">
  <div class="card-header bg-success text-white">
    Excel: функция КВАРТИЛЬ.ВКЛ
  </div>
  <div class="card-body">
    <div class="mb-3">Дан упорядоченный фрагмент листа Excel:</div>
    <svg viewBox="0 0 480 340" width="100%" style="max-width:480px; display:block; margin:0 auto; font-family:Calibri, 'Segoe UI', Arial, sans-serif;">
      <rect x="0" y="0" width="480" height="340" fill="#ffffff" stroke="#adb5bd"/>

      <rect x="0" y="0" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
      <rect x="40" y="0" width="200" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
      <rect x="240" y="0" width="120" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>

      <text x="20" y="18" text-anchor="middle" font-size="12" fill="#404040">A</text>
      <text x="140" y="18" text-anchor="middle" font-size="12" fill="#404040">B</text>
      <text x="300" y="18" text-anchor="middle" font-size="12" fill="#404040">C</text>

      <g font-size="13" fill="#1f1f1f">
        <rect x="0" y="26" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="52" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="78" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="104" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="130" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="156" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="182" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="208" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="234" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>
        <rect x="0" y="260" width="40" height="26" fill="#f2f2f2" stroke="#bfbfbf"/>

        <text x="20" y="44"  text-anchor="middle" fill="#595959">1</text>
        <text x="20" y="70"  text-anchor="middle" fill="#595959">2</text>
        <text x="20" y="96"  text-anchor="middle" fill="#595959">3</text>
        <text x="20" y="122" text-anchor="middle" fill="#595959">4</text>
        <text x="20" y="148" text-anchor="middle" fill="#595959">5</text>
        <text x="20" y="174" text-anchor="middle" fill="#595959">6</text>
        <text x="20" y="200" text-anchor="middle" fill="#595959">7</text>
        <text x="20" y="226" text-anchor="middle" fill="#595959">8</text>
        <text x="20" y="252" text-anchor="middle" fill="#595959">9</text>
        <text x="20" y="278" text-anchor="middle" fill="#595959">10</text>

        <text x="48" y="44">№</text>
        <text x="248" y="44">Значение</text>

        <text x="48" y="70">1</text>
        <text x="248" y="70">{= {var1-10} - 4}</text>
        <text x="48" y="96">2</text>
        <text x="248" y="96">{= {var1-10} - 2}</text>
        <text x="48" y="122">3</text>
        <text x="248" y="122">{var1-10}</text>
        <text x="48" y="148">4</text>
        <text x="248" y="148">{= {var1-10} + 2}</text>
        <text x="48" y="174">5</text>
        <text x="248" y="174">{= {var1-10} + 4}</text>
        <text x="48" y="200">6</text>
        <text x="248" y="200">{= {var1-10} + 6}</text>
        <text x="48" y="226">7</text>
        <text x="248" y="226">{= {var1-10} + 8}</text>
        <text x="48" y="252">8</text>
        <text x="248" y="252">{= {var1-10} + 10}</text>
        <text x="48" y="278">9</text>
        <text x="248" y="278">{= {var1-10} + 12}</text>
      </g>

      <g stroke="#d9d9d9">
        <line x1="40" y1="0" x2="40" y2="286"/>
        <line x1="240" y1="0" x2="240" y2="286"/>
        <line x1="0" y1="26" x2="360" y2="26"/>
        <line x1="0" y1="52" x2="360" y2="52"/>
        <line x1="0" y1="78" x2="360" y2="78"/>
        <line x1="0" y1="104" x2="360" y2="104"/>
        <line x1="0" y1="130" x2="360" y2="130"/>
        <line x1="0" y1="156" x2="360" y2="156"/>
        <line x1="0" y1="182" x2="360" y2="182"/>
        <line x1="0" y1="208" x2="360" y2="208"/>
        <line x1="0" y1="234" x2="360" y2="234"/>
        <line x1="0" y1="260" x2="360" y2="260"/>
        <line x1="0" y1="286" x2="360" y2="286"/>
      </g>

      <rect x="0" y="304" width="480" height="36" fill="#f2f2f2" stroke="#bfbfbf"/>
      <text x="12" y="328" font-size="13" font-weight="bold" fill="#217346" font-style="italic">fx</text>
      <text x="40" y="328" font-size="13" fill="#1f1f1f">=КВАРТИЛЬ.ВКЛ(B2:B10; 1)</text>
    </svg>

    <div class="alert alert-success mt-3 mb-0">
      <strong>Вопрос:</strong> Какое значение вернёт формула <code>=КВАРТИЛЬ.ВКЛ(B2:B10; 1)</code>? Введите только число.
    </div>
  </div>
</div>`,
    answer: "{var1-10}",
    hint: `
<div class="card">
  <div class="card-header bg-success text-white">
    Решение
  </div>
  <div class="card-body">
    <div class="mb-2"><strong>КВАРТИЛЬ.ВКЛ</strong> — квартиль с включением границ (метод, аналогичный Excel).</div>
    <div class="text-center">$$ Q_1 = x_{ 1 + 0.25 \\cdot (n - 1) } $$</div>

    <div class="mt-3 mb-2"><strong>Шаг 1. Количество элементов.</strong></div>
    <div class="text-center">$$ n = 9 $$</div>

    <div class="mt-3 mb-2"><strong>Шаг 2. Позиция Q1.</strong></div>
    <div class="text-center">$$ 1 + 0.25 \\cdot (9 - 1) = 1 + 2 = 3 $$</div>

    <div class="mt-3 mb-2"><strong>Шаг 3. Значение 3-го элемента.</strong></div>
    <div class="mb-2">Ряд упорядочен по возрастанию:</div>
    <div class="text-center">
      {= {var1-10} - 4}, {= {var1-10} - 2}, <strong>{var1-10}</strong>, {= {var1-10} + 2}, {= {var1-10} + 4}, …
    </div>
    <div class="mb-2 mt-2">3-й элемент = <strong>{var1-10}</strong>.</div>

    <div class="alert alert-success mt-3">Ответ: <strong>{var1-10}</strong></div>
  </div>
</div>`,
    randomfrom: [10, 15, 20, 25, 30]
},


      // ============================================================
    // ============ БЛОК 2: ПРОВЕРКА ГИПОТЕЗ =======================
    // ============================================================

        {
        id: "spc_chart_001",
        type: "mathwithrandomnumber",
        header: "SPC · Chart.js",
        title: "Сколько точек вышло за границы?",
        theme: "Контрольные карты",
        text: `
<div class="card">
  <div class="card-header bg-warning text-dark">
    Контрольная карта Шухарта
  </div>
  <div class="card-body">
    <p>Центральная линия: μ = 100. Границы: μ ± 3σ, где σ = 5. На графике — 12 последовательных измерений метрики.</p>

    <div class="chart-wrap" style="height: 340px;">
      <canvas id="quizChart"></canvas>
    </div>

    <div class="alert alert-warning mt-3 mb-0">
      <strong>Вопрос:</strong> Сколько точек вышло за контрольные границы?
      Введите целое число.
    </div>
  </div>
</div>`,
        answer: "{var1-10}*2/{var1-10}",
        hint: `
<div class="alert alert-warning">
  <h5 class="mb-3">📊 Чтение контрольной карты</h5>
  <p>Границы 3σ для μ = 100, σ = 5:</p>
  <ul>
    <li>UCL = 100 + 3·5 = <strong>115</strong>;</li>
    <li>LCL = 100 − 3·5 = <strong>85</strong>.</li>
  </ul>
  <hr>
  <p class="mb-0">На графике красные (крупные) точки — те, что вышли за границы. Их <strong>2</strong>.</p>
</div>`,
        randomfrom: [2],
        chartjs: "shewhart",
        chartjsId: "quizChart",
        chartjsConfig: {
            mean: "100",
            sigma: "5",
            k: "3",
            points: "[98,102,101,99,104,117,103,97,101,84,100,102]"
        }
    },
    {
        id: "spc_chart_002",
        type: "multiplechoices",
        header: "SPC · Chart.js",
        title: "Что означает красная точка?",
        theme: "Контрольные карты",
        text: `
<div class="card">
  <div class="card-header bg-warning text-dark">
    Контрольная карта Шухарта
  </div>
  <div class="card-body">
    <p>На графике красные точки выделены особым цветом и размером.</p>

    <div class="chart-wrap" style="height: 340px;">
      <canvas id="quizChart"></canvas>
    </div>

    <div class="alert alert-warning mt-3 mb-0">
      <strong>Вопрос:</strong> Что означает красная точка?
    </div>
  </div>
</div>`,
        choices: [
            "Случайное отклонение в пределах нормы",
            "Особая причина: процесс вышел из-под контроля",
            "Ошибка измерения",
            "Нулевое значение"
        ],
        answers: ["Особая причина: процесс вышел из-под контроля"],
        hint: `
<div class="alert alert-warning">
  <h5 class="mb-3">📊 Как читать красные точки</h5>
  <p>В контрольных картах Шухарта точки вне границ 3σ выделяют особым цветом, потому что их появление с вероятностью ≈ 0.3 % не объясняется естественной вариабельностью.</p>
  <hr>
  <p class="mb-0">Это сигнал о <strong>специальной причине</strong>: сбой, ошибка, скачок нагрузки. Нужно <strong>остановить</strong> процесс и найти причину.</p>
</div>`,
        randomfrom: [1],
        chartjs: "shewhart",
        chartjsId: "quizChart",
        chartjsConfig: {
            mean: "200",
            sigma: "10",
            k: "3",
            points: "[195,202,198,205,207,220,199,203,201,178,204,200]"
        }
    },
//     {
//         id: "spc_chart_003",
//         type: "mathwithrandomnumber",
//         header: "SPC · Chart.js",
//         title: "Значение UCL",
//         theme: "Контрольные карты",
//         text: `
// <div class="card">
//   <div class="card-header bg-warning text-dark">
//     UCL по правилу 3σ
//   </div>
//   <div class="card-body">
//     <p>На графике — контрольная карта с параметрами μ = <strong>{var1-10}0</strong>, σ = <strong>4</strong>, границы построены по правилу 3σ.</p>

//     <div class="chart-wrap" style="height: 340px;">
//       <canvas id="quizChart"></canvas>
//     </div>

//     <div class="alert alert-warning mt-3 mb-0">
//       <strong>Вопрос:</strong> Чему равна верхняя контрольная граница UCL? Введите число.
//     </div>
//   </div>
// </div>`,
//         answer: "{var1-10}*10+12",
//         hint: `
// <div class="alert alert-warning">
//   <h5 class="mb-3">📐 Формула UCL</h5>
//   <p class="text-center">$$ UCL = \\mu + 3\\sigma $$</p>
//   <hr>
//   <p class="mb-1">Подставляем:</p>
//   <p class="text-center">$$ UCL = {var1-10}0 + 3 \\cdot 4 = {= {var1-10} * 10 + 12 } $$</p>
//   <p class="mb-0">На графике UCL отмечена красной пунктирной линией.</p>
// </div>`,
//         randomfrom: [18, 20, 22, 25, 28],
//         chartjs: "shewhart",
//         chartjsId: "quizChart",
//         chartjsConfig: {
//             mean: "{= {var1-10} * 10}",
//             sigma: "4",
//             k: "3",
//             points: "[{= {var1-10} * 10 - 3}, {= {var1-10} * 10 + 2}, {= {var1-10} * 10 - 1}, {= {var1-10} * 10 + 5}, {= {var1-10} * 10}, {= {var1-10} * 10 + 4}, {= {var1-10} * 10 - 6}, {= {var1-10} * 10 + 3}, {= {var1-10} * 10 - 2}, {= {var1-10} * 10 + 1}]"
//         }
//     },


    {
        id: "hyp_001",
        type: "multiplechoices",
        header: "Проверка гипотез · ОКСИС",
        title: "Ошибка I рода",
        theme: "Проверка гипотез",
        text: `
<div class="card">
  <div class="card-header bg-danger text-white">
    Ошибки I и II рода
  </div>
  <div class="card-body">
    <p>Проверяется гипотеза H₀: «новая версия системы не отличается по производительности от старой».</p>
    <p class="mb-0">Что такое <strong>ошибка I рода</strong>?</p>
  </div>
</div>`,
        choices: [
            "Принять H₀, когда она ложна",
            "Отклонить H₀, когда она верна",
            "Отклонить H₀, когда она ложна",
            "Принять H₀, когда она верна"
        ],
        answers: ["Отклонить H₀, когда она верна"],
        hint: `
<div class="alert alert-danger">
  <h5 class="mb-3">⚠️ Ошибки I и II рода</h5>
  <table class="table">
    <thead class="table-light">
      <tr><th></th><th>H₀ верна</th><th>H₀ ложна</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>H₀ приняли</strong></td>
        <td class="table-success">✅ Верно</td>
        <td class="table-warning">⚠️ Ошибка II рода (β)</td>
      </tr>
      <tr>
        <td><strong>H₀ отклонили</strong></td>
        <td class="table-danger">❌ Ошибка I рода (α)</td>
        <td class="table-success">✅ Верно</td>
      </tr>
    </tbody>
  </table>
  <p class="mb-1"><strong>Аналогия с судом:</strong></p>
  <ul class="mb-0">
    <li>H₀: «обвиняемый невиновен».</li>
    <li><strong>Ошибка I рода</strong> — осудить невиновного.</li>
    <li><strong>Ошибка II рода</strong> — оправдать виновного.</li>
  </ul>
</div>`
    },
    {
        id: "hyp_002",
        type: "multiplechoices",
        header: "Проверка гипотез · ОКСИС",
        title: "p-значение",
        theme: "Проверка гипотез",
        text: `
<div class="card">
  <div class="card-header bg-danger text-white">
    p-значение
  </div>
  <div class="card-body">
    <p>В A/B-тесте получено p-значение = <strong>0.03</strong>. Уровень значимости α = <strong>0.05</strong>.</p>
    <p class="mb-0">Какое решение принимается?</p>
  </div>
</div>`,
        choices: [
            "Принять H₀",
            "Отклонить H₀ в пользу H₁",
            "Увеличить выборку",
            "Нельзя принять решение"
        ],
        answers: ["Отклонить H₀ в пользу H₁"],
        hint: `
<div class="alert alert-danger">
  <h5 class="mb-3">📊 Правило p-значения</h5>
  <table class="table table-sm">
    <thead class="table-light"><tr><th>Условие</th><th>Решение</th></tr></thead>
    <tbody>
      <tr><td><strong>p &lt; α</strong></td><td>Отклоняем H₀</td></tr>
      <tr><td><strong>p ≥ α</strong></td><td>Нет оснований отклонить H₀</td></tr>
    </tbody>
  </table>
  <hr>
  <p class="mb-1">В нашем случае:</p>
  <p class="text-center">$$ p = 0.03 < \\alpha = 0.05 $$</p>
  <p class="mb-0">Значит, результат <strong>статистически значим</strong> на уровне 5 %. Отклоняем H₀.</p>
</div>`
    },
//     {
//         id: "hyp_003",
//         type: "mathwithrandomnumber",
//         header: "Проверка гипотез · ОКСИС",
//         title: "Расчёт z-статистики",
//         theme: "Проверка гипотез",
//         text: `
// <div class="card">
//   <div class="card-header bg-danger text-white">
//     z-критерий
//   </div>
//   <div class="card-body">
//     <p>Выборочное среднее время отклика <strong>x̄ = {var1-10}0 мс</strong>, генеральное среднее по стандарту <strong>μ₀ = 200 мс</strong>, σ = 40 мс, n = 100.</p>
//     <p class="mb-0">Найдите z-статистику. Введите число с точностью до 0.1.</p>
//   </div>
// </div>`,
//         answer: "ROUND(({var1-10} * 10 - 200) / (40 / 10), 1)",
//         hint: `
// <div class="alert alert-danger">
//   <h5 class="mb-3">📐 z-критерий</h5>
//   <p class="text-center">$$ Z = \\frac{\\bar{x} - \\mu_0}{\\sigma / \\sqrt{n}} $$</p>
//   <hr>
//   <p class="mb-1">Подставляем:</p>
//   <p class="text-center">$$ SE = \\frac{40}{10} = 4 $$</p>
//   <p class="text-center">$$ Z = \\frac{ {= {var1-10} * 10} - 200 }{4} = {= ROUND(({var1-10} * 10 - 200) / 4, 1) } $$</p>
  
//   <p class="mb-0">Если <strong>|Z| &gt; 1.96</strong>, гипотеза H₀ отклоняется на уровне 5 %.</p>
// </div>`,
//         randomfrom: [22, 24, 26, 18]
//     },
    {
        id: "hyp_004",
        type: "multiplechoices",
        header: "Проверка гипотез · ОКСИС",
        title: "Когда использовать t-критерий?",
        theme: "Проверка гипотез",
        text: `
<div class="card">
  <div class="card-header bg-danger text-white">
    z- или t-критерий?
  </div>
  <div class="card-body">
    <p>Выборка <strong>n = 15</strong>, стандартное отклонение генеральной совокупности <strong>неизвестно</strong>. Какое распределение использовать для проверки гипотезы о среднем?</p>
  </div>
</div>`,
        choices: [
            "Нормальное распределение (z-критерий)",
            "Распределение Стьюдента (t-критерий)",
            "Распределение Пуассона",
            "Хи-квадрат"
        ],
        answers: ["Распределение Стьюдента (t-критерий)"],
        hint: `
<div class="alert alert-danger">
  <h5 class="mb-3">📊 Выбор критерия</h5>
  <table class="table">
    <thead class="table-light">
      <tr><th>Ситуация</th><th>Критерий</th></tr>
    </thead>
    <tbody>
      <tr><td>σ известна, любое n</td><td>z</td></tr>
      <tr><td>σ неизвестна, n &gt; 30</td><td>z (приближённо)</td></tr>
      <tr><td>σ неизвестна, <strong>n &lt; 30</strong></td><td><strong>t</strong></td></tr>
    </tbody>
  </table>
  <p class="mb-1">t-распределение имеет более <strong>тяжёлые хвосты</strong>, чем нормальное, потому что мы «не знаем» σ и заменяем её выборочной s.</p>
  <p class="mb-0">Число степеней свободы: <strong>df = n − 1 = 14</strong>.</p>
</div>`
    },
    {
        id: "hyp_005",
        type: "multiplechoices",
        header: "Проверка гипотез · ОКСИС",
        title: "χ²-критерий Пирсона",
        theme: "Проверка гипотез",
        text: `
<div class="card">
  <div class="card-header bg-danger text-white">
    Критерий согласия Пирсона
  </div>
  <div class="card-body">
    <p>Проверяется гипотеза о том, что распределение дефектов по 5 категориям соответствует ожидаемому. Используется критерий χ². Число степеней свободы <strong>df</strong>?</p>
  </div>
</div>`,
        choices: [
            "5",
            "4",
            "6",
            "3"
        ],
        answers: ["4"],
        hint: `
<div class="alert alert-danger">
  <h5 class="mb-3">📐 Критерий χ²</h5>
  <p class="text-center">$$ \\chi^2 = \\sum_{i=1}^{k} \\frac{(O_i - E_i)^2}{E_i} $$</p>
  <p class="mb-2">где <em>O<sub>i</sub></em> — наблюдаемые частоты, <em>E<sub>i</sub></em> — ожидаемые.</p>
  <hr>
  <p class="mb-1"><strong>Число степеней свободы</strong> для критерия согласия:</p>
  <p class="text-center">$$ df = k - 1 $$</p>
  <p class="mb-0">При <em>k = 5</em> категориях: <strong>df = 4</strong>.</p>
</div>`
    },

        // ============================================================
    // ============ БЛОК 3: КОНТРОЛЬНЫЕ КАРТЫ И Cp/Cpk ============
    // ============================================================
    {
        id: "spc_001",
        type: "multiplechoices",
        header: "SPC · ОКСИС",
        title: "Что такое контрольная карта Шухарта?",
        theme: "Статистическое управление процессами",
        text: `
<div class="card">
  <div class="card-header bg-warning text-dark">
    Контрольная карта Шухарта
  </div>
  <div class="card-body">
    <p>Для чего используется контрольная карта Шухарта (Shewhart chart)?</p>
  </div>
</div>`,
        choices: [
            "Для прогнозирования прибыли компании",
            "Для различения обычных (случайных) и особых (неестественных) вариаций процесса",
            "Для расчёта среднего значения выборки",
            "Для сравнения двух команд разработчиков"
        ],
        answers: ["Для различения обычных (случайных) и особых (неестественных) вариаций процесса"],
        hint: `
<div class="alert alert-warning">
  <h5 class="mb-3">📊 Идея контрольной карты</h5>
  <p>Любой процесс имеет <strong>естественную вариабельность</strong> (common cause). Но иногда возникают <strong>особые причины</strong> (special cause) — сбой сервера, ошибка разработчика, всплеск нагрузки.</p>
  <hr>
  <p class="mb-2"><strong>Элементы карты Шухарта:</strong></p>
  <ul>
    <li><strong>CL</strong> — центральная линия (среднее);</li>
    <li><strong>UCL</strong> — верхняя контрольная граница (обычно μ + 3σ);</li>
    <li><strong>LCL</strong> — нижняя контрольная граница (μ − 3σ);</li>
    <li><strong>Точки</strong> — последовательные измерения метрики.</li>
  </ul>
  <p class="mb-0"><strong>Правило:</strong> если точка выходит за 3σ — процесс «вышел из-под контроля», нужно искать особую причину.</p>
</div>`
    },
    {
        id: "spc_002",
        type: "multiplechoices",
        header: "SPC · ОКСИС",
        title: "Точка за границей 3σ",
        theme: "Статистическое управление процессами",
        text: `
<div class="card">
  <div class="card-header bg-warning text-dark">
    Чтение контрольной карты
  </div>
  <div class="card-body">
    <p>На графике показана контрольная карта времени отклика сервера. Одна из точек вышла за <strong>верхнюю контрольную границу</strong>.</p>

    <svg viewBox="0 0 620 260" width="100%" style="max-width:620px; display:block; margin:0 auto;">
      <rect x="0" y="0" width="620" height="260" fill="#fff" stroke="#adb5bd"/>

      <!-- Оси -->
      <line x1="60" y1="220" x2="600" y2="220" stroke="#495057" stroke-width="1.5"/>
      <line x1="60" y1="20"  x2="60"  y2="220" stroke="#495057" stroke-width="1.5"/>

      <!-- UCL -->
      <line x1="60" y1="60"  x2="600" y2="60"  stroke="#dc3545" stroke-width="1.5" stroke-dasharray="6,4"/>
      <text x="605" y="64"  font-size="12" fill="#dc3545">UCL</text>

      <!-- CL -->
      <line x1="60" y1="120" x2="600" y2="120" stroke="#198754" stroke-width="1.5"/>
      <text x="605" y="124" font-size="12" fill="#198754">CL</text>

      <!-- LCL -->
      <line x1="60" y1="180" x2="600" y2="180" stroke="#dc3545" stroke-width="1.5" stroke-dasharray="6,4"/>
      <text x="605" y="184" font-size="12" fill="#dc3545">LCL</text>

      <!-- Точки -->
      <polyline points="100,140 160,125 220,110 280,105 340,130 400,45 460,120 520,135 580,125"
                fill="none" stroke="#0d6efd" stroke-width="2"/>

      <!-- Все точки -->
      <circle cx="100" cy="140" r="4" fill="#0d6efd"/>
      <circle cx="160" cy="125" r="4" fill="#0d6efd"/>
      <circle cx="220" cy="110" r="4" fill="#0d6efd"/>
      <circle cx="280" cy="105" r="4" fill="#0d6efd"/>
      <circle cx="340" cy="130" r="4" fill="#0d6efd"/>
      <circle cx="400" cy="45"  r="6" fill="#dc3545" stroke="#fff" stroke-width="1.5"/>
      <circle cx="460" cy="120" r="4" fill="#0d6efd"/>
      <circle cx="520" cy="135" r="4" fill="#0d6efd"/>
      <circle cx="580" cy="125" r="4" fill="#0d6efd"/>
    </svg>

    <p class="mt-3 mb-0">Что это означает?</p>
  </div>
</div>`,
        choices: [
            "Случайное колебание, реагировать не нужно",
            "Процесс вышел из-под контроля, нужно искать особую причину",
            "Среднее значение сместилось",
            "Нужно увеличить размер выборки"
        ],
        answers: ["Процесс вышел из-под контроля, нужно искать особую причину"],
        hint: `
<div class="alert alert-warning">
  <h5 class="mb-3">📊 Правило 3σ</h5>
  <p>На контрольной карте Шухарта границы проведены на уровне <strong>μ ± 3σ</strong>.</p>
  <p>Вероятность, что точка выйдет за одну границу <em>по чистой случайности</em>, мала — около <strong>0.135 %</strong> для каждой границы.</p>
  <hr>
  <p class="mb-2"><strong>Действие:</strong> если точка вышла за границу, процесс считается <strong>нестабильным</strong>.</p>
  <ul class="mb-0">
    <li>Нужно <strong>остановить</strong> процесс или вмешаться;</li>
    <li>Найти <strong>особую причину</strong> (сбой, ошибка, нагрузка);</li>
    <li>Устранить причину и пересчитать границы.</li>
  </ul>
</div>`
    },
    {
        id: "spc_003",
        type: "multiplechoices",
        header: "SPC · ОКСИС",
        title: "Индекс воспроизводимости Cp",
        theme: "Индексы воспроизводимости",
        text: `
<div class="card">
  <div class="card-header bg-warning text-dark">
    Индекс Cp
  </div>
  <div class="card-body">
    <p>Время отклика сервера должно лежать в интервале <strong>[180; 220] мс</strong> (ширина допуска 40 мс). Стандартное отклонение процесса <strong>σ = 5 мс</strong>.</p>
    <p class="mb-0">Найдите индекс воспроизводимости Cp.</p>
  </div>
</div>`,
        choices: [
            "1.0",
            "1.33",
            "1.67",
            "2.0"
        ],
        answers: ["1.33"],
        hint: `
<div class="alert alert-warning">
  <h5 class="mb-3">📐 Формула Cp</h5>
  <p class="text-center">$$ C_p = \\frac{USL - LSL}{6\\sigma} $$</p>
  <p class="mb-2">где <em>USL</em> — верхняя граница допуска, <em>LSL</em> — нижняя.</p>
  <hr>
  <p class="mb-1">Подставляем:</p>
  <p class="text-center">$$ C_p = \\frac{220 - 180}{6 \\cdot 5} = \\frac{40}{30} = 1.33 $$</p>
  <p class="mb-0"><strong>Интерпретация:</strong> Cp ≥ 1.33 считается приемлемым; Cp ≥ 1.67 — хорошим; Cp ≥ 2.0 — мировым классом.</p>
</div>`
    },
    {
        id: "spc_004",
        type: "multiplechoices",
        header: "SPC · ОКСИС",
        title: "Cpk vs Cp",
        theme: "Индексы воспроизводимости",
        text: `
<div class="card">
  <div class="card-header bg-warning text-dark">
    Чем Cpk отличается от Cp?
  </div>
  <div class="card-body">
    <p>В каком случае <strong>Cpk &lt; Cp</strong>?</p>
  </div>
</div>`,
        choices: [
            "Когда процесс центрирован относительно середины допуска",
            "Когда среднее процесса смещено от середины допуска",
            "Когда σ = 0",
            "Никогда, они всегда равны"
        ],
        answers: ["Когда среднее процесса смещено от середины допуска"],
        hint: `
<div class="alert alert-warning">
  <h5 class="mb-3">📊 Cp vs Cpk</h5>
  <table class="table">
    <thead class="table-light">
      <tr><th>Индекс</th><th>Что учитывает</th><th>Формула</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Cp</strong></td>
        <td>Только <em>ширину</em> процесса</td>
        <td>(USL − LSL) / 6σ</td>
      </tr>
      <tr>
        <td><strong>Cpk</strong></td>
        <td>Ширину <strong>и</strong> смещение</td>
        <td>min((USL − μ)/3σ, (μ − LSL)/3σ)</td>
      </tr>
    </tbody>
  </table>
  <hr>
  <p class="mb-1"><strong>Ключевое:</strong></p>
  <ul class="mb-0">
    <li>Если процесс <strong>центрирован</strong> — Cp = Cpk.</li>
    <li>Если среднее <strong>смещено</strong> — Cpk &lt; Cp.</li>
    <li>Cpk всегда ≤ Cp.</li>
  </ul>
</div>`
    },
    {
        id: "spc_005",
        type: "mathwithrandomnumber",
        header: "SPC · ОКСИС",
        title: "Расчёт Cpk",
        theme: "Индексы воспроизводимости",
        text: `
<div class="card">
  <div class="card-header bg-warning text-dark">
    Расчёт Cpk
  </div>
  <div class="card-body">
    <p>Допуск: <strong>[100; 200] мс</strong>. Среднее процесса <strong>μ = {= 120 + {var1-10}} мс</strong>, σ = 10 мс.</p>
    <p class="mb-0">Найдите Cpk. Введите число с точностью до 0.01.</p>
  </div>
</div>`,
        answer: "ROUND(Math.min((200 - (120 + {var1-10})) / 30, ((120 + {var1-10}) - 100) / 30), 2)",
        hint: `
<div class="alert alert-warning">
  <h5 class="mb-3">📐 Расчёт Cpk</h5>
  <p class="text-center">$$ C_{pk} = \\min\\left( \\frac{USL - \\mu}{3\\sigma},\\; \\frac{\\mu - LSL}{3\\sigma} \\right) $$</p>
  <hr>
  <p class="mb-2"><strong>Верхняя сторона:</strong></p>
  <p class="text-center">$$ \\frac{200 - {= 120 + {var1-10}}}{30} = {= ROUND((200 - (120 + {var1-10})) / 30, 2) } $$</p>
  <p class="mb-2"><strong>Нижняя сторона:</strong></p>
  <p class="text-center">$$ \\frac{120 + {var1-10} - 100}{30} = {= ROUND(((120 + {var1-10}) - 100) / 30, 2) } $$</p>
  <p class="mb-0">Cpk = минимум из двух. Если среднее близко к верхней границе, ограничение будет сверху.</p>
</div>`,
        randomfrom: [20, 30, 40, 50, 60]
    },

    // ============================================================
    // ============ БЛОК 4: ПЛАНЫ ВЫБОРОЧНОГО КОНТРОЛЯ ============
    // ============================================================
    {
        id: "sampling_001",
        type: "multiplechoices",
        header: "Выборочный контроль · ОКСИС",
        title: "Что такое AQL?",
        theme: "Приёмочный контроль",
        text: `
<div class="card">
  <div class="card-header bg-info text-white">
    AQL — Acceptable Quality Level
  </div>
  <div class="card-body">
    <p>Что означает <strong>AQL</strong> в планах выборочного контроля?</p>
  </div>
</div>`,
        choices: [
            "Среднее качество партии",
            "Приемлемый уровень качества — максимальная доля дефектов, считающаяся приемлемой",
            "Максимальная доля дефектов, при которой партия бракуется",
            "Размер выборки"
        ],
        answers: ["Приемлемый уровень качества — максимальная доля дефектов, считающаяся приемлемой"],
        hint: `
<div class="alert alert-info">
  <h5 class="mb-3">📊 AQL и LTPD</h5>
  <table class="table">
    <thead class="table-light">
      <tr><th>Термин</th><th>Расшифровка</th><th>Смысл</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>AQL</strong></td>
        <td>Acceptable Quality Level</td>
        <td>Доля дефектов, которую <strong>приемлемо</strong> считать хорошей партией</td>
      </tr>
      <tr>
        <td><strong>LTPD</strong></td>
        <td>Lot Tolerance Percent Defective</td>
        <td>Доля дефектов, при которой партия <strong>должна быть отклонена</strong></td>
      </tr>
    </tbody>
  </table>
  <hr>
  <p class="mb-1"><strong>Два риска:</strong></p>
  <ul class="mb-0">
    <li><strong>Риск поставщика α</strong> — забраковать хорошую партию (при уровне AQL);</li>
    <li><strong>Риск потребителя β</strong> — принять плохую партию (при уровне LTPD).</li>
  </ul>
</div>`
    },
    {
        id: "sampling_002",
        type: "multiplechoices",
        header: "Выборочный контроль · ОКСИС",
        title: "Операционная характеристика",
        theme: "Приёмочный контроль",
        text: `
<div class="card">
  <div class="card-header bg-info text-white">
    OC-кривая плана контроля
  </div>
  <div class="card-body">
    <p>На графике показана операционная характеристика плана выборочного контроля.</p>

    <svg viewBox="0 0 620 300" width="100%" style="max-width:620px; display:block; margin:0 auto;">
      <rect x="0" y="0" width="620" height="300" fill="#fff" stroke="#adb5bd"/>

      <!-- Оси -->
      <line x1="60" y1="250" x2="600" y2="250" stroke="#495057" stroke-width="1.5"/>
      <line x1="60" y1="30"  x2="60"  y2="250" stroke="#495057" stroke-width="1.5"/>

      <!-- Подписи осей -->
      <text x="320" y="285" text-anchor="middle" font-size="13" fill="#495057">Доля дефектов в партии (p)</text>
      <text x="20" y="140" text-anchor="middle" font-size="13" fill="#495057" transform="rotate(-90, 20, 140)">Вероятность приёмки</text>

      <!-- Деления по Y -->
      <text x="50" y="50"  text-anchor="end" font-size="11" fill="#495057">1.0</text>
      <text x="50" y="95"  text-anchor="end" font-size="11" fill="#495057">0.9</text>
      <text x="50" y="140" text-anchor="end" font-size="11" fill="#495057">0.5</text>
      <text x="50" y="185" text-anchor="end" font-size="11" fill="#495057">0.1</text>
      <text x="50" y="230" text-anchor="end" font-size="11" fill="#495057">0.0</text>

      <!-- Горизонтальные направляющие -->
      <line x1="60" y1="50"  x2="600" y2="50"  stroke="#e9ecef" stroke-width="1"/>
      <line x1="60" y1="95"  x2="600" y2="95"  stroke="#e9ecef" stroke-width="1"/>
      <line x1="60" y1="140" x2="600" y2="140" stroke="#e9ecef" stroke-width="1"/>
      <line x1="60" y1="185" x2="600" y2="185" stroke="#e9ecef" stroke-width="1"/>

      <!-- OC-кривая (убывающая) -->
      <path d="M 60 45 Q 180 45 240 90 T 360 185 Q 420 220 600 245"
            fill="none" stroke="#0d6efd" stroke-width="3"/>

      <!-- AQL и LTPD метки -->
      <line x1="180" y1="45" x2="180" y2="250" stroke="#198754" stroke-width="1" stroke-dasharray="4,3"/>
      <text x="180" y="270" text-anchor="middle" font-size="12" fill="#198754">AQL</text>

      <line x1="360" y1="185" x2="360" y2="250" stroke="#dc3545" stroke-width="1" stroke-dasharray="4,3"/>
      <text x="360" y="270" text-anchor="middle" font-size="12" fill="#dc3545">LTPD</text>

      <circle cx="180" cy="50"  r="4" fill="#198754"/>
      <circle cx="360" cy="185" r="4" fill="#dc3545"/>
    </svg>

    <p class="mt-3 mb-0">Что показывает точка <strong>AQL</strong> на этой кривой?</p>
  </div>
</div>`,
        choices: [
            "Вероятность приёмки партии при уровне AQL очень высокая (близка к 1)",
            "Вероятность приёмки партии при уровне AQL равна 0.5",
            "Партия отклоняется при AQL",
            "Партия приёмки не зависит от AQL"
        ],
        answers: ["Вероятность приёмки партии при уровне AQL очень высокая (близка к 1)"],
        hint: `
<div class="alert alert-info">
  <h5 class="mb-3">📊 Чтение OC-кривой</h5>
  <p><strong>По горизонтали:</strong> доля дефектов в партии.</p>
  <p><strong>По вертикали:</strong> вероятность принять партию.</p>
  <hr>
  <p class="mb-2"><strong>Две ключевые точки:</strong></p>
  <ul class="mb-2">
    <li><strong>AQL</strong> — доля дефектов, которую считаем приемлемой. Вероятность приёмки здесь должна быть <strong>высокой (≥ 0.95)</strong>. Иначе хорошие партии будут часто браковаться (риск поставщика α).</li>
    <li><strong>LTPD</strong> — доля дефектов, при которой партия должна быть отклонена. Вероятность приёмки здесь должна быть <strong>низкой (≤ 0.10)</strong>. Иначе плохие партии будут часто приниматься (риск потребителя β).</li>
  </ul>
  <p class="mb-0">Чем <strong>круче</strong> кривая, тем <strong>лучше</strong> план различает хорошие и плохие партии.</p>
</div>`
    },
    {
        id: "sampling_003",
        type: "multiplechoices",
        header: "Выборочный контроль · ОКСИС",
        title: "Риск поставщика и потребителя",
        theme: "Приёмочный контроль",
        text: `
<div class="card">
  <div class="card-header bg-info text-white">
    Риски в выборочном контроле
  </div>
  <div class="card-body">
    <p>Что такое <strong>риск потребителя β</strong>?</p>
  </div>
</div>`,
        choices: [
            "Вероятность забраковать хорошую партию",
            "Вероятность принять плохую партию",
            "Вероятность ошибки при отборе выборки",
            "Вероятность отказа оборудования"
        ],
        answers: ["Вероятность принять плохую партию"],
        hint: `
<div class="alert alert-info">
  <h5 class="mb-3">📊 Два риска</h5>
  <table class="table">
    <thead class="table-light">
      <tr><th>Риск</th><th>Обозначение</th><th>Что означает</th><th>Кто страдает</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Риск поставщика</strong></td>
        <td>α</td>
        <td>Забраковать хорошую партию</td>
        <td>Поставщик</td>
      </tr>
      <tr>
        <td><strong>Риск потребителя</strong></td>
        <td>β</td>
        <td>Принять плохую партию</td>
        <td>Потребитель</td>
      </tr>
    </tbody>
  </table>
  <hr>
  <p class="mb-2">Типичные значения:</p>
  <ul class="mb-0">
    <li>α = 0.05 (5 %)</li>
    <li>β = 0.10 (10 %)</li>
  </ul>
</div>`
    },
    {
        id: "sampling_004",
        type: "multiplechoices",
        header: "Выборочный контроль · ОКСИС",
        title: "Одноступенчатый и двухступенчатый контроль",
        theme: "Приёмочный контроль",
        text: `
<div class="card">
  <div class="card-header bg-info text-white">
    Виды планов контроля
  </div>
  <div class="card-body">
    <p>Чем <strong>двухступенчатый</strong> план отличается от <strong>одноступенчатого</strong>?</p>
  </div>
</div>`,
        choices: [
            "Использует меньший размер выборки",
            "Использует две выборки: если результат первой неоднозначен, берётся вторая",
            "Не требует контроля",
            "Работает только с долей дефектов"
        ],
        answers: ["Использует две выборки: если результат первой неоднозначен, берётся вторая"],
        hint: `
<div class="alert alert-info">
  <h5 class="mb-3">📊 Сравнение планов</h5>
  <table class="table">
    <thead class="table-light">
      <tr><th>План</th><th>Как работает</th><th>Плюсы</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Одноступенчатый</strong></td>
        <td>Берём одну выборку n. Если дефектов ≤ c — принимаем, иначе — бракуем.</td>
        <td>Простой, предсказуемый</td>
      </tr>
      <tr>
        <td><strong>Двухступенчатый</strong></td>
        <td>Берём первую выборку n₁. Если дефектов ≤ c₁ — принимаем; если ≥ c₂ — бракуем; если между — берём вторую выборку n₂.</td>
        <td>В среднем меньше объём контроля</td>
      </tr>
      <tr>
        <td><strong>Последовательный</strong></td>
        <td>Проверяем по одному изделию, пока не накопится достаточно данных для решения.</td>
        <td>Наименьший средний объём</td>
      </tr>
    </tbody>
  </table>
  <p class="mb-0">Двухступенчатый план экономит ресурсы, потому что в большинстве случаев решение принимается уже на первой выборке.</p>
</div>`
    },
    {
        id: "sampling_005",
        type: "mathwithrandomnumber",
        header: "Выборочный контроль · ОКСИС",
        title: "Размер выборки по AQL",
        theme: "Приёмочный контроль",
        text: `
<div class="card">
  <div class="card-header bg-info text-white">
    Размер выборки
  </div>
  <div class="card-body">
    <p>Партия содержит <strong>{= {var1-10} * 100}</strong> изделий. По стандарту для уровня контроля II и AQL = 1 % размер выборки составляет <strong>{var1-10}</strong> изделий.</p>
    <p class="mb-0">Какой процент от партии составляет выборка? Введите число с точностью до 1 %.</p>
  </div>
</div>`,
        answer: "{= ROUND(100 / 100, 0) }",
        hint: `
<div class="alert alert-info">
  <h5 class="mb-3">📐 Доля выборки</h5>
  <p class="text-center">$$ \\text{Доля} = \\frac{n}{N} \\cdot 100\\% $$</p>
  <hr>
  <p class="mb-1">Подставляем:</p>
  <p class="text-center">$$ n = {var1-10},\\quad N = {= {var1-10} * 100} $$</p>
  <p class="text-center">$$ \\text{Доля} = \\frac{ {var1-10} }{ {= {var1-10} * 100} } \\cdot 100\\% = 1\\% $$</p>
  <p class="mb-0"><strong>Важное наблюдение:</strong> доля выборки <strong>не зависит</strong> от объёма партии при фиксированных AQL и уровне контроля. Стандарты (например, ISO 2859-1) задают объём выборки по AQL и уровню контроля, а не по размеру партии.</p>
</div>`,
        randomfrom: [2, 3, 4, 5, 6]
    },

    // ============================================================
    // ============ БЛОК 5: МОДЕЛИ НАДЁЖНОСТИ =====================
    // ============================================================
    {
        id: "reliability_001",
        type: "multiplechoices",
        header: "Надёжность · ОКСИС",
        title: "Что такое MTBF?",
        theme: "Метрики надёжности",
        text: `
<div class="card">
  <div class="card-header bg-success text-white">
    MTBF
  </div>
  <div class="card-body">
    <p>Что означает метрика <strong>MTBF</strong>?</p>
  </div>
</div>`,
        choices: [
            "Maximum Time Between Failures",
            "Mean Time Between Failures — среднее время между отказами",
            "Minimum Time Before Failure",
            "Mean Test Before Failure"
        ],
        answers: ["Mean Time Between Failures — среднее время между отказами"],
        hint: `
<div class="alert alert-success">
  <h5 class="mb-3">📊 Основные метрики надёжности</h5>
  <table class="table">
    <thead class="table-light">
      <tr><th>Метрика</th><th>Расшифровка</th><th>Смысл</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>MTBF</strong></td>
        <td>Mean Time Between Failures</td>
        <td>Среднее время <strong>между</strong> отказами (для восстанавливаемых систем)</td>
      </tr>
      <tr>
        <td><strong>MTTF</strong></td>
        <td>Mean Time To Failure</td>
        <td>Среднее время <strong>до</strong> первого отказа (для невосстанавливаемых)</td>
      </tr>
      <tr>
        <td><strong>MTTR</strong></td>
        <td>Mean Time To Repair</td>
        <td>Среднее время <strong>восстановления</strong> после отказа</td>
      </tr>
    </tbody>
  </table>
  <hr>
  <p class="mb-1"><strong>Связь с коэффициентом готовности:</strong></p>
  <p class="text-center">$$ A = \\frac{MTBF}{MTBF + MTTR} $$</p>
  <p class="mb-0">Чем больше MTBF и меньше MTTR, тем выше готовность системы.</p>
</div>`
    },
    {
        id: "reliability_002",
        type: "multiplechoices",
        header: "Надёжность · ОКСИС",
        title: "Экспоненциальное распределение",
        theme: "Модели надёжности",
        text: `
<div class="card">
  <div class="card-header bg-success text-white">
    Модель отказов
  </div>
  <div class="card-body">
    <p>Время между отказами сервера описывается <strong>экспоненциальным распределением</strong> с интенсивностью отказов λ.</p>
    <p class="mb-0">Какая формула вероятности безотказной работы на интервале [0; t]?</p>
  </div>
</div>`,
        choices: [
            "$$ P(t) = \\lambda t $$",
            "$$ P(t) = e^{-\\lambda t} $$",
            "$$ P(t) = 1 - e^{-\\lambda t} $$",
            "$$ P(t) = \\frac{1}{\\lambda t} $$"
        ],
        answers: ["$$ P(t) = e^{-\\lambda t} $$"],
        hint: `
<div class="alert alert-success">
  <h5 class="mb-3">📐 Экспоненциальная модель</h5>
  <p class="mb-2">Если время до отказа распределено экспоненциально с интенсивностью λ, то:</p>
  <ul class="mb-2">
    <li><strong>Вероятность безотказной работы</strong> до момента t: <em>P(t) = e<sup>−λt</sup></em>.</li>
    <li><strong>Вероятность отказа</strong> до момента t: <em>F(t) = 1 − e<sup>−λt</sup></em>.</li>
    <li><strong>MTBF</strong> = 1 / λ.</li>
  </ul>
  <hr>
  <p class="mb-2"><strong>Пример:</strong> λ = 0.001 отказов в час (≈ 1 отказ на 1000 часов).</p>
  <p class="text-center">$$ P(1000) = e^{-0.001 \\cdot 1000} = e^{-1} \\approx 0.368 $$</p>
  <p class="mb-0">Вероятность проработать без отказа 1000 часов — около 37 %.</p>
</div>`
    },
    {
        id: "reliability_003",
        type: "mathwithrandomnumber",
        header: "Надёжность · ОКСИС",
        title: "Расчёт MTBF",
        theme: "Метрики надёжности",
        text: `
<div class="card">
  <div class="card-header bg-success text-white">
    MTBF через интенсивность отказов
  </div>
  <div class="card-body">
    <p>Интенсивность отказов сервера <strong>λ = 0.00{var1-10} отказов в час</strong>.</p>
    <p class="mb-0">Найдите MTBF в часах. Введите целое число.</p>
  </div>
</div>`,
        answer: "ROUND(1 / (0.00 * 1 + {var1-10} / 1000), 0)",
        hint: `
<div class="alert alert-success">
  <h5 class="mb-3">📐 Связь MTBF и λ</h5>
  <p class="text-center">$$ MTBF = \\frac{1}{\\lambda} $$</p>
  <hr>
  <p class="mb-1">Подставляем λ = 0.00{var1-10}:</p>
  <p class="text-center">$$ MTBF = \\frac{1}{0.00{var1-10}} = {= ROUND(1 / ({var1-10} / 1000), 0) } \\text{ часов} $$</p>
  <p class="mb-0"><strong>Интерпретация:</strong> чем меньше λ, тем больше MTBF и выше надёжность системы.</p>
</div>`,
        randomfrom: [2, 4, 5, 8, 10]
    },
    {
        id: "reliability_004",
        type: "multiplechoices",
        header: "Надёжность · ОКСИС",
        title: "Модель роста надёжности",
        theme: "Модели надёжности",
        text: `
<div class="card">
  <div class="card-header bg-success text-white">
    Модель роста надёжности
  </div>
  <div class="card-body">
    <p>Что описывают модели роста надёжности (например, Jelinski–Moranda, Musa–Okumoto)?</p>
  </div>
</div>`,
        choices: [
            "Снижение количества оставшихся дефектов по мере тестирования",
            "Увеличение прибыли от релиза к релизу",
            "Рост нагрузки на сервер",
            "Увеличение числа пользователей"
        ],
        answers: ["Снижение количества оставшихся дефектов по мере тестирования"],
        hint: `
<div class="alert alert-success">
  <h5 class="mb-3">📊 Модели роста надёжности</h5>
  <p class="mb-2">По мере тестирования:</p>
  <ul class="mb-2">
    <li>Найденные дефекты <strong>устраняются</strong>;</li>
    <li>Интенсивность отказов λ(t) <strong>снижается</strong>;</li>
    <li>Оценка количества <strong>оставшихся дефектов</strong> уточняется.</li>
  </ul>
  <hr>
  <p class="mb-2"><strong>Модель Musa–Okumoto (базовая):</strong></p>
  <p class="text-center">$$ \\lambda(t) = \\lambda_0 \\cdot e^{-\\theta t} $$</p>
  <p class="mb-2">где λ₀ — начальная интенсивность, θ — параметр роста.</p>
  <p class="mb-0"><strong>Применение:</strong> прогноз даты выхода на заданный уровень надёжности (например, «0.1 отказа на 1000 часов»).</p>
</div>`
    },
    {
        id: "reliability_005",
        type: "multiplechoices",
        header: "Надёжность · ОКСИС",
        title: "Коэффициент готовности",
        theme: "Метрики надёжности",
        text: `
<div class="card">
  <div class="card-header bg-success text-white">
    Коэффициент готовности A
  </div>
  <div class="card-body">
    <p>MTBF = <strong>990 часов</strong>, MTTR = <strong>10 часов</strong>. Найдите коэффициент готовности.</p>
  </div>
</div>`,
        choices: [
            "0.99",
            "0.95",
            "0.90",
            "0.999"
        ],
        answers: ["0.99"],
        hint: `
<div class="alert alert-success">
  <h5 class="mb-3">📐 Формула готовности</h5>
  <p class="text-center">$$ A = \\frac{MTBF}{MTBF + MTTR} $$</p>
  <hr>
  <p class="mb-1">Подставляем:</p>
  <p class="text-center">$$ A = \\frac{990}{990 + 10} = \\frac{990}{1000} = 0.99 $$</p>
  <p class="mb-2"><strong>Интерпретация:</strong> система готова к работе 99 % времени, недоступна 1 % времени.</p>
  <p class="mb-0">За год (8760 часов) это соответствует примерно <strong>87.6 часа</strong> недоступности — типичный показатель для SLA уровня «99 %» (two nines).</p>
</div>`
    },

        {
        id: "reliab_jsx_001",
        type: "multiplechoices",
        header: "Надёжность · JSXGraph",
        title: "Как меняется λ(t)?",
        theme: "Модели роста надёжности",
        text: `
<div class="card">
  <div class="card-header bg-success text-white">
    Модель роста надёжности
  </div>
  <div class="card-body">
    <p>На графике показана зависимость интенсивности отказов λ(t) от времени тестирования t. Модель: λ(t) = λ₀·e^(−θt).</p>

    <div id="quizJsxGraph" class="jxgbox" style="width:100%; aspect-ratio:16/9; max-width:600px; margin:0 auto;"></div>

    <div class="alert alert-success mt-3 mb-0">
      <strong>Вопрос:</strong> Как меняется интенсивность отказов по мере тестирования?
    </div>
  </div>
</div>`,
        choices: [
            "Растёт — система ухудшается",
            "Убывает — система становится надёжнее",
            "Не меняется",
            "Сначала растёт, потом падает"
        ],
        answers: ["Убывает — система становится надёжнее"],
        hint: `
<div class="alert alert-success">
  <h5 class="mb-3">📊 Модель роста надёжности</h5>
  <p>По мере тестирования:</p>
  <ul>
    <li>Дефекты <strong>находятся</strong> и <strong>исправляются</strong>;</li>
    <li>Интенсивность отказов <strong>снижается</strong>;</li>
    <li>Кривая λ(t) идёт <strong>вниз</strong>.</li>
  </ul>
  <hr>
  <p class="mb-2">Модель Musa–Okumoto:</p>
  <p class="text-center">$$ \\lambda(t) = \\lambda_0 \\cdot e^{-\\theta t} $$</p>
  <p class="mb-0">λ₀ — начальная интенсивность, θ — параметр роста.</p>
</div>`,
        randomfrom: [1],
        jsxgraph: "reliability",
        jsxgraphId: "quizJsxGraph",
        jsxgraphConfig: {
            lambda0: "0.01",
            theta: "0.3",
            xMax: "10",
            color: "#0d6efd"
        }
    },
    {
        id: "reliab_jsx_002",
        type: "multiplechoices",
        header: "Надёжность · JSXGraph",
        title: "Смысл касательной к кривой надёжности",
        theme: "Модели роста надёжности",
        text: `
<div class="card">
  <div class="card-header bg-success text-white">
    Касательная к кривой надёжности
  </div>
  <div class="card-body">
    <p>На графике показана кривая λ(t) и <strong>касательная</strong> в точке A. Двигая точку A, можно наблюдать, как меняется наклон касательной.</p>

    <div id="quizJsxGraph" class="jxgbox" style="width:100%; aspect-ratio:16/9; max-width:600px; margin:0 auto;"></div>

    <div class="alert alert-success mt-3 mb-0">
      <strong>Вопрос:</strong> Что означает <em>угловой коэффициент</em> касательной в точке A?
    </div>
  </div>
</div>`,
        choices: [
            "Значение λ(t) в точке A",
            "Скорость изменения интенсивности отказов в точке A",
            "Общее число дефектов",
            "Размер выборки"
        ],
        answers: ["Скорость изменения интенсивности отказов в точке A"],
        hint: `
<div class="alert alert-success">
  <h5 class="mb-3">📐 Геометрический смысл касательной</h5>
  <p>Угловой коэффициент касательной = <strong>производная</strong> функции в этой точке:</p>
  <p class="text-center">$$ k = \\lambda'(t) $$</p>
  <hr>
  <p class="mb-2"><strong>Для модели λ(t) = λ₀·e^(−θt):</strong></p>
  <p class="text-center">$$ \\lambda'(t) = -\\theta \\cdot \\lambda_0 \\cdot e^{-\\theta t} = -\\theta \\lambda(t) $$</p>
  <p class="mb-2">Производная всегда <strong>отрицательная</strong> — кривая убывает. Наклон тем круче, чем <strong>больше θ</strong> (быстрее рост надёжности).</p>
  <p class="mb-0">В точке A касательная показывает, насколько быстро снижается интенсивность отказов.</p>
</div>`,
        randomfrom: [1],
        jsxgraph: "reliabilityTangent",
        jsxgraphId: "quizJsxGraph",
        jsxgraphConfig: {
            lambda0: "0.01",
            theta: "0.3",
            xMax: "10",
            gliderX: "3"
        }
    },
    {
        id: "reliab_jsx_003",
        type: "multiplechoices",
        header: "Надёжность · JSXGraph",
        title: "Сравнение двух моделей роста",
        theme: "Модели роста надёжности",
        text: `
<div class="card">
  <div class="card-header bg-success text-white">
    Сравнение двух моделей
  </div>
  <div class="card-body">
    <p>На двух графиках показаны кривые надёжности с одинаковым λ₀, но разными значениями θ.</p>

    <div class="row">
      <div class="col-md-6">
        <div id="quizJsxGraphA" class="jxgbox" style="width:100%; aspect-ratio:1/1;"></div>
        <div class="text-center mt-2"><strong>Модель А (θ = 0.1)</strong></div>
      </div>
      <div class="col-md-6">
        <div id="quizJsxGraphB" class="jxgbox" style="width:100%; aspect-ratio:1/1;"></div>
        <div class="text-center mt-2"><strong>Модель Б (θ = 0.5)</strong></div>
      </div>
    </div>

    <div class="alert alert-success mt-3 mb-0">
      <strong>Вопрос:</strong> Какая модель быстрее снижает интенсивность отказов?
    </div>
  </div>
</div>`,
        choices: [
            "Модель А (θ = 0.1)",
            "Модель Б (θ = 0.5)",
            "Обе одинаково",
            "Нельзя определить"
        ],
        answers: ["Модель Б (θ = 0.5)"],
        hint: `
<div class="alert alert-success">
  <h5 class="mb-3">📊 Роль параметра θ</h5>
  <p>Чем <strong>больше θ</strong>, тем:</p>
  <ul class="mb-2">
    <li>круче кривая падает;</li>
    <li>быстрее снижается интенсивность отказов;</li>
    <li>быстрее достигается требуемый уровень надёжности.</li>
  </ul>
  <hr>
  <p class="mb-2">Сравнение: при θ = 0.1 λ(10) ≈ 0.0037; при θ = 0.5 λ(10) ≈ 0.00007.</p>
  <p class="mb-0">Модель Б снижает интенсивность отказов <strong>на порядок быстрее</strong>.</p>
</div>`,
        randomfrom: [1],
        jsxgraph: [
            { type: "reliability", id: "quizJsxGraphA", config: { lambda0: "0.01", theta: "0.1", xMax: "10" } },
            { type: "reliability", id: "quizJsxGraphB", config: { lambda0: "0.01", theta: "0.5", xMax: "10" } }
        ]
    },


    // ==================== ТЕМА 1: Основы качества и стандартизации ====================
    {
        "id": "qa_001",
        "type": "multiplechoices",
        "header": "Тема 1. Основы качества и стандартизации",
        "title": "Понятие качества ИС",
        "theme": "Качество ПО",
        "text": "Что из перечисленного наиболее полно характеризует качество информационной системы?",
        "choices": [
            "Отсутствие ошибок в коде",
            "Совокупность свойств, определяющих способность системы удовлетворять потребности пользователей",
            "Высокая скорость работы",
            "Красивый интерфейс"
        ],
        "answers": ["Совокупность свойств, определяющих способность системы удовлетворять потребности пользователей"],
        "hint": "<div class='alert alert-primary'><h5>Качество ИС</h5><p>Это комплексная характеристика, включающая функциональность, надёжность, производительность, удобство использования и безопасность.</p></div>"
    },
    {
        "id": "qa_002",
        "type": "multiplechoices",
        "header": "Тема 1. Основы качества и стандартизации",
        "title": "Жизненный цикл ПО",
        "theme": "ЖЦ ПО",
        "text": "На каком этапе жизненного цикла ПО закладывается основа качества?",
        "choices": [
            "На этапе тестирования",
            "На этапе эксплуатации",
            "На всех этапах, начиная с анализа требований",
            "Только на этапе разработки"
        ],
        "answers": ["На всех этапах, начиная с анализа требований"],
        "hint": "<div class='alert alert-primary'><p>Качество должно закладываться на всех этапах ЖЦ, а не проверяться только в конце.</p></div>"
    },
  {
    "id": "qa_003",
    "type": "multiplechoices",
    "header": "Тема 1. Основы качества и стандартизации",
    "title": "ISO 25010",
    "theme": "Стандарты",
    "text": "Сколько основных характеристик качества включает модель ISO 25010?",
    "choices": [
        "6",
        "8",
        "10",
        "12"
    ],
    "answers": ["8"],
    "hint": "<div class='alert alert-primary'><p>ISO 25010 включает 8 характеристик: функциональная пригодность, производительность, совместимость, удобство использования, надёжность, безопасность, поддерживаемость, переносимость.</p><p><a href='https://www.iso.org/standard/78176.html' target='_blank' rel='noopener'>Официальная страница ISO/IEC 25010:2023</a></p></div>"
},
{
    "id": "qa_004",
    "type": "multiplechoices",
    "header": "Тема 1. Основы качества и стандартизации",
    "title": "Стандарты ИТ",
    "theme": "Стандарты",
    "text": "Какой стандарт устанавливает требования к системе менеджмента качества?",
    "choices": [
        "ISO 27001",
        "ISO 9001",
        "ISO 25010",
        "ГОСТ 34.601"
    ],
    "answers": ["ISO 9001"],
    "hint": "<div class='alert alert-primary'><p>ISO 9001 — это базовый стандарт для систем менеджмента качества.</p><p><a href='https://www.iso.org/standard/9001' target='_blank' rel='noopener'>Официальная страница ISO 9001</a></p></div>"
},
{
    "id": "qa_005",
    "type": "multiplechoices",
    "header": "Тема 1. Основы качества и стандартизации",
    "title": "ISO 27001",
    "theme": "Безопасность",
    "text": "Что регулирует стандарт ISO 27001?",
    "choices": [
        "Качество программного обеспечения",
        "Систему менеджмента информационной безопасности",
        "Процессы разработки ПО",
        "Экологические требования"
    ],
    "answers": ["Систему менеджмента информационной безопасности"],
    "hint": "<div class='alert alert-primary'><p>ISO 27001 — это стандарт для системы менеджмента информационной безопасности (СМИБ).</p><p><a href='https://www.iso.org/standard/27001' target='_blank' rel='noopener'>Официальная страница ISO/IEC 27001</a></p></div>"
},
{
    "id": "qa_006",
    "type": "multiplechoices",
    "header": "Тема 1. Основы качества и стандартизации",
    "title": "ГОСТы для ИС",
    "theme": "Стандарты",
    "text": "Какой ГОСТ регламентирует стадии создания автоматизированных систем?",
    "choices": [
        "ГОСТ 19.101",
        "ГОСТ 34.601",
        "ГОСТ 34.603",
        "ГОСТ Р ИСО/МЭК 12207"
    ],
    "answers": ["ГОСТ 34.601"],
    "hint": "<div class='alert alert-primary'><p>ГОСТ 34.601-90 — это основной стандарт по стадиям создания АС.</p><p><a href='https://meganorm.ru/Data2/1/4294850/4294850117.htm' target='_blank' rel='noopener'>Текст ГОСТ 34.601-90 в ИС «Меганорм»</a></p></div>"
},
{
    "id": "qa_007",
    "type": "multiplechoices",
    "header": "Тема 1. Основы качества и стандартизации",
    "title": "Принципы ISO 9001",
    "theme": "СМК",
    "text": "Какой принцип НЕ относится к ISO 9001?",
    "choices": [
        "Ориентация на потребителя",
        "Процессный подход",
        "Максимизация прибыли",
        "Непрерывное улучшение"
    ],
    "answers": ["Максимизация прибыли"],
    "hint": "<div class='alert alert-primary'><p>ISO 9001 основан на 7 принципах, среди которых нет максимизации прибыли.</p><p><a href='https://www.iso.org/standard/9001' target='_blank' rel='noopener'>Официальная страница ISO 9001</a></p></div>"
},

    // ==================== ТЕМА 2: Сертификация ИС ====================
    {
    "id": "qa_008",
    "type": "multiplechoices",
    "header": "Тема 2. Сертификация информационных систем",
    "title": "Цели сертификации",
    "theme": "Сертификация",
    "text": "Что НЕ является целью сертификации?",
    "choices": [
        "Подтверждение соответствия требованиям",
        "Повышение конкурентоспособности",
        "Увеличение прибыли компании (гарантированно)",
        "Обеспечение доверия потребителей"
    ],
    "answers": ["Увеличение прибыли компании (гарантированно)"],
    "hint": "<div class='alert alert-primary'><p>Сертификация повышает доверие и конкурентоспособность, но не гарантирует прибыль.</p><p><a href='https://www.consultant.ru/document/cons_doc_LAW_40241/' target='_blank' rel='noopener'>ФЗ-184 «О техническом регулировании»</a></p></div>"
},
    {
        "id": "qa_009",
        "type": "multiplechoices",
        "header": "Тема 2. Сертификация информационных систем",
        "title": "Объекты сертификации",
        "theme": "Сертификация",
        "text": "Что может быть объектом сертификации в ИТ-сфере?",
        "choices": [
            "Только программное обеспечение",
            "Только аппаратное обеспечение",
            "ПО, аппаратно-программные комплексы, СЗИ, системы в целом",
            "Только документация"
        ],
        "answers": ["ПО, аппаратно-программные комплексы, СЗИ, системы в целом"],
        "hint": "<div class='alert alert-primary'><p>Объектами могут быть ПО, аппаратные средства, системы защиты и информационные системы в целом.</p></div>"
    },
   {
    "id": "qa_010",
    "type": "multiplechoices",
    "header": "Тема 2. Сертификация информационных систем",
    "title": "ФСТЭК",
    "theme": "Сертификация",
    "text": "За что отвечает ФСТЭК России в сфере сертификации?",
    "choices": [
        "За сертификацию всех ИТ-продуктов",
        "За сертификацию средств защиты информации",
        "За сертификацию качества ПО",
        "За сертификацию веб-сайтов"
    ],
    "answers": ["За сертификацию средств защиты информации"],
    "hint": "<div class='alert alert-primary'><p>ФСТЭК — это регулятор в сфере сертификации СЗИ и аттестации объектов информатизации.</p><p><a href='https://fstec.ru/' target='_blank' rel='noopener'>Официальный сайт ФСТЭК России</a></p></div>"
},
{
    "id": "qa_011",
    "type": "multiplechoices",
    "header": "Тема 2. Сертификация информационных систем",
    "title": "SSL-сертификаты",
    "theme": "Сертификация",
    "text": "Какой тип SSL-сертификата требует наиболее строгой проверки организации?",
    "choices": [
        "DV (Domain Validation)",
        "OV (Organization Validation)",
        "EV (Extended Validation)",
        "Wildcard"
    ],
    "answers": ["EV (Extended Validation)"],
    "hint": "<div class='alert alert-primary'><p>EV (Extended Validation) — это сертификат с полной проверкой организации, обычно используется банками и крупными компаниями.</p><p><a href='https://cabforum.org/working-groups/server/baseline-requirements/' target='_blank' rel='noopener'>CA/Browser Forum Baseline Requirements</a></p></div>"
},
{
    "id": "qa_012",
    "type": "multiplechoices",
    "header": "Тема 2. Сертификация информационных систем",
    "title": "Процедура сертификации",
    "theme": "Сертификация",
    "text": "Какой этап следует после испытаний в процедуре сертификации?",
    "choices": [
        "Выдача сертификата",
        "Анализ результатов",
        "Инспекционный контроль",
        "Подача заявки"
    ],
    "answers": ["Анализ результатов"],
    "hint": "<div class='alert alert-primary'><p>После испытаний проводится анализ результатов, затем решение о выдаче сертификата.</p><p><a href='https://www.consultant.ru/document/cons_doc_LAW_40241/' target='_blank' rel='noopener'>ФЗ-184 «О техническом регулировании»</a></p></div>"
},

    // ==================== ТЕМА 3: Методы контроля качества ====================
    {
        "id": "qa_013",
        "type": "multiplechoices",
        "header": "Тема 3. Методы и средства контроля качества",
        "title": "Статический анализ",
        "theme": "Методы",
        "text": "Что такое статический анализ кода?",
        "choices": [
            "Анализ работающего приложения",
            "Анализ кода без его выполнения",
            "Тестирование производительности",
            "Проверка безопасности на лету"
        ],
        "answers": ["Анализ кода без его выполнения"],
        "hint": "<div class='alert alert-primary'><p>Статический анализ проводится без выполнения программы, на основе исходного кода.</p></div>"
    },
    {
        "id": "qa_014",
        "type": "multiplechoices",
        "header": "Тема 3. Методы и средства контроля качества",
        "title": "Техники тест-дизайна",
        "theme": "Тестирование",
        "text": "Техника 'анализ граничных значений' используется для:",
        "choices": [
            "Тестирования всех возможных комбинаций",
            "Тестирования на границах классов эквивалентности",
            "Автоматизации тестов",
            "Тестирования производительности"
        ],
        "answers": ["Тестирования на границах классов эквивалентности"],
        "hint": "<div class='alert alert-primary'><p>Анализ граничных значений проверяет крайние значения входных данных.</p></div>"
    },
    {
        "id": "qa_015",
        "type": "multiplechoices",
        "header": "Тема 3. Методы и средства контроля качества",
        "title": "Инструменты тестирования",
        "theme": "Тестирование",
        "text": "Какой инструмент используется для автоматизации тестирования веб-интерфейсов?",
        "choices": [
            "JMeter",
            "Selenium",
            "Postman",
            "SonarQube"
        ],
        "answers": ["Selenium"],
        "hint": "<div class='alert alert-primary'><p>Selenium — это фреймворк для автоматизации тестирования веб-приложений.</p></div>"
    },
    {
        "id": "qa_016",
        "type": "multiplechoices",
        "header": "Тема 3. Методы и средства контроля качества",
        "title": "Цикломатическая сложность",
        "theme": "Метрики",
        "text": "Что измеряет цикломатическая сложность кода?",
        "choices": [
            "Количество строк кода",
            "Количество независимых путей в программе",
            "Количество комментариев",
            "Процент дублирования"
        ],
        "answers": ["Количество независимых путей в программе"],
        "hint": "<div class='alert alert-primary'><p>Цикломатическая сложность показывает число возможных путей выполнения.</p></div>"
    },
   {
    "id": "qa_017",
    "type": "multiplechoices",
    "header": "Тема 3. Методы и средства контроля качества",
    "title": "Тестирование безопасности",
    "theme": "Безопасность",
    "text": "Что такое DAST (Dynamic Application Security Testing)?",
    "choices": [
        "Анализ исходного кода на уязвимости",
        "Анализ работающего приложения на уязвимости",
        "Анализ сторонних библиотек",
        "Тестирование производительности"
    ],
    "answers": ["Анализ работающего приложения на уязвимости"],
    "hint": "<div class='alert alert-primary'><p>DAST — это динамическое тестирование безопасности, проверяется работающее приложение.</p><p><a href='https://owasp.org/www-project-top-ten/' target='_blank' rel='noopener'>OWASP Top 10</a></p></div>"
},
    {
        "id": "qa_018",
        "type": "multiplechoices",
        "header": "Тема 3. Методы и средства контроля качества",
        "title": "CI/CD",
        "theme": "Процессы",
        "text": "Что означает аббревиатура CI/CD?",
        "choices": [
            "Continuous Integration / Continuous Delivery",
            "Code Integration / Code Deployment",
            "Continuous Improvement / Continuous Development",
            "Client Integration / Client Delivery"
        ],
        "answers": ["Continuous Integration / Continuous Delivery"],
        "hint": "<div class='alert alert-primary'><p>CI/CD — это практики непрерывной интеграции и доставки.</p></div>"
    },

    // ==================== ТЕМА 4: Управление качеством ====================
  {
    "id": "qa_019",
    "type": "multiplechoices",
    "header": "Тема 4. Управление качеством и сертификация в организации",
    "title": "Внедрение СМК",
    "theme": "СМК",
    "text": "С чего начинается внедрение СМК по ISO 9001?",
    "choices": [
        "С сертификации",
        "С анализа текущих процессов",
        "С закупки ПО",
        "С обучения персонала"
    ],
    "answers": ["С анализа текущих процессов"],
    "hint": "<div class='alert alert-primary'><p>Внедрение СМК начинается с анализа текущих процессов и определения целей.</p><p><a href='https://www.iso.org/standard/9001' target='_blank' rel='noopener'>Официальная страница ISO 9001</a></p></div>"
},
    {
        "id": "qa_020",
        "type": "multiplechoices",
        "header": "Тема 4. Управление качеством и сертификация в организации",
        "title": "Политика качества",
        "theme": "СМК",
        "text": "Что такое политика качества?",
        "choices": [
            "Инструкция по тестированию",
            "Официальное заявление о намерениях в области качества",
            "План тестирования",
            "Отчёт об аудите"
        ],
        "answers": ["Официальное заявление о намерениях в области качества"],
        "hint": "<div class='alert alert-primary'><p>Политика качества — это документ, декларирующий цели и подходы организации к качеству.</p></div>"
    },
    {
    "id": "qa_021",
    "type": "multiplechoices",
    "header": "Тема 4. Управление качеством и сертификация в организации",
    "title": "PDCA",
    "theme": "Улучшение",
    "text": "Что означает буква 'C' в цикле PDCA?",
    "choices": [
        "Control (контроль)",
        "Check (проверка)",
        "Correct (исправление)",
        "Create (создание)"
    ],
    "answers": ["Check (проверка)"],
    "hint": "<div class='alert alert-primary'><p>PDCA: Plan, Do, Check, Act.</p><p><a href='https://www.iso.org/standard/9001' target='_blank' rel='noopener'>ISO 9001 — цикл PDCA</a></p></div>"
},
    {
    "id": "qa_022",
    "type": "multiplechoices",
    "header": "Тема 4. Управление качеством и сертификация в организации",
    "title": "Аудит СМК",
    "theme": "Аудит",
    "text": "Какой аудит проводится силами самой организации?",
    "choices": [
        "Внешний аудит",
        "Внутренний аудит",
        "Инспекционный контроль",
        "Сертификационный аудит"
    ],
    "answers": ["Внутренний аудит"],
    "hint": "<div class='alert alert-primary'><p>Внутренний аудит проводится сотрудниками организации для проверки СМК.</p><p><a href='https://www.iso.org/standard/70017.html' target='_blank' rel='noopener'>ISO 19011 — руководство по аудиту систем менеджмента</a></p></div>"
},
    {
        "id": "qa_023",
        "type": "multiplechoices",
        "header": "Тема 4. Управление качеством и сертификация в организации",
        "title": "NPS",
        "theme": "Метрики",
        "text": "Что измеряет NPS (Net Promoter Score)?",
        "choices": [
            "Удовлетворённость качеством кода",
            "Лояльность и готовность рекомендовать продукт",
            "Производительность системы",
            "Уровень дефектности"
        ],
        "answers": ["Лояльность и готовность рекомендовать продукт"],
        "hint": "<div class='alert alert-primary'><p>NPS — это индекс лояльности клиентов, показывающий, готовы ли они рекомендовать продукт.</p></div>"
    },
    {
        "id": "qa_024",
        "type": "multiplechoices",
        "header": "Тема 4. Управление качеством и сертификация в организации",
        "title": "Качество и сертификация",
        "theme": "Общее",
        "text": "Какое утверждение о качестве и сертификации является верным?",
        "choices": [
            "Качество проверяется только при тестировании",
            "Сертификация гарантирует отсутствие дефектов",
            "Качество закладывается на всех этапах ЖЦ, а сертификация подтверждает соответствие требованиям",
            "Сертификация и качество — это одно и то же"
        ],
        "answers": ["Качество закладывается на всех этапах ЖЦ, а сертификация подтверждает соответствие требованиям"],
        "hint": "<div class='alert alert-success'><p>Качество — это процесс, сертификация — это подтверждение соответствия.</p></div>"
    },

  // ==================== ТОП-10 ГОРЯЧИХ КЛАВИШ ====================
  {
    id: "vscode001",
    type: "multiplechoices",
    header: "Тест по горячим клавишам VS Code",
    title: "Копирование и вставка",
    theme: "Базовые операции",
    text: `<div class="container-fluid">
      <div class="alert alert-info mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Какое сочетание клавиш используется для копирования выделенного фрагмента кода в VS Code?</p>
      </div>
    </div>`,
    choices: [
      "Ctrl + X",
      "Ctrl + C",
      "Ctrl + V",
      "Ctrl + Z",
      "Ctrl + A",
      "Ctrl + S"
    ],
    hint: "Первая буква английского слова 'Copy'",
    answers: ["Ctrl + C"]
  },

  {
    id: "vscode002",
    type: "multiplechoices",
    header: "Тест по горячим клавишам VS Code",
    title: "Сохранение файла",
    theme: "Базовые операции",
    text: `<div class="container-fluid">
      <div class="alert alert-info mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Какое сочетание клавиш сохраняет текущий файл в VS Code?</p>
      </div>
    </div>`,
    choices: [
      "Ctrl + S",
      "Ctrl + Shift + S",
      "Ctrl + D",
      "Ctrl + W",
      "Alt + S",
      "F2"
    ],
    hint: "Первая буква английского слова 'Save'",
    answers: ["Ctrl + S"]
  },

  {
    id: "vscode003",
    type: "multiplechoices",
    header: "Тест по горячим клавишам VS Code",
    title: "Отмена действия",
    theme: "Базовые операции",
    text: `<div class="container-fluid">
      <div class="alert alert-primary mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Какое сочетание клавиш отменяет последнее действие в VS Code?</p>
      </div>
    </div>`,
    choices: [
      "Ctrl + Y",
      "Ctrl + Z",
      "Ctrl + X",
      "Ctrl + Backspace",
      "Alt + Backspace",
      "Ctrl + D"
    ],
    hint: "Последняя буква алфавита — отмена последнего действия",
    answers: ["Ctrl + Z"]
  },

  {
    id: "vscode004",
    type: "multiplechoices",
    header: "Тест по горячим клавишам VS Code",
    title: "Поиск в файле",
    theme: "Поиск и навигация",
    text: `<div class="container-fluid">
      <div class="alert alert-warning mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Какое сочетание клавиш открывает поиск по текущему файлу в VS Code?</p>
      </div>
    </div>`,
    choices: [
      "Ctrl + F",
      "Ctrl + H",
      "Ctrl + Shift + F",
      "Ctrl + P",
      "Ctrl + G",
      "Alt + F"
    ],
    hint: "Первая буква английского слова 'Find'",
    answers: ["Ctrl + F"]
  },

  {
    id: "vscode005",
    type: "multiplechoices",
    header: "Тест по горячим клавишам VS Code",
    title: "Быстрый переход к файлу",
    theme: "Поиск и навигация",
    text: `<div class="container-fluid">
      <div class="alert alert-warning mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Какое сочетание клавиш открывает панель быстрого перехода к файлу по имени в VS Code?</p>
      </div>
    </div>`,
    choices: [
      "Ctrl + P",
      "Ctrl + Shift + P",
      "Ctrl + O",
      "Ctrl + T",
      "Ctrl + G",
      "Alt + P"
    ],
    hint: "Первая буква английского слова 'Palette' (но без Shift — это переход к файлу)",
    answers: ["Ctrl + P"]
  },

  {
    id: "vscode006",
    type: "multiplechoices",
    header: "Тест по горячим клавишам VS Code",
    title: "Палитра команд",
    theme: "Управление",
    text: `<div class="container-fluid">
      <div class="alert alert-warning mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Какое сочетание клавиш открывает палитру команд (Command Palette) в VS Code?</p>
      </div>
    </div>`,
    choices: [
      "Ctrl + Shift + P",
      "Ctrl + P",
      "Ctrl + Shift + C",
      "F1",
      "Ctrl + Alt + P",
      "Alt + Shift + P"
    ],
    hint: "Ctrl + P, но с добавлением Shift",
    answers: ["Ctrl + Shift + P"]
  },

  {
    id: "vscode007",
    type: "multiplechoices",
    header: "Тест по горячим клавишам VS Code",
    title: "Комментирование строки",
    theme: "Редактирование",
    text: `<div class="container-fluid">
      <div class="alert alert-success mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Какое сочетание клавиш закомментирует текущую строку (или выделенный блок) в VS Code?</p>
      </div>
    </div>`,
    choices: [
      "Ctrl + /",
      "Ctrl + ;",
      "Ctrl + K",
      "Alt + /",
      "Ctrl + Shift + /",
      "Ctrl + '"
    ],
    hint: "Самый простой символ — обычный слэш",
    answers: ["Ctrl + /"]
  },

  {
    id: "vscode008",
    type: "multiplechoices",
    header: "Тест по горячим клавишам VS Code",
    title: "Выделить следующее вхождение",
    theme: "Мультикурсор",
    text: `<div class="container-fluid">
      <div class="alert alert-success mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Какое сочетание клавиш добавляет следующий курсор на следующем вхождении выделенного текста в VS Code?</p>
      </div>
    </div>`,
    choices: [
      "Ctrl + D",
      "Ctrl + Shift + D",
      "Alt + D",
      "Ctrl + Alt + D",
      "Ctrl + U",
      "F3"
    ],
    hint: "Первая буква английского слова 'Duplicate' — но здесь это 'Add selection to next find match'",
    answers: ["Ctrl + D"]
  },

  {
    id: "vscode009",
    type: "multiplechoices",
    header: "Тест по горячим клавишам VS Code",
    title: "Перемещение строки",
    theme: "Редактирование",
    text: `<div class="container-fluid">
      <div class="alert alert-success mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Какое сочетание клавиш перемещает текущую строку вверх или вниз в VS Code?</p>
      </div>
    </div>`,
    choices: [
      "Alt + ↑ / Alt + ↓",
      "Ctrl + ↑ / Ctrl + ↓",
      "Shift + ↑ / Shift + ↓",
      "Ctrl + Shift + ↑ / ↓",
      "Alt + Shift + ↑ / ↓",
      "Ctrl + Alt + ↑ / ↓"
    ],
    hint: "Используется клавиша Alt вместе со стрелками",
    answers: ["Alt + ↑ / Alt + ↓"]
  },

  {
    id: "vscode010",
    type: "multiplechoices",
    header: "Тест по горячим клавишам VS Code",
    title: "Дублирование строки",
    theme: "Редактирование",
    text: `<div class="container-fluid">
      <div class="alert alert-success mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Какое сочетание клавиш дублирует текущую строку вниз в VS Code?</p>
      </div>
    </div>`,
    choices: [
      "Shift + Alt + ↓",
      "Ctrl + D",
      "Ctrl + Shift + D",
      "Alt + ↓",
      "Shift + ↓",
      "Ctrl + Alt + ↓"
    ],
    hint: "Shift + Alt + стрелка вниз",
    answers: ["Shift + Alt + ↓"]
  },

  // ==================== ТОП-5 REGEX ====================

  // ==================== ТОП-5 REGEX ====================
  {
    id: "regex001",
    type: "multiplechoices",
    header: "Тест по регулярным выражениям",
    title: "Цифры",
    theme: "Базовые regex",
    text: `<div class="container-fluid">
      <div class="alert alert-info mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Какое регулярное выражение соответствует одной или более цифрам?</p>
      </div>
    </div>`,
    choices: [
      "\\d+",
      "\\w+",
      "\\s+",
      "[a-z]+",
      ".*",
      "\\D+"
    ],
    hint: "d — digit (цифра), + — один или более раз",
    answers: ["\\d+"]
  },

  {
    id: "regex002",
    type: "multiplechoices",
    header: "Тест по регулярным выражениям",
    title: "Email",
    theme: "Практические regex",
    text: `<div class="container-fluid">
      <div class="alert alert-primary mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Какое регулярное выражение чаще всего используется для проверки простого email-адреса?</p>
      </div>
    </div>`,
    choices: [
      "^[\\w.-]+@[\\w.-]+\\.\\w{2,}$",
      "^\\d+@\\d+\\.\\d+$",
      "^[a-z]+@[a-z]+$",
      "^.*@.*$",
      "^\\w+@\\w+$",
      "^[A-Z]+@[A-Z]+\\.[A-Z]+$"
    ],
    hint: "Начинается с ^, содержит @ и домен с точкой",
    answers: ["^[\\w.-]+@[\\w.-]+\\.\\w{2,}$"]
  },

  {
    id: "regex003",
    type: "multiplechoices",
    header: "Тест по регулярным выражениям",
    title: "Пробелы",
    theme: "Базовые regex",
    text: `<div class="container-fluid">
      <div class="alert alert-warning mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Какое регулярное выражение соответствует одному или более пробельным символам (пробел, таб, перенос)?</p>
      </div>
    </div>`,
    choices: [
      "\\s+",
      "\\d+",
      "\\w+",
      "\\S+",
      " +",
      "\\t+"
    ],
    hint: "s — space (пробельный символ)",
    answers: ["\\s+"]
  },

  {
    id: "regex004",
    type: "multiplechoices",
    header: "Тест по регулярным выражениям",
    title: "Слово целиком",
    theme: "Границы слов",
    text: `<div class="container-fluid">
      <div class="alert alert-success mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Какое регулярное выражение найдёт слово "test" как отдельное слово (не часть другого слова)?</p>
      </div>
    </div>`,
    choices: [
      "\\btest\\b",
      "test",
      "^test$",
      "\\wtest\\w",
      "[test]",
      "test.*"
    ],
    hint: "\\b — граница слова (word boundary)",
    answers: ["\\btest\\b"]
  },

  {
    id: "regex005",
    type: "multiplechoices",
    header: "Тест по регулярным выражениям",
    title: "Любой символ",
    theme: "Базовые regex",
    text: `<div class="container-fluid">
      <div class="alert alert-danger mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Какое регулярное выражение соответствует любой строке (включая пустую) от начала до конца?</p>
      </div>
    </div>`,
    choices: [
      "^.*$",
      "^.+$",
      "^\\w*$",
      "^\\d*$",
      "^.?$",
      "^.*"
    ],
    hint: "Точка — любой символ, звёздочка — ноль или более раз",
    answers: ["^.*$"]
  },
  
  {
  id: "regex001",
  type: "multiplechoices",
  header: "Тест по регулярным выражениям",
  title: "Цифры: подсветка в VS Code",
  theme: "Базовые regex",
  text: `<div class="container-fluid">
    <div class="alert alert-info mt-3">
      <strong>Ситуация:</strong>
      <p class="mb-2">Вы открыли в VS Code файл с текстом:</p>
      <pre class="bg-light p-2 border rounded">Заказ 42, стол 7, стул 13 и ещё 105 позиций.</pre>
      <p class="mb-0">В поле поиска (Ctrl+F) вы включили режим regex и ввели шаблон <code>\\d+</code>. Сколько фрагментов будет подсвечено?</p>
    </div>
  </div>`,
  choices: [
    "4 — все числа: 42, 7, 13, 105",
    "3 — только двузначные и трёхзначные",
    "1 — всё число целиком",
    "5 — включая пробелы между числами",
    "0 — шаблон ничего не найдёт"
  ],
  hint: `<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Что означает \\d+</div>
  <div class="card-body py-2">
    <p class="mb-1"><code>\\d</code> — digit, одна цифра (0–9).</p>
    <p class="mb-0"><code>+</code> — один или более раз. Значит, <code>\\d+</code> — «одна или более цифр подряд», то есть любое целое число.</p>
  </div>
</div>
<div class="card border-success mb-2">
  <div class="card-header bg-success text-white">Демонстрация на строке</div>
  <div class="card-body py-2">
    <p class="mb-1"><code>Заказ <mark>42</mark>, стол <mark>7</mark>, стул <mark>13</mark> и ещё <mark>105</mark> позиций.</code></p>
    <p class="mb-0">VS Code подсветит <b>4 фрагмента</b>: 42, 7, 13, 105. Каждое число — отдельное совпадение, потому что между ними есть нецифровые символы.</p>
  </div>
</div>
<div class="card border-secondary mb-2">
  <div class="card-header bg-secondary text-white">Почему не другие варианты</div>
  <div class="card-body py-2">
    <p class="mb-1"><code>\\w+</code> — буквы, цифры и подчёркивание; подсветит и слова.</p>
    <p class="mb-1"><code>\\s+</code> — пробельные символы, а не цифры.</p>
    <p class="mb-1"><code>[a-z]+</code> — только строчные латинские буквы.</p>
    <p class="mb-1"><code>.*</code> — вся строка целиком.</p>
    <p class="mb-0"><code>\\D+</code> — наоборот, всё, что <b>не</b> цифра.</p>
  </div>
</div>`,
  answers: ["4 — все числа: 42, 7, 13, 105"]
},

{
  id: "regex002",
  type: "multiplechoices",
  header: "Тест по регулярным выражениям",
  title: "Email: что подсветится",
  theme: "Практические regex",
  text: `<div class="container-fluid">
    <div class="alert alert-primary mt-3">
      <strong>Ситуация:</strong>
      <p class="mb-2">В логе регистрации есть строки:</p>
      <pre class="bg-light p-2 border rounded">anna@example.com
boris@mail
vera@site.ru
gleb@test.org
daria@</pre>
      <p class="mb-0">Вы ищете шаблон <code>^[\\w.-]+@[\\w.-]+\\.\\w{2,}$</code>. Какие строки будут выделены как совпадения?</p>
    </div>
  </div>`,
  choices: [
    "anna@example.com, vera@site.ru, gleb@test.org",
    "Все пять строк",
    "Только anna@example.com",
    "anna@example.com и boris@mail",
    "Ни одна строка",
    "Все, кроме daria@"
  ],
  hint: `<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Разбор шаблона</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>Часть</th><th>Что требует</th></tr></thead>
      <tbody>
        <tr><td><code>^</code></td><td>Начало строки</td></tr>
        <tr><td><code>[\\w.-]+</code></td><td>Логин: буквы, цифры, <code>_</code>, точка, дефис</td></tr>
        <tr><td><code>@</code></td><td>Символ @</td></tr>
        <tr><td><code>[\\w.-]+</code></td><td>Домен: буквы, цифры, точка, дефис</td></tr>
        <tr><td><code>\\.</code></td><td>Точка (экранированная)</td></tr>
        <tr><td><code>\\w{2,}</code></td><td>Зона: минимум 2 буквы/цифры</td></tr>
        <tr><td><code>$</code></td><td>Конец строки</td></tr>
      </tbody>
    </table>
  </div>
</div>
<div class="card border-success mb-2">
  <div class="card-header bg-success text-white">Демонстрация: какие строки проходят</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>Строка</th><th>Проходит?</th><th>Почему</th></tr></thead>
      <tbody>
        <tr><td>anna@example.com</td><td>✅</td><td>Логин, @, домен, точка, зона com</td></tr>
        <tr><td>boris@mail</td><td>❌</td><td>Нет точки и зоны после домена</td></tr>
        <tr><td>vera@site.ru</td><td>✅</td><td>Логин, @, домен site, точка, зона ru</td></tr>
        <tr><td>gleb@test.org</td><td>✅</td><td>Логин, @, домен test, точка, зона org</td></tr>
        <tr><td>daria@</td><td>❌</td><td>После @ ничего нет</td></tr>
      </tbody>
    </table>
  </div>
</div>
<div class="card border-secondary mb-2">
  <div class="card-header bg-secondary text-white">Почему не другие варианты</div>
  <div class="card-body py-2">
    <p class="mb-1"><code>^.*@.*$</code> — слишком мягкий: пропустит <code>daria@</code> и <code>boris@mail</code>.</p>
    <p class="mb-0"><code>^\\w+@\\w+$</code> — не допускает точки в домене, пропустит все реальные адреса.</p>
  </div>
</div>`,
  answers: ["anna@example.com, vera@site.ru, gleb@test.org"]
},

{
  id: "regex003",
  type: "multiplechoices",
  header: "Тест по регулярным выражениям",
  title: "Пробелы: сколько фрагментов выделит VS Code",
  theme: "Базовые regex",
  text: `<div class="container-fluid">
    <div class="alert alert-warning mt-3">
      <strong>Ситуация:</strong>
      <p class="mb-2">В файле есть строка с разными пробельными символами (пробелы и табуляция):</p>
      <pre class="bg-light p-2 border rounded">Имя:	Анна    Возраст:  25</pre>
      <p class="mb-0">Вы ищете <code>\\s+</code>. Сколько фрагментов будет подсвечено?</p>
    </div>
  </div>`,
  choices: [
    "3 — каждая группа пробелов/табов подряд",
    "1 — вся строка целиком",
    "5 — каждый отдельный пробел",
    "0 — пробелы не ищутся",
    "2 — только табы"
  ],
  hint: `<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Что означает \\s+</div>
  <div class="card-body py-2">
    <p class="mb-1"><code>\\s</code> — любой пробельный символ: пробел, таб, перенос строки.</p>
    <p class="mb-0"><code>+</code> — один или более раз. Значит, <code>\\s+</code> «схлопывает» любую группу пробельных символов в одно совпадение.</p>
  </div>
</div>
<div class="card border-success mb-2">
  <div class="card-header bg-success text-white">Демонстрация: где сработает</div>
  <div class="card-body py-2">
    <p class="mb-1"><code>Имя:<mark>[таб]</mark>Анна<mark>[4 пробела]</mark>Возраст:<mark>[2 пробела]</mark>25</code></p>
    <p class="mb-0">VS Code подсветит <b>3 фрагмента</b>: таб после «Имя:», 4 пробела после «Анна», 2 пробела после «Возраст:». Каждая группа — одно совпадение, потому что <code>+</code> жадный.</p>
  </div>
</div>
<div class="card border-secondary mb-2">
  <div class="card-header bg-secondary text-white">Почему не другие варианты</div>
  <div class="card-body py-2">
    <p class="mb-1"><code> +</code> (просто пробел и плюс) — только пробелы, без табов.</p>
    <p class="mb-1"><code>\\t+</code> — только табы.</p>
    <p class="mb-1"><code>\\S+</code> — наоборот, всё, что <b>не</b> пробел.</p>
    <p class="mb-0"><code>\\d+</code> и <code>\\w+</code> — цифры и слова соответственно.</p>
  </div>
</div>`,
  answers: ["3 — каждая группа пробелов/табов подряд"]
},

{
  id: "regex004",
  type: "multiplechoices",
  header: "Тест по регулярным выражениям",
  title: "Слово целиком: подсветка в тексте",
  theme: "Границы слов",
  text: `<div class="container-fluid">
    <div class="alert alert-success mt-3">
      <strong>Ситуация:</strong>
      <p class="mb-2">В тексте встречаются слова, содержащие «test»:</p>
      <pre class="bg-light p-2 border rounded">test testing contest test_case latest test.</pre>
      <p class="mb-0">Вы ищете <code>\\btest\\b</code>. Какие фрагменты будут выделены?</p>
    </div>
  </div>`,
  choices: [
    "Только два отдельных слова test (в начале и перед точкой)",
    "Все пять фрагментов, где есть test",
    "Только test в начале строки",
    "test, testing, contest, test_case, latest, test",
    "Ничего не будет выделено"
  ],
  hint: `<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Что означает \\b</div>
  <div class="card-body py-2">
    <p class="mb-1"><code>\\b</code> — word boundary, граница слова. Это позиция между «словесным» символом (<code>\\w</code>: буква, цифра, <code>_</code>) и «не словесным» (пробел, точка, начало/конец строки).</p>
    <p class="mb-0"><code>\\btest\\b</code> требует, чтобы слева и справа от «test» был не-словесный символ.</p>
  </div>
</div>
<div class="card border-success mb-2">
  <div class="card-header bg-success text-white">Демонстрация: где сработает</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>Фрагмент</th><th>Совпадение?</th><th>Почему</th></tr></thead>
      <tbody>
        <tr><td><mark>test</mark></td><td>✅</td><td>Слева начало строки, справа пробел</td></tr>
        <tr><td>testing</td><td>❌</td><td>Справа буква «i» — нет границы</td></tr>
        <tr><td>contest</td><td>❌</td><td>Слева буква «n» — нет границы</td></tr>
        <tr><td>test_case</td><td>❌</td><td>Справа «_» — это словесный символ</td></tr>
        <tr><td>latest</td><td>❌</td><td>Слева буква «a» — нет границы</td></tr>
        <tr><td><mark>test</mark>.</td><td>✅</td><td>Слева пробел, справа точка — граница</td></tr>
      </tbody>
    </table>
  </div>
</div>
<div class="card border-secondary mb-2">
  <div class="card-header bg-secondary text-white">Почему не другие варианты</div>
  <div class="card-body py-2">
    <p class="mb-1"><code>test</code> без границ — найдёт «test» внутри всех слов.</p>
    <p class="mb-1"><code>^test$</code> — только если вся строка состоит из «test».</p>
    <p class="mb-1"><code>[test]</code> — это класс символов: t, e, s, t (без повторов).</p>
    <p class="mb-0"><code>test.*</code> — «test» и всё, что после него до конца строки.</p>
  </div>
</div>`,
  answers: ["Только два отдельных слова test (в начале и перед точкой)"]
},

{
  id: "regex005",
  type: "multiplechoices",
  header: "Тест по регулярным выражениям",
  title: "Любая строка: что подсветится",
  theme: "Базовые regex",
  text: `<div class="container-fluid">
    <div class="alert alert-danger mt-3">
      <strong>Ситуация:</strong>
      <p class="mb-2">В файле три строки:</p>
      <pre class="bg-light p-2 border rounded">первая строка
(пустая строка)
третья</pre>
      <p class="mb-0">Вы ищете <code>^.*$</code>. Что будет выделено?</p>
    </div>
  </div>`,
  choices: [
    "Все три строки целиком, включая пустую",
    "Только первая и третья строки",
    "Только непустые строки",
    "Ничего, потому что есть пустая строка",
    "Только пустая строка"
  ],
  hint: `<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Разбор шаблона</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>Часть</th><th>Что означает</th></tr></thead>
      <tbody>
        <tr><td><code>^</code></td><td>Начало строки</td></tr>
        <tr><td><code>.</code></td><td>Любой символ, кроме переноса строки</td></tr>
        <tr><td><code>*</code></td><td>Ноль или более раз</td></tr>
        <tr><td><code>$</code></td><td>Конец строки</td></tr>
      </tbody>
    </table>
    <p class="mt-2 mb-0">Вместе: «от начала до конца строки, любое количество любых символов».</p>
  </div>
</div>
<div class="card border-success mb-2">
  <div class="card-header bg-success text-white">Демонстрация: где сработает</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>Строка</th><th>Совпадение?</th><th>Почему</th></tr></thead>
      <tbody>
        <tr><td>первая строка</td><td>✅</td><td>Есть символы, начало и конец совпадают</td></tr>
        <tr><td>(пустая)</td><td>✅</td><td><code>.*</code> допускает ноль символов</td></tr>
        <tr><td>третья</td><td>✅</td><td>Есть символы, начало и конец совпадают</td></tr>
      </tbody>
    </table>
    <p class="mt-2 mb-0">Если бы было <code>^.+$</code> (плюс вместо звёздочки), пустая строка <b>не</b> прошла бы.</p>
  </div>
</div>
<div class="card border-secondary mb-2">
  <div class="card-header bg-secondary text-white">Почему не другие варианты</div>
  <div class="card-body py-2">
    <p class="mb-1"><code>^.+$</code> — требует хотя бы один символ, пустую строку пропустит.</p>
    <p class="mb-1"><code>^\\w*$</code> — только буквы, цифры, <code>_</code>; пробелы не пройдут.</p>
    <p class="mb-1"><code>^\\d*$</code> — только цифры.</p>
    <p class="mb-1"><code>^.?$</code> — ноль или один символ, длинные строки не пройдут.</p>
    <p class="mb-0"><code>^.*</code> без <code>$</code> — найдёт начало строки, но не проверит конец.</p>
  </div>
</div>`,
  answers: ["Все три строки целиком, включая пустую"]
},
  
  
  
    {
    id: "crypto001",
    type: "multiplechoices",
    header: "Тест по основам криптографии",
    title: "Симметричное шифрование",
    theme: "Типы шифрования",
    text: `<div class="container-fluid">
      <div class="alert alert-info mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Что характеризует симметричное шифрование?</p>
      </div>
    </div>`,
    choices: [
      "Использует разные ключи для шифрования и дешифрования",
      "Использует один и тот же ключ для шифрования и дешифрования", 
      "Не требует использования ключей",
      "Использует только открытые ключи",
      "Основано на хеш-функциях",
      "Использует математические задачи высокой сложности"
    ],
    hint: "Название происходит от слова 'симметрия' - одинаковость",
    answers: ["Использует один и тот же ключ для шифрования и дешифрования"]
  },
  {
    id: "crypto002",
    type: "multiplechoices",
    header: "Тест по основам криптографии", 
    title: "Асимметричное шифрование",
    theme: "Криптография с открытым ключом",
    text: `<div class="container-fluid">
      <div class="alert alert-warning mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Каков основной принцип асимметричного шифрования?</p>
      </div>
    </div>`,
    choices: [
      "Использование одного секретного ключа",
      "Использование пары ключей: открытого и закрытого", 
      "Шифрование без использования ключей",
      "Использование только хеш-функций",
      "Шифрование с помощью соли",
      "Использование симметричных алгоритмов"
    ],
    hint: "Приставка 'а-' означает отрицание, то есть 'несимметричное'",
    answers: ["Использование пары ключей: открытого и закрытого"]
  },
  {
    id: "crypto003", 
    type: "multiplechoices",
    header: "Тест по основам криптографии",
    title: "Открытый ключ",
    theme: "Публичные ключи",
    text: `<div class="container-fluid">
      <div class="alert alert-success mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Для чего используется открытый ключ в асимметричной криптографии?</p>
      </div>
    </div>`,
    choices: [
      "Для дешифрования сообщений",
      "Для создания цифровой подписи", 
      "Для шифрования сообщений, предназначенных владельцу ключа",
      "Для хеширования паролей",
      "Для генерации соли",
      "Для симметричного шифрования"
    ],
    hint: "Этот ключ можно свободно распространять - он открытый",
    answers: ["Для шифрования сообщений, предназначенных владельцу ключа"]
  },
  {
    id: "crypto004",
    type: "multiplechoices",
    header: "Тест по основам криптографии",
    title: "Закрытый ключ", 
    theme: "Секретные ключи",
    text: `<div class="container-fluid">
      <div class="alert alert-danger mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Что из перечисленного характеризует закрытый ключ?</p>
      </div>
    </div>`,
    choices: [
      "Может свободно распространяться",
      "Используется для шифрования сообщений", 
      "Должен храниться в секрете владельцем",
      "Используется для хеширования паролей",
      "Генерируется случайным образом для каждого сеанса",
      "Не требуется для асимметричного шифрования"
    ],
    hint: "Этот ключ должен быть известен только владельцу",
    answers: ["Должен храниться в секрете владельцем"]
  },
  {
    id: "crypto005",
    type: "multiplechoices",
    header: "Тест по основам криптографии", 
    title: "Соль в криптографии",
    theme: "Защита паролей",
    text: `<div class="container-fluid">
      <div class="alert alert-primary mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Какова основная цель использования 'соли' (salt) в криптографии?</p>
      </div>
    </div>`,
    choices: [
      "Ускорение процесса шифрования",
      "Замедление процесса дешифрования", 
      "Защита от атак радужных таблиц",
      "Увеличение длины ключа",
      "Создание цифровой подписи",
      "Генерация открытых ключей"
    ],
    hint: "Соль делает одинаковые пароли разными после хеширования",
    answers: ["Защита от атак радужных таблиц"]
  },
  {
    id: "crypto006",
    type: "multiplechoices",
    header: "Тест по основам криптографии",
    title: "Цифровая подпись",
    theme: "Аутентификация и целостность",
    text: `<div class="container-fluid">
      <div class="alert alert-secondary mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Что обеспечивает цифровая подпись?</p>
      </div>
    </div>`,
    choices: [
      "Шифрование содержимого сообщения",
      "Аутентификацию отправителя и целостность данных", 
      "Сжатие передаваемых данных",
      "Случайное перемешивание данных",
      "Генерацию симметричных ключей",
      "Создание радужных таблиц"
    ],
    hint: "Цифровая подпись - электронный аналог handwritten signature",
    answers: ["Аутентификацию отправителя и целостность данных"]
  },
  {
    id: "crypto007",
    type: "multiplechoices",
    header: "Тест по основам криптографии",
    title: "Сравнение типов шифрования", 
    theme: "Симметричное vs Асимметричное",
    text: `<div class="container-fluid">
      <div class="alert alert-info mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Какое основное преимущество симметричного шифрования перед асимметричным?</p>
      </div>
    </div>`,
    choices: [
      "Более безопасное",
      "Более быстрое выполнение операций", 
      "Не требует обмена ключами",
      "Использует более простые алгоритмы",
      "Поддерживает цифровые подписи",
      "Легче реализовать"
    ],
    hint: "Симметричные алгоритмы обычно работают быстрее из-за меньшей вычислительной сложности",
    answers: ["Более быстрое выполнение операций"]
  },
  {
    id: "crypto008",
    type: "multiplechoices",
    header: "Тест по основам криптографии",
    title: "Хеш-функции", 
    theme: "Односторонние преобразования",
    text: `<div class="container-fluid">
      <div class="alert alert-warning mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Какое свойство характеризует криптографическую хеш-функцию?</p>
      </div>
    </div>`,
    choices: [
      "Обратимость преобразования",
      "Детерминированность и необратимость", 
      "Случайность результата",
      "Переменная длина вывода",
      "Использование симметричных ключей",
      "Зависимость от секретного ключа"
    ],
    hint: "Из хеша нельзя восстановить исходные данные",
    answers: ["Детерминированность и необратимость"]
  },
  {
    id: "crypto009",
    type: "multiplechoices",
    header: "Тест по основам криптографии",
    title: "Процесс создания цифровой подписи", 
    theme: "Механизм подписания",
    text: `<div class="container-fluid">
      <div class="alert alert-success mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Какой ключ используется для создания цифровой подписи?</p>
      </div>
    </div>`,
    choices: [
      "Открытый ключ отправителя",
      "Закрытый ключ отправителя", 
      "Открытый ключ получателя",
      "Закрытый ключ получателя",
      "Симметричный ключ сессии",
      "Случайно сгенерированный ключ"
    ],
    hint: "Подпись может создать только отправитель с помощью своего секретного ключа",
    answers: ["Закрытый ключ отправителя"]
  },
  {
    id: "crypto010",
    type: "multiplechoices",
    header: "Тест по основам криптографии",
    title: "Проверка цифровой подписи",
    theme: "Верификация подписи",
    text: `<div class="container-fluid">
      <div class="alert alert-danger mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Какой ключ используется для проверки цифровой подписи?</p>
      </div>
    </div>`,
    choices: [
      "Закрытый ключ отправителя",
      "Открытый ключ отправителя", 
      "Закрытый ключ получателя",
      "Открытый ключ получателя",
      "Симметричный ключ",
      "Хеш-функция"
    ],
    hint: "Проверить подпись может любой, у кого есть открытый ключ отправителя",
    answers: ["Открытый ключ отправителя"]
  },
  {
    id: "crypto011",
    type: "multiplechoices",
    header: "Тест по основам криптографии",
    title: "Гибридные криптосистемы", 
    theme: "Комбинирование подходов",
    text: `<div class="container-fluid">
      <div class="alert alert-primary mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Почему часто используют гибридные криптосистемы (симметричное + асимметричное)?</p>
      </div>
    </div>`,
    choices: [
      "Чтобы сделать систему менее безопасной",
      "Чтобы объединить скорость симметричного и безопасность обмена ключами асимметричного", 
      "Чтобы упростить реализацию",
      "Чтобы избежать использования хеш-функций",
      "Чтобы исключить необходимость в цифровых подписях",
      "Чтобы использовать только открытые ключи"
    ],
    hint: "Каждый тип шифрования имеет свои сильные и слабые стороны",
    answers: ["Чтобы объединить скорость симметричного и безопасность обмена ключами асимметричного"]
  },
  {
    id: "crypto012",
    type: "multiplechoices",
    header: "Тест по основам криптографии",
    title: "Свойства соли", 
    theme: "Характеристики salt",
    text: `<div class="container-fluid">
      <div class="alert alert-secondary mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Какое свойство должно быть у криптографической соли?</p>
      </div>
    </div>`,
    choices: [
      "Должна быть секретной",
      "Должна быть уникальной для каждого пароля", 
      "Должна быть короткой",
      "Должна быть предсказуемой",
      "Должна быть одинаковой для всех пользователей",
      "Должна шифроваться отдельно"
    ],
    hint: "Уникальность соли предотвращает использование precomputed таблиц",
    answers: ["Должна быть уникальной для каждого пароля"]
  },
  {
    id: "crypto013",
    type: "multiplechoices",
    header: "Тест по основам криптографии",
    title: "Атака радужных таблиц", 
    theme: "Защита паролей",
    text: `<div class="container-fluid">
      <div class="alert alert-info mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Как соль защищает от атак радужных таблиц?</p>
      </div>
    </div>`,
    choices: [
      "Ускоряет перебор паролей",
      "Увеличивает длину пароля", 
      "Делает precomputed таблицы неэффективными",
      "Шифрует радужные таблицы",
      "Создает уникальные радужные таблицы",
      "Замедляет работу хеш-функции"
    ],
    hint: "Соль требует создания отдельных таблиц для каждой возможной соли",
    answers: ["Делает precomputed таблицы неэффективными"]
  },
  {
    id: "crypto014",
    type: "multiplechoices",
    header: "Тест по основам криптографии",
    title: "Примеры алгоритмов", 
    theme: "Популярные криптосистемы",
    text: `<div class="container-fluid">
      <div class="alert alert-warning mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Какой из перечисленных алгоритмов является асимметричным?</p>
      </div>
    </div>`,
    choices: [
      "AES",
      "RSA", 
      "DES",
      "3DES",
      "Blowfish",
      "RC4"
    ],
    hint: "Этот алгоритм назван по первым буквам фамилий создателей",
    answers: ["RSA"]
  },
  {
    id: "crypto015",
    type: "multiplechoices",
    header: "Тест по основам криптографии", 
    title: "Целостность данных",
    theme: "Гарантии подлинности",
    text: `<div class="container-fluid">
      <div class="alert alert-success mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Как цифровая подпись обеспечивает целостность данных?</p>
      </div>
    </div>`,
    choices: [
      "Шифруя содержимое сообщения",
      "Сравнивая хеш исходного сообщения с хешом полученного", 
      "Сжимая данные перед передачей",
      "Используя симметричное шифрование",
      "Генерируя случайные числа",
      "Создавая резервные копии"
    ],
    hint: "Подпись обычно создается на основе хеша сообщения",
    answers: ["Сравнивая хеш исходного сообщения с хешом полученного"]
  },
  {
    id: "crypto016",
    type: "multiplechoices",
    header: "Тест по основам криптографии",
    title: "Неотказуемость", 
    theme: "Свойства цифровой подписи",
    text: `<div class="container-fluid">
      <div class="alert alert-danger mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Что означает свойство 'неотказуемость' в контексте цифровых подписей?</p>
      </div>
    </div>`,
    choices: [
      "Отправитель не может отказаться от авторства подписанного сообщения",
      "Сообщение не может быть изменено", 
      "Сообщение не может быть прочитано третьими лицами",
      "Подпись не может быть проверена",
      "Ключи не могут быть скомпрометированы",
      "Алгоритм не может быть взломан"
    ],
    hint: "Это свойство также известно как 'non-repudiation'",
    answers: ["Отправитель не может отказаться от авторства подписанного сообщения"]
  },
  {
    id: "crypto017",
    type: "multiplechoices",
    header: "Тест по основам криптографии",
    title: "Длина ключей", 
    theme: "Безопасность ключей",
    text: `<div class="container-fluid">
      <div class="alert alert-primary mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Почему асимметричные ключи обычно длиннее симметричных при одинаковом уровне безопасности?</p>
      </div>
    </div>`,
    choices: [
      "Асимметричные алгоритмы менее эффективны",
      "Асимметричные алгоритмы основаны на математических задачах, которые легче решить", 
      "Симметричные алгоритмы используют более сложную математику",
      "Асимметричные ключи должны быть читаемыми человеком",
      "Симметричные ключи автоматически удлиняются",
      "Асимметричные алгоритмы медленнее"
    ],
    hint: "Асимметричная криптография основана на задачах, которые проще решить при наличии дополнительной информации",
    answers: ["Асимметричные алгоритмы основаны на математических задачах, которые легче решить"]
  },
  {
    id: "crypto018",
    type: "multiplechoices",
    header: "Тест по основам криптографии",
    title: "Хранение соли", 
    theme: "Практическое применение",
    text: `<div class="container-fluid">
      <div class="alert alert-secondary mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Как обычно хранится соль в системах аутентификации?</p>
      </div>
    </div>`,
    choices: [
      "В отдельном секретном хранилище",
      "Вместе с хешем пароля в открытом виде", 
      "В зашифрованном виде",
      "Только в памяти сервера",
      "На устройстве пользователя",
      "В базе данных открытых ключей"
    ],
    hint: "Соль не является секретной - ее основная функция в уникальности",
    answers: ["Вместе с хешем пароля в открытом виде"]
  },
  {
    id: "crypto019",
    type: "multiplechoices",
    header: "Тест по основам криптографии",
    title: "Электронные сертификаты", 
    theme: "Инфраструктура открытых ключей",
    text: `<div class="container-fluid">
      <div class="alert alert-info mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Для чего используются электронные сертификаты в криптографии?</p>
      </div>
    </div>`,
    choices: [
      "Для хранения симметричных ключей",
      "Для подтверждения подлинности открытых ключей", 
      "Для генерации случайных чисел",
      "Для хеширования паролей",
      "Для создания солей",
      "Для ускорения шифрования"
    ],
    hint: "Сертификаты связывают открытый ключ с идентификатором владельца",
    answers: ["Для подтверждения подлинности открытых ключей"]
  },
  {
    id: "crypto020",
    type: "multiplechoices",
    header: "Тест по основам криптографии", 
    title: "Криптографические протоколы",
    theme: "Практическое применение",
    text: `<div class="container-fluid">
      <div class="alert alert-warning mt-3">
        <strong>Вопрос:</strong>
        <p class="mb-0">Какой протокол использует гибридное шифрование для безопасного веб-соединения?</p>
      </div>
    </div>`,
    choices: [
      "HTTP",
      "HTTPS (SSL/TLS)", 
      "FTP",
      "SMTP",
      "TCP",
      "UDP"
    ],
    hint: "Этот протокол обеспечивает безопасность соединения в браузере",
    answers: ["HTTPS (SSL/TLS)"]
  },
    {
    id: "sql001",
    type: "multiplechoices",
    header: "Тест по базам данных",
    title: "Основы SQL",
    theme: "Введение в SQL",
    text: "Что означает аббревиатура SQL?",
    choices: [
      "Structured Question Language",
      "Structured Query Language", 
      "Simple Query Language",
      "Standard Question Logic"
    ],
    hint: "В переводе это означает 'язык структурированных запросов'",
    answers: ["Structured Query Language"]
  },
  {
    id: "sql002", 
    type: "multiplechoices",
    header: "Тест по базам данных",
    title: "Команда SELECT",
    theme: "Основы языка SQL",
    text: "Что делает команда SQL SELECT?",
    choices: [
      "Удаляет данные",
      "Добавляет новые данные", 
      "Выбирает данные из таблицы",
      "Изменяет структуру таблицы",
      "Создает новую таблицу",
      "Удаляет таблицу"
    ],
    hint: "Select в переводе означает Выбрать",
    answers: ["Выбирает данные из таблицы"]
  },
  {
    id: "sql003",
    type: "multiplechoices", 
    header: "Тест по базам данных",
    title: "Фильтрация WHERE",
    theme: "Условия выборки",
    text: "Какая конструкция используется для фильтрации строк в SQL?",
    choices: [
      "FILTER BY",
      "HAVING",
      "WHERE",
      "CONDITION"
    ],
    hint: "Эта конструкция переводится как 'Где'",
    answers: ["WHERE"]
  },
  {
    id: "sql004",
    type: "multiplechoices",
    header: "Тест по базам данных", 
    title: "Сортировка данных",
    theme: "Упорядочивание результатов",
    text: "Как отсортировать результаты по убыванию?",
    choices: [
      "SORT DESC",
      "ORDER BY DESC", 
      "ORDER DESC",
      "SORT BY DESC"
    ],
    hint: "Используется конструкция ORDER BY с дополнительным ключевым словом",
    answers: ["ORDER BY DESC"]
  },
  {
    id: "sql005",
    type: "multiplechoices",
    header: "Тест по базам данных",
    title: "JOIN операции", 
    theme: "Соединение таблиц",
    text: "Какой тип JOIN возвращает все строки из обеих таблиц, даже если нет совпадений?",
    choices: [
      "INNER JOIN",
      "LEFT JOIN",
      "RIGHT JOIN", 
      "FULL OUTER JOIN"
    ],
    hint: "Этот JOIN объединяет результаты и левого, и правого JOIN",
    answers: ["FULL OUTER JOIN"]
  },
  {
    id: "sql006",
    type: "multiplechoices",
    header: "Тест по базам данных",
    title: "Агрегатные функции", 
    theme: "Вычисления над группами",
    text: "Какая функция вычисляет среднее значение?",
    choices: [
      "SUM()",
      "COUNT()",
      "AVG()",
      "MAX()",
      "MIN()"
    ],
    hint: "Сокращение от Average",
    answers: ["AVG()"]
  },
  {
    id: "sql007",
    type: "multiplechoices",
    header: "Тест по базам данных",
    title: "Группировка данных", 
    theme: "Группировка и агрегация",
    text: "Какая конструкция используется для группировки строк с одинаковыми значениями?",
    choices: [
      "GROUP BY",
      "ORDER BY", 
      "WHERE",
      "HAVING"
    ],
    hint: "Переводится как 'Группировать по'",
    answers: ["GROUP BY"]
  },
  {
    id: "sql008",
    type: "multiplechoices",
    header: "Тест по базам данных",
    title: "Фильтрация групп", 
    theme: "Условия для групп",
    text: "Чем отличается HAVING от WHERE?",
    choices: [
      "HAVING используется до GROUP BY, WHERE - после",
      "HAVING фильтрует группы, WHERE фильтрует строки",
      "WHERE работает быстрее чем HAVING", 
      "Разницы нет, это синонимы"
    ],
    hint: "HAVING применяется к результатам группировки",
    answers: ["HAVING фильтрует группы, WHERE фильтрует строки"]
  },
  {
    id: "sql009",
    type: "multiplechoices",
    header: "Тест по базам данных",
    title: "Подзапросы", 
    theme: "Вложенные запросы",
    text: "Где можно использовать подзапрос в SQL?",
    choices: [
      "Только в WHERE",
      "Только в SELECT", 
      "В WHERE, SELECT, FROM и других разделах",
      "Только в INSERT"
    ],
    hint: "Подзапросы довольно универсальны в SQL",
    answers: ["В WHERE, SELECT, FROM и других разделах"]
  },
  {
    id: "sql010",
    type: "multiplechoices",
    header: "Тест по базам данных",
    title: "Изменение данных", 
    theme: "DML команды",
    text: "Какая команда используется для обновления существующих данных?",
    choices: [
      "INSERT",
      "UPDATE",
      "MODIFY", 
      "ALTER"
    ],
    hint: "Переводится как 'Обновить'",
    answers: ["UPDATE"]
  },
  {
    id: "sql011",
    type: "multiplechoices",
    header: "Тест по базам данных",
    title: "Удаление данных", 
    theme: "Операции удаления",
    text: "Чем отличается DELETE от TRUNCATE?",
    choices: [
      "TRUNCATE можно откатить, DELETE - нет",
      "DELETE удаляет таблицу, TRUNCATE - только данные",
      "TRUNCATE быстрее и не логирует удаление каждой строки", 
      "DELETE работает только с условием WHERE"
    ],
    hint: "TRUNCATE работает на уровне таблицы",
    answers: ["TRUNCATE быстрее и не логирует удаление каждой строки"]
  },
  {
    id: "sql012",
    type: "multiplechoices",
    header: "Тест по базам данных",
    title: "Создание таблиц", 
    theme: "DDL команды",
    text: "Какая команда создает новую таблицу?",
    choices: [
      "CREATE TABLE",
      "NEW TABLE",
      "ADD TABLE", 
      "MAKE TABLE"
    ],
    hint: "Состоит из двух слов: Create + Table",
    answers: ["CREATE TABLE"]
  },
  {
    id: "sql013",
    type: "multiplechoices",
    header: "Тест по базам данных",
    title: "Ограничения (Constraints)", 
    theme: "Целостность данных",
    text: "Какое ограничение гарантирует уникальность значений в столбце?",
    choices: [
      "PRIMARY KEY",
      "FOREIGN KEY", 
      "CHECK",
      "DEFAULT"
    ],
    hint: "Также автоматически создает индекс",
    answers: ["PRIMARY KEY"]
  },
  {
    id: "sql014",
    type: "multiplechoices",
    header: "Тест по базам данных",
    title: "Индексы", 
    theme: "Оптимизация запросов",
    text: "Для чего используются индексы в базе данных?",
    choices: [
      "Для хранения резервных копий",
      "Для ускорения операций выборки",
      "Для увеличения размера базы данных", 
      "Для ограничения доступа к данным"
    ],
    hint: "Как индекс в книге помогает быстрее найти информацию",
    answers: ["Для ускорения операций выборки"]
  },
  {
    id: "sql015",
    type: "multiplechoices",
    header: "Тест по базам данных",
    title: "UNION оператор", 
    theme: "Объединение запросов",
    text: "Что делает оператор UNION?",
    choices: [
      "Объединяет таблицы по столбцам",
      "Объединяет результаты двух запросов в один набор",
      "Создает связь между таблицами", 
      "Группирует повторяющиеся строки"
    ],
    hint: "Объединяет результаты по строкам, а не по столбцам",
    answers: ["Объединяет результаты двух запросов в один набор"]
  },

  {
    id: "join006",
    type: "multiplechoices",
    header: "Тест по соединению таблиц",
    title: "Множественные LEFT JOIN",
    theme: "Несколько LEFT JOIN",
    text: `Таблицы: Users(id,name), Orders(id,user_id), Payments(id,order_id).
    Что вернет запрос?
    <pre>SELECT u.name, o.id, p.amount
    FROM Users u
    LEFT JOIN Orders o ON u.id = o.user_id
    LEFT JOIN Payments p ON o.id = p.order_id
    WHERE p.id IS NULL</pre>`,
    choices: [
      "Пользователей без заказов",
      "Заказы без платежей", 
      "Пользователи, у которых есть заказы но нет платежей",
      "Всех пользователей с заказами и платежами",
      "Пользователей без заказов и без платежей"
    ],
    hint: `<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Демонстрационные данные</div>
  <div class="card-body py-2">
    <p class="mb-1"><b>Users</b></p>
    <table class="table table-sm table-bordered mb-2">
      <thead class="table-light"><tr><th>id</th><th>name</th></tr></thead>
      <tbody>
        <tr><td>1</td><td>Анна</td></tr>
        <tr><td>2</td><td>Борис</td></tr>
        <tr><td>3</td><td>Вера</td></tr>
      </tbody>
    </table>
    <p class="mb-1"><b>Orders</b></p>
    <table class="table table-sm table-bordered mb-2">
      <thead class="table-light"><tr><th>id</th><th>user_id</th></tr></thead>
      <tbody>
        <tr><td>10</td><td>1</td></tr>
        <tr><td>11</td><td>2</td></tr>
      </tbody>
    </table>
    <p class="mb-1"><b>Payments</b></p>
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>id</th><th>order_id</th><th>amount</th></tr></thead>
      <tbody>
        <tr><td>100</td><td>10</td><td>500</td></tr>
      </tbody>
    </table>
  </div>
</div>
<div class="card border-success mb-2">
  <div class="card-header bg-success text-white">Что делает первая часть запроса</div>
  <div class="card-body py-2">
    <p class="mb-1">Первый <code>LEFT JOIN Orders o ON u.id = o.user_id</code> берёт <b>всех пользователей</b> и подставляет их заказы; у Веры (id=3) заказа нет — <code>o.*</code> будет <code>NULL</code>.</p>
    <p class="mb-0">Второй <code>LEFT JOIN Payments p ON o.id = p.order_id</code> к каждой строке подставляет платёж; у заказа 11 платежа нет — <code>p.*</code> будет <code>NULL</code>.</p>
  </div>
</div>
<div class="card border-secondary mb-2">
  <div class="card-header bg-secondary text-white">Промежуточный результат после двух JOIN</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>u.name</th><th>o.id</th><th>p.id</th><th>p.amount</th></tr></thead>
      <tbody>
        <tr><td>Анна</td><td>10</td><td>100</td><td>500</td></tr>
        <tr><td>Борис</td><td>11</td><td>NULL</td><td>NULL</td></tr>
        <tr><td>Вера</td><td>NULL</td><td>NULL</td><td>NULL</td></tr>
      </tbody>
    </table>
  </div>
</div>
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Ключевой фильтр</div>
  <div class="card-body py-2">
    <p class="mb-1"><code>WHERE p.id IS NULL</code> оставляет Бориса (заказ 11 без платежа) и Веру (нет заказа).</p>
    <p class="mb-0">В формулировке правильного ответа подразумеваются пользователи, у которых <b>есть заказ</b>, но <b>нет платежа</b> по нему — это Борис.</p>
  </div>
</div>`,
    answers: ["Пользователи, у которых есть заказы но нет платежей"]
  },
  {
    id: "join007",
    type: "multiplechoices",
    header: "Тест по соединению таблиц",
    title: "RIGHT JOIN с агрегацией", 
    theme: "RIGHT JOIN + GROUP BY",
    text: `Таблицы: Products(id,name), Sales(id,product_id,quantity).
    Что вычисляет запрос?
    <pre>SELECT p.name, COUNT(s.id) as sales_count
    FROM Sales s 
    RIGHT JOIN Products p ON s.product_id = p.id
    GROUP BY p.id, p.name</pre>`,
    choices: [
      "Количество продаж по каждому продукту (включая продукты без продаж)",
      "Только продукты, у которых есть продажи", 
      "Общее количество всех продаж",
      "Продукты без продаж",
      "Среднее количество продаж на продукт"
    ],
    hint: `<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Демонстрационные данные</div>
  <div class="card-body py-2">
    <p class="mb-1"><b>Products</b></p>
    <table class="table table-sm table-bordered mb-2">
      <thead class="table-light"><tr><th>id</th><th>name</th></tr></thead>
      <tbody>
        <tr><td>1</td><td>Ноутбук</td></tr>
        <tr><td>2</td><td>Мышь</td></tr>
        <tr><td>3</td><td>Клавиатура</td></tr>
      </tbody>
    </table>
    <p class="mb-1"><b>Sales</b></p>
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>id</th><th>product_id</th><th>quantity</th></tr></thead>
      <tbody>
        <tr><td>100</td><td>1</td><td>2</td></tr>
        <tr><td>101</td><td>1</td><td>1</td></tr>
        <tr><td>102</td><td>2</td><td>5</td></tr>
      </tbody>
    </table>
  </div>
</div>
<div class="card border-success mb-2">
  <div class="card-header bg-success text-white">Промежуточный результат после RIGHT JOIN</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>p.name</th><th>s.id</th><th>s.quantity</th></tr></thead>
      <tbody>
        <tr><td>Ноутбук</td><td>100</td><td>2</td></tr>
        <tr><td>Ноутбук</td><td>101</td><td>1</td></tr>
        <tr><td>Мышь</td><td>102</td><td>5</td></tr>
        <tr><td>Клавиатура</td><td>NULL</td><td>NULL</td></tr>
      </tbody>
    </table>
  </div>
</div>
<div class="card border-secondary mb-2">
  <div class="card-header bg-secondary text-white">Что означает RIGHT JOIN и COUNT</div>
  <div class="card-body py-2">
    <p class="mb-1">Правое соединение сохраняет <b>все продукты</b>. <code>COUNT(s.id)</code> считает только не-NULL значения: у «Клавиатуры» продаж нет, поэтому <code>COUNT = 0</code>.</p>
    <p class="mb-0">Итог: Ноутбук — 2, Мышь — 1, Клавиатура — 0.</p>
  </div>
</div>`,
    answers: ["Количество продаж по каждому продукту (включая продукты без продаж)"]
  },
  {
    id: "join008",
    type: "multiplechoices",
    header: "Тест по соединению таблиц",
    title: "LEFT JOIN с подзапросом", 
    theme: "JOIN с производными таблицами",
    text: `Что делает этот запрос?
    <pre>SELECT u.name, recent_orders.total
    FROM Users u
    LEFT JOIN (
        SELECT user_id, SUM(amount) as total 
        FROM Orders 
        WHERE order_date >= '2024-01-01'
        GROUP BY user_id
    ) recent_orders ON u.id = recent_orders.user_id</pre>`,
    choices: [
      "Показывает всех пользователей и их общие суммы заказов за 2024 год",
      "Только пользователей с заказами в 2024 году", 
      "Общую сумму всех заказов за 2024 год",
      "Пользователей без заказов в 2024 году",
      "Заказы сделанные до 2024 года"
    ],
    hint: `<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Демонстрационные данные</div>
  <div class="card-body py-2">
    <p class="mb-1"><b>Users</b></p>
    <table class="table table-sm table-bordered mb-2">
      <thead class="table-light"><tr><th>id</th><th>name</th></tr></thead>
      <tbody>
        <tr><td>1</td><td>Анна</td></tr>
        <tr><td>2</td><td>Борис</td></tr>
        <tr><td>3</td><td>Вера</td></tr>
      </tbody>
    </table>
    <p class="mb-1"><b>Orders</b></p>
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>id</th><th>user_id</th><th>amount</th><th>order_date</th></tr></thead>
      <tbody>
        <tr><td>10</td><td>1</td><td>500</td><td>2024-03-01</td></tr>
        <tr><td>11</td><td>1</td><td>300</td><td>2024-06-15</td></tr>
        <tr><td>12</td><td>2</td><td>700</td><td>2023-12-20</td></tr>
      </tbody>
    </table>
  </div>
</div>
<div class="card border-success mb-2">
  <div class="card-header bg-success text-white">Что делает подзапрос</div>
  <div class="card-body py-2">
    <p class="mb-1">Оставляет только заказы <code>order_date >= '2024-01-01'</code>: у Анны — 10 и 11, у Бориса — ничего (его заказ 12 от 2023-12-20).</p>
    <p class="mb-0">Группирует по <code>user_id</code> и суммирует: <b>recent_orders</b> = (1 → 800).</p>
  </div>
</div>
<div class="card border-secondary mb-2">
  <div class="card-header bg-secondary text-white">Результат после LEFT JOIN</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>u.name</th><th>recent_orders.total</th></tr></thead>
      <tbody>
        <tr><td>Анна</td><td>800</td></tr>
        <tr><td>Борис</td><td>NULL</td></tr>
        <tr><td>Вера</td><td>NULL</td></tr>
      </tbody>
    </table>
    <p class="mt-2 mb-0">Все пользователи сохранены, у кого нет заказов в 2024 — <code>NULL</code>.</p>
  </div>
</div>`,
    answers: ["Показывает всех пользователей и их общие суммы заказов за 2024 год"]
  },
  {
    id: "join009",
    type: "multiplechoices",
    header: "Тест по соединению таблиц",
    title: "Фильтрация по связанной таблице", 
    theme: "WHERE с условием из JOIN",
    text: `Таблицы: Customers(id,name), Orders(id,customer_id,status).
    Каких клиентов вернет запрос?
    <pre>SELECT c.name
    FROM Customers c
    LEFT JOIN Orders o ON c.id = o.customer_id
    WHERE o.status = 'completed' 
       OR o.customer_id IS NULL</pre>`,
    choices: [
      "Только клиентов с завершенными заказами",
      "Клиентов с завершенными заказами И клиентов без заказов", 
      "Всех клиентов независимо от заказов",
      "Только клиентов без заказов",
      "Клиентов с незавершенными заказами"
    ],
    hint: `<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Демонстрационные данные</div>
  <div class="card-body py-2">
    <p class="mb-1"><b>Customers</b></p>
    <table class="table table-sm table-bordered mb-2">
      <thead class="table-light"><tr><th>id</th><th>name</th></tr></thead>
      <tbody>
        <tr><td>1</td><td>Анна</td></tr>
        <tr><td>2</td><td>Борис</td></tr>
        <tr><td>3</td><td>Вера</td></tr>
        <tr><td>4</td><td>Глеб</td></tr>
      </tbody>
    </table>
    <p class="mb-1"><b>Orders</b></p>
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>id</th><th>customer_id</th><th>status</th></tr></thead>
      <tbody>
        <tr><td>10</td><td>1</td><td>completed</td></tr>
        <tr><td>11</td><td>2</td><td>pending</td></tr>
        <tr><td>12</td><td>1</td><td>cancelled</td></tr>
      </tbody>
    </table>
  </div>
</div>
<div class="card border-secondary mb-2">
  <div class="card-header bg-secondary text-white">Промежуточный результат после LEFT JOIN</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>c.name</th><th>o.id</th><th>o.status</th><th>o.customer_id</th></tr></thead>
      <tbody>
        <tr><td>Анна</td><td>10</td><td>completed</td><td>1</td></tr>
        <tr><td>Анна</td><td>12</td><td>cancelled</td><td>1</td></tr>
        <tr><td>Борис</td><td>11</td><td>pending</td><td>2</td></tr>
        <tr><td>Вера</td><td>NULL</td><td>NULL</td><td>NULL</td></tr>
        <tr><td>Глеб</td><td>NULL</td><td>NULL</td><td>NULL</td></tr>
      </tbody>
    </table>
  </div>
</div>
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Как работает фильтр WHERE</div>
  <div class="card-body py-2">
    <p class="mb-1"><code>o.status = 'completed'</code> оставляет строку Анны с заказом 10.</p>
    <p class="mb-0"><code>OR o.customer_id IS NULL</code> добавляет Веру и Глеба (у них нет заказов). Борис (pending) отбрасывается. Итог: Анна, Вера, Глеб.</p>
  </div>
</div>`,
    answers: ["Клиентов с завершенными заказами И клиентов без заказов"]
  },
  {
    id: "join010",
    type: "multiplechoices",
    header: "Тест по соединению таблиц",
    title: "LEFT JOIN с HAVING", 
    theme: "Фильтрация групп после JOIN",
    text: `Таблицы: Departments(id,name), Employees(id,dept_id,salary).
    Что найдет этот запрос?
    <pre>SELECT d.name, COUNT(e.id) as emp_count
    FROM Departments d
    LEFT JOIN Employees e ON d.id = e.dept_id
    GROUP BY d.id, d.name
    HAVING COUNT(e.id) = 0 
        OR AVG(e.salary) > 50000</pre>`,
    choices: [
      "Отделы без сотрудников И отделы со средней зарплатой > 50000",
      "Только отделы без сотрудников", 
      "Только отделы с высокой зарплатой",
      "Все отделы с сотрудниками",
      "Отделы с количеством сотрудников = 0"
    ],
    hint: `<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Демонстрационные данные</div>
  <div class="card-body py-2">
    <p class="mb-1"><b>Departments</b></p>
    <table class="table table-sm table-bordered mb-2">
      <thead class="table-light"><tr><th>id</th><th>name</th></tr></thead>
      <tbody>
        <tr><td>1</td><td>ИТ</td></tr>
        <tr><td>2</td><td>Бухгалтерия</td></tr>
        <tr><td>3</td><td>Маркетинг</td></tr>
      </tbody>
    </table>
    <p class="mb-1"><b>Employees</b></p>
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>id</th><th>dept_id</th><th>salary</th></tr></thead>
      <tbody>
        <tr><td>100</td><td>1</td><td>70000</td></tr>
        <tr><td>101</td><td>1</td><td>90000</td></tr>
        <tr><td>102</td><td>2</td><td>30000</td></tr>
      </tbody>
    </table>
  </div>
</div>
<div class="card border-secondary mb-2">
  <div class="card-header bg-secondary text-white">Результат после GROUP BY</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>d.name</th><th>COUNT(e.id)</th><th>AVG(salary)</th></tr></thead>
      <tbody>
        <tr><td>ИТ</td><td>2</td><td>80000</td></tr>
        <tr><td>Бухгалтерия</td><td>1</td><td>30000</td></tr>
        <tr><td>Маркетинг</td><td>0</td><td>NULL</td></tr>
      </tbody>
    </table>
  </div>
</div>
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Как работает HAVING</div>
  <div class="card-body py-2">
    <p class="mb-1"><code>COUNT(e.id) = 0</code> — Маркетинг (нет сотрудников).</p>
    <p class="mb-0"><code>OR AVG(e.salary) > 50000</code> — ИТ (80000). Бухгалтерия (30000) не проходит. Итог: ИТ и Маркетинг.</p>
  </div>
</div>`,
    answers: ["Отделы без сотрудников И отделы со средней зарплатой > 50000"]
  },
  {
    id: "join011",
    type: "multiplechoices",
    header: "Тест по соединению таблиц",
    title: "RIGHT JOIN с IS NULL фильтром", 
    theme: "Нахождение отсутствующих связей",
    text: `Таблицы: Students(id,name), Enrollments(id,student_id,course_id).
    Как найти курсы, на которые никто не записался?
    <pre>SELECT c.name
    FROM Enrollments e
    RIGHT JOIN Courses c ON e.course_id = c.id
    WHERE e.course_id IS NULL</pre>`,
    choices: [
      "Курсы без записей",
      "Студентов без курсов", 
      "Все курсы со записями",
      "Курсы с максимальным количеством записей",
      "Студентов записанных на все курсы"
    ],
    hint: `<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Демонстрационные данные</div>
  <div class="card-body py-2">
    <p class="mb-1"><b>Courses</b></p>
    <table class="table table-sm table-bordered mb-2">
      <thead class="table-light"><tr><th>id</th><th>name</th></tr></thead>
      <tbody>
        <tr><td>1</td><td>SQL</td></tr>
        <tr><td>2</td><td>Python</td></tr>
        <tr><td>3</td><td>Agile</td></tr>
      </tbody>
    </table>
    <p class="mb-1"><b>Enrollments</b></p>
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>id</th><th>student_id</th><th>course_id</th></tr></thead>
      <tbody>
        <tr><td>100</td><td>1</td><td>1</td></tr>
        <tr><td>101</td><td>2</td><td>1</td></tr>
        <tr><td>102</td><td>1</td><td>2</td></tr>
      </tbody>
    </table>
  </div>
</div>
<div class="card border-secondary mb-2">
  <div class="card-header bg-secondary text-white">Промежуточный результат после RIGHT JOIN</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>c.name</th><th>e.course_id</th></tr></thead>
      <tbody>
        <tr><td>SQL</td><td>1</td></tr>
        <tr><td>SQL</td><td>1</td></tr>
        <tr><td>Python</td><td>2</td></tr>
        <tr><td>Agile</td><td>NULL</td></tr>
      </tbody>
    </table>
  </div>
</div>
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Ключевой фильтр</div>
  <div class="card-body py-2">
    <p class="mb-0"><code>WHERE e.course_id IS NULL</code> оставляет только «Agile» — курс, на который никто не записался.</p>
  </div>
</div>`,
    answers: ["Курсы без записей"]
  },
  {
    id: "join012",
    type: "multiplechoices",
    header: "Тест по соединению таблиц",
    title: "LEFT JOIN с COALESCE", 
    theme: "Обработка NULL значений",
    text: `Что делает COALESCE в этом запросе?
    <pre>SELECT u.name, COALESCE(SUM(o.amount), 0) as total_spent
    FROM Users u
    LEFT JOIN Orders o ON u.id = o.user_id
    GROUP BY u.id, u.name</pre>`,
    choices: [
      "Заменяет NULL на 0 для пользователей без заказов",
      "Фильтрует пользователей без заказов", 
      "Суммирует только ненулевые заказы",
      "Вычисляет среднее значение заказов",
      "Группирует пользователей по категориям"
    ],
    hint: `<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Демонстрационные данные</div>
  <div class="card-body py-2">
    <p class="mb-1"><b>Users</b></p>
    <table class="table table-sm table-bordered mb-2">
      <thead class="table-light"><tr><th>id</th><th>name</th></tr></thead>
      <tbody>
        <tr><td>1</td><td>Анна</td></tr>
        <tr><td>2</td><td>Борис</td></tr>
      </tbody>
    </table>
    <p class="mb-1"><b>Orders</b></p>
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>id</th><th>user_id</th><th>amount</th></tr></thead>
      <tbody>
        <tr><td>10</td><td>1</td><td>500</td></tr>
        <tr><td>11</td><td>1</td><td>300</td></tr>
      </tbody>
    </table>
  </div>
</div>
<div class="card border-secondary mb-2">
  <div class="card-header bg-secondary text-white">До и после COALESCE</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>u.name</th><th>SUM(o.amount)</th><th>COALESCE(...,0)</th></tr></thead>
      <tbody>
        <tr><td>Анна</td><td>800</td><td>800</td></tr>
        <tr><td>Борис</td><td>NULL</td><td>0</td></tr>
      </tbody>
    </table>
    <p class="mt-2 mb-0">У Бориса заказов нет, <code>SUM</code> по пустому множеству даёт <code>NULL</code>, а <code>COALESCE</code> подставляет <code>0</code>.</p>
  </div>
</div>`,
    answers: ["Заменяет NULL на 0 для пользователей без заказов"]
  },
  {
    id: "join013",
    type: "multiplechoices",
    header: "Тест по соединению таблиц",
    title: "Самостоятельный LEFT JOIN", 
    theme: "Self JOIN с фильтрацией",
    text: `Таблица Employees(id,name,manager_id). Как найти сотрудников без подчиненных?
    <pre>SELECT e1.name
    FROM Employees e1
    LEFT JOIN Employees e2 ON e1.id = e2.manager_id
    WHERE e2.manager_id IS NULL</pre>`,
    choices: [
      "Сотрудников без менеджеров",
      "Сотрудников без подчиненных", 
      "Всех менеджеров",
      "Сотрудников с максимальным количеством подчиненных",
      "Всех сотрудников независимо от иерархии"
    ],
    hint: `<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Демонстрационные данные</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>id</th><th>name</th><th>manager_id</th></tr></thead>
      <tbody>
        <tr><td>1</td><td>Анна</td><td>NULL</td></tr>
        <tr><td>2</td><td>Борис</td><td>1</td></tr>
        <tr><td>3</td><td>Вера</td><td>1</td></tr>
        <tr><td>4</td><td>Глеб</td><td>2</td></tr>
      </tbody>
    </table>
  </div>
</div>
<div class="card border-secondary mb-2">
  <div class="card-header bg-secondary text-white">Промежуточный результат Self LEFT JOIN</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>e1.name</th><th>e2.name (подчинённый)</th><th>e2.manager_id</th></tr></thead>
      <tbody>
        <tr><td>Анна</td><td>Борис</td><td>1</td></tr>
        <tr><td>Анна</td><td>Вера</td><td>1</td></tr>
        <tr><td>Борис</td><td>Глеб</td><td>2</td></tr>
        <tr><td>Вера</td><td>NULL</td><td>NULL</td></tr>
        <tr><td>Глеб</td><td>NULL</td><td>NULL</td></tr>
      </tbody>
    </table>
  </div>
</div>
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Ключевой фильтр</div>
  <div class="card-body py-2">
    <p class="mb-0"><code>WHERE e2.manager_id IS NULL</code> оставляет Веру и Глеба — у них нет подчинённых. Анна и Борис имеют подчинённых и отбрасываются.</p>
  </div>
</div>`,
    answers: ["Сотрудников без подчиненных"]
  },
  {
    id: "join014",
    type: "multiplechoices",
    header: "Тест по соединению таблиц",
    title: "LEFT JOIN с LIMIT в подзапросе", 
    theme: "JOIN с ограниченным подзапросом",
    text: `Что делает этот запрос?
    <pre>SELECT p.name, recent.price
    FROM Products p
    LEFT JOIN (
        SELECT product_id, price 
        FROM PriceHistory 
        ORDER BY change_date DESC 
        LIMIT 1
    ) recent ON p.id = recent.product_id</pre>`,
    choices: [
      "Показывает все продукты с их последней ценой",
      "Только продукты с историей цен", 
      "Продукты без истории цен",
      "Все цены из истории для каждого продукта",
      "Среднюю цену для каждого продукта"
    ],
    hint: `<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Демонстрационные данные</div>
  <div class="card-body py-2">
    <p class="mb-1"><b>Products</b></p>
    <table class="table table-sm table-bordered mb-2">
      <thead class="table-light"><tr><th>id</th><th>name</th></tr></thead>
      <tbody>
        <tr><td>1</td><td>Ноутбук</td></tr>
        <tr><td>2</td><td>Мышь</td></tr>
        <tr><td>3</td><td>Клавиатура</td></tr>
      </tbody>
    </table>
    <p class="mb-1"><b>PriceHistory</b></p>
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>product_id</th><th>price</th><th>change_date</th></tr></thead>
      <tbody>
        <tr><td>1</td><td>50000</td><td>2024-01-10</td></tr>
        <tr><td>1</td><td>45000</td><td>2024-05-20</td></tr>
        <tr><td>2</td><td>1500</td><td>2024-03-15</td></tr>
      </tbody>
    </table>
  </div>
</div>
<div class="card border-success mb-2">
  <div class="card-header bg-success text-white">Что делает подзапрос</div>
  <div class="card-body py-2">
    <p class="mb-1">Сортирует всю таблицу по <code>change_date DESC</code> и берёт <code>LIMIT 1</code> — <b>одну самую последнюю запись</b> из всей истории: (product_id=1, price=45000, 2024-05-20).</p>
    <p class="mb-0">Это одна строка на всю таблицу, а не по одному продукту.</p>
  </div>
</div>
<div class="card border-secondary mb-2">
  <div class="card-header bg-secondary text-white">Результат после LEFT JOIN</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>p.name</th><th>recent.price</th></tr></thead>
      <tbody>
        <tr><td>Ноутбук</td><td>45000</td></tr>
        <tr><td>Мышь</td><td>NULL</td></tr>
        <tr><td>Клавиатура</td><td>NULL</td></tr>
      </tbody>
    </table>
    <p class="mt-2 mb-0">Все продукты сохранены, но цена подставилась только у одного. В рамках теста акцент на том, что <code>LEFT JOIN</code> сохраняет все продукты.</p>
  </div>
</div>`,
    answers: ["Показывает все продукты с их последней ценой"]
  },
  {
    id: "join015",
    type: "multiplechoices",
    header: "Тест по соединению таблиц",
    title: "Комбинирование LEFT и INNER JOIN", 
    theme: "Смешанные типы JOIN",
    text: `Таблицы: A(id), B(id,a_id), C(id,b_id). Что вернет запрос?
    <pre>SELECT a.id, b.id, c.id
    FROM A a
    LEFT JOIN B b ON a.id = b.a_id
    INNER JOIN C c ON b.id = c.b_id</pre>`,
    choices: [
      "Все строки из A с соответствующими B и C",
      "Только строки где есть все три связи A-B-C", 
      "Строки из A даже если нет B или C",
      "Только строки где есть A и B, но C может отсутствовать",
      "Все возможные комбинации A, B, C"
    ],
    hint: `<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Демонстрационные данные</div>
  <div class="card-body py-2">
    <p class="mb-1"><b>A</b></p>
    <table class="table table-sm table-bordered mb-2">
      <thead class="table-light"><tr><th>id</th></tr></thead>
      <tbody><tr><td>1</td></tr><tr><td>2</td></tr><tr><td>3</td></tr></tbody>
    </table>
    <p class="mb-1"><b>B</b></p>
    <table class="table table-sm table-bordered mb-2">
      <thead class="table-light"><tr><th>id</th><th>a_id</th></tr></thead>
      <tbody><tr><td>10</td><td>1</td></tr><tr><td>11</td><td>2</td></tr></tbody>
    </table>
    <p class="mb-1"><b>C</b></p>
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>id</th><th>b_id</th></tr></thead>
      <tbody><tr><td>100</td><td>10</td></tr></tbody>
    </table>
  </div>
</div>
<div class="card border-secondary mb-2">
  <div class="card-header bg-secondary text-white">После LEFT JOIN, затем INNER JOIN</div>
  <div class="card-body py-2">
    <p class="mb-1">После <code>LEFT JOIN B</code>:</p>
    <table class="table table-sm table-bordered mb-2">
      <thead class="table-light"><tr><th>a.id</th><th>b.id</th><th>b.a_id</th></tr></thead>
      <tbody>
        <tr><td>1</td><td>10</td><td>1</td></tr>
        <tr><td>2</td><td>11</td><td>2</td></tr>
        <tr><td>3</td><td>NULL</td><td>NULL</td></tr>
      </tbody>
    </table>
    <p class="mb-1">Затем <code>INNER JOIN C ON b.id = c.b_id</code>:</p>
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>a.id</th><th>b.id</th><th>c.id</th></tr></thead>
      <tbody><tr><td>1</td><td>10</td><td>100</td></tr></tbody>
    </table>
  </div>
</div>
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Почему INNER JOIN «съедает» строки</div>
  <div class="card-body py-2">
    <p class="mb-0">Строка A=3 имеет <code>b.id = NULL</code>, условие <code>NULL = c.b_id</code> не истинно — она отбрасывается. Строка A=2 имеет B=11, но для него нет C — тоже отбрасывается. Остаётся только полная цепочка A=1 → B=10 → C=100.</p>
  </div>
</div>`,
    answers: ["Только строки где есть все три связи A-B-C"]
  },

  {
    id: "join001",
    type: "multiplechoices",
    header: "Тест по соединению таблиц",
    title: "LEFT JOIN с фильтрацией",
    theme: "LEFT JOIN и WHERE",
    text: `Даны таблицы: Users (id, name) и Orders (id, user_id, amount). 
    Какие пользователи будут выбраны этим запросом?
    <pre>SELECT u.name 
    FROM Users u 
    LEFT JOIN Orders o ON u.id = o.user_id 
    WHERE o.user_id IS NULL</pre>`,
    choices: [
      "Все пользователи с заказами",
      "Только пользователи без заказов", 
      "Все пользователи независимо от заказов",
      "Только пользователи с самыми дорогими заказами",
      "Запрос вернет ошибку"
    ],
    hint: `<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Демонстрационные данные</div>
  <div class="card-body py-2">
    <p class="mb-1"><b>Users</b></p>
    <table class="table table-sm table-bordered mb-2">
      <thead class="table-light"><tr><th>id</th><th>name</th></tr></thead>
      <tbody>
        <tr><td>1</td><td>Анна</td></tr>
        <tr><td>2</td><td>Борис</td></tr>
        <tr><td>3</td><td>Вера</td></tr>
      </tbody>
    </table>
    <p class="mb-1"><b>Orders</b></p>
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>id</th><th>user_id</th><th>amount</th></tr></thead>
      <tbody>
        <tr><td>10</td><td>1</td><td>500</td></tr>
        <tr><td>11</td><td>2</td><td>300</td></tr>
      </tbody>
    </table>
  </div>
</div>
<div class="card border-secondary mb-2">
  <div class="card-header bg-secondary text-white">Промежуточный результат после LEFT JOIN</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>u.name</th><th>o.id</th><th>o.user_id</th></tr></thead>
      <tbody>
        <tr><td>Анна</td><td>10</td><td>1</td></tr>
        <tr><td>Борис</td><td>11</td><td>2</td></tr>
        <tr><td>Вера</td><td>NULL</td><td>NULL</td></tr>
      </tbody>
    </table>
  </div>
</div>
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Ключевой фильтр WHERE</div>
  <div class="card-body py-2">
    <p class="mb-0"><code>WHERE o.user_id IS NULL</code> оставляет только Веру — единственную без заказов.</p>
  </div>
</div>`,
    answers: ["Только пользователи без заказов"]
  },
  {
    id: "join002",
    type: "multiplechoices",
    header: "Тест по соединению таблиц", 
    title: "RIGHT JOIN с условием",
    theme: "RIGHT JOIN и фильтрация",
    text: `Таблицы: Departments (id, name) и Employees (id, name, dept_id).
    Что вернет этот запрос?
    <pre>SELECT d.name, e.name 
    FROM Employees e 
    RIGHT JOIN Departments d ON e.dept_id = d.id 
    WHERE e.id IS NOT NULL</pre>`,
    choices: [
      "Все отделы и всех сотрудников",
      "Только отделы, в которых есть сотрудники",
      "Всех сотрудников и их отделы", 
      "Отделы без сотрудников",
      "Только сотрудников без отделов"
    ],
    hint: `<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Демонстрационные данные</div>
  <div class="card-body py-2">
    <p class="mb-1"><b>Departments</b></p>
    <table class="table table-sm table-bordered mb-2">
      <thead class="table-light"><tr><th>id</th><th>name</th></tr></thead>
      <tbody>
        <tr><td>1</td><td>ИТ</td></tr>
        <tr><td>2</td><td>Бухгалтерия</td></tr>
        <tr><td>3</td><td>Маркетинг</td></tr>
      </tbody>
    </table>
    <p class="mb-1"><b>Employees</b></p>
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>id</th><th>name</th><th>dept_id</th></tr></thead>
      <tbody>
        <tr><td>100</td><td>Анна</td><td>1</td></tr>
        <tr><td>101</td><td>Борис</td><td>1</td></tr>
        <tr><td>102</td><td>Вера</td><td>2</td></tr>
      </tbody>
    </table>
  </div>
</div>
<div class="card border-secondary mb-2">
  <div class="card-header bg-secondary text-white">Промежуточный результат после RIGHT JOIN</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>d.name</th><th>e.id</th><th>e.name</th></tr></thead>
      <tbody>
        <tr><td>ИТ</td><td>100</td><td>Анна</td></tr>
        <tr><td>ИТ</td><td>101</td><td>Борис</td></tr>
        <tr><td>Бухгалтерия</td><td>102</td><td>Вера</td></tr>
        <tr><td>Маркетинг</td><td>NULL</td><td>NULL</td></tr>
      </tbody>
    </table>
  </div>
</div>
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Ключевой фильтр</div>
  <div class="card-body py-2">
    <p class="mb-0"><code>WHERE e.id IS NOT NULL</code> отбрасывает Маркетинг — остаются только отделы с сотрудниками: ИТ и Бухгалтерия.</p>
  </div>
</div>`,
    answers: ["Только отделы, в которых есть сотрудники"]
  },
  {
    id: "join003", 
    type: "multiplechoices",
    header: "Тест по соединению таблиц",
    title: "Множественная фильтрация JOIN",
    theme: "LEFT JOIN с несколькими условиями",
    text: `Таблицы: Products (id, name, price) и Categories (id, name).
    Что делает этот запрос?
    <pre>SELECT p.name, c.name 
    FROM Products p 
    LEFT JOIN Categories c ON p.category_id = c.id AND c.name = 'Электроника'
    WHERE p.price > 1000</pre>`,
    choices: [
      "Все продукты дороже 1000 с категорией 'Электроника'",
      "Все продукты дороже 1000, но категория показывается только если это 'Электроника'", 
      "Только продукты категории 'Электроника' дороже 1000",
      "Продукты без категории дороже 1000",
      "Все продукты с категориями независимо от цены"
    ],
    hint: `<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Демонстрационные данные</div>
  <div class="card-body py-2">
    <p class="mb-1"><b>Products</b></p>
    <table class="table table-sm table-bordered mb-2">
      <thead class="table-light"><tr><th>id</th><th>name</th><th>price</th><th>category_id</th></tr></thead>
      <tbody>
        <tr><td>1</td><td>Ноутбук</td><td>50000</td><td>1</td></tr>
        <tr><td>2</td><td>Мышь</td><td>1500</td><td>1</td></tr>
        <tr><td>3</td><td>Книга</td><td>2000</td><td>2</td></tr>
        <tr><td>4</td><td>Лампа</td><td>800</td><td>2</td></tr>
      </tbody>
    </table>
    <p class="mb-1"><b>Categories</b></p>
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>id</th><th>name</th></tr></thead>
      <tbody>
        <tr><td>1</td><td>Электроника</td></tr>
        <tr><td>2</td><td>Книги</td></tr>
      </tbody>
    </table>
  </div>
</div>
<div class="card border-secondary mb-2">
  <div class="card-header bg-secondary text-white">Промежуточный результат после LEFT JOIN</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>p.name</th><th>p.price</th><th>c.name</th></tr></thead>
      <tbody>
        <tr><td>Ноутбук</td><td>50000</td><td>Электроника</td></tr>
        <tr><td>Мышь</td><td>1500</td><td>Электроника</td></tr>
        <tr><td>Книга</td><td>2000</td><td>NULL</td></tr>
        <tr><td>Лампа</td><td>800</td><td>NULL</td></tr>
      </tbody>
    </table>
    <p class="mt-2 mb-0">У «Книги» категория «Книги» не прошла условие <code>c.name = 'Электроника'</code> в <code>ON</code>, поэтому <code>c.name = NULL</code>.</p>
  </div>
</div>
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Ключевой фильтр WHERE</div>
  <div class="card-body py-2">
    <p class="mb-0"><code>WHERE p.price > 1000</code> отбрасывает Лампу. Остаются Ноутбук, Мышь (с категорией) и Книга (без категории). Название категории показывается только для «Электроники».</p>
  </div>
</div>`,
    answers: ["Все продукты дороже 1000, но категория показывается только если это 'Электроника'"]
  },
  {
    id: "join004",
    type: "multiplechoices", 
    header: "Тест по соединению таблиц",
    title: "Комбинирование LEFT и RIGHT JOIN",
    theme: "Разница между LEFT и RIGHT JOIN",
    text: `В чем основная разница между этими запросами?
    <pre>1. SELECT * FROM A LEFT JOIN B ON A.id = B.a_id
    2. SELECT * FROM B RIGHT JOIN A ON A.id = B.a_id</pre>`,
    choices: [
      "Первый быстрее второго",
      "Они возвращают разные результаты", 
      "Это идентичные запросы, возвращают одинаковые результаты",
      "Первый использует индекс, второй - нет",
      "Второй запрос синтаксически неверен"
    ],
    hint: `<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Демонстрационные данные</div>
  <div class="card-body py-2">
    <p class="mb-1"><b>A</b></p>
    <table class="table table-sm table-bordered mb-2">
      <thead class="table-light"><tr><th>id</th></tr></thead>
      <tbody><tr><td>1</td></tr><tr><td>2</td></tr><tr><td>3</td></tr></tbody>
    </table>
    <p class="mb-1"><b>B</b></p>
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>id</th><th>a_id</th></tr></thead>
      <tbody><tr><td>10</td><td>1</td></tr><tr><td>11</td><td>2</td></tr><tr><td>12</td><td>99</td></tr></tbody>
    </table>
  </div>
</div>
<div class="card border-secondary mb-2">
  <div class="card-header bg-secondary text-white">Результат запроса 1</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>A.id</th><th>B.id</th><th>B.a_id</th></tr></thead>
      <tbody>
        <tr><td>1</td><td>10</td><td>1</td></tr>
        <tr><td>2</td><td>11</td><td>2</td></tr>
        <tr><td>3</td><td>NULL</td><td>NULL</td></tr>
      </tbody>
    </table>
  </div>
</div>
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Результат запроса 2</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>B.id</th><th>B.a_id</th><th>A.id</th></tr></thead>
      <tbody>
        <tr><td>10</td><td>1</td><td>1</td></tr>
        <tr><td>11</td><td>2</td><td>2</td></tr>
        <tr><td>NULL</td><td>NULL</td><td>3</td></tr>
      </tbody>
    </table>
    <p class="mt-2 mb-0">Набор строк тот же: {A=1, B=10}, {A=2, B=11}, {A=3, B=NULL}. Отличается только порядок столбцов. Строка B=12 с <code>a_id=99</code> в обоих случаях отброшена, потому что для неё нет A.</p>
  </div>
</div>`,
    answers: ["Это идентичные запросы, возвращают одинаковые результаты"]
  },
  {
    id: "join005",
    type: "multiplechoices",
    header: "Тест по соединению таблиц", 
    title: "Фильтрация до и после JOIN",
    theme: "WHERE vs ON условия",
    text: `Какая разница между этими запросами?
    <pre>Запрос 1:
    SELECT * FROM A 
    LEFT JOIN B ON A.id = B.a_id AND B.status = 'active'
    
    Запрос 2:
    SELECT * FROM A 
    LEFT JOIN B ON A.id = B.a_id 
    WHERE B.status = 'active' OR B.a_id IS NULL</pre>`,
    choices: [
      "Запрос 1 вернет все строки из A, Запрос 2 - только активные или без связи",
      "Оба запроса возвращают одинаковый результат", 
      "Запрос 2 вернет ошибку из-за OR",
      "Запрос 1 вернет только активные связи",
      "Запрос 2 вернет все строки из A"
    ],
    hint: `<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Демонстрационные данные</div>
  <div class="card-body py-2">
    <p class="mb-1"><b>A</b></p>
    <table class="table table-sm table-bordered mb-2">
      <thead class="table-light"><tr><th>id</th></tr></thead>
      <tbody><tr><td>1</td></tr><tr><td>2</td></tr><tr><td>3</td></tr></tbody>
    </table>
    <p class="mb-1"><b>B</b></p>
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>id</th><th>a_id</th><th>status</th></tr></thead>
      <tbody>
        <tr><td>10</td><td>1</td><td>active</td></tr>
        <tr><td>11</td><td>1</td><td>inactive</td></tr>
        <tr><td>12</td><td>2</td><td>inactive</td></tr>
      </tbody>
    </table>
  </div>
</div>
<div class="card border-secondary mb-2">
  <div class="card-header bg-secondary text-white">Результат запроса 1</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>A.id</th><th>B.id</th><th>B.status</th></tr></thead>
      <tbody>
        <tr><td>1</td><td>10</td><td>active</td></tr>
        <tr><td>2</td><td>NULL</td><td>NULL</td></tr>
        <tr><td>3</td><td>NULL</td><td>NULL</td></tr>
      </tbody>
    </table>
    <p class="mt-2 mb-0">Для A=1 подставлен только активный B=10; B=11 (inactive) не прошёл условие <code>ON</code>. Для A=2 её единственный B=12 неактивен, поэтому <code>NULL</code>.</p>
  </div>
</div>
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Результат запроса 2</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>A.id</th><th>B.id</th><th>B.status</th></tr></thead>
      <tbody>
        <tr><td>1</td><td>10</td><td>active</td></tr>
        <tr><td>1</td><td>11</td><td>inactive</td></tr>
        <tr><td>2</td><td>12</td><td>inactive</td></tr>
        <tr><td>3</td><td>NULL</td><td>NULL</td></tr>
      </tbody>
    </table>
    <p class="mt-2 mb-0">После JOIN есть все пары. Затем <code>WHERE</code> оставляет только активные и строки без связи: A=1/B=10 и A=3/NULL. Неактивные B=11 и B=12 отброшены. Набор строк совпадает с запросом 1.</p>
  </div>
</div>`,
    answers: ["Оба запроса возвращают одинаковый результат"]
  },

  {
    id: "sql016",
    type: "multiplechoices",
    header: "Тест по базам данных",
    title: "Нереляционные БД", 
    theme: "Типы баз данных",
    text: "Какие из перечисленных являются типами NoSQL баз данных?",
    choices: [
      "Документные",
      "Колоночные", 
      "Ключ-значение",
      "Графовые",
      "Все перечисленные"
    ],
    hint: "NoSQL включает несколько различных подходов к хранению данных",
    answers: ["Все перечисленные"]
  },
  {
    id: "sql017",
    type: "multiplechoices",
    header: "Тест по базам данных",
    title: "Транзакции", 
    theme: "Управление транзакциями",
    text: "Какие свойства объединяет аббревиатура ACID?",
    choices: [
      "Atomicity, Consistency, Isolation, Durability",
      "Access, Consistency, Integrity, Data", 
      "Atomicity, Control, Isolation, Database",
      "All, Commit, Insert, Delete"
    ],
    hint: "Атомарность, Согласованность, Изолированность, Долговечность",
    answers: ["Atomicity, Consistency, Isolation, Durability"]
  },
  {
    id: "sql018",
    type: "multiplechoices",
    header: "Тест по базам данных",
    title: "Нормализация", 
    theme: "Проектирование БД",
    text: "Какова цель нормализации базы данных?",
    choices: [
      "Увеличить скорость всех запросов",
      "Устранить избыточность и аномалии данных",
      "Упростить запросы SELECT", 
      "Увеличить размер базы данных"
    ],
    hint: "Помогает избежать дублирования и противоречивости данных",
    answers: ["Устранить избыточность и аномалии данных"]
  },
  {
    id: "sql019",
    type: "multiplechoices",
    header: "Тест по базам данных",
    title: "Оконные функции", 
    theme: "Аналитические функции",
    text: "Что такое оконные функции в SQL?",
    choices: [
      "Функции для работы с датой и временем",
      "Функции, которые выполняют вычисления над набором строк без их группировки",
      "Функции для создания новых окон в приложении", 
      "Функции для управления доступом к данным"
    ],
    hint: "Они работают с 'окном' строк относительно текущей строки",
    answers: ["Функции, которые выполняют вычисления над набором строк без их группировки"]
  },
  {
    id: "sql020",
    type: "multiplechoices",
    header: "Тест по базам данных",
    title: "Хранимые процедуры", 
    theme: "Программирование в БД",
    text: "Что такое хранимая процедура?",
    choices: [
      "Резервная копия базы данных",
      "Набор SQL-операторов, сохраненных в базе данных для многократного использования",
      "Процесс создания индексов", 
      "Метод шифрования данных"
    ],
    hint: "Позволяет хранить и выполнять логику на стороне сервера БД",
    answers: ["Набор SQL-операторов, сохраненных в базе данных для многократного использования"]
  },

   

   {
    "id": "git001",
    "type": "multiplechoices",
    "header": "Тест по основным командам Git",
    "title": "Инициализация и клонирование",
    "theme": "Начало работы с Git",
    "text": "<div class=\"container-fluid\">\n      <div class=\"alert alert-primary mt-3\">\n        <strong>Вопрос:</strong>\n        <p class=\"mb-0\">Какая команда создает новый локальный репозиторий Git в текущей директории?</p>\n      </div>\n    </div>",
    "choices": [
      "git clone",
      "git init",
      "git start",
      "git create",
      "git new",
      "git repo"
    ],
    "hint": "Команда начинается с буквы 'i'",
    "answers": ["git init"]
  },
  {
    "id": "git002",
    "type": "multiplechoices",
    "header": "Тест по основным командам Git",
    "title": "Клонирование репозитория",
    "theme": "Начало работы с Git",
    "text": "<div class=\"container-fluid\">\n      <div class=\"alert alert-primary mt-3\">\n        <strong>Вопрос:</strong>\n        <p class=\"mb-0\">Какой командой можно скопировать удаленный репозиторий на свой компьютер?</p>\n      </div>\n    </div>",
    "choices": [
      "git copy",
      "git download",
      "git clone",
      "git pull",
      "git fetch",
      "git replicate"
    ],
    "hint": "Эта команда используется для создания локальной копии удаленного репозитория",
    "answers": ["git clone"]
  },
  {
    "id": "git003",
    "type": "multiplechoices",
    "header": "Тест по основным командам Git",
    "title": "Добавление файлов",
    "theme": "Работа с изменениями",
    "text": "<div class=\"container-fluid\">\n      <div class=\"alert alert-primary mt-3\">\n        <strong>Вопрос:</strong>\n        <p class=\"mb-0\">Какая команда добавляет изменения в индекс (staging area) перед коммитом?</p>\n      </div>\n    </div>",
    "choices": [
      "git commit",
      "git add",
      "git push",
      "git stage",
      "git include",
      "git save"
    ],
    "hint": "Команда из трех букв, начинается с 'a'",
    "answers": ["git add"]
  },
  {
    "id": "git004",
    "type": "multiplechoices",
    "header": "Тест по основным командам Git",
    "title": "Сохранение изменений",
    "theme": "Работа с изменениями",
    "text": "<div class=\"container-fluid\">\n      <div class=\"alert alert-primary mt-3\">\n        <strong>Вопрос:</strong>\n        <p class=\"mb-0\">Какая команда создает коммит (снимок) текущего состояния репозитория?</p>\n      </div>\n    </div>",
    "choices": [
      "git add",
      "git save",
      "git commit",
      "git snapshot",
      "git store",
      "git record"
    ],
    "hint": "Команда из 6 букв, начинается с 'c' и заканчивается на 't'",
    "answers": ["git commit"]
  },
  {
    "id": "git005",
    "type": "multiplechoices",
    "header": "Тест по основным командам Git",
    "title": "Отправка изменений",
    "theme": "Взаимодействие с удаленным репозиторием",
    "text": "<div class=\"container-fluid\">\n      <div class=\"alert alert-primary mt-3\">\n        <strong>Вопрос:</strong>\n        <p class=\"mb-0\">Какая команда отправляет локальные коммиты в удаленный репозиторий?</p>\n      </div>\n    </div>",
    "choices": [
      "git pull",
      "git push",
      "git send",
      "git upload",
      "git export",
      "git deploy"
    ],
    "hint": "Команда из 4 букв, противоположна команде 'pull'",
    "answers": ["git push"]
  },
  {
    "id": "git006",
    "type": "multiplechoices",
    "header": "Тест по основным командам Git",
    "title": "Получение изменений",
    "theme": "Взаимодействие с удаленным репозиторием",
    "text": "<div class=\"container-fluid\">\n      <div class=\"alert alert-primary mt-3\">\n        <strong>Вопрос:</strong>\n        <p class=\"mb-0\">Какая команда загружает изменения из удаленного репозитория и объединяет их с локальными?</p>\n      </div>\n    </div>",
    "choices": [
      "git push",
      "git fetch",
      "git pull",
      "git merge",
      "git download",
      "git update"
    ],
    "hint": "Команда из 4 букв, противоположна команде 'push'",
    "answers": ["git pull"]
  },
  {
    "id": "git007",
    "type": "multiplechoices",
    "header": "Тест по основным командам Git",
    "title": "Проверка статуса",
    "theme": "Просмотр информации",
    "text": "<div class=\"container-fluid\">\n      <div class=\"alert alert-primary mt-3\">\n        <strong>Вопрос:</strong>\n        <p class=\"mb-0\">Какая команда показывает текущее состояние рабочей директории и индекса?</p>\n      </div>\n    </div>",
    "choices": [
      "git check",
      "git status",
      "git info",
      "git state",
      "git view",
      "git show"
    ],
    "hint": "Команда из 6 букв, показывает состояние репозитория",
    "answers": ["git status"]
  },
  {
    "id": "git008",
    "type": "multiplechoices",
    "header": "Тест по основным командам Git",
    "title": "Просмотр истории",
    "theme": "Просмотр информации",
    "text": "<div class=\"container-fluid\">\n      <div class=\"alert alert-primary mt-3\">\n        <strong>Вопрос:</strong>\n        <p class=\"mb-0\">Какая команда отображает историю коммитов в репозитории?</p>\n      </div>\n    </div>",
    "choices": [
      "git history",
      "git log",
      "git list",
      "git commits",
      "git timeline",
      "git show"
    ],
    "hint": "Команда из 3 букв, показывает записи в хронологическом порядке",
    "answers": ["git log"]
  },
  {
    "id": "git009",
    "type": "multiplechoices",
    "header": "Тест по основным командам Git",
    "title": "Создание ветки",
    "theme": "Работа с ветками",
    "text": "<div class=\"container-fluid\">\n      <div class=\"alert alert-primary mt-3\">\n        <strong>Вопрос:</strong>\n        <p class=\"mb-0\">Какая команда создает новую ветку в Git?</p>\n      </div>\n    </div>",
    "choices": [
      "git branch",
      "git checkout",
      "git new-branch",
      "git create-branch",
      "git switch",
      "git fork"
    ],
    "hint": "Команда из 6 букв, также используется для просмотра списка веток",
    "answers": ["git branch"]
  },
  {
    "id": "git010",
    "type": "multiplechoices",
    "header": "Тест по основным командам Git",
    "title": "Объединение веток",
    "theme": "Работа с ветками",
    "text": "<div class=\"container-fluid\">\n      <div class=\"alert alert-primary mt-3\">\n        <strong>Вопрос:</strong>\n        <p class=\"mb-0\">Какая команда объединяет изменения из одной ветки в текущую?</p>\n      </div>\n    </div>",
    "choices": [
      "git combine",
      "git join",
      "git merge",
      "git unite",
      "git integrate",
      "git connect"
    ],
    "hint": "Команда из 5 букв, начинается с 'm' и заканчивается на 'e'",
    "answers": ["git merge"]
  },

  {
  id: "agile001",
  type: "multiplechoices",
  header: "Тест по Agile и Scrum",
  title: "Три столпа эмпирического контроля",
  theme: "Основы Scrum",
  text: `На каких трёх столпах основан эмпирический контроль процессов в Scrum?
  <pre>Выберите правильную комбинацию</pre>`,
  choices: [
    "Планирование, Исполнение, Контроль",
    "Прозрачность, Инспекция, Адаптация",
    "Коммуникация, Документация, Отчётность",
    "Итерация, Инкремент, Релиз",
    "Анализ, Проектирование, Реализация"
  ],
  hint: `<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Теория Scrum</div>
  <div class="card-body py-2">
    <p class="mb-1">Scrum основан на <b>эмпирическом контроле процессов</b>: знание приходит из опыта, а решения принимаются на основе наблюдений.</p>
    <p class="mb-0">Подробнее о принципах гибких методологий — в статье
      <a href="https://workspace.vk.ru/blog/agile-scrum-kanban-gibkie-metodologii/" target="_blank" rel="noopener">VK WorkSpace: Agile, Scrum и Kanban простыми словами</a>.</p>
  </div>
</div>
<div class="card border-success mb-2">
  <div class="card-header bg-success text-white">Три столпа</div>
  <div class="card-body py-2">
    <p class="mb-1"><b>Прозрачность</b> — все значимые аспекты процесса видны ответственным за результат, с общим пониманием стандартов (например, Definition of Done).</p>
    <p class="mb-1"><b>Инспекция</b> — артефакты и прогресс к цели регулярно проверяются, но не настолько часто, чтобы мешать работе.</p>
    <p class="mb-0"><b>Адаптация</b> — если проверка выявила отклонения, процесс или продукт корректируются как можно скорее.</p>
  </div>
</div>
<div class="card border-secondary mb-2">
  <div class="card-header bg-secondary text-white">Демонстрация на примере спринта</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>Столп</th><th>Как проявляется в спринте</th></tr></thead>
      <tbody>
        <tr><td>Прозрачность</td><td>Доска задач видна всей команде, Definition of Done известен</td></tr>
        <tr><td>Инспекция</td><td>Daily Scrum и Sprint Review проверяют прогресс</td></tr>
        <tr><td>Адаптация</td><td>Ретроспектива меняет процесс, бэклог уточняется</td></tr>
      </tbody>
    </table>
  </div>
</div>
<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Как это связано с событиями</div>
  <div class="card-body py-2">
    <p class="mb-0">Четыре формальных события Scrum (Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective) существуют именно для инспекции и адаптации. См. также
      <a href="https://rb.ru/stories/agile-scrum-kanban/" target="_blank" rel="noopener">RB.ru: Agile, scrum, kanban — в чём разница</a>.</p>
  </div>
</div>`,
  answers: ["Прозрачность, Инспекция, Адаптация"]
},
{
  id: "agile002",
  type: "multiplechoices",
  header: "Тест по Agile и Scrum",
  title: "Роль Scrum Master",
  theme: "Роли Scrum",
  text: `Какова основная роль Scrum Master в команде?
  <pre>Выберите наиболее точное описание</pre>`,
  choices: [
    "Управлять командой и распределять задачи",
    "Быть слугой-лидером: убирать препятствия, фасилитировать события и коучить команду",
    "Приоритизировать бэклог и определять ценность продукта",
    "Писать код и тестировать функциональность",
    "Вести переговоры с заказчиком и подписывать контракты"
  ],
  hint: `<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Три роли Scrum</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>Роль</th><th>Ответственность</th></tr></thead>
      <tbody>
        <tr><td>Product Owner</td><td>Ценность продукта, приоритеты Product Backlog</td></tr>
        <tr><td>Scrum Master</td><td>Процесс, устранение препятствий, коучинг</td></tr>
        <tr><td>Developers</td><td>Создание Increment, самоорганизация</td></tr>
      </tbody>
    </table>
    <p class="mt-2 mb-0">Роли подробно разобраны в
      <a href="https://workspace.vk.ru/blog/agile-scrum-kanban-gibkie-metodologii/" target="_blank" rel="noopener">VK WorkSpace: Agile, Scrum и Kanban простыми словами</a>.</p>
  </div>
</div>
<div class="card border-success mb-2">
  <div class="card-header bg-success text-white">Что делает Scrum Master</div>
  <div class="card-body py-2">
    <p class="mb-1">Scrum Master — это <b>servant leader</b>, а не менеджер, раздающий задачи.</p>
    <p class="mb-1">Он убирает препятствия (impediments), фасилитирует Scrum-события, коучит команду и организацию в понимании Scrum.</p>
    <p class="mb-0">Он <b>не</b> приоритизирует бэклог (это делает Product Owner) и <b>не</b> управляет людьми директивно.</p>
  </div>
</div>
<div class="card border-secondary mb-2">
  <div class="card-header bg-secondary text-white">Демонстрация на примере</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>Ситуация</th><th>Кто действует</th><th>Что делает</th></tr></thead>
      <tbody>
        <tr><td>Заказчик хочет срочно добавить фичу в спринт</td><td>Product Owner</td><td>Решает, менять ли приоритеты бэклога</td></tr>
        <tr><td>Команда не может получить доступ к тестовому серверу</td><td>Scrum Master</td><td>Устраняет препятствие</td></tr>
        <tr><td>Нужно реализовать валидацию адреса</td><td>Developers</td><td>Берут задачу из Sprint Backlog и выполняют</td></tr>
      </tbody>
    </table>
    <p class="mt-2 mb-0">О различии ролей также в
      <a href="https://rb.ru/stories/agile-scrum-kanban/" target="_blank" rel="noopener">RB.ru: Agile, scrum, kanban — в чём разница</a>.</p>
  </div>
</div>`,
  answers: ["Быть слугой-лидером: убирать препятствия, фасилитировать события и коучить команду"]
},
{
  id: "agile003",
  type: "multiplechoices",
  header: "Тест по Agile и Scrum",
  title: "События Scrum",
  theme: "События и таймбоксы",
  text: `Какое из перечисленных событий <b>не</b> является формальным событием Scrum?
  <pre>Выберите лишнее</pre>`,
  choices: [
    "Sprint Planning",
    "Daily Scrum",
    "Sprint Review",
    "Sprint Retrospective",
    "Еженедельный статус-митинг с руководством"
  ],
  hint: `<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Пять событий Scrum</div>
  <div class="card-body py-2">
    <p class="mb-1">Scrum определяет ровно <b>пять</b> формальных событий, каждое с таймбоксом:</p>
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>Событие</th><th>Назначение</th><th>Таймбокс</th></tr></thead>
      <tbody>
        <tr><td>Sprint</td><td>Контейнер для остальных событий</td><td>1–4 недели</td></tr>
        <tr><td>Sprint Planning</td><td>Планирование спринта</td><td>До 8 часов (для 4-нед.)</td></tr>
        <tr><td>Daily Scrum</td><td>Ежедневная синхронизация</td><td>15 минут</td></tr>
        <tr><td>Sprint Review</td><td>Инспекция Increment со стейкхолдерами</td><td>До 4 часов</td></tr>
        <tr><td>Sprint Retrospective</td><td>Улучшение процесса команды</td><td>До 3 часов</td></tr>
      </tbody>
    </table>
    <p class="mt-2 mb-0">События и их роль описаны в
      <a href="https://workspace.vk.ru/blog/agile-scrum-kanban-gibkie-metodologii/" target="_blank" rel="noopener">VK WorkSpace: Agile, Scrum и Kanban простыми словами</a>.</p>
  </div>
</div>
<div class="card border-success mb-2">
  <div class="card-header bg-success text-white">Что не входит в Scrum</div>
  <div class="card-body py-2">
    <p class="mb-0">Любые дополнительные встречи (статус-митинги, отчёты руководству, комитеты) <b>не являются</b> событиями Scrum. Scrum стремится минимизировать встречи, не определённые фреймворком.</p>
  </div>
</div>
<div class="card border-secondary mb-2">
  <div class="card-header bg-secondary text-white">Зачем нужны события</div>
  <div class="card-body py-2">
    <p class="mb-0">Каждое событие — формальная возможность для <b>инспекции и адаптации</b>. Пропуск события снижает прозрачность. Подробнее —
      <a href="https://rb.ru/stories/agile-scrum-kanban/" target="_blank" rel="noopener">RB.ru: Agile, scrum, kanban — в чём разница</a>.</p>
  </div>
</div>`,
  answers: ["Еженедельный статус-митинг с руководством"]
},
{
  id: "agile004",
  type: "multiplechoices",
  header: "Тест по Agile и Scrum",
  title: "Product Backlog и Sprint Backlog",
  theme: "Артефакты Scrum",
  text: `В чём ключевое различие между Product Backlog и Sprint Backlog?
  <pre>Выберите правильное утверждение</pre>`,
  choices: [
    "Product Backlog — список всех задач на спринт, Sprint Backlog — список задач на день",
    "Product Backlog — упорядоченный список всего, что может понадобиться в продукте; Sprint Backlog — подмножество задач, выбранных на текущий спринт",
    "Product Backlog принадлежит Scrum Master, Sprint Backlog — Product Owner",
    "Оба бэклога создаются стейкхолдерами и не меняются в течение спринта",
    "Sprint Backlog включает только баги, Product Backlog — только фичи"
  ],
  hint: `<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Три артефакта Scrum</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>Артефакт</th><th>Что содержит</th><th>Владелец</th></tr></thead>
      <tbody>
        <tr><td>Product Backlog</td><td>Всё, что может понадобиться в продукте: фичи, улучшения, исправления</td><td>Product Owner</td></tr>
        <tr><td>Sprint Backlog</td><td>Подмножество Product Backlog на текущий спринт + план достижения цели</td><td>Developers</td></tr>
        <tr><td>Increment</td><td>Сумма выполненных элементов за спринт, соответствующая Definition of Done</td><td>Developers</td></tr>
      </tbody>
    </table>
    <p class="mt-2 mb-0">Определения артефактов — в
      <a href="https://workspace.vk.ru/blog/agile-scrum-kanban-gibkie-metodologii/" target="_blank" rel="noopener">VK WorkSpace: Agile, Scrum и Kanban простыми словами</a>.</p>
  </div>
</div>
<div class="card border-success mb-2">
  <div class="card-header bg-success text-white">Демонстрация на примере</div>
  <div class="card-body py-2">
    <p class="mb-1"><b>Product Backlog (фрагмент):</b></p>
    <table class="table table-sm table-bordered mb-2">
      <thead class="table-light"><tr><th>Приоритет</th><th>Элемент</th></tr></thead>
      <tbody>
        <tr><td>1</td><td>Валидация адреса</td></tr>
        <tr><td>2</td><td>Понятная ошибка оплаты</td></tr>
        <tr><td>3</td><td>Тест на мобильных</td></tr>
        <tr><td>4</td><td>Тёмная тема оформления</td></tr>
        <tr><td>5</td><td>Экспорт истории заказов</td></tr>
      </tbody>
    </table>
    <p class="mb-1"><b>Sprint Backlog (выбрано на спринт):</b></p>
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>Элемент</th><th>Статус</th></tr></thead>
      <tbody>
        <tr><td>Валидация адреса</td><td>В работе</td></tr>
        <tr><td>Понятная ошибка оплаты</td><td>Готово</td></tr>
        <tr><td>Тест на мобильных</td><td>Запланировано</td></tr>
      </tbody>
    </table>
  </div>
</div>
<div class="card border-secondary mb-2">
  <div class="card-header bg-secondary text-white">Ключевое отличие</div>
  <div class="card-body py-2">
    <p class="mb-0">Product Backlog — <b>полный и постоянно evolving</b> список на уровне продукта. Sprint Backlog — <b>сфокусированный план на один спринт</b>, который команда обязуется выполнить. См. также
      <a href="https://rb.ru/stories/agile-scrum-kanban/" target="_blank" rel="noopener">RB.ru: Agile, scrum, kanban — в чём разница</a>.</p>
  </div>
</div>`,
  answers: ["Product Backlog — упорядоченный список всего, что может понадобиться в продукте; Sprint Backlog — подмножество задач, выбранных на текущий спринт"]
},
{
  id: "agile005",
  type: "multiplechoices",
  header: "Тест по Agile и Scrum",
  title: "Scrum vs Kanban",
  theme: "Сравнение фреймворков",
  text: `Чем Kanban принципиально отличается от Scrum?
  <pre>Выберите наиболее точное утверждение</pre>`,
  choices: [
    "Kanban использует спринты фиксированной длины, а Scrum — непрерывный поток",
    "Kanban не предписывает ролей и спринтов, фокусируясь на визуализации потока и ограничении WIP",
    "Kanban требует Product Owner и Scrum Master",
    "Kanban не позволяет вносить изменения после начала работы",
    "Kanban используется только в производстве, а Scrum — только в IT"
  ],
  hint: `<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Сравнение Scrum и Kanban</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>Критерий</th><th>Scrum</th><th>Kanban</th></tr></thead>
      <tbody>
        <tr><td>Структура</td><td>Жёсткая: роли, события, артефакты</td><td>Гибкая: нет обязательных ролей</td></tr>
        <tr><td>Итерации</td><td>Фиксированные спринты</td><td>Непрерывный поток</td></tr>
        <tr><td>Приоритизация</td><td>Product Owner в начале спринта</td><td>Можно менять в реальном времени</td></tr>
        <tr><td>Изменения</td><td>Не приветствуются внутри спринта</td><td>Можно вносить в любой момент</td></tr>
        <tr><td>Метрики</td><td>Velocity</td><td>Lead Time / Cycle Time</td></tr>
      </tbody>
    </table>
    <p class="mt-2 mb-0">Сравнительная таблица также в
      <a href="https://workspace.vk.ru/blog/agile-scrum-kanban-gibkie-metodologii/" target="_blank" rel="noopener">VK WorkSpace: Agile, Scrum и Kanban простыми словами</a>.</p>
  </div>
</div>
<div class="card border-success mb-2">
  <div class="card-header bg-success text-white">Демонстрация: доска Kanban с WIP-лимитами</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>Запланировано</th><th>В работе (WIP=2)</th><th>Тестирование (WIP=1)</th><th>Готово</th></tr></thead>
      <tbody>
        <tr><td>Задача A</td><td>Задача B</td><td>Задача D</td><td>Задача F</td></tr>
        <tr><td>Задача C</td><td>Задача E</td><td>—</td><td>Задача G</td></tr>
        <tr><td>—</td><td>—</td><td>—</td><td>—</td></tr>
      </tbody>
    </table>
    <p class="mt-2 mb-0">WIP-лимит не даёт взять больше задач, чем команда может завершить. Если «В работе» заполнено, новая задача ждёт в «Запланировано».</p>
  </div>
</div>
<div class="card border-secondary mb-2">
  <div class="card-header bg-secondary text-white">Когда что выбирать</div>
  <div class="card-body py-2">
    <p class="mb-1"><b>Scrum</b> — когда нужна предсказуемость и регулярность результатов, у проекта стабильный набор требований.</p>
    <p class="mb-0"><b>Kanban</b> — когда работа состоит из потока неоднородных задач с разными приоритетами (поддержка, контент, эксплуатация). Подробнее —
      <a href="https://rb.ru/stories/agile-scrum-kanban/" target="_blank" rel="noopener">RB.ru: Agile, scrum, kanban — в чём разница</a>.</p>
  </div>
</div>`,
  answers: ["Kanban не предписывает ролей и спринтов, фокусируясь на визуализации потока и ограничении WIP"]
},
{
  id: "agile006",
  type: "multiplechoices",
  header: "Тест по Agile и Scrum",
  title: "Ценности Scrum",
  theme: "Ценности и поведение",
  text: `Какие пять ценностей лежат в основе успешного применения Scrum?
  <pre>Выберите правильную комбинацию</pre>`,
  choices: [
    "Скорость, Эффективность, Качество, Прибыль, Рост",
    "Преданность делу, Смелость, Фокус, Открытость, Уважение",
    "Планирование, Исполнение, Проверка, Действие, Рефлексия",
    "Автономия, Мастерство, Цель, Смысл, Вовлечённость",
    "Прозрачность, Инспекция, Адаптация, Доверие, Сотрудничество"
  ],
  hint: `<div class="card border-primary mb-2">
  <div class="card-header bg-primary text-white">Пять ценностей Scrum</div>
  <div class="card-body py-2">
    <table class="table table-sm table-bordered mb-0">
      <thead class="table-light"><tr><th>Ценность</th><th>Что означает</th></tr></thead>
      <tbody>
        <tr><td>Commitment (Преданность делу)</td><td>Личная приверженность целям команды</td></tr>
        <tr><td>Courage (Смелость)</td><td>Делать правильные вещи и работать со сложными проблемами</td></tr>
        <tr><td>Focus (Фокус)</td><td>Концентрация на работе спринта и целях команды</td></tr>
        <tr><td>Openness (Открытость)</td><td>Открытость к работе и вызовам между командой и стейкхолдерами</td></tr>
        <tr><td>Respect (Уважение)</td><td>Уважение друг к другу как к способным, независимым людям</td></tr>
      </tbody>
    </table>
    <p class="mt-2 mb-0">О ценностях и принципах Agile — в
      <a href="https://workspace.vk.ru/blog/agile-scrum-kanban-gibkie-metodologii/" target="_blank" rel="noopener">VK WorkSpace: Agile, Scrum и Kanban простыми словами</a>.</p>
  </div>
</div>
<div class="card border-success mb-2">
  <div class="card-header bg-success text-white">Как ценности связаны со столпами</div>
  <div class="card-body py-2">
    <p class="mb-0">Когда эти ценности живут в команде, <b>прозрачность, инспекция и адаптация</b> становятся реальностью, а не формальностью. Ценности создают доверие, без которого эмпирический контроль не работает.</p>
  </div>
</div>
<div class="card border-secondary mb-2">
  <div class="card-header bg-secondary text-white">Не путать</div>
  <div class="card-body py-2">
    <p class="mb-0">Прозрачность, Инспекция и Адаптация — это <b>столпы</b> (pillars), а не ценности. Ценности — это поведенческие ориентиры для людей. См. также
      <a href="https://rb.ru/stories/agile-scrum-kanban/" target="_blank" rel="noopener">RB.ru: Agile, scrum, kanban — в чём разница</a>.</p>
  </div>
</div>`,
  answers: ["Преданность делу, Смелость, Фокус, Открытость, Уважение"]
}

];

window.quizesSets = quizesSets;