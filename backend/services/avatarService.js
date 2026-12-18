const User = require("../models/User");
const ShopItem = require("../models/ShopItem");
const { isObjectIdOrHexString } = require("mongoose");
const { AVATAR_PRICE_BY_ID, FREE_AVATAR_IDS } = require("../data/avatars");

const EQUIPMENT_SLOTS = new Set(["frame", "background", "pin", "companion"]);
const avatarError = (status, code, message) => Object.assign(new Error(message), { status, code });

async function equipAvatar(userId, body, UserModel = User) {
  if (!body || typeof body !== "object" || Array.isArray(body) ||
      Object.keys(body).length !== 1 || !AVATAR_PRICE_BY_ID.has(body.base)) {
    throw avatarError(400, "INVALID_AVATAR", "Choose an available explorer avatar");
  }

  if (FREE_AVATAR_IDS.has(body.base)) {
    const user = await UserModel.findByIdAndUpdate(
      userId,
      { $set: { "avatar.base": body.base } },
      { new: true }
    );
    if (!user) throw avatarError(404, "USER_NOT_FOUND", "User not found");
    return user;
  }

  const user = await UserModel.findOneAndUpdate(
    { _id: userId, unlockedAvatars: body.base },
    { $set: { "avatar.base": body.base } },
    { new: true }
  );
  if (user) return user;

  const existing = await UserModel.findById(userId).select("unlockedAvatars").lean();
  if (!existing) throw avatarError(404, "USER_NOT_FOUND", "User not found");
  throw avatarError(403, "AVATAR_LOCKED", "Unlock this Space Explorer with Star Credits before assigning.");
}

async function unlockAvatar(userId, body, UserModel = User) {
  if (!body || typeof body !== "object" || Array.isArray(body) ||
      Object.keys(body).length !== 1 || !AVATAR_PRICE_BY_ID.has(body.base)) {
    throw avatarError(400, "INVALID_AVATAR", "Choose an available explorer avatar");
  }

  const price = AVATAR_PRICE_BY_ID.get(body.base);
  if (price === 0) {
    const user = await UserModel.findByIdAndUpdate(
      userId,
      { $addToSet: { unlockedAvatars: body.base }, $set: { "avatar.base": body.base } },
      { new: true }
    );
    if (!user) throw avatarError(404, "USER_NOT_FOUND", "Explorer account not found.");
    return user;
  }

  const user = await UserModel.findOneAndUpdate(
    { _id: userId, coins: { $gte: price }, unlockedAvatars: { $ne: body.base } },
    {
      $inc: { coins: -price },
      $addToSet: { unlockedAvatars: body.base },
      $set: { "avatar.base": body.base },
    },
    { new: true }
  );
  if (user) return user;

  const current = await UserModel.findById(userId).select("coins unlockedAvatars").lean();
  if (!current) throw avatarError(404, "USER_NOT_FOUND", "Explorer account not found.");
  if ((current.unlockedAvatars ?? []).includes(body.base)) {
    throw avatarError(409, "AVATAR_ALREADY_UNLOCKED", "This Space Explorer is already unlocked.");
  }
  if (current.coins < price) {
    throw avatarError(409, "INSUFFICIENT_COINS", `You need ${price - current.coins} more Star Credits to unlock this explorer.`);
  }
  throw avatarError(409, "BALANCE_CHANGED", "Your account changed. Please retry.");
}

const equipmentError = (status, code, message) => Object.assign(new Error(message), { status, code });

async function equipItem(userId, body, { Users = User, Items = ShopItem } = {}) {
  if (!body || typeof body !== "object" || Array.isArray(body) ||
      Object.keys(body).length !== 2 || !EQUIPMENT_SLOTS.has(body.slot) ||
      (body.itemId !== null && (typeof body.itemId !== "string" || !isObjectIdOrHexString(body.itemId)))) {
    throw equipmentError(400, "INVALID_EQUIPMENT", "Choose a valid equipment slot and item.");
  }

  const path = `avatar.equipped.${body.slot}`;
  if (body.itemId === null) {
    const user = await Users.findByIdAndUpdate(userId, { $unset: { [path]: 1 } }, { new: true });
    if (!user) throw equipmentError(404, "USER_NOT_FOUND", "Explorer account not found.");
    return user;
  }

  const item = await Items.findOne({ _id: body.itemId, slot: body.slot }).select("_id").lean();
  if (!item) throw equipmentError(404, "EQUIPMENT_NOT_FOUND", "This item does not fit that equipment slot.");
  const user = await Users.findOneAndUpdate({ _id: userId, inventory: item._id },
    { $set: { [path]: item._id } }, { new: true });
  if (!user) throw equipmentError(403, "ITEM_NOT_OWNED", "Buy this item before equipping it.");
  return user;
}

module.exports = { equipAvatar, unlockAvatar, equipItem };
