const pages = [
 ['apple','Ремонт Apple','эппл эпл айфон iphone ipad macbook imac макбук айпад'],
 ['laptops','Ремонт ноутбуков','ноутбук ноутбука laptop ноут не включается не заряжается'],
 ['page-2','Ремонт компьютеров','пк компьютер компьютера pc'],
 ['phones','Ремонт телефонов','смартфон телефон телефона'],
 ['tablets','Ремонт планшетов','планшет планшета'],
 ['tv','Ремонт телевизоров','тв телевизор телевизора'],
 ['cleaning','Очистка загрязнений','чистка пыль пыли очистить забился пылью шумит вентилятор чистка компьютера ноутбука'],
 ['page-24','Апгрейд компьютера','модернизация обновление комплектующие тормозит ускорить компьютер медленно работает пк'],
 ['page-3','Программное обеспечение','по установка windows виндовс винда восстановление восстановить переустановка не загружается не запускается систему система'],
 ['page-4','Настройка драйверов','драйвер драйверы установка'],
 ['page-5','Драйверы видеоустройств','видеокарта графика монитор'],
 ['page-6','Драйверы видеокарты NVIDIA','geforce видеокарта nvidia'],
 ['page-8','Компьютер не включается','неисправность проблема поломка диагностика не включается пк не запускается компьютер'],
 ['page-9','Статус заявки','заказ проверить'],
 ['page-10','Вызвать мастера','вызов мастер выезд домой'],
 ['page-11','Оформление записи','запись заказ'],
 ['page-12','Районы обслуживания','округ москва районы'],
 ['page-13','Ремонт у метро','метро станции'],
 ['page-14','Ремонт в Подмосковье','подмосковье московская область'],
 ['page-16','Часто задаваемые вопросы','faq фак ответы'],
 ['page-17','Контакты','адрес телефон почта время работы'],
 ['page-18','Бонусы и акции','скидки бонус акция'],
 ['page-20','Портфолио','примеры работ кейсы'],
 ['index#reviews','Отзывы','отзывы клиентов мнения о ремонте'],
 ['page-21','История','история'],
 ['services','Услуги и цены','стоимость прайс каталог']
];
const field=document.querySelector('#q'),list=document.querySelector('#results'),statusLine=document.querySelector('#status');
const normalize=value=>value.toLocaleLowerCase('ru').replaceAll('ё','е').trim();
function show(){
 const words = normalize(field.value).match(/[а-яa-z0-9]+/gu) || [];
 const matches=pages.filter(([,title,terms])=>words.every(word=>normalize(title+' '+terms).includes(word)));
 document.querySelector("#no-matches").hidden = matches.length > 0;
 list.replaceChildren();
 for(const [path,title] of matches){
  const item=document.createElement('li'),link=document.createElement('a');
  const [page, section] = path.split('#');
  link.href = page + '.html' + (section ? '#' + section : '');
  link.textContent=title;item.append(link);list.append(item);
 }
 statusLine.textContent=!words.length?'Услуги и разделы':matches.length?'Найдено: '+matches.length:'Ничего не найдено. Попробуйте другое название.';
}
field.value=new URLSearchParams(location.search).get('q')||'';
field.addEventListener('input', () => {
 const url = new URL(location.href);
 if (field.value) url.searchParams.set('q', field.value);
 else url.searchParams.delete('q');
 history.replaceState(null, '', url);
 show();
});
show();
