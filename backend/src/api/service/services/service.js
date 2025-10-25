const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::service.service', ({ strapi }) => ({
  async getAll() {
    return await strapi.db.query('api::service.service').findMany({
      populate: ['image'],
    });
  },
}));
