# Ранок: сайт

Завантажуйте на хостинг вміст папки `ranok-site` (Netlify, Vercel, GitHub Pages).

```
index.html, privacy.html, 404.html   сторінки
page-template.html                   заготовка нової сторінки (не публікувати)
css/  js/  img/  video/              стилі, скрипти, фото, відео
robots.txt, sitemap.xml              для пошукових систем
favicon.svg, apple-touch-icon.png    заглушки, замінити на логотип
```

## Перед публікацією
1. Коли купите власний домен, скрізь замініть `teal-dieffenbachia-6a0840.netlify.app` на нього: canonical, og:url, og:image у всіх сторінках, `sitemap.xml`, `robots.txt`.
2. Замініть демонстраційні дані на справжні: телефон, адреса, години, ціни, Instagram, Facebook (шукайте `TODO` у файлах).
3. Вставте адресу Google Apps Script у `window.ORDER_URL` в `index.html` (скрипт у файлі `google-apps-script.gs`, він не входить до сайту).
4. Додайте коди аналітики там, де коментарі `GA4` і `Meta Pixel` у `<head>`. Подію заявки (`generate_lead`, `Lead`) уже підготовлено в `js/main.js`.
5. Папку `_originals` на хостинг не завантажуйте: там вихідні фото й відео.

## Нова сторінка
Скопіюйте `page-template.html`, змініть title, description, canonical, заголовок і текст, додайте сторінку в `sitemap.xml` і в меню.
