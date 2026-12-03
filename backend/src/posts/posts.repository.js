const COLUMNS = 'id, name, description, created_at';

function toPost(row) {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    createdAt: row.created_at,
  };
}

export function createPostsRepository(db) {
  return {
    async findAll() {
      const { rows } = await db.query(`SELECT ${COLUMNS} FROM posts ORDER BY id`);
      return rows.map(toPost);
    },

    async create({ name, description }) {
      const { rows } = await db.query(
        `INSERT INTO posts (name, description) VALUES ($1, $2) RETURNING ${COLUMNS}`,
        [name, description],
      );
      return toPost(rows[0]);
    },

    async remove(id) {
      const { rows } = await db.query(`DELETE FROM posts WHERE id = $1 RETURNING ${COLUMNS}`, [id]);
      return rows[0] ? toPost(rows[0]) : null;
    },
  };
}
