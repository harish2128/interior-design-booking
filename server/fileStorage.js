import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const STORAGE_DIR = path.resolve(__dirname, '../src/local-storage');

/**
 * Resolves full path to a local JSON file
 * @param {string} filename - Name of file (e.g. 'users.json')
 * @returns {string}
 */
export function getFilePath(filename) {
  return path.join(STORAGE_DIR, filename.endsWith('.json') ? filename : `${filename}.json`);
}

/**
 * Reads and parses JSON array from a physical file
 * @param {string} filename
 * @returns {Promise<Array>}
 */
export async function readData(filename) {
  const filePath = getFilePath(filename);
  try {
    const raw = await fs.readFile(filePath, 'utf-8');
    if (!raw.trim()) return [];
    return JSON.parse(raw);
  } catch (error) {
    if (error.code === 'ENOENT') {
      // If file does not exist, initialize with empty array
      await writeData(filename, []);
      return [];
    }
    console.error(`Error reading ${filename}:`, error);
    throw error;
  }
}

/**
 * Writes data formatted to a physical JSON file
 * @param {string} filename
 * @param {Array} data
 * @returns {Promise<void>}
 */
export async function writeData(filename, data) {
  const filePath = getFilePath(filename);
  const jsonContent = JSON.stringify(data, null, 2);
  await fs.writeFile(filePath, jsonContent, 'utf-8');
}

/**
 * Finds an item by ID
 * @param {string} filename
 * @param {string|number} id
 * @returns {Promise<Object|null>}
 */
export async function findById(filename, id) {
  const list = await readData(filename);
  return list.find((item) => String(item.id) === String(id) || (item.bookingId && String(item.bookingId) === String(id))) || null;
}

/**
 * Appends a new item into the JSON file
 * @param {string} filename
 * @param {Object} item
 * @returns {Promise<Object>}
 */
export async function addItem(filename, item) {
  const list = await readData(filename);
  list.push(item);
  await writeData(filename, list);
  return item;
}

/**
 * Updates an existing item in the JSON file
 * @param {string} filename
 * @param {string|number} id
 * @param {Object} updates
 * @returns {Promise<Object|null>}
 */
export async function updateById(filename, id, updates) {
  const list = await readData(filename);
  const index = list.findIndex(
    (item) => String(item.id) === String(id) || (item.bookingId && String(item.bookingId) === String(id))
  );

  if (index === -1) return null;

  // Preserve the original ID unless explicitly provided
  const updatedItem = {
    ...list[index],
    ...updates,
    id: list[index].id,
  };

  list[index] = updatedItem;
  await writeData(filename, list);
  return updatedItem;
}

/**
 * Deletes an item from the JSON file by ID
 * @param {string} filename
 * @param {string|number} id
 * @returns {Promise<boolean>}
 */
export async function deleteById(filename, id) {
  const list = await readData(filename);
  const initialLength = list.length;
  const filtered = list.filter(
    (item) => String(item.id) !== String(id) && (!item.bookingId || String(item.bookingId) !== String(id))
  );

  if (filtered.length === initialLength) {
    return false;
  }

  await writeData(filename, filtered);
  return true;
}
