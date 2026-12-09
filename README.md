
  # jomi

  This is a code bundle for jomi. The original project is available at https://www.figma.com/design/dJaNaxaohMjJYXnx4OBdoB/jomi.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.
  
## Настройка ИИ (JOMI AI)

1. Получи ключ Gemini: https://aistudio.google.com/app/apikey
2. Залей проект на Vercel (vercel.com → Add New → Project, или `npx vercel`).
3. В Vercel: Project → Settings → Environment Variables → добавь `GEMINI_API_KEY` с ключом.
4. Передеплой проект. Ученики и учителя смогут пользоваться ИИ без ввода ключа.

Для локальной проверки используй `npx vercel dev` (обычный `npm run dev` не запускает `/api/chat`).
