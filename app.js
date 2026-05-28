const http = require('http');

const server = http.createServer((req, res) => {
  // اكتشاف لغة المتصفح
  const lang = req.headers['accept-language'] || 'en';
  
  let title = 'Welcome to Quantex';
  let message = 'The platform is running successfully!';

  // التحقق إذا كان المتصفح يفضل العربية
  if (lang.includes('ar')) {
    title = 'مرحباً بك في منصة Quantex';
    message = 'المنصة تعمل الآن بنجاح!';
  }

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end(`<h1>${title}</h1><p>${message}</p>`);
});

const PORT = process.env.PORT || 8080;
server.listen(PORT);
