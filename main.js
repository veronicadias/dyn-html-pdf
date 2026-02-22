const { generatePdf } = require('./index');
const fs = require('fs');
// const Handlebars = require('handlebars');
const imagenA = require('./logoFiscaliaLM');

// const html = `
//   <h1>Reporte</h1>
//   <p><strong>Fecha:</strong> 13/01/2026</p>
//   <p>Este PDF fue generado dinámicamente</p>
//   <img src="./logo.png" />
// `;
// const htmlCarta = fs.readFileSync('./carta.html', 'utf-8');
// console.log(htmlCarta);

// (async () => {
//   const pdfBuffer = await generatePdfFromHtml({
//     htmlCarta,
//     output: './reporte.pdf'
//   });

//   console.log('PDF generado:', pdfBuffer.length);
// })();
const Handlebars = require('handlebars');
// const { generatePdf } = require('./dynamic-html-pdf');

// 1. Leer template HTML
const htmlTemplate = fs.readFileSync('./cidi1.html', 'utf8');
// console.log("HTML Template:", htmlTemplate);

// 2. Compilar template
const template = Handlebars.compile(htmlTemplate);
// console.log("Template compiled:", template);

// 3. Datos reales
const html = template({
  fecha: '13/01/2026',
  imagen: imagenA,//fs.readFileSync(imagenA, 'base64'),
  object: {
    NOMBRE_ABOGADO: 'María González',
    NRO_LIQUIDACION: '12345',
    CONTRIBUYENTE: 'Juan Pérez',
    NRO_EXPEDIENTE: 'EXP-456',
    ORIGEN: 'DGR',
    PLAN_PAGO: '789',
    DESTINATARIO: 'Carlos López',
    DESTINATARIO_DNI: '20-12345678-9'
  }
});
// const stream = fs.createWriteStream('salida.pdf');
// 4. Generar PDF
(async () => {
  // console.log("Generating PDF with HTML:", html);
  await generatePdf({
    html,//stream,
    output: './nota-plan-pago.pdf'
  });

  console.log('PDF generado correctamente');
})();