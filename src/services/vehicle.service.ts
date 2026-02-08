import pool from '../config/database';
import { Vehicle } from '../models/vehicle.model';
import { FastifyInstance } from 'fastify';

async function getAllVehicles(): Promise<Vehicle[]> {
  try {
    const result = await pool.query<Vehicle>('SELECT * FROM vehicles');
    return result.rows;
  } catch (error) {
    console.error('Error fetching vehicles:', error);
    throw error;
  }
}

async function getVehicleById(id: string): Promise<Vehicle | null> {
  try {
    const result = await pool.query<Vehicle>('SELECT * FROM vehicles WHERE id = $1', [id]);
    return result.rows.length > 0 ? result.rows[0] : null;
  } catch (error) {
    console.error('Error fetching vehicle by ID:', error);
    throw error;
  }
}

async function createVehicle(vehicle: Vehicle): Promise<Vehicle> {
  try {
    const {
      id,
      brand,
      model,
      year,
      price,
      range_km,
      color,
      condition,
      battery_capacity_kWh,
      charging_speed_kW,
      seats,
      drivetrain,
      location,
      autopilot,
      kilometer_count,
      accidents,
      accident_description,
      images,
    } = vehicle;

    const result = await pool.query<Vehicle>(
      `
      INSERT INTO vehicles (id, brand, model, year, price, range_km, color, condition, battery_capacity_kWh, charging_speed_kW, seats, drivetrain, location, autopilot, kilometer_count, accidents, accident_description, images)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18)
      RETURNING *
    `,
      [
        id,
        brand,
        model,
        year,
        price,
        range_km,
        color,
        condition,
        battery_capacity_kWh,
        charging_speed_kW,
        seats,
        drivetrain,
        location,
        autopilot,
        kilometer_count,
        accidents,
        accident_description,
        images,
      ],
    );
    return result.rows[0];
  } catch (error) {
    console.error('Error creating vehicle:', error);
    throw error;
  }
}

async function updateVehicle(id: string, vehicle: Vehicle): Promise<Vehicle | null> {
  try {
    const {
      brand,
      model,
      year,
      price,
      range_km,
      color,
      condition,
      battery_capacity_kWh,
      charging_speed_kW,
      seats,
      drivetrain,
      location,
      autopilot,
      kilometer_count,
      accidents,
      accident_description,
      images,
    } = vehicle;

    const result = await pool.query<Vehicle>(
      `
      UPDATE vehicles
      SET brand = $2, model = $3, year = $4, price = $5, range_km = $6, color = $7, condition = $8, battery_capacity_kWh = $9, charging_speed_kW = $10, seats = $11, drivetrain = $12, location = $13, autopilot = $14, kilometer_count = $15, accidents = $16, accident_description = $17, images = $18
      WHERE id = $1
      RETURNING *
    `,
      [
        id,
        brand,
        model,
        year,
        price,
        range_km,
        color,
        condition,
        battery_capacity_kWh,
        charging_speed_kW,
        seats,
        drivetrain,
        location,
        autopilot,
        kilometer_count,
        accidents,
        accident_description,
        images,
      ],
    );

    return result.rows.length > 0 ? result.rows[0] : null;
  } catch (error) {
    console.error('Error updating vehicle:', error);
    throw error;
  }
}

async function deleteVehicle(id: string): Promise<boolean> {
  try {
    const result = await pool.query('DELETE FROM vehicles WHERE id = $1 RETURNING *', [id]);
    return result.rows.length > 0;
  } catch (error) {
    console.error('Error deleting vehicle:', error);
    throw error;
  }
}

export { getAllVehicles, getVehicleById, createVehicle, updateVehicle, deleteVehicle };