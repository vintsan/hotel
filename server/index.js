require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const path = require('path');
const chalk = require('chalk');

const authRoutes = require('./routes/auth.routes');
const roomsRoutes = require('./routes/rooms.routes');
const bookingsRoutes = require('./routes/bookings.routes');
const usersRoutes = require('./routes/users.routes');

const port = process.env.PORT || 4000;
const app = express();

app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRoutes);
app.use('/api/rooms', roomsRoutes);
app.use('/api/bookings', bookingsRoutes);
app.use('/api/users', usersRoutes);

app.use(express.static(path.resolve(__dirname, '..', 'client', 'build')));

app.get('*', (req, res) => {
  res.sendFile(path.resolve(__dirname, '..', 'client', 'build', 'index.html'));
});

mongoose
  .connect(process.env.MONGODB_CONNECTION_STRING).then(async () => {
    console.log(chalk.green('Подключено к MongoDB'));

    const Role = require('./models/Role');
    const User = require('./models/User');
    const Room = require('./models/Room');
    const bcrypt = require('bcrypt');

    const rolesCount = await Role.countDocuments();

    if (rolesCount === 0) {
      const adminRole = await Role.create({ name: 'Администратор' });
      const userRole = await Role.create({ name: 'Пользователь' });

      const adminHash = await bcrypt.hash('admin123', 10);
      await User.create({
        login: 'admin',
        password: adminHash,
        registered_at: new Date('2026-01-01T00:00:00.000Z'),
        role: adminRole._id,
      });

      await Room.create([
        {
          name: 'Стандарт одноместный',
          description: 'Уютный одноместный номер с необходимой мебелью. Идеально подходит для одного гостя.',
          price: 2500,
          category: 'Одноместный',
          maxGuests: 1,
          image_url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
          status: 'свободен',
        },
        {
          name: 'Стандарт двухместный',
          description: 'Просторный номер с двумя раздельными кроватями. Подходит для двоих гостей.',
          price: 3500,
          category: 'Двухместный',
          maxGuests: 2,
          image_url: 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800',
          status: 'свободен',
        },
        {
          name: 'Люкс премиум',
          description: 'Роскошный номер с гостиной зоной, большой кроватью и панорамным видом.',
          price: 6500,
          category: 'Люкс',
          maxGuests: 3,
          image_url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
          status: 'свободен',
        },
        {
          name: 'Эконом одноместный',
          description: 'Бюджетный вариант для одного гостя. Всё необходимое для комфортного проживания.',
          price: 1500,
          category: 'Одноместный',
          maxGuests: 1,
          image_url: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800',
          status: 'свободен',
        },
        {
          name: 'Люкс семейный',
          description: 'Большой номер с двумя комнатами. Подходит для семьи с детьми.',
          price: 7500,
          category: 'Люкс',
          maxGuests: 4,
          image_url: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800',
          status: 'свободен',
        },
        {
          name: 'Двухместный с видом на море',
          description: 'Прекрасный двухместный номер с окнами на море. Романтичная атмосфера.',
          price: 4500,
          category: 'Двухместный',
          maxGuests: 2,
          image_url: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
          status: 'свободен',
        },
      ]);

      console.log(chalk.green('База данных заполнена начальными данными'));
      console.log(chalk.yellow('Логин администратора: admin, пароль: admin123'));
    }

    app.listen(port, () => {
      console.log(chalk.green(`Сервер запущен на порту ${port}...`));
    });
  })
  .catch((error) => {
    console.log(chalk.red('Ошибка подключения к MongoDB:'), error.message);
  });
