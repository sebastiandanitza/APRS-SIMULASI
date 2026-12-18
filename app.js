const path = require('path');
const express = require('express');
const layouts = require('express-ejs-layouts');
const methodOverride = require('method-override');
const { sequelize, ProductionLine, RecoveryCase } = require('./models');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(layouts);
app.set('layout', 'layout');
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/', require('./routes'));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('error', { title: 'Error', message: 'Terjadi kesalahan pada server.' });
});

async function start() {
  await sequelize.sync();
  if ((await ProductionLine.count()) === 0) {
    const line = await ProductionLine.create({
      name: 'Lini Perakitan A', maxCapacity: 120, normalCost: 10000,
      overtimeCost: 15000, outsourceCost: 19000, outsourceCapacity: 60,
    });
    await RecoveryCase.create({
      title: 'Keterlambatan Order #001', cause: 'Kerusakan mesin conveyor',
      backlog: 1000, deadlineDays: 8, history: '82,88,85,93,97', ProductionLineId: line.id,
    });
  }
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Server berjalan di http://localhost:${port}`));
}

start().catch((e) => { console.error(e); process.exit(1); });
