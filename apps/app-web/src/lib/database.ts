import initSqlJs from 'sql.js';
import { User, BusinessInfo } from '@/types';
import { SEED_USERS } from '@/data/seedData';

let db: any = null;
let SQL: any = null;

/**
 * Gerar hash SHA-256 de uma senha
 */
export async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return hashHex;
}

/**
 * Verificar se uma senha corresponde ao hash
 */
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  const passwordHash = await hashPassword(password);
  return passwordHash === hash;
}

/**
 * Inicializa o banco de dados SQL.js
 */
export async function initDatabase() {
  if (db) return db;

  SQL = await initSqlJs({
    locateFile: (file: string) => `/${file}`
  });
  db = new SQL.Database();

  // Criar tabelas
  createTables();

  // Popular com dados iniciais se estiver vazio
  await seedDatabase();

  return db;
}

/**
 * Popular banco com dados de teste
 */
async function seedDatabase() {
  if (!db) return;

  try {
    const result = db.exec('SELECT COUNT(*) FROM users');
    const count = result[0].values[0][0];

    if (count === 0) {
      console.log('🌱 Populando banco de dados com seed data...');
      for (const user of SEED_USERS) {
        await saveUser(user);
      }
      console.log('✅ Seed data inserido com sucesso!');
    }
  } catch (error) {
    console.error('❌ Erro ao popular banco:', error);
  }
}

/**
 * Criar estrutura das tabelas
 */
function createTables() {
  if (!db) return;

  // Tabela de Usuários
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      handle TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      avatar TEXT,
      followers INTEGER DEFAULT 0,
      following INTEGER DEFAULT 0,
      isVerified BOOLEAN DEFAULT false,
      isFollowing BOOLEAN DEFAULT false,
      friendshipStatus TEXT DEFAULT 'none',
      accountType TEXT DEFAULT 'user',
      bio TEXT,
      location TEXT,
      website TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Índice para busca rápida por email
  db.run(`CREATE INDEX IF NOT EXISTS idx_users_email ON users(email)`);

  // Tabela de Business Info
  db.run(`
    CREATE TABLE IF NOT EXISTS business_info (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL UNIQUE,
      businessName TEXT,
      businessCategory TEXT,
      contactEmail TEXT,
      contactPhone TEXT,
      bannerUrl TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )
  `);

  // Tabela de Serviços Oferecidos
  db.run(`
    CREATE TABLE IF NOT EXISTS services_offered (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      business_id TEXT NOT NULL,
      service_id TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (business_id) REFERENCES business_info(id)
    )
  `);

  // Tabela de Produtos Oferecidos
  db.run(`
    CREATE TABLE IF NOT EXISTS products_offered (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      business_id TEXT NOT NULL,
      product_name TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (business_id) REFERENCES business_info(id)
    )
  `);

  // Tabela de Galeria
  db.run(`
    CREATE TABLE IF NOT EXISTS gallery (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      business_id TEXT NOT NULL,
      image_url TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (business_id) REFERENCES business_info(id)
    )
  `);

  console.log('✅ Tabelas criadas com sucesso');
}

/**
 * Salvar usuário no banco
 */
export async function saveUser(user: User & { password?: string }) {
  if (!db) return null;

  try {
    const exists = db.exec(
      `SELECT id FROM users WHERE id = ?`,
      [user.id]
    );

    // Se senha foi fornecida, gerar hash
    let passwordHash = '';
    if (user.password) {
      passwordHash = await hashPassword(user.password);
    } else if (exists.length === 0) {
      // Se é novo usuário e não tem senha, usar senha padrão
      passwordHash = await hashPassword('senha123');
    }

    if (exists.length > 0) {
      // Atualizar
      const updateQuery = passwordHash
        ? `UPDATE users SET name = ?, handle = ?, email = ?, password_hash = ?, avatar = ?, followers = ?, following = ?, 
           isVerified = ?, isFollowing = ?, friendshipStatus = ?, accountType = ?, 
           bio = ?, location = ?, website = ?, updated_at = CURRENT_TIMESTAMP 
           WHERE id = ?`
        : `UPDATE users SET name = ?, handle = ?, email = ?, avatar = ?, followers = ?, following = ?, 
           isVerified = ?, isFollowing = ?, friendshipStatus = ?, accountType = ?, 
           bio = ?, location = ?, website = ?, updated_at = CURRENT_TIMESTAMP 
           WHERE id = ?`;

      const updateParams = passwordHash
        ? [
          user.name, user.handle, user.email, passwordHash, user.avatar, user.followers, user.following,
          user.isVerified ? 1 : 0, user.isFollowing ? 1 : 0, user.friendshipStatus,
          user.accountType, user.bio, user.location, user.website, user.id
        ]
        : [
          user.name, user.handle, user.email, user.avatar, user.followers, user.following,
          user.isVerified ? 1 : 0, user.isFollowing ? 1 : 0, user.friendshipStatus,
          user.accountType, user.bio, user.location, user.website, user.id
        ];

      db.run(updateQuery, updateParams);
    } else {
      // Inserir
      db.run(
        `INSERT INTO users (id, name, handle, email, password_hash, avatar, followers, following, isVerified, 
         isFollowing, friendshipStatus, accountType, bio, location, website)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          user.id, user.name, user.handle, user.email, passwordHash, user.avatar, user.followers, user.following,
          user.isVerified ? 1 : 0, user.isFollowing ? 1 : 0, user.friendshipStatus,
          user.accountType, user.bio, user.location, user.website
        ]
      );
    }

    // Salvar business info se for parceiro
    if (user.accountType === 'partner' && user.businessInfo) {
      saveBusinessInfo(user.id, user.businessInfo);
    }

    saveDatabase();
    return user;
  } catch (error) {
    console.error('❌ Erro ao salvar usuário:', error);
    return null;
  }
}

/**
 * Salvar Business Info
 */
export function saveBusinessInfo(userId: string, businessInfo: BusinessInfo) {
  if (!db) return null;

  try {
    const businessId = `business_${userId}`;

    // Verificar se já existe
    const exists = db.exec(`SELECT id FROM business_info WHERE user_id = ?`, [userId]);

    if (exists.length > 0) {
      // Atualizar
      db.run(
        `UPDATE business_info SET businessName = ?, businessCategory = ?, 
         contactEmail = ?, contactPhone = ?, bannerUrl = ?, updated_at = CURRENT_TIMESTAMP
         WHERE user_id = ?`,
        [
          businessInfo.businessName, businessInfo.businessCategory,
          businessInfo.contactEmail, businessInfo.contactPhone,
          businessInfo.bannerUrl, userId
        ]
      );
    } else {
      // Inserir
      db.run(
        `INSERT INTO business_info (id, user_id, businessName, businessCategory, 
         contactEmail, contactPhone, bannerUrl)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          businessId, userId, businessInfo.businessName, businessInfo.businessCategory,
          businessInfo.contactEmail, businessInfo.contactPhone, businessInfo.bannerUrl
        ]
      );
    }

    // Limpar serviços antigos e inserir novos
    if (businessInfo.servicesOffered && businessInfo.servicesOffered.length > 0) {
      db.run(`DELETE FROM services_offered WHERE business_id = ?`, [businessId]);

      for (const serviceId of businessInfo.servicesOffered) {
        db.run(
          `INSERT INTO services_offered (business_id, service_id) VALUES (?, ?)`,
          [businessId, serviceId]
        );
      }
    }

    // Limpar produtos antigos e inserir novos
    if (businessInfo.productsOffered && businessInfo.productsOffered.length > 0) {
      db.run(`DELETE FROM products_offered WHERE business_id = ?`, [businessId]);

      for (const product of businessInfo.productsOffered) {
        db.run(
          `INSERT INTO products_offered (business_id, product_name) VALUES (?, ?)`,
          [businessId, product]
        );
      }
    }

    // Limpar galeria antiga e inserir nova
    if (businessInfo.gallery && businessInfo.gallery.length > 0) {
      db.run(`DELETE FROM gallery WHERE business_id = ?`, [businessId]);

      for (const imageUrl of businessInfo.gallery) {
        db.run(
          `INSERT INTO gallery (business_id, image_url) VALUES (?, ?)`,
          [businessId, imageUrl]
        );
      }
    }

    saveDatabase();
    return businessInfo;
  } catch (error) {
    console.error('❌ Erro ao salvar business info:', error);
    return null;
  }
}

/**
 * Buscar usuário por ID
 */
export function getUser(userId: string): User | null {
  if (!db) return null;

  try {
    const result = db.exec(`SELECT * FROM users WHERE id = ?`, [userId]);
    if (result.length === 0) return null;

    const row = result[0].values[0];
    const businessInfo = getBusinessInfo(userId);

    return {
      id: String(row[0]),
      name: String(row[1]),
      handle: String(row[2]),
      email: String(row[3]),
      avatar: String(row[5]),
      followers: Number(row[6]),
      following: Number(row[7]),
      isVerified: Boolean(row[8]),
      isFollowing: Boolean(row[9]),
      friendshipStatus: String(row[10]) as any,
      accountType: String(row[11]) as any,
      bio: String(row[12]) || undefined,
      location: String(row[13]) || undefined,
      website: String(row[14]) || undefined,
      businessInfo: businessInfo || undefined,
    };
  } catch (error) {
    console.error('❌ Erro ao buscar usuário:', error);
    return null;
  }
}

/**
 * Buscar usuário por email (para login)
 */
export function getUserByEmail(email: string): (User & { passwordHash: string }) | null {
  if (!db) return null;

  try {
    const result = db.exec(`SELECT * FROM users WHERE email = ?`, [email]);
    if (result.length === 0) return null;

    const row = result[0].values[0];
    const businessInfo = getBusinessInfo(String(row[0]));

    return {
      id: String(row[0]),
      name: String(row[1]),
      handle: String(row[2]),
      email: String(row[3]),
      passwordHash: String(row[4]),
      avatar: String(row[5]),
      followers: Number(row[6]),
      following: Number(row[7]),
      isVerified: Boolean(row[8]),
      isFollowing: Boolean(row[9]),
      friendshipStatus: String(row[10]) as any,
      accountType: String(row[11]) as any,
      bio: String(row[12]) || undefined,
      location: String(row[13]) || undefined,
      website: String(row[14]) || undefined,
      businessInfo: businessInfo || undefined,
    };
  } catch (error) {
    console.error('❌ Erro ao buscar usuário por email:', error);
    return null;
  }
}

/**
 * Buscar Business Info
 */
export function getBusinessInfo(userId: string): BusinessInfo | null {
  if (!db) return null;

  try {
    const businessId = `business_${userId}`;
    const result = db.exec(`SELECT * FROM business_info WHERE user_id = ?`, [userId]);
    if (result.length === 0) return null;

    const row = result[0].values[0];

    // Buscar serviços
    const servicesResult = db.exec(
      `SELECT service_id FROM services_offered WHERE business_id = ?`,
      [businessId]
    );
    const servicesOffered = servicesResult.length > 0
      ? servicesResult[0].values.map((r: any) => String(r[0]))
      : [];

    // Buscar produtos
    const productsResult = db.exec(
      `SELECT product_name FROM products_offered WHERE business_id = ?`,
      [businessId]
    );
    const productsOffered = productsResult.length > 0
      ? productsResult[0].values.map((r: any) => String(r[0]))
      : [];

    // Buscar galeria
    const galleryResult = db.exec(
      `SELECT image_url FROM gallery WHERE business_id = ?`,
      [businessId]
    );
    const gallery = galleryResult.length > 0
      ? galleryResult[0].values.map((r: any) => String(r[0]))
      : [];

    return {
      businessName: String(row[2]) || undefined,
      businessCategory: String(row[3]) || undefined,
      servicesOffered,
      productsOffered,
      contactEmail: String(row[4]) || undefined,
      contactPhone: String(row[5]) || undefined,
      bannerUrl: String(row[6]) || undefined,
      gallery,
    };
  } catch (error) {
    console.error('❌ Erro ao buscar business info:', error);
    return null;
  }
}

/**
 * Buscar todos os usuários
 */
export function getAllUsers(): User[] {
  if (!db) return [];

  try {
    const result = db.exec(`SELECT id FROM users`);
    if (result.length === 0) return [];

    const users: User[] = [];
    for (const row of result[0].values) {
      const user = getUser(String(row[0]));
      if (user) users.push(user);
    }
    return users;
  } catch (error) {
    console.error('❌ Erro ao buscar usuários:', error);
    return [];
  }
}

/**
 * Deletar usuário
 */
export function deleteUser(userId: string) {
  if (!db) return false;

  try {
    const businessId = `business_${userId}`;
    db.run(`DELETE FROM gallery WHERE business_id = ?`, [businessId]);
    db.run(`DELETE FROM products_offered WHERE business_id = ?`, [businessId]);
    db.run(`DELETE FROM services_offered WHERE business_id = ?`, [businessId]);
    db.run(`DELETE FROM business_info WHERE user_id = ?`, [userId]);
    db.run(`DELETE FROM users WHERE id = ?`, [userId]);

    saveDatabase();
    return true;
  } catch (error) {
    console.error('❌ Erro ao deletar usuário:', error);
    return false;
  }
}

/**
 * Salvar banco de dados no localStorage
 */
function saveDatabase() {
  if (!db || !SQL) return;

  const data = db.export();
  const buffer = new Uint8Array(data);
  const binary = String.fromCharCode.apply(null, Array.from(buffer));
  const base64 = btoa(binary);
  localStorage.setItem('meuagitoDb', base64);
  console.log('💾 Banco de dados salvo');
}

/**
 * Carregar banco de dados do localStorage
 */
export async function loadDatabase() {
  const saved = localStorage.getItem('meuagitoDb');
  if (!saved) return;

  if (!SQL) {
    SQL = await initSqlJs();
  }

  try {
    const binary = atob(saved);
    const buffer = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      buffer[i] = binary.charCodeAt(i);
    }
    db = new SQL.Database(buffer);
    console.log('📖 Banco de dados carregado');
  } catch (error) {
    console.error('❌ Erro ao carregar banco:', error);
    // Se houver erro, cria novo banco
    db = new SQL.Database();
  }
}

/**
 * Exportar banco para JSON (para debug)
 */
export function exportDatabase() {
  if (!db) return null;

  const users = getAllUsers();
  return {
    users,
    exportedAt: new Date().toISOString(),
    totalUsers: users.length,
  };
}

/**
 * Limpar banco de dados
 */
export function clearDatabase() {
  if (!db) return;

  db.run(`DELETE FROM gallery`);
  db.run(`DELETE FROM products_offered`);
  db.run(`DELETE FROM services_offered`);
  db.run(`DELETE FROM business_info`);
  db.run(`DELETE FROM users`);

  saveDatabase();
  console.log('🗑️ Banco de dados limpo');
}