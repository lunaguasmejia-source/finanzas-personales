'use strict';

module.exports = {
  async up(queryInterface) {
    const now = new Date();

    // Usa el primer usuario registrado
    const [usuarios] = await queryInterface.sequelize.query(
      'SELECT id FROM users ORDER BY id ASC LIMIT 1;'
    );
    if (!usuarios.length) {
      throw new Error('Primero registra un usuario (POST /api/auth/register)');
    }
    const userId = usuarios[0].id;

    const categorias = [
      { name: 'Salario', type: 'ingreso', monthlyLimit: null },
      { name: 'Alimentación', type: 'gasto', monthlyLimit: 500000 },
      { name: 'Transporte', type: 'gasto', monthlyLimit: 200000 },
      { name: 'Entretenimiento', type: 'gasto', monthlyLimit: 150000 },
      { name: 'Servicios', type: 'gasto', monthlyLimit: 300000 },
    ];

    // Crea cada categoría solo si no existe, y guarda su id
    const ids = {};
    for (const c of categorias) {
      const [existe] = await queryInterface.sequelize.query(
        'SELECT id FROM categories WHERE "userId" = :userId AND name = :name LIMIT 1;',
        { replacements: { userId, name: c.name } }
      );
      if (existe.length) {
        ids[c.name] = existe[0].id;
      } else {
        await queryInterface.bulkInsert('categories', [
          { ...c, userId, createdAt: now, updatedAt: now },
        ]);
        const [nueva] = await queryInterface.sequelize.query(
          'SELECT id FROM categories WHERE "userId" = :userId AND name = :name LIMIT 1;',
          { replacements: { userId, name: c.name } }
        );
        ids[c.name] = nueva[0].id;
      }
    }

    // Transacciones de diciembre de 2026
    // Alimentación supera su límite; Transporte queda en 85 %
    const t = (categoria, type, amount, description, date) => ({
      amount,
      description: `Demo: ${description}`,
      date,
      type,
      categoryId: ids[categoria],
      userId,
      createdAt: now,
      updatedAt: now,
    });

    await queryInterface.bulkInsert('transactions', [
      t('Salario', 'ingreso', 2500000, 'Salario diciembre', '2026-12-01'),
      t('Alimentación', 'gasto', 180000, 'Mercado', '2026-12-01'),
      t('Alimentación', 'gasto', 220000, 'Restaurantes', '2026-12-02'),
      t('Alimentación', 'gasto', 150000, 'Domicilios', '2026-12-03'),
      t('Transporte', 'gasto', 170000, 'Gasolina', '2026-12-02'),
      t('Entretenimiento', 'gasto', 60000, 'Cine', '2026-12-03'),
      t('Servicios', 'gasto', 120000, 'Internet', '2026-12-03'),
    ]);
  },

  async down(queryInterface) {
    // Borra solo las transacciones de demostración
    await queryInterface.sequelize.query(
      "DELETE FROM transactions WHERE description LIKE 'Demo:%';"
    );
  },
};