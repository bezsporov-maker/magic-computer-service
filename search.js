const pages = [
 ['apple','Ремонт Apple','эппл эпл айфон iphone ipad macbook imac макбук айпад'],
 ['laptops','Ремонт ноутбуков','ноутбук laptop ноут'],
 ['page-2','Ремонт компьютеров','пк компьютер компьютера pc'],
 ['phones','Ремонт телефонов','смартфон телефон телефона'],
 ['tablets','Ремонт планшетов','планшет планшета'],
 ['tv','Ремонт телевизоров','тв телевизор телевизора'],
 ['cleaning','Очистка загрязнений','чистка пыль пыли очистить'],
 ['page-24','Апгрейд компьютера','модернизация обновление комплектующие'],
 ['page-3','Программное обеспечение','по установка windows виндовс восстановление драйверов'],
 ['page-4','Настройка драйверов','драйвер драйверы установка'],
 ['page-5','Драйверы видеоустройств','видеокарта графика монитор'],
 ['page-6','Драйверы видеокарты NVIDIA','geforce видеокарта nvidia'],
 ['page-8','Компьютер не включается','неисправность проблема поломка диагностика'],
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
 const words=normalize(field.value).split(/\s+/).filter(Boolean);
 const matches=pages.filter(([,title,terms])=>words.every(word=>normalize(title+' '+terms).includes(word)));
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
field.addEventListener('input',show);show();
