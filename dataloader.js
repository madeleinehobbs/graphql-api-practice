const DataLoader = require("dataloader");
const userLoader = new DataLoader(async (ids) => {
  const users = await db.users.find({ id: { $in: ids } });
  return ids.map((id) => users.find((u) => u.id === id));
});
module.exports = { userLoader };
