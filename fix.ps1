$ErrorActionPreference = "Stop"

# ============ SCRIPT.JS ============
$scriptPath = "script.js"
$c = Get-Content $scriptPath -Raw -Encoding UTF8

$old1 = "review: 'Однажды мы нашли для нашей семьи отличного человека, которому доверили наших двойняшек... Михаил строит свои взаимоотношения с детьми не на подходе ""как пойдет"", а на основе обширного общения с родителями...',"
$new1 = "review: 'Однажды мы нашли для нашей семьи отличного человека, которому доверили наших двойняшек, а также очень хорошего собеседника и просто товарища. Михаил строит свои взаимоотношения с детьми не на подходе ""как пойдет"", а на основе обширного общения с родителями, чтобы заранее понять привычки ребенка, способности, возможные сложности и атмосферу семьи. Михаил очень классно планирует день с детьми, чтобы своевременно были приемы пищи, прогулки и интеллектуальные активности. Просмотр мультфильмов Михаил сводит к минимуму, что на мой взгляд очень позитивный факт и крайне редкий. Одним словом дети были всегда рады очень ему, и мы рады, что у нас появился такой классный человек, с которым ещё и пообщаться очень интересно! Честно говоря даже не знаю какие бы рекомендации или замечания я бы внесла)',"

if ($c.Contains($old1)) { $c = $c.Replace($old1, $new1); Write-Host "OK: twins.review" }
else { Write-Host "NOT FOUND: twins.review" }

$old2 = "review: 'Михаил помогает с ребенком 9 лет 2–3 раза в неделю. Сын быстро проявил расположение к Михаилу... Михаил уравновешенный, спокойно реагирует на капризы...',"
$new2 = "review: 'Михаил помогает с ребенком 9 лет 2–3 раза в неделю. Сын быстро проявил расположение к Михаилу, сейчас ждет дни, когда будет оставаться с Михаилом, любит проводить с ним время. Михаил всегда находит, как заинтересовать ребенка по его увлечениям, придумывает активности по интересам ребенка. Михаил уравновешенный, спокойно реагирует на капризы, проявления раздражения ребенка, помогает справится с конфликтными ситуациями, возникающими у ребенка при взаимодействии с другими детьми. Выполняет все бытовые поручения: покормить, помочь переодеться. Оставался с ребенком в период болезни: давал все необходимые лекарства и помогал в уходе.',"

if ($c.Contains($old2)) { $c = $c.Replace($old2, $new2); Write-Host "OK: adhd9.review" }
else { Write-Host "NOT FOUND: adhd9.review" }

$old3 = 'html += `<div class="modal-review-text"><p>«${data.review}»</p></div>`;'
$new3 = 'html += `<div class="modal-review-text open"><p>«${data.review}»</p></div>`;'

if ($c.Contains($old3)) { $c = $c.Replace($old3, $new3); Write-Host "OK: modal-review-text open" }
else { Write-Host "NOT FOUND: modal-review-text open" }

$old4 = "    if (textBlock) {
      textBlock.style.maxHeight = '0px';
    }
"
$new4 = ""

if ($c.Contains($old4)) { $c = $c.Replace($old4, $new4); Write-Host "OK: remove maxHeight 0px" }
else { Write-Host "NOT FOUND: maxHeight 0px block" }

$old5 = 'html += `<ul class="tags">${data.tags.map(t => `<li class="tag tag-green">${t}</li>`).join('''')}</ul>`;'
$new5 = 'const tagColors = ['"'"'tag-orange'"'"','"'"'tag-green'"'"','"'"'tag-cyan'"'"','"'"'tag-purple'"'"','"'"'tag-pink'"'"','"'"'tag-gold'"'"','"'"'tag-yellow'"'"','"'"'tag-blue'"'"','"'"'tag-teal'"'"','"'"'tag-access'"'"'];
  html += `<ul class="tags">${data.tags.map((t, i) => `<li class="tag ${tagColors[i % tagColors.length]}">${t}</li>`).join('''')}</ul>`;'

if ($c.Contains($old5)) { $c = $c.Replace($old5, $new5); Write-Host "OK: tagColors" }
else { Write-Host "NOT FOUND: tagColors" }

Set-Content -Path $scriptPath -Value $c -Encoding UTF8 -NoNewline

# ============ INDEX.HTML ============
$indexPath = "index.html"
$h = Get-Content $indexPath -Raw -Encoding UTF8

$h = $h.Replace("<h2>Кейсы из практики</h2>", "<h2>Опыт и кейсы из практики</h2>")
$h = $h.Replace("МИИТ, 2017", "Московский колледж транспорта РУТ (МИИТ), 2021")

Set-Content -Path $indexPath -Value $h -Encoding UTF8 -NoNewline
Write-Host "OK: index.html (заголовок + образование)"

# ============ STYLE.CSS ============
$stylePath = "style.css"
$s = Get-Content $stylePath -Raw -Encoding UTF8

$oldStyle = ".modal-review-text {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.4s ease;
}"
$newStyle = ".modal-review-text {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.4s ease;
  border-left: 3px solid var(--accent);
  padding-left: 14px;
  margin-top: 10px;
}"

if ($s.Contains($oldStyle)) { $s = $s.Replace($oldStyle, $newStyle); Write-Host "OK: style.css modal-review-text" }
else { Write-Host "NOT FOUND: style.css modal-review-text (возможно, уже есть)" }

Set-Content -Path $stylePath -Value $s -Encoding UTF8 -NoNewline

Write-Host ""
Write-Host "Готово. Обнови страницу (F5)."