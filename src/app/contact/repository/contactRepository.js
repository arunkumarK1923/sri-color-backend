const { CONTACT } = require("../commons/constants");

const messages = [];

function createContactRepository() {
  async function insert(msgData) {
    const record = {
      id: `msg-${Date.now()}`,
      ...msgData,
      status: CONTACT.STATUS.PENDING,
      createdAt: new Date().toISOString()
    };
    messages.push(record);
    return record;
  }

  async function findAll() {
    return [...messages];
  }

  return {
    insert,
    findAll
  };
}

module.exports = {
  createContactRepository
};
