/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
exports.shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
exports.up = pgm => {
    pgm.createTable('vehicles', {
      id: { type: 'VARCHAR(36)', primaryKey: true },
      brand: { type: 'VARCHAR(255)', notNull: true },
      model: { type: 'VARCHAR(255)', notNull: true },
      year: { type: 'INTEGER', notNull: true },
      price: { type: 'INTEGER', notNull: true },
      range_km: { type: 'INTEGER', notNull: true },
      color: { type: 'VARCHAR(255)', notNull: true },
      condition: { type: 'VARCHAR(255)', notNull: true },
      battery_capacity_kWh: { type: 'INTEGER', notNull: true },
      charging_speed_kW: { type: 'INTEGER', notNull: true },
      seats: { type: 'INTEGER', notNull: true },
      drivetrain: { type: 'VARCHAR(255)', notNull: true },
      location: { type: 'VARCHAR(255)', notNull: true },
      autopilot: { type: 'BOOLEAN', notNull: true },
      kilometer_count: { type: 'INTEGER', notNull: true },
      accidents: { type: 'BOOLEAN', notNull: true },
      accident_description: { type: 'TEXT' },
      images: { type: 'TEXT[]', notNull: true },
    });
  };
  
  exports.down = pgm => {
    pgm.dropTable('vehicles');
  };