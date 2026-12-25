// Открытая версия для проверки: базы заказов нет, готовые файлы сохраняются обычной загрузкой браузера.
window.claude = {
  use: async name => name === 'downloads' ? {
    save: async ({ filename, data }) => {
      const url = URL.createObjectURL(data instanceof Blob ? data : new Blob([data]));
      const a = Object.assign(document.createElement('a'), { href: url, download: filename });
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    },
  } : null,
};
